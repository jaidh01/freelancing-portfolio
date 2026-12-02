export type ServiceFAQ = {
  question: string;
  answer: string;
};

export type Service = {
  slug: string;
  title: string;
  navTitle: string;
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  intro: string;
  icon: "monitor" | "boxes" | "sparkles" | "layout" | "workflow" | "rocket" | "trending";
  primary: boolean;
  tags: string[];
  included: {
    title: string;
    description: string;
  }[];
  idealFor: string[];
  process: {
    title: string;
    description: string;
  }[];
  faqs: ServiceFAQ[];
  relatedProjects: string[];
  relatedServices: string[];
};

export const services: Service[] = [
  {
    slug: "website-design-development",
    title: "Website design & development",
    navTitle: "Website development",
    eyebrow: "Service 01",
    metaTitle: "Website Design & Development Services — Jai Dhingra",
    metaDescription:
      "Custom website design and development for businesses, educators and independent brands. Responsive, fast, accessible and built to grow.",
    summary:
      "Business websites, landing pages and content platforms designed around your offer — not a template.",
    intro:
      "A website should do more than exist. I design and build sites that make the offer clear, give visitors a reason to trust you and make the next step obvious. Every build starts with the content and structure, not the colour palette.",
    icon: "monitor",
    primary: true,
    tags: ["Strategy", "UX & UI", "Development", "CMS", "SEO foundations"],
    included: [
      {
        title: "Information architecture",
        description:
          "A page and content structure shaped around what customers need to understand before they get in touch."
      },
      {
        title: "Responsive interface design",
        description:
          "A considered visual system for desktop, tablet and mobile — with accessible typography, navigation and interaction."
      },
      {
        title: "Production development",
        description:
          "Clean, maintainable front-end and back-end code, with content editing and deployment set up properly."
      },
      {
        title: "Business websites",
        description:
          "Company, service and portfolio sites that explain what you do and turn interest into enquiries."
      },
      {
        title: "Landing pages",
        description:
          "Focused campaign and offer pages built around one action, with clear hierarchy and fast loading."
      },
      {
        title: "E-commerce & WordPress",
        description:
          "Sell products or manage content with a platform that suits the team who will run the site after launch."
      },
      {
        title: "Redesigns",
        description:
          "A considered rebuild of an existing site when the message, structure or technology no longer fits."
      },
      {
        title: "Technical SEO foundations",
        description:
          "Clean URLs, metadata, semantic structure, sitemap, performance and crawlability built in from the start."
      }
    ],
    idealFor: [
      "Businesses with an outdated or unclear website",
      "Founders launching a new service or product",
      "Educational and professional organisations",
      "Independent brands that need a credible digital home"
    ],
    process: [
      {
        title: "Clarify",
        description: "Define the audience, offer and actions the website needs to support."
      },
      {
        title: "Structure",
        description: "Map pages, content and conversion paths before detailed design begins."
      },
      {
        title: "Design & build",
        description: "Create the interface and develop it in responsive, production-ready increments."
      },
      {
        title: "Launch & iterate",
        description: "Test, deploy and improve the site using real behaviour and analytics."
      }
    ],
    faqs: [
      {
        question: "How long does a website project take?",
        answer:
          "It depends on scope, content readiness and functionality. A focused business site is typically quicker than a multi-service site with a CMS, integrations or e-commerce. I confirm a realistic timeline after a short discovery conversation."
      },
      {
        question: "Can I edit the website myself after launch?",
        answer:
          "Yes. Where ongoing content editing is needed, I can set up a simple CMS or content system and provide a short handover. The right setup depends on how often the content will change and who will manage it."
      },
      {
        question: "Do you write the content?",
        answer:
          "I can help shape and edit the content as part of the project. If you need substantial copywriting or brand work, I will say so and we can bring in the right support rather than guessing at your positioning."
      },
      {
        question: "Will the site be optimised for search?",
        answer:
          "The build includes technical SEO foundations: clean structure, metadata, descriptive URLs, performance, internal linking and crawlable content. Ongoing keyword research, content publishing and authority building are separate SEO activities."
      }
    ],
    relatedProjects: ["yoje"],
    relatedServices: ["deployment-maintenance", "seo-digital-support", "custom-software-development"]
  },
  {
    slug: "custom-software-development",
    title: "Custom software & product development",
    navTitle: "Custom software",
    eyebrow: "Service 02",
    metaTitle: "Custom Software & MVP Development — Jai Dhingra",
    metaDescription:
      "Custom web applications, SaaS platforms and MVP development. Practical software built around real workflows, not unnecessary features.",
    summary:
      "Useful software built around how your business actually works — from first MVP to a more complete product.",
    intro:
      "Off-the-shelf tools are useful until they force your team around the tool. I build custom digital products that fit a real workflow: a focused MVP, an internal system or a product that needs to grow beyond a spreadsheet.",
    icon: "boxes",
    primary: true,
    tags: ["Product scoping", "MVP", "SaaS", "Internal tools", "Backend"],
    included: [
      {
        title: "Product discovery",
        description:
          "Clarify the users, workflow, constraints and smallest useful version of the product."
      },
      {
        title: "MVP development",
        description:
          "A working product with the core flow, built to test the idea before spending on every edge case."
      },
      {
        title: "SaaS products",
        description:
          "Multi-user applications with accounts, data, workflows and the foundations needed for a real product."
      },
      {
        title: "Internal business tools",
        description:
          "Replace repetitive spreadsheets and manual steps with a focused system your team will actually use."
      },
      {
        title: "Database-backed applications",
        description:
          "Clear data models, secure server logic and interfaces for managing complex operational information."
      },
      {
        title: "Product iteration",
        description:
          "A practical release cycle for improving the product after the first version is in front of users."
      }
    ],
    idealFor: [
      "Founders validating a product idea",
      "Businesses running critical work in spreadsheets",
      "Teams that need a workflow-specific internal tool",
      "Existing products that need a focused rebuild or extension"
    ],
    process: [
      {
        title: "Understand the workflow",
        description: "Map the current process, the people involved and where time or information is lost."
      },
      {
        title: "Define the smallest useful release",
        description: "Separate the core outcome from nice-to-have features so the first build earns its keep."
      },
      {
        title: "Build in working increments",
        description: "Develop and review the product in usable slices, not one large reveal at the end."
      },
      {
        title: "Measure and extend",
        description: "Use real usage to decide the next priorities, technical improvements and additions."
      }
    ],
    faqs: [
      {
        question: "Can you work with an existing codebase?",
        answer:
          "Often, yes. I will review the current code, documentation and constraints before recommending whether to extend it, refactor it or rebuild. A rebuild is not automatically the right answer."
      },
      {
        question: "Do you build full SaaS platforms?",
        answer:
          "I build product foundations including authentication, data, server-side logic, dashboards and billing integrations where relevant. The exact scope depends on the product and the third-party services involved."
      },
      {
        question: "How do we keep an MVP from becoming too large?",
        answer:
          "We define one core user journey and the minimum functionality needed to deliver it reliably. Everything else goes into a later-release list. This keeps the build honest and gets feedback sooner."
      }
    ],
    relatedProjects: ["ai-medical-assistant", "yoje"],
    relatedServices: ["web-applications-dashboards", "api-automation", "deployment-maintenance"]
  },
  {
    slug: "ai-machine-learning",
    title: "AI & machine learning solutions",
    navTitle: "AI & machine learning",
    eyebrow: "Service 03",
    metaTitle: "AI & Machine Learning Development Services — Jai Dhingra",
    metaDescription:
      "Practical AI development: RAG applications, LLM integrations, computer vision, assistants and intelligent automation that solve real problems.",
    summary:
      "AI built around a real task, with a clear technical reason for using it and a usable product around it.",
    intro:
      "I am interested in AI that does something useful, not AI as decoration. That means starting with the task, choosing the right technique, testing the result and designing a product around its limitations as well as its capabilities.",
    icon: "sparkles",
    primary: true,
    tags: ["LLMs", "RAG", "Computer vision", "Assistants", "Evaluation"],
    included: [
      {
        title: "RAG applications",
        description:
          "Document and knowledge-base question answering with retrieval, source citations and a controlled context."
      },
      {
        title: "LLM integrations",
        description:
          "Connect language models to a product workflow with prompt design, guardrails and clear fallback behaviour."
      },
      {
        title: "AI assistants & chat interfaces",
        description:
          "Focused conversational tools for support, internal knowledge or guided tasks — not a generic chat box dropped onto a page."
      },
      {
        title: "Computer vision",
        description:
          "Image and video pipelines for classification, pose extraction, object segmentation and visual feedback."
      },
      {
        title: "Machine learning models",
        description:
          "Model selection, data preparation, training and evaluation for clearly defined prediction tasks."
      },
      {
        title: "Intelligent automation",
        description:
          "Use AI where it adds leverage inside a larger workflow, with human review where accuracy matters."
      }
    ],
    idealFor: [
      "Teams with a document-heavy internal process",
      "Products that need an AI-assisted workflow",
      "Computer vision ideas with a defined visual task",
      "Businesses that want to test an AI use case before scaling it"
    ],
    process: [
      {
        title: "Define the job",
        description: "Name the task, the user, the input data and what a good output actually looks like."
      },
      {
        title: "Choose the approach",
        description: "Decide whether retrieval, an LLM, vision, classical ML or a simpler non-AI solution is appropriate."
      },
      {
        title: "Prototype and evaluate",
        description: "Build the smallest testable pipeline and review its quality, failure modes and cost."
      },
      {
        title: "Productise",
        description: "Add the interface, safeguards, logging and deployment needed for real use."
      }
    ],
    faqs: [
      {
        question: "Will AI give completely accurate answers?",
        answer:
          "No, and any responsible build should account for that. For knowledge-heavy applications, I favour retrieval with citations, explicit limitations and human review where the cost of an incorrect answer is high."
      },
      {
        question: "What is RAG?",
        answer:
          "Retrieval-augmented generation searches a defined set of documents before asking a language model to answer. It can reduce unsupported answers and makes it possible to show the source material behind a response. It still needs evaluation and thoughtful product design."
      },
      {
        question: "Can you build a computer vision application?",
        answer:
          "Yes, where the visual task can be defined and tested. Depending on the problem, I may use pose estimation, image classification, segmentation or conventional image processing. I will recommend the simplest viable approach, not the most fashionable one."
      }
    ],
    relatedProjects: ["ai-medical-assistant", "yoje", "ai-call-assistant"],
    relatedServices: ["custom-software-development", "web-applications-dashboards", "api-automation"]
  },
  {
    slug: "web-applications-dashboards",
    title: "Web applications & dashboards",
    navTitle: "Web applications",
    eyebrow: "Service 04",
    metaTitle: "Custom Web Applications & Dashboard Development — Jai Dhingra",
    metaDescription:
      "Custom web applications, admin panels, customer portals and analytics dashboards built for clear decisions and everyday use.",
    summary:
      "Interfaces that turn business data and workflows into something a real team can manage confidently.",
    intro:
      "A well-made application reduces the effort between a question and a decision. I build focused application interfaces — dashboards, portals and management systems — where the information hierarchy and workflow matter as much as the code.",
    icon: "layout",
    primary: true,
    tags: ["Dashboards", "Admin panels", "Portals", "Reporting", "Data UX"],
    included: [
      {
        title: "Analytics dashboards",
        description:
          "Bring key metrics into one view with sensible filters, comparisons and accessible data presentation."
      },
      {
        title: "Admin panels",
        description:
          "Manage users, content, records and operational tasks from a clear, permission-aware interface."
      },
      {
        title: "Customer portals",
        description:
          "Give clients a secure place to view information, submit requests and follow progress."
      },
      {
        title: "Management systems",
        description:
          "Custom internal applications for processes that no longer fit neatly inside spreadsheets."
      },
      {
        title: "Custom reporting",
        description:
          "Turn stored data into useful reports and exports without making the interface feel like a database table."
      },
      {
        title: "Authentication & roles",
        description:
          "Practical access control so the right people see the right information."
      }
    ],
    idealFor: [
      "Teams managing operations in spreadsheets",
      "Businesses with data spread across several tools",
      "Products that need a customer-facing portal",
      "Internal teams that need a clearer operational view"
    ],
    process: [
      {
        title: "Audit the decisions",
        description: "Identify the decisions and tasks the interface needs to support, then work backwards."
      },
      {
        title: "Map the data",
        description: "Define what is stored, who can see it and how it moves through the system."
      },
      {
        title: "Design the workflow",
        description: "Reduce common actions to clear paths and make edge cases visible rather than hidden."
      },
      {
        title: "Ship and refine",
        description: "Release with real data, observe how the team uses it and improve the rough edges."
      }
    ],
    faqs: [
      {
        question: "Can you connect a dashboard to our existing tools?",
        answer:
          "Usually, if those tools expose a usable API or a reliable export. I will review the integrations first and recommend the most stable way to bring the data in."
      },
      {
        question: "Will the dashboard work on mobile?",
        answer:
          "Yes, the layout will be responsive. For data-heavy applications, I will also be explicit about which tasks are genuinely comfortable on a phone and where a larger screen makes more sense."
      },
      {
        question: "Who owns the data and the application?",
        answer:
          "You do. I set projects up so you retain access to the source code, accounts and infrastructure required to run the product."
      }
    ],
    relatedProjects: ["ai-medical-assistant", "ai-call-assistant"],
    relatedServices: ["custom-software-development", "api-automation", "deployment-maintenance"]
  },
  {
    slug: "api-automation",
    title: "API integrations & automation",
    navTitle: "API & automation",
    eyebrow: "Service 05",
    metaTitle: "API Integration & Workflow Automation Services — Jai Dhingra",
    metaDescription:
      "API integrations, workflow automation and backend systems that remove repeated manual work and connect the tools your business uses.",
    summary:
      "Connect the tools, reduce the copying and make routine workflows run more reliably.",
    intro:
      "Manual handoffs create delay and quiet errors. I build integrations and backend workflows that move information between systems, trigger the next step and leave a clear record of what happened.",
    icon: "workflow",
    primary: true,
    tags: ["API integrations", "Automation", "Backend", "Data processing", "Webhooks"],
    included: [
      {
        title: "Third-party integrations",
        description:
          "Connect CRMs, payment tools, communication platforms, databases and other services through their APIs."
      },
      {
        title: "Workflow automation",
        description:
          "Replace repetitive copying, updating and notifications with controlled, observable processes."
      },
      {
        title: "Backend development",
        description:
          "Build the server-side logic, endpoints and data flows that a product or internal tool depends on."
      },
      {
        title: "Data processing",
        description:
          "Clean, transform and move data between formats or systems without hidden manual steps."
      },
      {
        title: "Webhooks & scheduled jobs",
        description:
          "React to events or run reliable background tasks at the right moment."
      },
      {
        title: "Error handling & visibility",
        description:
          "Make failures visible and recoverable instead of silently losing a record in the middle of a workflow."
      }
    ],
    idealFor: [
      "Teams copying data between tools by hand",
      "Businesses with a repetitive back-office process",
      "Products that need reliable third-party integrations",
      "Operations that need better error visibility"
    ],
    process: [
      {
        title: "Trace the current process",
        description: "Document each step, system, owner and failure point in the existing workflow."
      },
      {
        title: "Design the reliable path",
        description: "Choose triggers, data contracts, retries and human checkpoints where they are needed."
      },
      {
        title: "Build and test",
        description: "Implement the integration and test normal, empty and failure cases before relying on it."
      },
      {
        title: "Monitor",
        description: "Add logging and alerting so the workflow can be trusted and maintained."
      }
    ],
    faqs: [
      {
        question: "Which tools can you integrate with?",
        answer:
          "If a tool has a documented API, webhooks or a supported export, integration is usually possible. I will confirm the limitations before committing to a scope."
      },
      {
        question: "Can you automate part of a process rather than all of it?",
        answer:
          "Yes, and that is often the safer choice. A partially automated workflow with a human checkpoint can remove most of the effort without creating an automation people do not trust."
      },
      {
        question: "What happens when an integration fails?",
        answer:
          "The build should expect failure: clear logs, sensible retries, a visible error state and a way to recover. Silent automation is fragile automation."
      }
    ],
    relatedProjects: ["ai-medical-assistant", "ai-call-assistant"],
    relatedServices: ["custom-software-development", "web-applications-dashboards", "deployment-maintenance"]
  },
  {
    slug: "deployment-maintenance",
    title: "Deployment, performance & support",
    navTitle: "Deployment & support",
    eyebrow: "Service 06",
    metaTitle: "Deployment, Website Maintenance & Technical Support — Jai Dhingra",
    metaDescription:
      "Deployment, hosting, performance, security and ongoing technical support for websites and web applications. Launch properly and stay maintained.",
    summary:
      "A production setup that is monitored, documented and maintained after the launch announcement.",
    intro:
      "Launch is a technical milestone, not the finish line. I set up hosting and deployment carefully, test the production environment and provide a clear route for maintenance, improvements and support once the product is live.",
    icon: "rocket",
    primary: true,
    tags: ["Deployment", "Hosting", "Performance", "Security", "Maintenance"],
    included: [
      {
        title: "Cloud deployment",
        description:
          "Configure a deployment approach that matches the application, budget and expected traffic."
      },
      {
        title: "Hosting & domains",
        description:
          "Domain, DNS, SSL, environment variables and the details that make a launch feel straightforward."
      },
      {
        title: "Performance optimisation",
        description:
          "Improve loading, image handling, rendering and the small technical issues that affect real users."
      },
      {
        title: "Security & backups",
        description:
          "Practical safeguards, dependency updates and a recovery path for important data."
      },
      {
        title: "Ongoing maintenance",
        description:
          "Keep the product healthy with updates, fixes and a clear route for new requirements."
      },
      {
        title: "Technical support",
        description:
          "A dependable point of contact when something needs attention or the next phase needs planning."
      }
    ],
    idealFor: [
      "New products preparing to launch",
      "Sites that are slow, fragile or hard to update",
      "Teams without in-house technical support",
      "Applications that need a maintainable handover"
    ],
    process: [
      {
        title: "Review the production setup",
        description: "Check hosting, environments, domains, data and monitoring before the launch."
      },
      {
        title: "Test the real thing",
        description: "Verify the deployed build, form submissions, links, analytics and mobile experience."
      },
      {
        title: "Document the handover",
        description: "Leave clear notes for future changes, access and incident response."
      },
      {
        title: "Maintain deliberately",
        description: "Schedule updates and agree how fixes, improvements and support will be handled."
      }
    ],
    faqs: [
      {
        question: "Can you maintain a site you did not build?",
        answer:
          "Often. I will start with a technical review of the codebase, hosting and dependencies so we know what we are working with before agreeing on support."
      },
      {
        question: "Do you offer a monthly maintenance arrangement?",
        answer:
          "Yes, where it makes sense. The details are agreed around the needs of the product rather than sold as a generic bundle. One-off support is also possible for smaller fixes."
      },
      {
        question: "Will I own the hosting and source code?",
        answer:
          "Yes. I set up projects so you retain control of the domain, hosting account and source repository. Handover is part of a responsible build."
      }
    ],
    relatedProjects: ["ai-call-assistant", "ai-medical-assistant"],
    relatedServices: ["website-design-development", "web-applications-dashboards", "api-automation"]
  },
  {
    slug: "seo-digital-support",
    title: "SEO & additional digital support",
    navTitle: "SEO & digital support",
    eyebrow: "Additional support",
    metaTitle: "SEO, Digital Marketing & Social Media Support — Jai Dhingra",
    metaDescription:
      "Technical SEO, search visibility, digital marketing and social media support for businesses that need a stronger digital presence alongside development.",
    summary:
      "Practical search and digital presence support that complements development work — not a separate marketing agency pitch.",
    intro:
      "Development remains my core work. Alongside it, I help businesses make their digital presence more coherent: improving technical search foundations, planning useful content and supporting the channels where their audience already spends time. These services can complement a development project or be discussed separately.",
    icon: "trending",
    primary: false,
    tags: ["Technical SEO", "On-page SEO", "Content structure", "Campaigns", "Social support"],
    included: [
      {
        title: "Technical SEO",
        description:
          "Crawlability, indexing, metadata, site structure, internal links, performance and clean semantic markup."
      },
      {
        title: "On-page & local SEO",
        description:
          "Page-level content structure, search intent, location details and practical on-page improvements."
      },
      {
        title: "Search visibility improvements",
        description:
          "Identify the pages and queries that matter most, then improve the pages that can realistically compete."
      },
      {
        title: "Digital marketing strategy",
        description:
          "A straightforward plan for reaching the right audience without adding channels you cannot maintain."
      },
      {
        title: "Campaign & lead generation support",
        description:
          "Landing pages, measurement and campaign setup aligned with the website rather than disconnected from it."
      },
      {
        title: "Social & content support",
        description:
          "Content planning and practical support for Instagram and other channels where consistency matters."
      }
    ],
    idealFor: [
      "A new site that needs an indexing and search baseline",
      "Businesses with useful content that is hard to discover",
      "Development clients who need coherent follow-on support",
      "Brands that need a simple social content rhythm"
    ],
    process: [
      {
        title: "Audit the presence",
        description: "Review the site, search foundations, content, channels and measurement already in place."
      },
      {
        title: "Prioritise",
        description: "Choose the few improvements most likely to matter instead of presenting a long unfocused checklist."
      },
      {
        title: "Implement",
        description: "Make technical fixes, improve key pages and set up a repeatable content process."
      },
      {
        title: "Review honestly",
        description: "Track what changes and keep expectations grounded. Rankings and traffic are not guaranteed."
      }
    ],
    faqs: [
      {
        question: "Can SEO guarantee first-page rankings?",
        answer:
          "No responsible developer should promise that. Technical SEO makes a site easier to crawl and understand, but rankings also depend on competition, content quality, authority and ongoing work. I will be clear about what can be fixed now and what requires an ongoing effort."
      },
      {
        question: "Do you work as a full-service marketing agency?",
        answer:
          "No. Development is the core of my work. I offer practical SEO and digital support where it complements a build or where I can genuinely help. If you need a large ongoing marketing retainer, I will be honest that a specialist agency may be a better fit."
      },
      {
        question: "Can you help with social media?",
        answer:
          "Yes, with practical support such as content planning, creative direction and campaign structure. This works best when there is a clear brand point of view and a realistic publishing rhythm."
      }
    ],
    relatedProjects: ["yoje", "ai-medical-assistant"],
    relatedServices: ["website-design-development", "deployment-maintenance", "custom-software-development"]
  }
];

export const primaryServices = services.filter((service) => service.primary);
export const additionalServices = services.filter((service) => !service.primary);

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
