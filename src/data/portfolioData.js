export const personalInfo = {
  name: "Rajni Attri",
  title: "Full Stack Developer",
  subtitle: "Building scalable web apps with modern tech",
  summary:
    "Results-driven Full Stack Developer with hands-on experience designing and delivering scalable web applications. Specializes in backend development using Node.js, Express.js, NestJS, and JavaScript, with frontend work in React.js and Azure cloud services.",
  phone: "+91-9103032323",
  email: "rajniattri72003@gmail.com",
  linkedin: "https://www.linkedin.com/in/rajni-attri-b7a002286/",
  github: "https://github.com",
  resumeLink: "/assets/Rajni_Attri_Resume.pdf",
  location: "Jaipur, Rajasthan",
};

export const skills = {
  Backend: ["Node.js", "Express.js", "NestJS", "JavaScript", "REST APIs", "OAuth", "Redis Caching"],
  Frontend: ["React.js", "HTML5", "CSS3", "Tailwind CSS"],
  Databases: ["MySQL", "MS SQL Server", "MongoDB", "Azure Cosmos DB", "Azure MySQL"],
  "Cloud & DevOps": ["Azure App Service", "Azure Function Apps", "Azure Service Bus", "APIM", "Docker", "Kubernetes", "CI/CD Pipelines"],
  Tools: ["Git", "GitHub", "Postman"],
  Concepts: ["REST APIs", "Full Stack Development", "System Design", "Agile", "RBAC"],
};

export const experience = [
  {
    role: "Backend Developer",
    company: "Celebal Technologies",
    period: "2025 – Present",
    description:
      "Primarily focused on backend development using Node.js, Express.js, NestJS, and JavaScript, building and maintaining production-grade REST APIs for enterprise platforms.",
    bullets: [
      "Deploy, integrate, and scale backend solutions using Azure cloud services including App Service, Function Apps, and Service Bus.",
      "Build and integrate React.js frontend components, ensuring seamless frontend-backend communication.",
      "Drive integration between internal and external APIs, applying best practices in API design, error handling, and code quality.",
    ],
  },
];

export const projects = [
  {
    name: "Confidential Insurance Domain",
    tech: ["Node.js", "Express.js", "REST APIs", "APIM"],
    color: "#ffd6e0",
    accent: "#ff8fab",
    description:
      "Enterprise-grade insurance platform with customer self-service features.",
    bullets: [
      "Built and enhanced REST APIs for login, policy access, fund switch, FPR requests, auto-debit, document upload, and profile updates.",
      "Implemented single-device login logic with session control to prevent concurrent unauthorized access.",
      "Developed backend logic for contact details linked to multiple policies using DOB-based validation.",
      "Integrated external systems and APIM services with request-response transformation.",
    ],
  },
  {
    name: "Learning Management System",
    tech: ["Node.js", "React.js", "Azure MySQL", "Azure App Service", "RBAC"],
    color: "#c8e6c9",
    accent: "#66bb6a",
    description: "Full-featured LMS with role-based access and automated workflows.",
    bullets: [
      "Built REST APIs for user registration, login, course enrollment, assignments, and interview scheduling.",
      "Implemented Role-Based Access Control (RBAC) across student, mentor, and admin roles.",
      "Developed scheduled cron jobs to send reminder emails before interview deadlines.",
      "Deployed to Azure App Service with Azure MySQL as the production database.",
    ],
  },
  {
    name: "Employee Engagement Portal",
    tech: ["Node.js", "Azure Cosmos DB", "Redis", "Azure Cloud"],
    color: "#ddd6f3",
    accent: "#9575cd",
    description: "Cloud-native portal for employee tracking, allocation, and timesheets.",
    bullets: [
      "Built REST APIs for employee dashboard, resource visibility, project allocation status, and timesheet submission.",
      "Implemented Azure Cosmos DB singleton connection pattern, reducing overhead and improving throughput.",
      "Integrated Redis caching for frequently accessed data, significantly improving API response times.",
      "Leveraged Azure infrastructure (App Service, Function Apps, Service Bus) for a scalable solution.",
    ],
  },
];

export const education = {
  degree: "B.Tech in Computer Science",
  institution: "Swami Keshvanand Institute of Technology (SKIT), Jaipur",
  period: "2021 – 2025",
  cgpa: "8.90 / 10",
  courses: ["Operating Systems", "Computer Networks", "DSA", "Software Engineering", "Cloud Computing", "Database Management"],
};

export const certifications = [
  {
    name: "Microsoft Azure Fundamentals",
    badge: "AZ-900",
    issuer: "Microsoft",
    link: "https://drive.google.com/file/d/1nOGHkdMAibQyNfiC6K0w0EjG27GxCtvV/view?usp=sharing",
    color: "#bde0fe",
    accent: "#0078D4",
  },
];
