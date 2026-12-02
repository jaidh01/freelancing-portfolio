import type { Service } from "@/lib/services";

export type CoreService = {
  title: string;
  description: string;
  items: string[];
  href: string;
  icon: Service["icon"];
};

export type AdditionalService = {
  title: string;
  description: string;
  items: string[];
};

export const homeHero = {
  eyebrow: "Independent developer & technology partner",
  location: "Based in Jaipur, India · Working with clients remotely",
  paragraphs: [
    "I build modern websites, custom software and AI-powered solutions that help businesses turn ideas into practical, working technology.",
    "From business websites and web applications to intelligent systems and automation, I focus on building solutions that are useful, reliable and designed to grow with your needs."
  ]
};

export const introduction = {
  lead: "Every project starts with a problem, an idea or an opportunity to do something better.",
  paragraphs: [
    "My focus is on understanding what you need and turning it into a well-built digital solution. Whether you're starting from scratch, improving an existing system or looking to bring AI into your workflow, I work across the development process—from planning and design to development and deployment.",
    "No unnecessary complexity. Just thoughtful development focused on solving real problems."
  ]
};

export const coreServices: CoreService[] = [
  {
    title: "Website Development",
    description:
      "Websites that make a strong first impression and work as hard as your business does.",
    href: "/services/website-design-development",
    icon: "monitor",
    items: [
      "Business and corporate websites",
      "Portfolio and personal websites",
      "Landing pages",
      "Website redesigns",
      "Responsive and mobile-friendly development",
      "Website maintenance and improvements"
    ]
  },
  {
    title: "Custom Software & Application Development",
    description: "Software built around the way your business actually works.",
    href: "/services/custom-software-development",
    icon: "boxes",
    items: [
      "Custom web applications",
      "SaaS platforms and MVPs",
      "Admin panels and dashboards",
      "Business management systems",
      "Internal tools and workflow solutions",
      "API integrations and automation"
    ]
  },
  {
    title: "AI & Machine Learning Solutions",
    description: "Practical AI solutions that go beyond the hype.",
    href: "/services/ai-machine-learning",
    icon: "sparkles",
    items: [
      "AI-powered applications",
      "LLM and chatbot integrations",
      "Retrieval-Augmented Generation (RAG) systems",
      "Computer vision applications",
      "Machine learning solutions",
      "Intelligent workflow automation"
    ]
  },
  {
    title: "Application Deployment & Support",
    description: "Taking projects from development to production.",
    href: "/services/deployment-maintenance",
    icon: "rocket",
    items: [
      "Application deployment",
      "Cloud and server configuration",
      "Database integration",
      "Performance improvements",
      "Bug fixes and technical support",
      "Ongoing maintenance"
    ]
  }
];

export const additionalSupport: AdditionalService[] = [
  {
    title: "Search Engine Optimization (SEO)",
    description:
      "Improve your website's visibility and make it easier for potential customers to discover your business through search engines.",
    items: [
      "Technical SEO",
      "On-page SEO",
      "Website structure and optimization",
      "Keyword research",
      "SEO-friendly content structure",
      "Search performance improvements"
    ]
  },
  {
    title: "Digital Marketing & Social Media",
    description:
      "Build a stronger online presence and connect with the right audience through digital channels.",
    items: [
      "Social media strategy",
      "Instagram account management",
      "Content planning",
      "Digital marketing campaigns",
      "Online brand presence",
      "Performance tracking"
    ]
  }
];

export const approachSteps = [
  {
    title: "Understand",
    description:
      "We discuss your idea, business requirements, goals and the problem you're trying to solve."
  },
  {
    title: "Plan",
    description: "I define the scope, technical approach, key features and development roadmap."
  },
  {
    title: "Build",
    description:
      "The solution is designed, developed and tested with attention to functionality, usability and performance."
  },
  {
    title: "Launch & Support",
    description:
      "I help deploy the solution and provide the agreed maintenance and technical support after launch."
  }
];

export const aboutPreview = {
  heading: "A developer who enjoys solving problems through technology.",
  paragraphs: [
    "I'm Jai Dhingra, an AI and Data Science student with a strong interest in software development, machine learning and building practical technology solutions.",
    "I enjoy working across different areas of development—from creating websites and custom applications to exploring how AI can solve real-world problems.",
    "My approach is simple: understand the problem, choose the right technology and build something that genuinely works."
  ]
};
