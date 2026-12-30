/**
 * Featured project case studies.
 * Source of truth: the author's original project documents (Zia concept summary,
 * Zia design mockup + walkthrough, Quantum-Inspired Enterprise AI summary and the
 * Meta Ads strategy report). Nothing here is a measured result.
 */

/** How a statement should be read. Rendered as a visible label. */
export type Label = "completed" | "research" | "proposed" | "hypothesis" | "illustrative";

export type PhaseId = "conceive" | "plan" | "develop" | "qualify" | "launch" | "deliver" | "retire";

export type VisualId =
  | "zia-positioning"
  | "zia-prioritization"
  | "zia-gallery"
  | "zia-journey"
  | "qi-compare"
  | "qi-principles"
  | "qi-nine-layers"
  | "qi-journey"
  | "meta-roles"
  | "meta-modes"
  | "meta-budget"
  | "meta-loop"
  | "meta-boundary"
  | "meta-dashboard"
  | "meta-roadmap";

export type InfoCard = { title: string; body?: string; points?: string[]; kicker?: string };
export type Detail = { title: string; body?: string; points?: string[] };

export type Block = {
  id: string;
  title: string;
  label?: Label;
  lead?: string;
  quote?: string;
  chips?: string[];
  stats?: { value: string; label: string }[];
  cards?: InfoCard[];
  cardCols?: 2 | 3 | 4;
  list?: string[];
  ordered?: boolean;
  metrics?: string[];
  visual?: VisualId;
  details?: Detail[];
  source?: string;
  note?: string;
};

export type Phase = {
  id: Exclude<PhaseId, "retire">;
  /** done = activity I actually carried out; proposed = future / recommended only. */
  status: "done" | "proposed";
  statusLabel: string;
  summary: string;
  blocks: Block[];
};

export type Project = {
  slug: "zia" | "quantum-enterprise-ai" | "meta-ads";
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  category: string;
  date: string;
  dateTime: string;
  domain: string;
  role: string;
  tags: string[];
  notice: {
    title: string;
    body: string;
    timeline?: { date: string; label: string; mine?: boolean }[];
  };
  overview: string;
  phases: Phase[];
  contribution: string;
  contributionPoints: string[];
  learning: string;
};

export const lifecycle: { id: PhaseId; name: string }[] = [
  { id: "conceive", name: "Conceive" },
  { id: "plan", name: "Plan" },
  { id: "develop", name: "Develop" },
  { id: "qualify", name: "Qualify" },
  { id: "launch", name: "Launch" },
  { id: "deliver", name: "Deliver" },
  { id: "retire", name: "Retire" },
];

export const labelInfo: Record<Label, { text: string; meaning: string }> = {
  completed: {
    text: "Completed work",
    meaning: "Work I actually carried out: research, concept definition, design.",
  },
  research: {
    text: "Research-backed",
    meaning: "Existing techniques or facts supported by documented public sources.",
  },
  proposed: {
    text: "Proposed",
    meaning: "Potential features, architectures, MVPs, experiments or rollout plans.",
  },
  hypothesis: {
    text: "Hypothesis",
    meaning: "Potential benefits or technical assumptions that still need validation.",
  },
  illustrative: {
    text: "Illustrative",
    meaning: "Sample or simulated values used only to explain an idea.",
  },
};

export const projects: Project[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "zia",
    index: "01",
    title: "Zia",
    subtitle: "AI-Powered Business Operations Assistant",
    summary:
      "A standalone mobile AI assistant concept that brings business information, insights and custom agents from across the Zoho ecosystem into one conversational experience.",
    category: "Independent Product Concept & UX/UI Design",
    date: "July 2025",
    dateTime: "2025-07",
    domain: "Enterprise SaaS · Artificial Intelligence · Conversational AI",
    role: "Product Concept Development, Competitive Research, Feature Definition, UX/UI Design",
    tags: ["Conversational AI", "Mobile UX/UI", "AI Agents", "Enterprise SaaS", "MVP Definition"],
    notice: {
      title: "Historical context",
      body: "I conceptualized this mobile assistant independently in July 2025, inspired by a public CNBC-TV18 interview in which Zoho CEO Mani Vembu noted that Zia had no standalone mobile app and was mainly available inside individual Zoho applications. Zoho later launched Zia Chat in September 2026. My concept predates that launch, but I have never worked for or collaborated with Zoho, and I make no claim that my concept influenced its product.",
      timeline: [
        { date: "July 2025", label: "My independent Zia mobile app concept", mine: true },
        { date: "September 2026", label: "Zoho launches Zia Chat, its own product" },
      ],
    },
    overview:
      "Zia explores how a business user could reach AI assistance for CRM, finance, communication and operations from one mobile app instead of inside each application separately. I took the idea from opportunity framing and competitive research to feature definition, a proposed MVP scope and an original mobile UI/UX prototype.",
    phases: [
      {
        id: "conceive",
        status: "done",
        statusLabel: "Completed",
        summary: "Framing the problem, the opportunity and the people it serves.",
        blocks: [
          {
            id: "problem",
            title: "Problem & opportunity",
            label: "completed",
            lead: "Business users move between many applications to manage CRM, finance, communication and operations. When AI assistance lives inside each app separately, the experience becomes fragmented.",
            cards: [
              {
                kicker: "Context",
                title: "Many business apps",
                body: "CRM, mail, finance and project tools each hold part of the picture.",
              },
              {
                kicker: "Problem",
                title: "Fragmented AI access",
                body: "Assistance is reached app by app rather than across the business.",
              },
              {
                kicker: "Opportunity",
                title: "One central assistant",
                body: "A mobile AI assistant that connects applications across the Zoho ecosystem.",
              },
            ],
            cardCols: 3,
            details: [
              {
                title: "Where the idea came from",
                body: "In a CNBC-TV18 interview, Zoho CEO Mani Vembu mentioned that Zia did not have a standalone mobile app and was mainly available across individual apps. That observation framed the opportunity: a dedicated mobile experience acting as a centralized AI assistant for business applications.",
              },
            ],
          },
          {
            id: "vision",
            title: "Product vision",
            quote: "One AI assistant. One connected business ecosystem.",
            lead: "A standalone mobile AI assistant that makes business information, insights and operational assistance accessible through one unified conversational experience.",
          },
          {
            id: "users",
            title: "Target users",
            chips: [
              "Business owners",
              "Entrepreneurs",
              "Sales managers",
              "Operations managers",
              "Zoho business application users",
            ],
          },
          {
            id: "positioning",
            title: "Competitive positioning",
            label: "completed",
            lead: "I compared the concept with leading AI assistants to clarify where an assistant built for a business ecosystem could stand apart.",
            visual: "zia-positioning",
            note: "The differentiation is a positioning hypothesis from my desk research, not a validated market finding.",
          },
        ],
      },
      {
        id: "plan",
        status: "done",
        statusLabel: "Defined",
        summary: "Turning the opportunity into a solution, a feature set and a focused MVP.",
        blocks: [
          {
            id: "solution",
            title: "Proposed solution",
            label: "proposed",
            lead: "A centralized mobile AI application that integrates Zoho applications and provides business-specific assistance through conversational AI and customizable agents.",
          },
          {
            id: "features",
            title: "Key features",
            label: "proposed",
            cardCols: 3,
            cards: [
              {
                kicker: "01",
                title: "Zoho app integrations",
                points: [
                  "Connect apps such as Zoho CRM, Mail, Books and Projects",
                  "Retrieve relevant business information",
                  "Provide contextual insights, reminders and actions",
                ],
              },
              {
                kicker: "02",
                title: "Zia Agents",
                points: [
                  "Dedicated agent management dashboard",
                  "Create and configure custom agents",
                  "Associate agents with relevant Zoho apps",
                  "Set read, write and execution permissions",
                  "Explore customized business workflows",
                ],
              },
              {
                kicker: "03",
                title: "Conversational AI",
                points: [
                  "Voice and chat-based interaction",
                  "Ask business questions and retrieve information",
                  "Request reports and insights",
                  "Set reminders and initiate supported tasks",
                ],
              },
            ],
          },
          {
            id: "mvp",
            title: "Feature prioritization & MVP scope",
            label: "proposed",
            lead: "Conversational interaction, selected app integrations and basic agent management come first. Advanced automation stays outside the initial MVP.",
            visual: "zia-prioritization",
          },
        ],
      },
      {
        id: "develop",
        status: "done",
        statusLabel: "Prototype designed",
        summary: "An original mobile UI/UX prototype exploring the core flows.",
        blocks: [
          {
            id: "prototype",
            title: "Original UI/UX prototype",
            label: "completed",
            lead: "Eight screens from my original mobile prototype. Select a screen to explore it.",
            visual: "zia-gallery",
            note: "Numbers in the prototype, such as 12 total and 8 active agents, are sample demonstration data, not product usage or adoption metrics.",
          },
          {
            id: "experience",
            title: "Product experience",
            label: "completed",
            lead: "How a business user could move through the designed experience, from first launch to managing agents.",
            visual: "zia-journey",
          },
        ],
      },
      {
        id: "qualify",
        status: "proposed",
        statusLabel: "Proposed validation",
        summary:
          "How the concept could be validated next. None of these activities has been carried out.",
        blocks: [
          {
            id: "validation",
            title: "Proposed validation",
            label: "proposed",
            cardCols: 4,
            cards: [
              {
                kicker: "Concept",
                title: "Comprehension",
                body: "Do users understand the unified assistant concept?",
              },
              {
                kicker: "Usability",
                title: "Mobile flows",
                body: "Can users complete the core interaction flows on mobile?",
              },
              {
                kicker: "Value",
                title: "Integrations",
                body: "How useful are the selected application integrations?",
              },
              {
                kicker: "Quality",
                title: "AI responses",
                body: "Are contextual AI responses relevant and accurate?",
              },
            ],
          },
          {
            id: "metrics",
            title: "Proposed success metrics",
            label: "proposed",
            metrics: [
              "Task completion rate",
              "Response relevance",
              "AI task success rate",
              "Time to retrieve business information",
              "User satisfaction",
            ],
          },
          {
            id: "value",
            title: "Expected business value",
            label: "hypothesis",
            cardCols: 4,
            cards: [
              { title: "More centralized AI assistance" },
              { title: "Easier access to business information" },
              { title: "Less friction across business apps" },
              { title: "Potential gains in operational productivity" },
            ],
            note: "These are expected benefits only. None of them has been measured.",
          },
        ],
      },
    ],
    contribution:
      "I independently identified the product opportunity, developed the product concept, explored competitive positioning, defined the proposed features and designed the mobile UI/UX prototype.",
    contributionPoints: [
      "Identified the opportunity",
      "Developed the concept",
      "Explored competitive positioning",
      "Defined proposed features",
      "Designed the mobile UI/UX prototype",
    ],
    learning:
      "This project helped me explore how AI could become a more accessible and integrated layer within an enterprise software ecosystem.",
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "quantum-enterprise-ai",
    index: "02",
    title: "Quantum-Inspired Enterprise AI",
    subtitle: "Reasoning, verification & decision architecture",
    summary:
      "An independent research concept for an enterprise AI architecture that explores multiple reasoning paths, connects business knowledge and verifies evidence before it responds.",
    category: "Independent Research & Product Concept",
    date: "June 2026",
    dateTime: "2026-06",
    domain: "Enterprise AI · LLMs · Multi-Agent Systems · Quantum-Inspired Computing",
    role: "Product Research, Product Strategy, Architecture Exploration, MVP Definition, Evaluation Planning",
    tags: ["Enterprise AI", "LLMs", "Multi-Agent Systems", "Knowledge Graphs", "Quantum-Inspired"],
    notice: {
      title: "Scope",
      body: "This is an independent, platform-agnostic enterprise AI concept. I originally used Zoho Zia as an illustrative example while exploring the architecture, but the project is not a Zoho product and is not tied to any company or platform. The proposal runs on classical computing infrastructure and does not require quantum computers.",
    },
    overview:
      "Enterprise teams need AI answers they can trust. This concept explores an architecture that pairs existing LLMs with quantum-inspired reasoning, specialized agents, connected knowledge, contextual memory and evidence verification, and it defines how an MVP could be evaluated.",
    phases: [
      {
        id: "conceive",
        status: "done",
        statusLabel: "Researched",
        summary: "Why enterprise AI needs more than the most probable answer.",
        blocks: [
          {
            id: "problem",
            title: "Problem statement",
            label: "completed",
            lead: "Traditional LLM-based assistants can generate useful responses, but enterprise decisions demand accuracy, evidence and explainability. Current assistants may struggle with:",
            cardCols: 3,
            cards: [
              { title: "Unsupported or inaccurate answers" },
              { title: "Limited evidence verification" },
              { title: "Complex enterprise decisions" },
              { title: "Fragmented business knowledge" },
              { title: "Incomplete historical context" },
              { title: "Limited explainability" },
            ],
            details: [
              {
                title: "Why this matters for enterprises",
                body: "Enterprise customers increasingly expect accurate decision support, evidence-backed recommendations, explainable reasoning, cross-application intelligence and reliable business insights. A single, most probable answer is often not enough.",
              },
            ],
          },
          {
            id: "opportunity",
            title: "Product opportunity",
            lead: "Explore an enterprise AI architecture that evaluates multiple reasoning possibilities, connects relevant knowledge and verifies evidence before generating a response.",
            visual: "qi-compare",
          },
          {
            id: "vision",
            title: "Product vision",
            quote: "Rethinking how enterprise AI reasons, verifies and makes decisions.",
          },
          {
            id: "hypothesis",
            title: "Core hypothesis",
            label: "hypothesis",
            lead: "Architectural improvements in reasoning, verification, contextual retrieval and optimization may provide a useful complement to existing LLM capabilities.",
            note: "This is a product hypothesis, not a proven improvement.",
          },
        ],
      },
      {
        id: "plan",
        status: "done",
        statusLabel: "Defined",
        summary: "The proposed solution, its guiding principles, features and MVP.",
        blocks: [
          {
            id: "solution",
            title: "Proposed solution",
            label: "proposed",
            lead: "A modular enterprise AI architecture combining traditional LLMs with quantum-inspired reasoning, specialized agents, enterprise knowledge integration, contextual memory and evidence verification.",
          },
          {
            id: "principles",
            title: "Three quantum-inspired principles",
            label: "proposed",
            lead: "Computational analogies borrowed from quantum concepts. They describe software behaviour, not physical quantum processes.",
            visual: "qi-principles",
          },
          {
            id: "features",
            title: "Key product features",
            label: "proposed",
            cardCols: 4,
            cards: [
              {
                kicker: "01",
                title: "Multiple reasoning paths",
                body: "Consider several explanations before concluding.",
              },
              {
                kicker: "02",
                title: "Specialized multi-agent analysis",
                body: "Dedicated agents investigate each hypothesis.",
              },
              {
                kicker: "03",
                title: "Enterprise knowledge graph",
                body: "Connect business entities and relationships.",
              },
              {
                kicker: "04",
                title: "Contextual memory retrieval",
                body: "Bring in relevant historical and contextual knowledge.",
              },
              {
                kicker: "05",
                title: "Evidence verification",
                body: "Test competing explanations against evidence.",
              },
              {
                kicker: "06",
                title: "Reasoning optimization",
                body: "Prioritize explanations and recommendations.",
              },
              {
                kicker: "07",
                title: "AI-assisted planning",
                body: "Turn insights into structured action plans.",
              },
              {
                kicker: "08",
                title: "Natural language communication",
                body: "Explain structured insights clearly.",
              },
            ],
          },
          {
            id: "mvp",
            title: "MVP scope: Evidence-Supported Enterprise AI Assistant",
            label: "proposed",
            lead: "A proposed first version focused on producing evidence-supported answers.",
            ordered: true,
            list: [
              "Accept enterprise-related questions",
              "Retrieve information from selected business data sources",
              "Generate multiple explanations",
              "Evaluate supporting evidence",
              "Compare competing explanations",
              "Produce a structured answer with supporting sources",
              "Identify when evidence is insufficient",
            ],
          },
          {
            id: "metrics",
            title: "Proposed evaluation metrics",
            label: "proposed",
            metrics: [
              "Answer correctness",
              "Evidence precision",
              "Evidence coverage",
              "Unsupported answer rate",
              "Response latency",
              "Cost per successful answer",
            ],
          },
        ],
      },
      {
        id: "develop",
        status: "done",
        statusLabel: "Architecture explored",
        summary:
          "The original nine-layer architecture and how a question flows through it. Explored as research; not implemented.",
        blocks: [
          {
            id: "architecture",
            title: "Original nine-layer architecture",
            label: "proposed",
            lead: "The core of the concept. Select a layer to see its role and an illustrative example.",
            visual: "qi-nine-layers",
          },
          {
            id: "journey",
            title: "AI reasoning journey",
            label: "proposed",
            lead: "The complete workflow, from a user’s question to the final response.",
            visual: "qi-journey",
          },
          {
            id: "feasibility",
            title: "Technical feasibility",
            label: "research",
            lead: "The candidate building blocks are established techniques. They are candidates for implementation, not completed implementations.",
            cardCols: 2,
            cards: [
              {
                kicker: "AI foundation",
                title: "Reasoning & knowledge",
                points: [
                  "Existing LLMs",
                  "Retrieval-Augmented Generation (RAG)",
                  "Multi-agent systems",
                  "Knowledge graphs",
                ],
              },
              {
                kicker: "Optimization candidates",
                title: "Prioritization & decisions",
                points: [
                  "Simulated annealing",
                  "Quantum-inspired annealing",
                  "Bayesian optimization",
                  "Constraint solvers",
                ],
              },
            ],
            note: "The proposal uses classical computing infrastructure. It does not require quantum computers.",
          },
        ],
      },
      {
        id: "qualify",
        status: "proposed",
        statusLabel: "Proposed validation",
        summary:
          "Experiments that would test the hypothesis. None of these has been run, and no performance has been measured.",
        blocks: [
          {
            id: "experiments",
            title: "Proposed experiments",
            label: "proposed",
            cardCols: 2,
            cards: [
              {
                kicker: "Experiment 01",
                title: "Single path vs. multiple reasoning paths",
                body: "Compare answers produced from one reasoning path against answers that weigh several.",
              },
              {
                kicker: "Experiment 02",
                title: "With vs. without evidence verification",
                body: "Measure how verification changes correctness and unsupported answers.",
              },
              {
                kicker: "Experiment 03",
                title: "Retrieval across connected sources",
                body: "Evaluate enterprise information retrieval across connected business sources.",
              },
              {
                kicker: "Experiment 04",
                title: "Optimization vs. conventional baselines",
                body: "Compare candidate optimization approaches against conventional baselines.",
              },
            ],
          },
          {
            id: "risks",
            title: "Risks & challenges",
            cardCols: 3,
            cards: [
              { title: "Incorrect evidence retrieval" },
              { title: "Hallucinations" },
              { title: "Conflicting agent outputs" },
              { title: "Increased infrastructure costs" },
              { title: "Additional response latency" },
              { title: "Architectural complexity" },
            ],
            details: [
              {
                title: "Known limitations",
                body: "This approach does not create AGI. It adds system complexity, engineering effort and inference cost, and it depends on strong knowledge-graph infrastructure and reliable evaluation mechanisms. My research argues these challenges are smaller than building a new foundation model from scratch. That is my assessment, not a tested finding.",
              },
            ],
          },
          {
            id: "value",
            title: "Expected business value",
            label: "hypothesis",
            lead: "If experimentally validated, the concept could potentially support:",
            cardCols: 4,
            cards: [
              { title: "More evidence-supported responses" },
              { title: "Better contextual understanding" },
              { title: "Improved explainability" },
              { title: "More useful enterprise decision support" },
            ],
            note: "These benefits are hypotheses that require experimental validation.",
          },
        ],
      },
    ],
    contribution:
      "I developed the independent research concept, explored the nine-layer architecture, defined potential MVP features, identified candidate technologies and proposed measurable evaluation criteria.",
    contributionPoints: [
      "Developed the research concept",
      "Explored the nine-layer architecture",
      "Defined potential MVP features",
      "Identified candidate technologies",
      "Proposed evaluation criteria",
    ],
    learning:
      "This project helped me explore how advanced technology concepts can be translated into an understandable enterprise product opportunity with a structured MVP and evaluation strategy.",
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "meta-ads",
    index: "03",
    title: "Quantum-Inspired Computing for Meta Ads",
    subtitle: "Hybrid AI + QIC optimization for cross-campaign budgets",
    summary:
      "Independent strategic research exploring whether quantum-inspired optimization, running on classical hardware, could complement AI prediction for cross-campaign budget allocation and pacing.",
    category: "Independent Strategic Research & Product Concept",
    date: "July 2026",
    dateTime: "2026-07",
    domain: "Digital Advertising · AI Optimization · Quantum-Inspired Computing",
    role: "Business Analysis, Strategic Research, Product Concept Development, MVP Planning, Evaluation Strategy",
    tags: [
      "Digital Advertising",
      "Hybrid AI + QIC",
      "Combinatorial Optimization",
      "QUBO",
      "Pilot Design",
    ],
    notice: {
      title: "Independent research. Not affiliated with Meta.",
      body: "This is my independent strategic research project. It was not commissioned, endorsed, reviewed or approved by Meta Platforms, Inc. I have not worked for Meta, accessed its internal systems or implemented this concept. References to Meta’s business come from its public disclosures.",
    },
    overview:
      "Advertising platforms already use AI to predict outcomes. This project explores a separate question: how to coordinate many budget, bid and pacing decisions across campaigns under shared constraints. It asks whether Quantum-Inspired Computing could help as a batch optimization layer that complements existing AI rather than replacing it.",
    phases: [
      {
        id: "conceive",
        status: "done",
        statusLabel: "Researched",
        summary: "Separating the prediction problem from the decisioning problem.",
        blocks: [
          {
            id: "problem",
            title: "Business problem",
            label: "completed",
            lead: "Digital advertising requires continuous optimization. Existing AI systems predict potential outcomes, but coordinating many decisions across campaigns under shared constraints is a separate optimization challenge.",
            chips: [
              "Campaign budgets",
              "Bids",
              "Audience allocation",
              "Advertising delivery",
              "Campaign pacing",
            ],
            details: [
              {
                title: "Prediction vs. decisioning",
                body: "Prediction models estimate what a user is likely to do with an ad. Decisioning determines how limited budget, bids and delivery should be allocated across many such predictions at once. When campaigns are paced largely independently, they can compete for the same audiences and spend on redundant reach.",
              },
            ],
          },
          {
            id: "opportunity",
            title: "Product opportunity",
            lead: "Explore whether Quantum-Inspired Computing could complement existing AI prediction systems with an additional optimization layer.",
          },
          {
            id: "vision",
            title: "Product vision",
            quote:
              "Explore more coordinated and efficient advertising decisions through Hybrid AI and Quantum-Inspired Computing.",
          },
          {
            id: "context",
            title: "Business context",
            label: "research",
            stats: [
              {
                value: "~97–98%",
                label: "Share of Meta’s total revenue from advertising (FY2025, Q1 2026)",
              },
              { value: "$196.18B", label: "Meta advertising revenue in FY2025, of $200.97B total" },
            ],
            source:
              "Source: Meta Platforms Form 10-K (FY2025) and 10-Q (Q1 2026), as cited in my research report. Check the filings directly before citing these figures.",
            note: "Because advertising makes up most of Meta’s revenue, efficiency improvements could matter. Increased revenue or market share is not a demonstrated result of this concept.",
          },
          {
            id: "stakeholders",
            title: "Users & stakeholders",
            label: "proposed",
            cardCols: 4,
            cards: [
              {
                title: "Advertisers",
                body: "Running multiple campaigns with overlapping audiences and shared budgets.",
              },
              {
                title: "Ads optimization teams",
                body: "Would own a pilot, with success tied to production KPIs.",
              },
              {
                title: "Measurement science",
                body: "Would agree metrics and effect sizes before any pilot.",
              },
              {
                title: "Finance & advertiser trust",
                body: "Would sign off on the objective function and constraints.",
              },
            ],
          },
        ],
      },
      {
        id: "plan",
        status: "done",
        statusLabel: "Defined",
        summary: "A hybrid framework, its features, where it fits and a bounded MVP.",
        blocks: [
          {
            id: "solution",
            title: "Proposed solution: Hybrid AI + QIC framework",
            label: "proposed",
            lead: "Each part keeps a distinct job. AI predicts, QIC explores allocation decisions, and existing systems execute only approved decisions.",
            visual: "meta-roles",
          },
          {
            id: "features",
            title: "Key product features",
            label: "proposed",
            cardCols: 3,
            cards: [
              {
                kicker: "01",
                title: "Cross-campaign budget optimization",
                body: "Split fixed budgets across campaigns as one joint problem.",
              },
              {
                kicker: "02",
                title: "Advertising pacing optimization",
                body: "Schedule delivery to use budget without early overspend.",
              },
              {
                kicker: "03",
                title: "Bid optimization",
                body: "Adjust bids jointly toward targets under budget constraints.",
              },
              {
                kicker: "04",
                title: "Audience allocation",
                body: "Assign audiences across campaigns to reduce internal competition.",
              },
              {
                kicker: "05",
                title: "Multi-objective optimization",
                body: "Balance competing objectives within one formulation.",
              },
              {
                kicker: "06",
                title: "Optimization monitoring",
                body: "Track solution quality, cost and constraint compliance.",
              },
            ],
          },
          {
            id: "fit",
            title: "Where QIC fits",
            label: "proposed",
            lead: "My screening rule: QIC is worth piloting only when a decision involves many interacting constraints, can tolerate latency of seconds to hours, and has enough historical data to validate against a control.",
            visual: "meta-modes",
          },
          {
            id: "mvp",
            title: "MVP scope: Quantum-inspired campaign budget optimization",
            label: "proposed",
            lead: "Illustrative scenario: an advertiser manages ten campaigns with overlapping audiences and different performance objectives. The system explores how the available budget could be allocated across them while respecting individual budget limits and business constraints.",
            visual: "meta-budget",
            details: [
              {
                title: "Proposed MVP capabilities",
                points: [
                  "Accept campaign information",
                  "Retrieve existing AI performance predictions",
                  "Identify budget constraints",
                  "Formulate an optimization problem",
                  "Run a QIC algorithm on classical hardware",
                  "Generate proposed campaign budget allocations",
                  "Compare against a conventional baseline",
                  "Track computational costs",
                ],
              },
            ],
            note: "The ten-campaign example is an illustrative scenario, not a client engagement.",
          },
          {
            id: "metrics",
            title: "Proposed success metrics",
            label: "proposed",
            metrics: [
              "Conversion rate",
              "Cost per acquisition",
              "Return on ad spend",
              "Budget utilization",
              "Optimization runtime",
              "Compute cost",
              "Constraint violations",
            ],
          },
        ],
      },
      {
        id: "develop",
        status: "done",
        statusLabel: "Architecture proposed",
        summary:
          "The hybrid architecture redrawn from my research report, with its technical boundaries. Not implemented.",
        blocks: [
          {
            id: "architecture",
            title: "Proposed hybrid AI + QIC architecture",
            label: "proposed",
            lead: "A six-stage loop from prediction to decision to observation. Select a stage to explore it.",
            visual: "meta-loop",
          },
          {
            id: "boundary",
            title: "Technical limitation: outside the live auction",
            label: "proposed",
            lead: "QIC stays outside the latency-sensitive live auction. It runs as batch or scheduled optimization, such as hourly or daily budget allocation, and passes approved adjustments to existing systems.",
            visual: "meta-boundary",
            note: "QIC does not replace existing AI prediction models or real-time auction systems.",
          },
          {
            id: "concepts",
            title: "Technical concepts, simply explained",
            label: "research",
            cardCols: 3,
            cards: [
              {
                title: "Quantum-Inspired Computing",
                body: "Classical algorithms that borrow search strategies from quantum mechanics. No qubits involved.",
              },
              {
                title: "Classical CPUs & GPUs",
                body: "QIC runs on conventional hardware. No quantum computer is needed.",
              },
              {
                title: "Simulated annealing",
                body: "Explores many configurations, sometimes accepting worse ones to escape local optima, then gradually settles.",
              },
              {
                title: "Simulated bifurcation",
                body: "A quantum-inspired optimization algorithm based on bifurcation dynamics.",
              },
              {
                title: "QUBO",
                body: "Expresses each decision as a yes/no variable and all goals and constraints as one function to minimize.",
              },
              {
                title: "Combinatorial optimization",
                body: "Choosing the best combination from a very large set of possible choices.",
              },
            ],
            details: [
              {
                title: "The real bottleneck is formulation, not the solver",
                body: "Encoding many different constraints faithfully into a single QUBO without losing solution quality is unproven at this complexity. Examples include advertiser budget rules, frequency caps, brand-safety exclusions and regional limits. Formulation should be the main engineering focus of any pilot, ahead of solver hardware.",
              },
            ],
          },
        ],
      },
      {
        id: "qualify",
        status: "proposed",
        statusLabel: "Proposed validation",
        summary:
          "How the hypothesis could be tested. No experiment or pilot has been executed, and no results exist.",
        blocks: [
          {
            id: "experiments",
            title: "Proposed experiments",
            label: "proposed",
            cardCols: 3,
            cards: [
              {
                kicker: "01",
                title: "QIC vs. conventional allocation",
                body: "Compare QIC-based budget allocation with conventional approaches.",
              },
              {
                kicker: "02",
                title: "Solution quality",
                body: "Evaluate the quality of optimization solutions.",
              },
              {
                kicker: "03",
                title: "Budget utilization",
                body: "Evaluate how fully and evenly budgets are used.",
              },
              {
                kicker: "04",
                title: "Runtime & cost",
                body: "Measure computational runtime and cost.",
              },
              {
                kicker: "05",
                title: "Constraint complexity",
                body: "Assess performance as campaign constraints become more complex.",
              },
            ],
          },
          {
            id: "dashboard",
            title: "Measurement dashboard concept",
            label: "illustrative",
            lead: "A concept view of what a pilot would compare against a held-out control group. It shows no values because nothing has been measured.",
            visual: "meta-dashboard",
            details: [
              {
                title: "What a credible pilot must include",
                points: [
                  "A held-out control group of comparable campaigns without QIC reallocation",
                  "Separation of QIC’s contribution from concurrent prediction-model updates",
                  "A pre-registered minimum detectable effect and stopping rule",
                  "Compute-cost accounting netted against measured gains before any ROI claim",
                ],
              },
            ],
          },
          {
            id: "risks",
            title: "Risks",
            cardCols: 3,
            cards: [
              { title: "Poor optimization formulation" },
              { title: "Additional compute cost" },
              { title: "Longer processing times" },
              { title: "Difficulty isolating QIC’s contribution" },
              { title: "Constraint violations" },
              { title: "Scalability challenges" },
            ],
            details: [
              {
                title: "Mitigations from my report",
                points: [
                  "Formulation: start with a narrow, single-segment budget problem before generalizing",
                  "Attribution: use a held-out control and freeze concurrent model changes for the test cohort",
                  "Compute cost: cap pilot compute and track cost per unit of measured improvement",
                  "Overpromising: label every figure by confidence level",
                ],
              },
              {
                title: "SWOT summary",
                points: [
                  "Strength: can start on existing GPU infrastructure with no new hardware",
                  "Weakness: an already highly tuned ads stack may leave only modest gains",
                  "Opportunity: advertiser-facing tools such as automatic budget reallocation and smart pacing",
                  "Threat: overpromising ROI before pilot evidence exists",
                ],
              },
            ],
          },
          {
            id: "value",
            title: "Expected business value",
            label: "hypothesis",
            lead: "If experimentally validated, the solution could potentially:",
            cardCols: 3,
            cards: [
              { title: "Improve cross-campaign budget allocation" },
              { title: "Reduce inefficient spending" },
              { title: "Improve advertiser ROI" },
              { title: "Support better advertising decisions" },
              { title: "Create additional value for advertising platforms" },
            ],
            note: "No performance improvement or revenue growth has been demonstrated.",
          },
        ],
      },
      {
        id: "launch",
        status: "proposed",
        statusLabel: "Proposed · Hypothetical",
        summary:
          "A hypothetical future rollout strategy. No commercial product launch has taken place.",
        blocks: [
          {
            id: "roadmap",
            title: "Proposed pilot roadmap",
            label: "proposed",
            lead: "Each phase is gated by evidence from the one before it.",
            visual: "meta-roadmap",
          },
        ],
      },
      {
        id: "deliver",
        status: "proposed",
        statusLabel: "Proposed · Future",
        summary:
          "How a hypothetical deployed system could be monitored. Nothing has been deployed.",
        blocks: [
          {
            id: "monitoring",
            title: "Proposed monitoring approach",
            label: "proposed",
            cardCols: 3,
            cards: [
              {
                title: "Advertising performance",
                body: "Conversions, CPA and ROAS against control.",
              },
              { title: "Budget utilization", body: "Under- and over-spend across campaigns." },
              {
                title: "Optimization quality",
                body: "Solution quality versus the conventional baseline.",
              },
              {
                title: "Computational costs",
                body: "Runtime and compute spend per optimization run.",
              },
              {
                title: "System reliability",
                body: "Stability of the scheduled optimization runs.",
              },
              {
                title: "Constraint compliance",
                body: "Budget caps and business rules respected in every proposal.",
              },
            ],
            note: "Ongoing improvement would depend on measured evidence. In the proposed design, logged outcomes would be used to retrain prediction models and recalibrate the QIC constraints and weights over time.",
          },
        ],
      },
    ],
    contribution:
      "I independently researched the opportunity, examined advertising optimization problems, proposed a hybrid AI + QIC approach, defined the initial MVP and established a pilot evaluation framework.",
    contributionPoints: [
      "Researched the opportunity",
      "Examined ads optimization problems",
      "Proposed the hybrid AI + QIC approach",
      "Defined the initial MVP",
      "Established a pilot evaluation framework",
    ],
    learning:
      "This project helped me explore how emerging technologies can be evaluated through large-scale business problems, practical MVP selection and measurable business objectives.",
  },
];
