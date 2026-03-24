// src/data/projects.ts

export const projectsData = [
  {
    slug: "k-means-strategy",
    title: "Using Machine Learning to Define a 7-Year Product Roadmap.",
    tags: ["Machine Learning", "0-to-1", "Product Strategy"],
    metrics: [
      { value: "$120M+", label: "Revenue in 12 months" },
      { value: "58%", label: "Share of total revenue" },
      { value: "8", label: "Personas Validated" }
    ],
    context: "Ather Energy was at a critical crossroads. We had a flagship product that was universally adopted, but we realized customers were buying the exact same hardware for vastly different use cases. Before initiating expensive R&D for our next vehicle, we had to eliminate the ambiguity: Who exactly were we building for next?",
    executionItems: [
      { title: "Attribute Definition:", description: "Quantified user habits across multiple vectors, including ride frequency and charging behavior." },
      { title: "Algorithmic Clustering:", description: "Deployed a K-Means clustering algorithm to group users based on pure behavioral proximity, surfacing 8 core personas." },
      { title: "Qualitative Validation:", description: "Conducted targeted user interviews, matching algorithmic clusters to self-identified habits with a 95%+ accuracy rate." }
    ]
  },
  {
    slug: "genai-support-bot",
    title: "Deploying GenAI to Enable Hyperscaling for Customer Support.",
    tags: ["GenAI", "RAG Pipeline", "Scaling Operations"],
    metrics: [
      { value: "35%", label: "Reduction in Service Requests" },
      { value: "0%", label: "Drop in CSAT" },
      { value: "100%", label: "Policies Cached" }
    ],
    context: "As our owner community grew, our customer support load grew linearly. Scaling support meant exponentially increasing costs for executives, managers, and complex tools. This became a major barrier to the company's ability to scale quickly. We needed a self-service model that actually worked.",
    executionItems: [
      { title: "Policy Breakdown:", description: "Systematically broke down Ather's complex customer policies one at a time." },
      { title: "RAG Integration:", description: "Cached all policies into the bot's Retrieval-Augmented Generation (RAG) architecture to ensure highly accurate, context-aware responses." },
      { title: "Self-Service Deflection:", description: "Deployed the chatbot to solve customer queries before they ever reached human representatives, allowing the organization to grow without expanding headcount." }
    ]
  },
  {
    slug: "neighborhood-charging",
    title: "Market Sizing & 0-to-1 Building for Neighborhood Charging.",
    tags: ["Market Sizing", "0-to-1", "Hardware Strategy"],
    metrics: [
      { value: "$170M+", label: "TAM Identified" },
      { value: "100%", label: "Leadership Buy-In" },
      { value: "3-Way", label: "Win for Users, Residents & Ather" }
    ],
    context: "Urban apartment dwellers faced a major barrier to EV adoption: older buildings had no charging provisions. We needed a solution to electrify parking lots with slow, load-balanced charging to unlock a highly motivated potential customer base.",
    executionItems: [
      { title: "Extensive Market Research:", description: "Conducted deep secondary research sizing the market using data from India's Policy Think Tank (NITI Aayog), RedSeer, and PwC." },
      { title: "Business Plan Formulation:", description: "Built a comprehensive business plan outlining total addressable market, EV adoption rates, and load-balancing solutions." },
      { title: "Executive Pitch:", description: "Successfully convinced Ather Leadership to commit to a massive $170M market opportunity, securing brand visibility in metropolitan parking spaces." }
    ]
  },
  {
    slug: "grid-monetization",
    title: "Multi-Tiered Monetization Strategy for India's Largest Fast-Charging Network.",
    tags: ["Pricing Strategy", "Monetization", "Data Analytics"],
    metrics: [
      { value: "$3.6M", label: "Revenue in 12 months" },
      { value: ">$6M", label: "Projected Year 2 Revenue" },
      { value: "150+", label: "Cities with Infrastructure" }
    ],
    context: "Despite having the largest EV fast-charging network in India, charging was viewed as a free accessory and a massive cost center. To sustain and scale the business, we had to monetize the network without alienating a customer base that expected free lifetime charging.",
    executionItems: [
      { title: "Data-Driven Modeling:", description: "Built pricing strategies running simulations on usage patterns, combining energy dispensed with time occupied." },
      { title: "Qualitative Pivot:", description: "After internal pilot, conducted 1-on-1 user interviews to redesign the strategy around user empathy." },
      { title: "Tiered Rollout:", description: "Launched a surge-pricing model for high-demand chargers, which distributed demand, heavily influenced state/national government policies, and turned a cost center into a major revenue stream." }
    ]
  }
];