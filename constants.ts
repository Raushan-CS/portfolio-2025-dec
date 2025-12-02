import { LucideIcon, Code2, Layout, Database, Cloud, Terminal, MonitorSmartphone } from 'lucide-react';

export const RESUME_DATA = `
Raushan Kumar | (+91) 7667938687 | raushankumargalaxy407@gmail.com 
LinkedIn: linkedin.com/in/raushancodes | GitHub: github.com/Raushan-CS | Location: Patna, India

Objective:
Innovative and results-driven Software Engineer with expertise in Full Stack Development, .NET, Java, Android, and AI/ML concepts. Seeking a Software Engineer role to leverage my problem-solving skills and software engineering experience to build scalable and high-impact solutions in cloud-based, AI-driven automation and DevOps environments.

Education:
Amity University, Patna, Bihar
Bachelor of Technology in Computer Science Engineering
CGPA: 8.22/10 | February 2025
Relevant Coursework: Data Structures & Algorithms, Operating Systems, Computer Networks, DBMS, AI/ML

Technical Skills:
Languages: Java, Python, C++, C, C#, JavaScript, Kotlin
Web Technologies: HTML, CSS, React.js, Node.js, Express.js, MERN Stack, .NET MVC, ASP.NET, Spring Boot
Cloud & DevOps: Azure DevOps, AWS, Jenkins, Docker, Terraform, Kubernetes, CI/CD Pipelines
Databases: MySQL, MongoDB, SQL Server
Development Environments: Android Studio, VS Code, IntelliJ IDEA, PyCharm, Visual Studio
Concepts: Microservices, Event-Driven Architecture, DSA, Software Testing, System Design, OOP, Multi-threading, NLP, AI/ML

Work Experience:
Software Engineer 1 – Teya Health (June 2025 – Present)
- Spearheading the development and enhancement of production-grade web applications using ASP.NET Core and Blazor within a microservices-based architecture.
- Led end-to-end implementation of secure, scalable features with focus on maintainability and performance using C# and the .NET ecosystem.
- Designed and optimized CI/CD pipelines in Azure DevOps, reducing deployment time by 30% through improved parallelization and environment provisioning.
- Collaborated closely with AI and DevOps teams to integrate machine learning-based deployment strategies, improving rollback precision and reducing failure rates.
- Conducted thorough code reviews, mentored junior developers, and enforced coding standards to improve code quality across the team.
- Diagnosed and resolved complex production issues, contributing to an overall 40% improvement in system reliability and uptime.

Software Engineer Intern – Praxzen LLC (Nov 2024 – June 2025)
- Developing and maintaining web applications using Microsoft .NET stack, ASP.NET Core, and Blazor.
- Implementing Azure DevOps CI/CD pipelines to automate build, test, and deployment processes.
- Collaborating with cross-functional teams to design and implement AI-driven automation for deployment optimization.
- Writing clean, scalable code in C# and .NET framework.
- Identifying and troubleshooting software issues, ensuring efficient resolution.

Java Intern – CETPA Infotech (Aug 2024 – Nov 2024)
- Developed and optimized Java-based applications using Spring Boot and Microservices architecture.
- Improved system performance by implementing efficient data structures and algorithms.
- Designed scalable event-driven backend solutions for enterprise applications.

Software Developer Intern – Webnet Technologies (May 2024 – July 2024)
- Developed and maintained .NET MVC applications for client requirements.
- Worked on ASP.NET and C# for backend development.
- Designed cloud-based solutions leveraging Azure services.
- Engaged in debugging, testing, and software deployment.

Game Developer Intern – Akiyam Solutions Pvt. Ltd. (Jan 2023 – July 2023)
- Designed interactive game levels in Unreal Engine 5.1.
- Improved user engagement by 17% through optimized game mechanics.

Projects:
Estate Marketplace Application (MERN Stack, Firebase, Google OAuth, JWT)
- Built a real estate marketplace with microservices-based architecture.
- Deployed on the ‘render’ platform with MongoDB as the database.

Full Stack Movie Review Application (Java, Spring Boot, React, MongoDB)
- Developed a scalable movie review system with user authentication and review functionalities.
- Integrated event-driven architecture for real-time updates.

Employee Management System (.NET MVC, SQL Server, Azure DevOps)
- Built an employee management system featuring CI/CD automation and cloud deployment.
- Implemented predictive diagnostics using AI/ML models.

Certifications:
- Microsoft & LinkedIn – Career Essentials in Software Development
- Azure Fundamentals Certification (AZ-900) – Microsoft Certified
- CodeChef Skill Test (C++) – Scored 93% (Top Performer, 2800/3000 points)
- Merit Certificate – Young Turks, India’s Largest Skill Contest (Top 5.13 Lakh Participants)

Leadership:
- Team Lead, Amity Coding Club – Organized coding competitions and mentoring sessions.
- Student Coordinator, Amity Green Initiative – Led sustainability projects and campus initiatives.

Languages:
English (Fluent) | Hindi (Fluent) | French (Conversational)
`;

export interface SkillCategory {
  title: string;
  skills: string[];
  icon: LucideIcon;
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["Java", "Python", "C++", "C#", "JavaScript", "Kotlin", "C"],
    icon: Code2
  },
  {
    title: "Web Technologies",
    skills: ["React.js", "Node.js", "Express.js", "ASP.NET Core", ".NET MVC", "Spring Boot", "Blazor"],
    icon: Layout
  },
  {
    title: "Cloud & DevOps",
    skills: ["Azure DevOps", "AWS", "Docker", "Kubernetes", "Jenkins", "Terraform", "CI/CD"],
    icon: Cloud
  },
  {
    title: "Databases",
    skills: ["MySQL", "MongoDB", "SQL Server"],
    icon: Database
  },
  {
    title: "Concepts",
    skills: ["Microservices", "Event-Driven Arch", "DSA", "System Design", "OOP", "AI/ML"],
    icon: MonitorSmartphone
  },
  {
    title: "Tools",
    skills: ["VS Code", "Visual Studio", "IntelliJ IDEA", "PyCharm", "Android Studio"],
    icon: Terminal
  }
];

export const EXPERIENCE_DATA = [
  {
    role: "Software Engineer 1",
    company: "Teya Health",
    period: "June 2025 – Present",
    description: "Spearheading development of production-grade web apps using ASP.NET Core and Blazor. Integrated ML-based deployment strategies.",
    technologies: ["ASP.NET Core", "Blazor", "Azure DevOps", "C#", "Microservices"]
  },
  {
    role: "Software Engineer Intern",
    company: "Praxzen LLC",
    period: "Nov 2024 – June 2025",
    description: "Developed web apps using Microsoft .NET stack. Implemented Azure DevOps CI/CD pipelines and AI-driven automation.",
    technologies: [".NET", "Azure", "CI/CD", "C#", "Blazor"]
  },
  {
    role: "Java Intern",
    company: "CETPA Infotech",
    period: "Aug 2024 – Nov 2024",
    description: "Developed and optimized Java-based applications using Spring Boot and Microservices architecture.",
    technologies: ["Java", "Spring Boot", "Microservices", "DSA"]
  },
  {
    role: "Software Developer Intern",
    company: "Webnet Technologies",
    period: "May 2024 – July 2024",
    description: "Developed .NET MVC applications and designed cloud-based solutions using Azure services.",
    technologies: [".NET MVC", "C#", "Azure", "SQL"]
  },
  {
    role: "Game Developer Intern",
    company: "Akiyam Solutions Pvt. Ltd.",
    period: "Jan 2023 – July 2023",
    description: "Designed interactive game levels in Unreal Engine 5.1, improving user engagement by 17%.",
    technologies: ["Unreal Engine", "Game Design"]
  }
];

export const PROJECTS_DATA = [
  {
    title: "Estate Marketplace",
    tech: "MERN Stack, Firebase, JWT",
    description: "Real estate marketplace with microservices architecture deployed on Render with MongoDB.",
  },
  {
    title: "Movie Review App",
    tech: "Java, Spring Boot, React, MongoDB",
    description: "Scalable movie review system with user authentication and event-driven architecture for real-time updates.",
  },
  {
    title: "Employee Management",
    tech: ".NET MVC, SQL Server, Azure",
    description: "Management system featuring CI/CD automation, cloud deployment, and predictive diagnostics using AI/ML.",
  }
];

export const SOCIAL_LINKS = {
  github: "https://github.com/Raushan-CS",
  linkedin: "https://linkedin.com/in/raushancodes",
  email: "raushankumargalaxy407@gmail.com",
  phone: "+917667938687"
};
