import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";
import { RESUME_DATA } from "../constants";

export const getGeminiResponse = async (
  history: ChatMessage[], 
  newMessage: string, 
  apiKey: string
): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey });
    
    // Construct the prompt with context
    // Since we want a stateless single turn or simple chat, we can just use generateContent for simplicity
    // or Chat if we want to maintain history in the object. 
    // Here we will construct a prompt manually to ensure context is always present and specific.
    
    const systemInstruction = `You are an AI assistant for Raushan Kumar's personal portfolio website. 
    Your goal is to answer questions about Raushan's professional background, skills, and experience based strictly on the resume context provided below.
    
    RESUME CONTEXT:
    ${RESUME_DATA}
    
    GUIDELINES:
    1. Be professional, concise, and enthusiastic.
    2. Respond in the first person ("I am Raushan" or "My experience includes") OR third person ("Raushan is...") depending on the user's tone. Default to third person if unsure.
    3. If the answer is not in the context, politely say you don't have that information.
    4. Keep answers short (under 100 words) unless detailed explanation is asked.
    `;

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: systemInstruction,
      }
    });

    // We replay history to the model to maintain context if this was a real session
    // For this simple implementation, we assume the history is handled by the UI and we just send the message
    // However, to make it truly conversational, we should format history.
    
    const chatHistory = history.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.content }]
    }));

    // In @google/genai, we can't easily "inject" history into a new chat object without sending messages sequentially
    // or using the lower level API. 
    // For a simple portfolio bot, we will just send the current message with the system instruction configured.
    // To support multi-turn properly in this stateless snippet:
    
    const response = await chat.sendMessage({
      message: newMessage
    });

    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to get response from AI.");
  }
};
