/**
 * PANCHATATVA 2027 — Editable Event Configuration
 * Update dates, announcements, stats, domains, sponsors, FAQs, and contacts here
 */

window.PANCHATATVA_CONFIG = {
  supabase: {
    url: "https://vdhrcltpiglbvtpylomf.supabase.co",
    publishableKey: "sb_publishable_EfZQEWRgUP3cf1lbcKrCyw_M0P8q8Ca"
  },

  meta: {
    title: "PANCHATATVA 2027",
    subtitle: "THE FIVE ELEMENTS OF VENTURE BUILDING",
    organiser: "EDC • HITAM • HYDERABAD, INDIA",
    organiserFull: "Entrepreneurship Development Cell (EDC), Hyderabad Institute of Technology and Management (HITAM)",
    venue: "HITAM Campus, Hyderabad, Telangana, India",
    proposedPeriodNote: "Proposed period: Jan–Feb 2027 · Dates to be confirmed by EDC",
    dateDiscrepancyNote: "Official event proposal proposes January 2027 while sponsorship proposal proposes February 2027\nFinal dates are subject to institutional academic calendar approval",
    registrationStatus: "Pre-Registration / Expression of Interest Open (TBC)",
    announcementBanner: "Panchatatva 2027 — Official dates, venue allocations, and final schedule are pending institutional confirmation by EDC HITAM"
  },

  stats: [
    { value: "80–100", label: "Target Teams", note: "Proposed target" },
    { value: "240–400", label: "Expected Innovators", note: "Proposed target" },
    { value: "25", label: "Potential Finalists", note: "Proposed Grand Finale cohort" }
  ],

  elements: [
    {
      id: "prithvi",
      order: "01",
      sanskrit: "PRITHVI",
      english: "Earth",
      symbolName: "Square",
      symbolChar: "□",
      tagline: "THE FOUNDATION",
      heroQuote: "Every great venture begins with understanding the ground beneath it",
      shortDesc: "Discover, validate, and build the foundation",
      closingLine: "Before you build the solution, understand the problem",
      palette: {
        primary: "#C88A4B",
        secondary: "#7D4E24",
        glow: "rgba(200, 138, 75, 0.35)",
        surface: "#17120D"
      },
      focusAreas: [
        "Problem discovery",
        "Root-cause validation",
        "Customer understanding",
        "Resource allocation",
        "Initial venture foundation"
      ],
      competitionDetails: [
        "Distribution of 1,000 Tatva Credits per team",
        "Silent Tatva Auction for approved advantages and resources",
        "Problem identification and root-cause validation",
        "Preliminary technical and business evaluation"
      ],
      deliverables: [
        "One-page Lean Canvas",
        "Root-Cause Validation Brief",
        "Target Customer Profile",
        "Initial Problem Statement and Proposed Solution"
      ],
      foundationBuilder: [
        {
          key: "problem",
          label: "Problem",
          title: "Identify Friction That Matters",
          desc: "Pinpoint a genuine, observable pain point within your chosen domain rather than inventing a convenient scenario"
        },
        {
          key: "customer",
          label: "Customer",
          title: "Know Who Feels the Pain",
          desc: "Define the exact user segment, their constraints, willingness to adopt, and current workarounds"
        },
        {
          key: "rootcause",
          label: "Root Cause",
          title: "Dig Beneath Symptoms",
          desc: "Separate surface symptoms from systemic causes using structured inquiry and evidence"
        },
        {
          key: "solution",
          label: "Solution",
          title: "Anchor Value to Reality",
          desc: "Shape an initial solution hypothesis grounded in technical feasibility and user reality"
        }
      ]
    },
    {
      id: "jal",
      order: "02",
      sanskrit: "JAL",
      english: "Water",
      symbolName: "Crescent",
      symbolChar: "☾",
      tagline: "THE ADAPTABILITY",
      heroQuote: "A strong idea must survive change",
      shortDesc: "Adapt, respond, and rethink",
      closingLine: "The strongest ideas adapt when conditions change",
      palette: {
        primary: "#2EC4B6",
        secondary: "#0F5E63",
        glow: "rgba(46, 196, 182, 0.32)",
        surface: "#08171A"
      },
      focusAreas: [
        "System design",
        "Technical architecture",
        "User journeys",
        "Wireframe development",
        "Adaptability to external disruptions"
      ],
      competitionDetails: [
        "Surprise market, regulatory, or infrastructure disruption ('Black Swan' scenario)",
        "Dedicated reassessment window to audit assumptions",
        "Architectural and business-model pivot documentation"
      ],
      crisisScenarios: [
        {
          id: "regulatory",
          title: "Sudden Regulatory Shift",
          tag: "Illustrative Scenario",
          prompt: "New data-localisation and compliance rules restrict third-party cloud APIs by 60%",
          response: "Team Impact: Re-architect inference pipeline for edge/local processing, update data-consent flow in wireframes, and revise compliance cost assumptions"
        },
        {
          id: "supply",
          title: "Infrastructure & Cost Shock",
          tag: "Illustrative Scenario",
          prompt: "Key hardware sensor or bandwidth costs spike 3x in rural target zones",
          response: "Team Impact: Shift from continuous high-bandwidth telemetry to low-power offline-first batch sync and shared community node architecture"
        },
        {
          id: "market",
          title: "Incumbent Price Undercut",
          tag: "Illustrative Scenario",
          prompt: "An established platform launches a free basic tier covering 50% of your planned features",
          response: "Team Impact: Narrow positioning to high-trust vernacular workflows and deeper institutional integration where generic tools fail"
        }
      ]
    },
    {
      id: "agni",
      order: "03",
      sanskrit: "AGNI",
      english: "Fire",
      symbolName: "Triangle",
      symbolChar: "△",
      tagline: "THE EXECUTION",
      heroQuote: "An idea becomes meaningful when you bring it to life",
      shortDesc: "Execute, prototype, and transform",
      closingLine: "Do not just explain what could exist — build what should exist",
      palette: {
        primary: "#FF7A2F",
        secondary: "#A63A14",
        glow: "rgba(255, 122, 47, 0.38)",
        surface: "#190C07"
      },
      focusAreas: [
        "Product development",
        "Technical implementation",
        "Functional prototype creation",
        "Technical and entrepreneurial mentorship",
        "Documentation"
      ],
      competitionDetails: [
        "Focused overnight build sprint with commit timestamp verification",
        "Technical and entrepreneurial mentorship checkpoints",
        "Functional software or hardware prototype build and documentation"
      ],
      buildStages: [
        {
          step: "01",
          title: "Idea",
          desc: "Validated problem thesis and core value hypothesis locked from Prithvi and Jal"
        },
        {
          step: "02",
          title: "Architecture",
          desc: "Data flow, hardware and software stack, API contracts, and resilience boundaries"
        },
        {
          step: "03",
          title: "Development",
          desc: "Rapid sprint coding, hardware assembly, and mentor-guided debugging"
        },
        {
          step: "04",
          title: "Prototype",
          desc: "Working, testable artefact ready for reliability verification and user demo"
        }
      ]
    },
    {
      id: "vayu",
      order: "04",
      sanskrit: "VAYU",
      english: "Air",
      symbolName: "Circle",
      symbolChar: "○",
      tagline: "THE MOMENTUM",
      heroQuote: "A solution must be understood before it can move the world",
      shortDesc: "Communicate, pitch, and create momentum",
      closingLine: "An idea needs a voice — give yours one",
      palette: {
        primary: "#A5C4D4",
        secondary: "#4D6D82",
        glow: "rgba(165, 196, 212, 0.30)",
        surface: "#0C141C"
      },
      focusAreas: [
        "Value proposition",
        "Business model",
        "Go-to-market strategy",
        "Communication",
        "Pitch preparation"
      ],
      competitionDetails: [
        "Structured pitch preparation and storytelling sprint",
        "Clarifying unit economics, adoption channels, and user trust",
        "Focused communication challenge evaluating clarity under pressure"
      ],
      pitchComponents: [
        {
          key: "problem",
          label: "The Problem",
          summary: "Quantified, relatable tension in the real world that makes the audience care within 30 seconds"
        },
        {
          key: "solution",
          label: "The Solution",
          summary: "How your functional prototype directly removes that friction — demonstrated, not merely described"
        },
        {
          key: "customer",
          label: "The Customer",
          summary: "Who pays, who uses, and how you reach the first 100 adopters without unsustainable burn"
        },
        {
          key: "model",
          label: "The Business Model",
          summary: "Pricing logic, revenue streams, cost drivers, and realistic financial viability"
        },
        {
          key: "value",
          label: "The Value Proposition",
          summary: "Why your approach wins against status-quo alternatives and withstands disruption"
        }
      ]
    },
    {
      id: "akash",
      order: "05",
      sanskrit: "AKASH",
      english: "Space",
      symbolName: "Bindu",
      symbolChar: "•",
      tagline: "THE SYNTHESIS",
      heroQuote: "Everything comes together as your vision meets the world",
      shortDesc: "Integrate, test, and present your vision",
      closingLine: "Five elements, one creation, where your venture begins",
      palette: {
        primary: "#9D7BFF",
        secondary: "#4A2E8A",
        glow: "rgba(157, 123, 255, 0.36)",
        surface: "#0D0919"
      },
      focusAreas: [
        "MVP completion",
        "Product integration",
        "Reliability testing",
        "Pitch deck synthesis",
        "Venture readiness"
      ],
      competitionDetails: [
        "Full MVP integration and reliability check",
        "Technical and business-readiness evaluation",
        "Top 25 qualifying teams proposed to advance to the Grand Finale"
      ]
    }
  ],

  domains: [
    {
      id: "agritech",
      num: "01",
      title: "AgriTech & Rural Supply Chains",
      short: "Smart agriculture, precision farming, supply-chain optimisation and farmer access",
      accent: "#C88A4B",
      inspirations: [
        "Low-cost soil moisture and micro-climate advisory for smallholders",
        "Cold-chain spoilage reduction and farm-gate aggregation logistics",
        "Vernacular crop-disease triage and input authenticity verification"
      ]
    },
    {
      id: "fintech",
      num: "02",
      title: "FinTech & Digital Public Infrastructure",
      short: "Financial inclusion, digital payments, secure platforms and public-service accessibility",
      accent: "#2EC4B6",
      inspirations: [
        "Micro-credit readiness scoring using alternative verifiable cashflows",
        "Accessible UPI and DPI-aligned tooling for rural merchants and SHGs",
        "Fraud-resilient digital identity and consent workflows for citizens"
      ]
    },
    {
      id: "healthtech",
      num: "03",
      title: "HealthTech & Assistive Solutions",
      short: "Affordable healthcare, remote support, assistive technologies and accessibility",
      accent: "#FF7A2F",
      inspirations: [
        "Point-of-care screening triage for primary rural clinics",
        "Low-cost assistive hardware and software for mobility or sensory impairments",
        "Medication adherence and multilingual discharge comprehension tools"
      ]
    },
    {
      id: "sustainability",
      num: "04",
      title: "Smart Campus, Clean Energy & Sustainability",
      short: "Smart campus management, renewable energy, waste management and water conservation",
      accent: "#68B684",
      inspirations: [
        "Campus micro-grid load balancing and greywater recycling telemetry",
        "Automated waste-segregation auditing and circular material tracking",
        "Smart classroom energy and occupancy optimisation"
      ]
    },
    {
      id: "ai-cyber",
      num: "05",
      title: "Applied AI, Cybersecurity & Enterprise Automation",
      short: "AI applications, intelligent automation, cybersecurity and business-process optimisation",
      accent: "#9D7BFF",
      inspirations: [
        "SME workflow automation with human-in-the-loop audit trails",
        "Phishing, deepfake, or API-anomaly detection for small institutions",
        "Document intelligence for regional compliance and procurement"
      ]
    }
  ],

  timeline: [
    { stage: "Registration", code: "00", desc: "Participant verification and repository initialization" },
    { stage: "Prithvi", code: "01", desc: "Problem discovery, Tatva Credits and Lean Canvas foundation" },
    { stage: "Jal", code: "02", desc: "System design, wireframes and disruption challenge" },
    { stage: "Agni", code: "03", desc: "Prototype development sprint with mentor checkpoints" },
    { stage: "Vayu", code: "04", desc: "Business communication, GTM and pitch preparation" },
    { stage: "Akash", code: "05", desc: "MVP integration, reliability testing and pitch deck synthesis" },
    { stage: "Grand Finale", code: "06", desc: "Proposed Top 25 finalist presentations and panel evaluation" },
    { stage: "Closing", code: "07", desc: "Winners announcement, awards and closing ceremony" }
  ],

  tatvaWalletDemoItems: [
    { id: "mentor", name: "Senior Domain Mentor Session (20m)", cost: 250, category: "Advisory", note: "Illustrative auction slot" },
    { id: "cloud", name: "Extended Compute & API Sandbox", cost: 200, category: "Infrastructure", note: "Illustrative resource pack" },
    { id: "shield", name: "Jal Crisis Buffer Hint", cost: 300, category: "Lifeline", note: "Illustrative strategic lifeline" },
    { id: "hardware", name: "Rapid Sensor / Hardware Kit Loan", cost: 350, category: "Prototyping", note: "Illustrative lab credit" },
    { id: "audit", name: "Pre-Finale Pitch Deck Critique", cost: 150, category: "Communication", note: "Illustrative review slot" }
  ],

  judgingCriteria: [
    { criterion: "Technical execution and prototype quality", weight: 20 },
    { criterion: "Problem identification and market validation", weight: 15 },
    { criterion: "Innovation and unique value proposition", weight: 15 },
    { criterion: "Business model and financial viability", weight: 15 },
    { criterion: "Market potential and scalability", weight: 10 },
    { criterion: "Adaptability and strategic decision-making", weight: 10 },
    { criterion: "Pitch quality and communication", weight: 10 },
    { criterion: "Teamwork and execution", weight: 5 }
  ],

  sponsorCategories: [
    { num: "01", title: "Title Sponsor", desc: "Principal event association and prominent approved branding" },
    { num: "02", title: "Powered By Sponsor", desc: "Prominent association with the event identity and selected communications" },
    { num: "03", title: "Technology Partner", desc: "Technology, cloud, platform, API and developer-tool support" },
    { num: "04", title: "Innovation / Track Partner", desc: "Association with a selected innovation domain or challenge" },
    { num: "05", title: "Knowledge Partner", desc: "Mentors, workshops, expert sessions, judges and learning resources" },
    { num: "06", title: "Food & Hospitality Partner", desc: "Meals, refreshments and participant hospitality support" },
    { num: "07", title: "Startup & Incubation Partner", desc: "Mentorship, founder access and incubation guidance" }
  ],

  sponsorshipEnables: [
    { label: "01", title: "Participant hospitality", desc: "Essential meals, refreshments, and on-campus participant care" },
    { label: "02", title: "Internet and technical infrastructure", desc: "Reliable campus connectivity, power, and workspace readiness" },
    { label: "03", title: "Awards and prizes", desc: "Recognition and incentives for top-performing finalist teams" },
    { label: "04", title: "Venue and event operations", desc: "Auditorium staging, check-in systems, and round logistics" },
    { label: "05", title: "Mentorship and judge coordination", desc: "Supporting domain mentors, founders, and Grand Finale panelists" },
    { label: "06", title: "Safety, security and first aid", desc: "Overnight campus safety, medical standby, and verification protocols" },
    { label: "07", title: "Post-event prototype development", desc: "Continued technical guidance where feasible and approved" }
  ],

  faqs: [
    {
      q: "What is Panchatatva 2027?",
      a: [
        "Panchatatva 2027 is EDC HITAM's flagship open-innovation hackathon structured around five elemental stages — Prithvi, Jal, Agni, Vayu, and Akash",
        "Teams progress from problem discovery and adaptability through prototyping, pitching, and venture readiness"
      ]
    },
    {
      q: "Who can participate?",
      a: [
        "The hackathon is open to undergraduate students from HITAM and invited institutions",
        "Interdepartmental and intercollegiate teams are permitted"
      ]
    },
    {
      q: "What is the required team size?",
      a: [
        "Each team must have 3 to 4 members, with one formally nominated Team Lead"
      ]
    },
    {
      q: "Can students from different departments participate together?",
      a: [
        "Yes, interdisciplinary collaboration across engineering, design, and business or research skill sets is encouraged"
      ]
    },
    {
      q: "Can students from other colleges participate?",
      a: [
        "Yes, teams from invited institutions are permitted subject to final institutional guidelines"
      ]
    },
    {
      q: "Can we choose our own problem statement?",
      a: [
        "Yes, Panchatatva follows an open-innovation model",
        "Teams identify real-world problems within the five broad domains rather than being restricted to one prescribed statement"
      ]
    },
    {
      q: "Are hardware-based projects allowed?",
      a: [
        "Yes, both software-based and hardware-based projects are encouraged"
      ]
    },
    {
      q: "Can we use open-source tools?",
      a: [
        "Open-source libraries and frameworks may be used in accordance with the event's declared fair-play policies",
        "The submitted solution itself must be built fresh during the competition"
      ]
    },
    {
      q: "Are AI development tools allowed?",
      a: [
        "AI development tools may be used according to the event's declared policies",
        "Previously completed projects and pre-built codebases cannot be submitted as original competition work"
      ]
    },
    {
      q: "What is the Tatva Wallet?",
      a: [
        "A centralised virtual event economy where every team begins with 1,000 Tatva Credits",
        "Credits are used in strategic auctions or for approved advantages, lifelines, mentorship, or mergers",
        "Credits have no real-money purchase value"
      ]
    },
    {
      q: "What are the five rounds?",
      a: [
        "Prithvi focuses on problem discovery and foundation",
        "Jal focuses on system design and disruption adaptability",
        "Agni focuses on prototype execution",
        "Vayu focuses on business model and pitch momentum",
        "Akash focuses on MVP synthesis and venture readiness"
      ]
    },
    {
      q: "How will teams be evaluated?",
      a: [
        "Teams are evaluated across eight weighted criteria totaling 100%",
        "Weights span Technical Execution (20%), Problem Validation (15%), Innovation & UVP (15%), Business Viability (15%), Scalability (10%), Adaptability (10%), Pitch Quality (10%), and Teamwork (5%)"
      ]
    },
    {
      q: "What happens during the Grand Finale?",
      a: [
        "The top 25 qualifying teams are proposed to present their integrated MVP and venture pitch",
        "Presentations are evaluated by a panel of industry professionals, startup founders, entrepreneurs, and academic experts"
      ]
    },
    {
      q: "What should teams bring?",
      a: [
        "Exact hardware, laptop, and ID checklists will be published by the organising team prior to the event"
      ]
    },
    {
      q: "Will accommodation and food be provided?",
      a: [
        "To be confirmed by EDC HITAM",
        "Accommodation, meals, and hospitality facilities will be announced once venue and sponsorship arrangements are finalised"
      ]
    },
    {
      q: "What are the final event dates?",
      a: [
        "To be confirmed by EDC HITAM",
        "The official event proposal proposes January 2027 while the sponsorship proposal proposes February 2027",
        "Final dates will be published after institutional academic calendar approval"
      ]
    },
    {
      q: "How can an organisation become a sponsor?",
      a: [
        "Organisations can submit a Partnership Enquiry on the Sponsors page",
        "Deliverables, exclusivity, and category rights are discussed individually and confirmed in writing"
      ]
    },
    {
      q: "Whom can I contact for assistance?",
      a: [
        "Official email, phone numbers, and coordinator details are pending verification",
        "Verified contact channels will be published on the Contact page before registrations open formally"
      ]
    }
  ]
};
