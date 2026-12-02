export type ProjectFilter =
  | "Web Development"
  | "AI / ML"
  | "Applications"
  | "Automation";

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  filters: ProjectFilter[];
  featured: boolean;
  status: string;
  period?: string;
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  overview: string;
  cover: {
    variant: "yoje" | "medical" | "call" | "dance" | "portfolio";
    alt: string;
    image?: string;
  };
  technologies: string[];
  role: string;
  problem: string[];
  solution: string[];
  features: {
    title: string;
    description: string;
  }[];
  process: {
    title: string;
    description: string;
  }[];
  techGroups: {
    label: string;
    items: string[];
  }[];
  results: string[];
  resultsNote?: string;
  links?: {
    live?: string;
    github?: string;
    githubLabel?: string;
  };
};

export const projectFilters: Array<"All" | ProjectFilter> = [
  "All",
  "Web Development",
  "AI / ML",
  "Applications",
  "Automation"
];

export const projects: Project[] = [
  {
    slug: "yoje",
    title: "Yoje — AI Yoga Instructor",
    shortTitle: "Yoje",
    category: "AI / ML",
    filters: ["AI / ML", "Applications"],
    featured: true,
    status: "Computer vision build",
    period: "Pose analysis",
    tagline:
      "A computer-vision yoga companion that reads body position from a camera and turns it into clear alignment feedback.",
    metaTitle: "Yoje — AI Yoga Instructor Case Study — Jai Dhingra",
    metaDescription:
      "How Yoje uses computer vision to detect yoga poses from a live camera feed, visualise body keypoints and give corrective posture feedback.",
    overview:
      "Yoje explores how a camera can become a useful practice partner. The system detects a yoga pose from a live feed, maps the body's keypoints and returns feedback intended to make alignment easier to understand without a teacher in the room.",
    cover: {
      variant: "yoje",
      image: "/images/projects/yoje-sample.webp",
      alt: "Sample yoga pose frame used in the Yoje computer vision project"
    },
    technologies: ["Python", "OpenCV", "MediaPipe", "Computer Vision"],
    role: "Computer vision, pose classification and interface",
    problem: [
      "At-home yoga videos can demonstrate a pose, but they cannot see the person following along. A camera-based tool has to understand body position, compare it with a target pose and communicate the difference without overwhelming the user.",
      "The challenge is not only detection accuracy. It is making the feedback timely, readable and useful during movement."
    ],
    solution: [
      "The application captures frames from a webcam and extracts pose landmarks using a computer vision pipeline. Those landmarks become the basis for a simple pose classification layer and an on-screen skeleton that makes the detected position visible.",
      "Instead of trying to coach every joint at once, the interface focuses on the alignment conditions that define the supported poses. The result is a working computer-vision foundation that can be extended with more poses and more detailed feedback."
    ],
    features: [
      {
        title: "Live pose detection",
        description:
          "Processes webcam frames and identifies body pose landmarks in real time."
      },
      {
        title: "Keypoint visualisation",
        description:
          "Draws a skeleton overlay so the user can see what the system is tracking."
      },
      {
        title: "Pose classification",
        description:
          "Uses joint positions and alignment rules to recognise supported poses, including Tree Pose and T Pose in the public build."
      },
      {
        title: "Alignment feedback",
        description:
          "Surfaces simple corrective cues when the detected pose moves away from the defined arrangement."
      }
    ],
    process: [
      {
        title: "Define a testable pose",
        description:
          "Translate the visual qualities of a pose into landmarks and geometric relationships the system can evaluate."
      },
      {
        title: "Build the vision pipeline",
        description:
          "Capture frames and extract body landmarks with OpenCV and MediaPipe, keeping the processing path simple enough for real-time use."
      },
      {
        title: "Classify and compare",
        description:
          "Use joint positions, angles and relative alignment to identify the pose and detect meaningful deviations."
      },
      {
        title: "Design the feedback",
        description:
          "Overlay the tracked body and pair the detection with short cues, keeping the practice view readable."
      }
    ],
    techGroups: [
      {
        label: "Vision",
        items: ["OpenCV", "MediaPipe", "Pose landmarks", "Frame processing"]
      },
      {
        label: "Logic",
        items: ["Python", "Pose classification", "Joint-angle rules"]
      },
      {
        label: "Experience",
        items: ["Live camera interface", "Skeleton overlay", "Corrective cues"]
      }
    ],
    results: [
      "Real-time pose detection from a webcam",
      "Visible body keypoints and a usable pose overlay",
      "Pose classification for supported yoga poses",
      "A working base for adding further poses and richer feedback"
    ],
    resultsNote:
      "The public build documents Tree Pose and T Pose classification. No clinical or long-term training outcomes are claimed.",
    links: {
      github: "https://github.com/jaidh01/Yoga-pose-detection",
      githubLabel: "View the pose detection source"
    }
  },
  {
    slug: "ai-medical-assistant",
    title: "Post-Discharge Medical AI Assistant",
    shortTitle: "Medical AI Assistant",
    category: "AI / ML",
    filters: ["AI / ML", "Applications", "Automation"],
    featured: true,
    status: "Multi-agent RAG prototype",
    period: "2025",
    tagline:
      "A citation-backed, multi-agent RAG prototype that helps patients make sense of post-discharge information.",
    metaTitle:
      "Post-Discharge Medical AI Assistant Case Study — Jai Dhingra",
    metaDescription:
      "A multi-agent RAG prototype for post-discharge questions, with patient report retrieval, nephrology citations and a web-search fallback.",
    overview:
      "A proof-of-concept application for post-discharge patient support. A receptionist agent retrieves the relevant dummy patient record and routes medical questions to a clinical agent that answers from nephrology references, with citations and a controlled web fallback.",
    cover: {
      variant: "medical",
      alt: "Interface study for the Post-Discharge Medical AI Assistant project"
    },
    technologies: [
      "Python",
      "LangGraph",
      "FastAPI",
      "FAISS",
      "Hugging Face",
      "Streamlit"
    ],
    role: "Agent architecture, retrieval pipeline, backend and interface",
    problem: [
      "Discharge instructions are dense at exactly the moment a patient or carer is least able to process them. Questions arrive later, away from the clinical team, and a general-purpose chatbot has no reliable context for the patient or the source material.",
      "The system needed a defined route for patient data, a retrieval layer that could cite its sources, and an explicit boundary around when to fall back or defer."
    ],
    solution: [
      "The prototype uses two LangGraph agents. A receptionist agent handles the initial interaction, looks up a demo patient report and decides when a question requires clinical retrieval. The clinical agent runs a RAG workflow over nephrology reference material using FAISS and sentence-transformer embeddings.",
      "Responses are designed to cite the retrieved material. Queries outside the available references can use a web-search tool, and the clinical agent is explicitly framed as an educational assistant rather than a substitute for medical advice."
    ],
    features: [
      {
        title: "Agent-based routing",
        description:
          "A receptionist agent manages intake and hands clinical questions to a specialised clinical agent."
      },
      {
        title: "Patient report retrieval",
        description:
          "Looks up structured demo discharge records by patient name, with error handling for missing or ambiguous results."
      },
      {
        title: "Citation-backed RAG",
        description:
          "Retrieves nephrology reference passages from a FAISS vector store and includes sources in responses."
      },
      {
        title: "Web-search fallback",
        description:
          "Handles questions that fall outside the local reference set while making the fallback visible."
      },
      {
        title: "Interaction logging",
        description:
          "Records agent handoffs, retrieval events and responses for review and debugging."
      },
      {
        title: "FastAPI + Streamlit",
        description:
          "Separates the back-end logic from the demo interface so the workflow can be tested through a real API."
      }
    ],
    process: [
      {
        title: "Model the conversation",
        description:
          "Define the roles, handoff boundary and tools needed for intake, patient lookup and clinical questions."
      },
      {
        title: "Build the retrieval layer",
        description:
          "Chunk and embed the nephrology references, then store and query them through FAISS."
      },
      {
        title: "Expose the workflow",
        description:
          "Wrap the agent graph in a FastAPI backend and connect a Streamlit interface for testing."
      },
      {
        title: "Add guardrails and logs",
        description:
          "Include citations, a medical disclaimer, fallback handling and timestamped interaction logs."
      }
    ],
    techGroups: [
      {
        label: "AI",
        items: ["LangGraph", "RAG", "Hugging Face embeddings", "FAISS"]
      },
      {
        label: "Backend",
        items: ["Python", "FastAPI", "SQLite / JSON", "Interaction logging"]
      },
      {
        label: "Interface",
        items: ["Streamlit", "Agent handoff", "Source citations"]
      }
    ],
    results: [
      "A functioning two-agent conversation flow",
      "Retrieval over nephrology references with source citations",
      "Structured lookup across 25+ dummy patient reports",
      "A web-search fallback for queries outside the local corpus",
      "FastAPI backend and Streamlit interface running as a proof of concept"
    ],
    resultsNote:
      "This is an educational proof of concept using dummy patient data. It has not been validated for clinical use, and no care outcomes are claimed.",
    links: {
      github: "https://github.com/jaidh01/multi-agent",
      githubLabel: "View the medical assistant source"
    }
  },
  {
    slug: "ai-call-assistant",
    title: "AI Call Assistant",
    shortTitle: "AI Call Assistant",
    category: "Applications",
    filters: ["AI / ML", "Applications", "Automation"],
    featured: true,
    status: "Voice AI prototype",
    period: "2025",
    tagline:
      "A real-time voice interface around a self-hosted language model, with speech input, spoken replies and a text fallback.",
    metaTitle: "AI Call Assistant Case Study — Jai Dhingra",
    metaDescription:
      "A real-time voice AI prototype built with FastAPI, Web Speech API and Phi-3 Mini on an Azure VM, including speech-to-text and spoken responses.",
    overview:
      "A voice-enabled assistant that turns browser speech into a model response and reads the answer back. It uses the Web Speech API for speech-to-text and text-to-speech, a FastAPI back end, and Phi-3 Mini running through Ollama on an Azure virtual machine.",
    cover: {
      variant: "call",
      alt: "Interface study for the AI Call Assistant voice project"
    },
    technologies: [
      "Python",
      "FastAPI",
      "Ollama",
      "Phi-3 Mini",
      "Web Speech API",
      "Azure VM"
    ],
    role: "Voice interface, back-end integration and deployment",
    problem: [
      "Text chat is efficient, but it is not the natural interface for every situation. Hands-free use and accessibility needs make spoken interaction a better fit for some workflows, and a voice assistant must handle the friction between speaking, transcription and response time.",
      "The project also needed a deployment path that kept the model under control rather than relying entirely on a hosted chat product."
    ],
    solution: [
      "The browser captures speech with the Web Speech API and sends the transcript to a FastAPI back end. The back end sends the prompt to a local Phi-3 Mini model served through Ollama, then returns the answer for display and optional speech synthesis.",
      "A standard text input remains available as a fallback. The prototype was deployed to an Azure B2ms virtual machine with an ngrok tunnel for demonstration, keeping the model and server environment in one controlled setup."
    ],
    features: [
      {
        title: "Speech-to-text input",
        description:
          "Captures a spoken prompt in the browser and converts it to text."
      },
      {
        title: "Spoken model responses",
        description:
          "Reads the assistant's answer aloud while keeping the written response visible."
      },
      {
        title: "Text fallback",
        description:
          "Lets the user continue the conversation by typing when voice is not practical."
      },
      {
        title: "Self-hosted model",
        description:
          "Runs Phi-3 Mini through Ollama on an Azure virtual machine rather than a third-party chat interface."
      },
      {
        title: "Responsive chat UI",
        description:
          "Provides a simple interface for the conversational flow across screen sizes."
      }
    ],
    process: [
      {
        title: "Connect voice to the browser",
        description:
          "Wire speech recognition and synthesis into a straightforward conversational interface."
      },
      {
        title: "Build the model bridge",
        description:
          "Create a FastAPI layer that sends prompts to the locally served Phi-3 model and returns the response."
      },
      {
        title: "Deploy the runtime",
        description:
          "Set up an Azure VM, load the model environment and expose a demonstration tunnel."
      },
      {
        title: "Test the full loop",
        description:
          "Check the speech-to-text, model response, text fallback and spoken output as one flow."
      }
    ],
    techGroups: [
      {
        label: "Interface",
        items: ["HTML", "CSS", "Web Speech API", "Responsive chat UI"]
      },
      {
        label: "Application",
        items: ["Python", "FastAPI", "REST flow", "Text fallback"]
      },
      {
        label: "Model & hosting",
        items: ["Ollama", "Phi-3 Mini", "Azure VM", "ngrok"]
      }
    ],
    results: [
      "A working end-to-end voice conversation loop",
      "Browser speech recognition with spoken responses",
      "A local model served through Ollama and accessed by the application",
      "Deployment on an Azure virtual machine with a demonstration tunnel",
      "A usable text fallback alongside the voice interface"
    ],
    resultsNote:
      "The live demonstration tunnel was temporary. No speech-accuracy or user-adoption metrics are claimed for this prototype.",
    links: {
      github: "https://github.com/jaidh01/AI-Call-Assistant",
      githubLabel: "View the call assistant source"
    }
  },
  {
    slug: "ai-dance-performance-analysis",
    title: "AI Dance Performance Analysis",
    shortTitle: "Dance Performance Analysis",
    category: "AI / ML",
    filters: ["AI / ML", "Applications"],
    featured: true,
    status: "Computer vision exploration",
    period: "Independent study",
    tagline:
      "An exploration of how pose extraction and sequence comparison can turn dance footage into structured movement feedback.",
    metaTitle:
      "AI Dance Performance Analysis Case Study — Jai Dhingra",
    metaDescription:
      "A computer vision exploration comparing dance movement through pose extraction, temporal alignment and performance feedback.",
    overview:
      "This project looks at a harder version of pose feedback: movement that changes over time. It explores extracting body poses from dance footage, comparing sequences against a reference and turning the differences into structured feedback.",
    cover: {
      variant: "dance",
      alt: "Motion study visual for the AI Dance Performance Analysis project"
    },
    technologies: [
      "Computer Vision",
      "Pose Extraction",
      "Sequence Comparison",
      "Movement Analysis"
    ],
    role: "Computer vision approach and feedback model",
    problem: [
      "Dance feedback is difficult to scale. Timing, body shape and movement quality are evaluated by experienced people, and a single score rarely helps a performer understand what to change.",
      "Unlike a held yoga pose, dance introduces tempo and transitions. The system has to handle movement across time rather than compare one static frame."
    ],
    solution: [
      "The approach extracts body keypoints from a performance video and organises them as a movement sequence. A reference performance is processed in the same way, then the two sequences are normalised and compared to identify alignment, timing and body-position differences.",
      "The output is designed as feedback rather than a ranking: sections of the performance are surfaced with the specific differences that created them, so the result can support practice instead of replacing a teacher."
    ],
    features: [
      {
        title: "Pose extraction",
        description:
          "Turns recorded movement into a sequence of body keypoints over time."
      },
      {
        title: "Movement comparison",
        description:
          "Compares a performance sequence with a reference sequence after normalising for position and scale."
      },
      {
        title: "Timing and alignment signals",
        description:
          "Explores where movements diverge in space or in timing."
      },
      {
        title: "Section-level feedback",
        description:
          "Groups observations into understandable moments rather than returning a single opaque number."
      }
    ],
    process: [
      {
        title: "Extract signals",
        description:
          "Process video frames into a clean sequence of body landmarks and confidence values."
      },
      {
        title: "Normalise the performer",
        description:
          "Reduce differences caused by frame size, camera position and performer scale."
      },
      {
        title: "Compare sequences",
        description:
          "Align the reference and performance timelines, then measure meaningful movement differences."
      },
      {
        title: "Design for feedback",
        description:
          "Present comparisons as practical observations, with the limitation of automated analysis made clear."
      }
    ],
    techGroups: [
      {
        label: "Vision",
        items: ["Pose extraction", "Body keypoints", "Video frame processing"]
      },
      {
        label: "Analysis",
        items: ["Sequence alignment", "Movement comparison", "Timing signals"]
      },
      {
        label: "Experience",
        items: ["Section-level review", "Visual feedback", "Reference comparison"]
      }
    ],
    results: [
      "A defined approach for extracting motion signals from dance footage",
      "A sequence-comparison method for reference and performance videos",
      "A feedback structure focused on specific moments instead of a single score"
    ],
    resultsNote:
      "This is an ongoing exploration rather than a validated dance-assessment product. No performance-accuracy or coaching-outcome metrics are claimed."
  },
  {
    slug: "portfolio-studio-site",
    title: "Jai Dhingra — Portfolio & Studio Site",
    shortTitle: "Portfolio & Studio Site",
    category: "Web Development",
    filters: ["Web Development", "Applications"],
    featured: false,
    status: "Web development build",
    period: "2026",
    tagline:
      "A fast, editorial portfolio and enquiry system built to present a development practice with clarity.",
    metaTitle: "Portfolio & Studio Website Case Study — Jai Dhingra",
    metaDescription:
      "A Next.js portfolio and studio website with structured project case studies, dedicated service pages, enquiry handling and a technical SEO foundation.",
    overview:
      "This site is also a working example of how I approach web development: clear content architecture, a distinctive but restrained visual system, structured case studies, a real contact workflow and search foundations built into the codebase.",
    cover: {
      variant: "portfolio",
      alt: "Preview composition of the Jai Dhingra portfolio website"
    },
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Resend", "Vercel-ready"],
    role: "Design, front-end development, content system and deployment setup",
    problem: [
      "A developer portfolio has to do several jobs at once: explain the practice, prove capability through work, remain easy to update and give a potential client a clear way to start a conversation. A static one-page resume format cannot carry that weight.",
      "The site also needed to be searchable and fast without turning every project description into a hard-coded page."
    ],
    solution: [
      "The site uses structured content for services, projects and insights, with dedicated pages generated from the same data. Each case study follows a consistent narrative from problem through to technical outcome, while remaining a distinct, indexable page.",
      "The front end is built with Next.js and a responsive design system, deliberately light on client-side JavaScript. The contact form posts to a server route with validation, spam protection and a real email-delivery path rather than a simulated success message."
    ],
    features: [
      {
        title: "Editorial design system",
        description:
          "A warm, typographic visual language with reusable layout, type and spacing decisions."
      },
      {
        title: "Dynamic case studies",
        description:
          "Project pages generated from structured data, with related work and consistent metadata."
      },
      {
        title: "Dedicated service pages",
        description:
          "Indexable pages for each development service, linked from the main services and footer navigation."
      },
      {
        title: "Working enquiry flow",
        description:
          "Validated contact form backed by a server route, email delivery configuration and spam controls."
      },
      {
        title: "Technical SEO foundation",
        description:
          "Canonical URLs, sitemap, robots.txt, structured data, social images and unique page metadata."
      },
      {
        title: "Maintainable content",
        description:
          "A simple structured content layer for adding projects, services and articles without rebuilding the page architecture."
      }
    ],
    process: [
      {
        title: "Structure before surfaces",
        description:
          "Map the site around the decisions a potential client needs to make: relevance, trust, evidence and contact."
      },
      {
        title: "Build the design system",
        description:
          "Define typography, colour, layout and interaction rules that can hold across the full site."
      },
      {
        title: "Create the content engine",
        description:
          "Model services, projects and insights as structured content so each gets an indexable page."
      },
      {
        title: "Finish the production details",
        description:
          "Add the contact workflow, metadata, analytics hooks, accessibility checks and deployment setup."
      }
    ],
    techGroups: [
      {
        label: "Front end",
        items: ["Next.js App Router", "React", "TypeScript", "Tailwind CSS"]
      },
      {
        label: "Content",
        items: ["Structured project data", "Service pages", "Insights", "Sitemap"]
      },
      {
        label: "Operations",
        items: ["Server route", "Resend email delivery", "Metadata", "Analytics hooks"]
      }
    ],
    results: [
      "A complete multi-page portfolio with indexable service and project routes",
      "Responsive navigation and layouts across desktop, tablet and mobile",
      "A structured content workflow for future case studies and articles",
      "A real contact delivery path with validation and spam controls",
      "A technical SEO foundation including sitemap, robots.txt and structured data"
    ]
  }
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export const filterSlug = (filter: "All" | ProjectFilter) =>
  filter === "All" ? "all" : filter.toLowerCase().replace(/\s+/g, "-").replace("/", "").replace("--", "-");

export function getProjectByFilterSlug(slug: string) {
  return projectFilters.find((filter) => filterSlug(filter) === slug);
}
