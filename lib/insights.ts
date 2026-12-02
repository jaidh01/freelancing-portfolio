export type InsightSection = {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
};

export type Insight = {
  slug: string;
  title: string;
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  date: string;
  displayDate: string;
  readingTime: string;
  topics: string[];
  relatedServices: string[];
  relatedProjects: string[];
  sections: InsightSection[];
};

export const insights: Insight[] = [
  {
    slug: "website-as-infrastructure",
    title: "A website is infrastructure, not a brochure",
    eyebrow: "Web development",
    metaTitle: "A Website Is Infrastructure, Not a Brochure — Jai Dhingra",
    metaDescription:
      "Why a business website should be planned as a working system for clarity, trust and enquiries — not as a one-off visual brochure.",
    excerpt:
      "The most useful websites are treated as working infrastructure: something that clarifies the offer, supports decisions and keeps earning attention after launch.",
    date: "2026-11-18",
    displayDate: "18 November 2026",
    readingTime: "5 min read",
    topics: ["Web development", "Strategy", "SEO"],
    relatedServices: ["website-design-development", "seo-digital-support"],
    relatedProjects: ["portfolio-studio-site"],
    sections: [
      {
        paragraphs: [
          "A brochure has one job: to be looked at. A website has to do several jobs under changing conditions. It needs to explain a business to someone who arrived from a search result, reassure someone who came from a recommendation, and make the next step feel obvious without a salesperson in the room.",
          "That is infrastructure work. The visual layer matters, but it only becomes useful when the structure underneath supports it."
        ]
      },
      {
        heading: "Start with the decision, not the page",
        paragraphs: [
          "Before deciding what belongs on the homepage, define the decision a visitor needs to make. Are they trying to understand whether your service is relevant? Are they comparing two approaches? Are they checking whether you are credible enough to contact?",
          "Once that decision is visible, the page hierarchy becomes easier. The headline has to orient. The supporting sections have to answer real questions in the order those questions appear. The call to action has to be the natural end of that sequence rather than a button added because every site has one."
        ]
      },
      {
        heading: "Design is a way of reducing effort",
        paragraphs: [
          "Good visual design does more than decorate. It reduces the effort required to understand a page. Typography establishes reading order. Spacing separates ideas. Contrast signals what matters. A layout that looks stylish but makes a visitor hunt for a phone number is not doing the job.",
          "On mobile, that becomes even more important. Mobile should not be a compressed desktop page. It is a different reading context with less patience, more interruption and a smaller window into the content."
        ]
      },
      {
        heading: "Build the invisible parts properly",
        paragraphs: [
          "A strong website also depends on the parts most visitors never see: clean URLs, semantic headings, image optimisation, accessible navigation, metadata, canonical URLs and a content structure search engines can understand.",
          "Those details are not a separate SEO phase bolted on at the end. They are part of the build. They determine how the site is discovered, shared, maintained and extended."
        ]
      },
      {
        heading: "A site should be able to change",
        paragraphs: [
          "The final test of website infrastructure is whether it can support the next version of the business. Can a new service page be added without breaking the layout? Can project case studies grow without becoming a pile of bespoke pages? Can the owner update a paragraph without opening a code editor?",
          "A brochure is finished when it is printed. A useful website is finished enough to launch and designed to keep evolving."
        ]
      }
    ]
  },
  {
    slug: "when-rag-is-the-right-fit",
    title: "When RAG is the right fit for a product",
    eyebrow: "AI & machine learning",
    metaTitle: "When RAG Is the Right Fit for a Product — Jai Dhingra",
    metaDescription:
      "A practical guide to retrieval-augmented generation: where RAG helps, where it adds complexity, and what to evaluate before building.",
    excerpt:
      "RAG is useful when answers need to stay grounded in a defined body of knowledge. It is not a universal fix for a model that feels unreliable.",
    date: "2026-10-27",
    displayDate: "27 October 2026",
    readingTime: "6 min read",
    topics: ["AI", "RAG", "Product"],
    relatedServices: ["ai-machine-learning", "custom-software-development"],
    relatedProjects: ["ai-medical-assistant"],
    sections: [
      {
        paragraphs: [
          "Retrieval-augmented generation has become a familiar pattern: retrieve relevant material, add it to the prompt and ask a language model to answer using that context. The appeal is easy to understand. Instead of relying on what a model learned during training, the product can point it toward current, specific information.",
          "But RAG is not a switch that makes an AI application correct. It is a pipeline with several places where quality can fail, and it only makes sense when the problem fits."
        ]
      },
      {
        heading: "Good signals for RAG",
        paragraphs: [
          "RAG is worth considering when the answer should be grounded in a defined set of documents, policies, product details or support material. It becomes more compelling when that source material changes often enough that fine-tuning or a static prompt would quickly become stale.",
          "It is also a useful fit when citations matter. If a user needs to verify where a claim came from, retrieval gives the product a way to show its working instead of asking for blind trust."
        ]
      },
      {
        heading: "Signals that you might not need it",
        list: [
          "The task is deterministic and can be solved with clear business rules.",
          "The source material is small enough to provide directly in context.",
          "The real problem is the interface, not the model's knowledge.",
          "No one can define what a good answer looks like, so it cannot be evaluated.",
          "The workflow needs a guaranteed answer more than a generated one."
        ],
        paragraphs: [
          "A simpler solution is often better. The goal is not to use retrieval; it is to make the product reliable."
        ]
      },
      {
        heading: "The pipeline is only one part of the product",
        paragraphs: [
          "A working prototype needs more than a vector database. Document ingestion has to handle messy PDFs, tables and duplicates. Chunking affects what can be retrieved. The search step has to return useful context. The prompt has to instruct the model to acknowledge gaps rather than invent an answer.",
          "Then there is the interface: how does a person ask a question, see the sources, recover from a bad answer and know when to speak to a human? Those product details matter as much as the model choice."
        ]
      },
      {
        heading: "Evaluate before scaling",
        paragraphs: [
          "A serious RAG build needs a small evaluation set: real questions, expected source material and a clear definition of what a good response looks like. Without that, improvements are guesses.",
          "In my own medical assistant prototype, I used dummy patient data and a clinical disclaimer. That boundary was part of the design, not an afterthought. The system could demonstrate retrieval and agent routing while making clear that it was not a clinical tool.",
          "That is the standard I would apply to any AI build: make the capability visible, make the limitation visible, and only then decide what it is safe to promise."
        ]
      }
    ]
  },
  {
    slug: "scope-smallest-useful-version",
    title: "How to scope the smallest useful version of a custom app",
    eyebrow: "Product development",
    metaTitle:
      "Scoping the Smallest Useful Custom App — Jai Dhingra",
    metaDescription:
      "A practical approach to defining a custom software MVP around one meaningful workflow, clear constraints and a testable outcome.",
    excerpt:
      "An MVP is not a smaller pile of features. It is the narrowest version of the product that can create a real outcome and teach you something.",
    date: "2026-10-09",
    displayDate: "9 October 2026",
    readingTime: "5 min read",
    topics: ["Product", "Software", "MVP"],
    relatedServices: ["custom-software-development", "web-applications-dashboards"],
    relatedProjects: ["ai-medical-assistant", "portfolio-studio-site"],
    sections: [
      {
        paragraphs: [
          "The phrase minimum viable product often leads to an argument about which features to cut. That framing gets the job backwards. The useful question is not what can we remove, but what workflow has to work end-to-end for the product to matter?",
          "If that question is answered clearly, the scope becomes smaller and more coherent."
        ]
      },
      {
        heading: "Name one outcome",
        paragraphs: [
          "A useful MVP has one central outcome. A customer can submit a complete request and the operations team can resolve it. A user can upload a document, get a grounded answer and see the source. A manager can see the status of every active project without asking for a spreadsheet.",
          "The outcome should be specific enough that you can demonstrate it in a short walkthrough. If the demo requires explaining six separate value propositions, the scope is still too diffuse."
        ]
      },
      {
        heading: "Separate the workflow from the wishlist",
        paragraphs: [
          "During discovery, every stakeholder has a feature that feels essential. Some of those features are part of the core workflow. Others are ways the product could be more convenient, more configurable or more impressive later.",
          "I keep both lists, but only one enters the first build. The second list becomes a record of intentional decisions, not a hidden backlog that makes the first release feel incomplete."
        ]
      },
      {
        heading: "Design the failure path",
        paragraphs: [
          "Many MVPs are scoped around the happy path: the form is submitted correctly, the data is clean, the integration responds. Real usage introduces empty states, duplicate records, bad input and third-party outages.",
          "You do not need to solve every edge case at once. You do need to know what happens when the core workflow fails, how the user is informed and how the data can be recovered. That is often the difference between a demo and something a team can rely on."
        ]
      },
      {
        heading: "Ship a real thing",
        paragraphs: [
          "An MVP should use real data, run in a real environment and be tested by the person who will actually use it. A prototype that only works on prepared sample content can still be useful, but it is not the same milestone.",
          "The first release should create a feedback loop. You learn what people do, what they avoid and where the product needs to be stronger. Everything after that becomes easier to prioritise because the conversation is grounded in behaviour rather than speculation."
        ]
      }
    ]
  }
];

export function getInsight(slug: string) {
  return insights.find((insight) => insight.slug === slug);
}
