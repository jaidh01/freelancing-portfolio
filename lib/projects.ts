export type ProjectFilter =
  | "Web Development"
  | "Custom Software"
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
    variant: "yoje" | "algo" | "call" | "dance" | "portfolio";
    alt: string;
    image?: string;
  };
  technologies: string[];
  coreLabel?: string;
  techSection?: {
    eyebrow: string;
    heading: string;
    accent: string;
    description?: string;
  };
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
  "Custom Software",
  "AI / ML",
  "Applications",
  "Automation"
];

export const projects: Project[] = [
  {
    slug: "yoje",
    title: "Yoje — Yoga Pose Detection Software",
    shortTitle: "Yoje",
    category: "Custom Software",
    filters: ["Custom Software", "AI / ML", "Applications"],
    featured: true,
    status: "Independent build",
    period: "Pose analysis",
    tagline:
      "Custom software for yoga pose detection that uses a camera to recognise body position and offer corrective alignment feedback.",
    metaTitle: "Yoje — Yoga Pose Detection Software Case Study — Jai Dhingra",
    metaDescription:
      "A custom software project using computer vision to detect yoga poses from a camera, visualise body keypoints and give corrective posture feedback.",
    overview:
      "Yoje is custom software for yoga pose detection. It uses a camera feed to map body keypoints, identify supported poses and return feedback intended to make alignment easier to understand without a teacher in the room.",
    cover: {
      variant: "yoje",
      image: "/images/projects/yoje-sample.webp",
      alt: "Sample yoga pose frame used in the Yoje computer vision project"
    },
    technologies: ["Python", "OpenCV", "MediaPipe", "Computer Vision"],
    role: "Custom software development, computer vision and interface",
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
  },
  {
    slug: "algo-trienetra",
    title: "Algo Trienetra — Algo Trading Platform",
    shortTitle: "Algo Trienetra",
    category: "Custom Software",
    filters: ["Custom Software", "Applications", "Automation"],
    featured: true,
    status: "Under testing · Pre-launch",
    period: "2026",
    tagline:
      "A custom algo-trading platform for Nifty 50, Sensex and ETH (Ethereum), currently under testing before launch.",
    metaTitle: "Algo Trienetra — Algo Trading Platform Case Study — Jai Dhingra",
    metaDescription:
      "Algo Trienetra is a custom algo-trading platform for Nifty 50, Sensex and ETH (Ethereum), currently under testing ahead of launch.",
    overview:
      "Algo Trienetra is a custom software project for algorithmic trading across Nifty 50, Sensex and ETH (Ethereum). The platform is currently under testing before launch. This page documents the project scope and stage, not live trading performance.",
    cover: {
      variant: "algo",
      alt: "Pre-launch interface study for the Algo Trienetra trading platform"
    },
    technologies: ["Nifty 50", "Sensex", "ETH (Ethereum)"],
    coreLabel: "Markets",
    role: "Custom software development and pre-launch testing",
    problem: [
      "Trading across Indian indices and crypto often means moving between separate tools, charts and workflows. Algo Trienetra is being built as one custom platform for algorithmic trading across Nifty 50, Sensex and ETH (Ethereum).",
      "The platform is still under testing. The priority is to validate the build before launch rather than present it as a finished trading product."
    ],
    solution: [
      "The project is a custom software build focused on three markets: Nifty 50, Sensex and ETH (Ethereum). The current version is being tested before release; implementation details and launch scope will only be documented once they are verified.",
      "No live account, performance history or trading results are presented on this site. The case study is intentionally limited to the platform's scope and its current pre-launch status."
    ],
    features: [
      {
        title: "Nifty 50",
        description:
          "The platform is being built to support trading workflows for the Nifty 50 index."
      },
      {
        title: "Sensex",
        description:
          "Trading workflows for the Sensex are part of the current build and test scope."
      },
      {
        title: "ETH (Ethereum)",
        description:
          "The platform extends beyond Indian indices to ETH (Ethereum)."
      },
      {
        title: "Pre-launch testing",
        description:
          "The platform is currently under testing before launch. Live trading is not being claimed."
      }
    ],
    process: [
      {
        title: "Define the market scope",
        description:
          "Set the three target markets: Nifty 50, Sensex and ETH (Ethereum)."
      },
      {
        title: "Build the platform",
        description:
          "Develop the custom software around the trading workflows required for those markets."
      },
      {
        title: "Test before launch",
        description:
          "The current phase is testing. The platform has not been released as a live product."
      },
      {
        title: "Prepare for release",
        description:
          "Launch decisions, final scope and public documentation will follow only after testing is complete."
      }
    ],
    techSection: {
      eyebrow: "05 / Scope & stage",
      heading: "Markets",
      accent: "and status.",
      description:
        "The project is documented by what it covers today and where it stands, not by a technology stack or performance claims that are not public."
    },
    techGroups: [
      {
        label: "Markets",
        items: ["Nifty 50", "Sensex", "ETH (Ethereum)"]
      },
      {
        label: "Platform",
        items: ["Custom software", "Algo trading", "Trading workflows"]
      },
      {
        label: "Stage",
        items: ["Under testing", "Pre-launch", "Not yet live"]
      }
    ],
    results: [
      "A custom trading platform covering Nifty 50, Sensex and ETH (Ethereum)",
      "Currently under testing before launch",
      "No live performance, returns or trading outcomes claimed"
    ],
    resultsNote:
      "Algo Trienetra has not launched. This page does not claim live trading results, financial returns, uptime or execution quality."
  },
  {
    slug: "ai-call-assistant",
    title: "AI Call Assistant",
    shortTitle: "AI Call Assistant",
    category: "Applications",
    filters: ["AI / ML", "Applications", "Automation"],
    featured: true,
    status: "Independent build",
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
  },
  {
    slug: "ai-dance-performance-analysis",
    title: "AI Dance Performance Analysis",
    shortTitle: "AI Dance Performance Analysis",
    category: "AI / ML",
    filters: ["AI / ML", "Applications"],
    featured: true,
    status: "Computer vision exploration",
    period: "Independent study",
    tagline:
      "A video-analysis project that compares dance performances using pose extraction, movement analysis and timing-related signals.",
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

export const homeSelectedProjects = ["yoje", "ai-dance-performance-analysis", "algo-trienetra"]
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is Project => Boolean(project));

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export const filterSlug = (filter: "All" | ProjectFilter) =>
  filter === "All" ? "all" : filter.toLowerCase().replace(/\s+/g, "-").replace("/", "").replace("--", "-");

export function getProjectByFilterSlug(slug: string) {
  return projectFilters.find((filter) => filterSlug(filter) === slug);
}
