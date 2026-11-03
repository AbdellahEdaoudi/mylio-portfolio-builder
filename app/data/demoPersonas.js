import adamData from "../../public/adam.json";

const EMPTY_SOCIALS = {
  github: "",
  linkedin: "",
  twitter: "",
  facebook: "",
  instagram: "",
  youtube: "",
  telegram: "",
  snapchat: "",
  whatsapp: "",
  tiktok: "",
  reddit: "",
  twitch: "",
};

const DEFAULT_ORDER = [
  "services",
  "experience",
  "skills",
  "projects",
  "education",
  "languages",
];

function makePersona(overrides) {
  return {
    ...overrides,
    role: "user",
    socials: { ...EMPTY_SOCIALS, ...(overrides.socials || {}) },
    sectionOrder: overrides.sectionOrder || DEFAULT_ORDER,
    displayLanguage: "en",
  };
}

export const DEMO_PERSONAS = {
  1: adamData,

  2: makePersona({
    _id: "demo-clara-bennett",
    fullname: "Clara Bennett",
    username: "clara-bennett",
    email: "clara@bennettdesign.co.uk",
    phoneNumber: "+44 20 7946 0821",
    location: "London, United Kingdom",
    category: "Senior Product Designer",
    urlimage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&h=800&fit=crop&crop=faces&facepad=2.1&auto=format&q=85",
    about:
      "Product designer focused on turning complex workflows into calm, intuitive interfaces for fintech and consumer apps. Over 7 years leading end-to-end UX research, scalable Figma design systems, and cross-functional launches across Europe.",
    languages: ["English : Native", "French : Conversational"],
    services: [
      "Product & UX Design: End-to-end user journeys, wireframes, and polished high-fidelity interfaces for web and mobile products.",
      "Design Systems: Multi-brand Figma component libraries with strict accessibility, tokens, and developer handoff.",
      "Usability Research: Moderated interviews, interactive prototype testing, and conversion funnel audits.",
      "Design Leadership: Mentoring product designers and establishing design critiques in growing startups.",
    ],
    skills: [
      "UI & Systems: Figma, Design Tokens, Auto Layout, Responsive Grids, WCAG Accessibility",
      "UX Research: User Interviews, Journey Mapping, Wireframing, Usability Testing",
      "Prototyping: Framer, Principle, Interactive Flows, Micro-interactions",
      "Collaboration: Notion, Linear, Jira, HTML & CSS Basics",
    ],
    experience: [
      {
        company: "Monzo Studio Labs",
        role: "Lead Product Designer",
        startDate: "Mar 2022",
        endDate: "Present",
        description:
          "- Redesigned personal budgeting and savings flows used by 2.4M monthly customers, boosting completion rates by 31%.\n- Built a unified 140-component Figma design system adopted by 14 product squads.",
      },
      {
        company: "Kestrel Digital",
        role: "Senior UX/UI Designer",
        startDate: "Jun 2019",
        endDate: "Feb 2022",
        description:
          "- Led mobile onboarding redesigns for 6 B2C health and travel startups.\n- Conducted 90+ customer usability sessions to validate product roadmaps before engineering build.",
      },
    ],
    projects: [
      {
        title: "Lumen Pay Mobile Banking",
        description:
          "Complete mobile banking redesign centered around clear cashflow visibility, instant bill splits, and accessible dark/light interfaces.",
        link: "https://dribbble.com",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1000&auto=format&fit=crop&q=80",
        technologies: ["Figma", "Design Systems", "iOS", "Prototyping"],
      },
      {
        title: "Forma Workspace UI Kit",
        description:
          "Modular SaaS component library with 200+ responsive patterns, variable typography scales, and automated token export.",
        link: "https://figma.com",
        image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=1000&auto=format&fit=crop&q=80",
        technologies: ["Figma Variables", "WCAG AA", "Framer", "Tokens"],
      },
    ],
    education: [
      {
        school: "University of the Arts London",
        degree: "B.A. (Hons) Interaction Design",
        field: "Digital Product & Human-Centered Design",
        startYear: "2015",
        endYear: "2018",
      },
    ],
    socials: {
      linkedin: "https://linkedin.com",
      twitter: "https://x.com",
      instagram: "https://instagram.com",
    },
  }),

  4: makePersona({
    _id: "demo-omar-mansour",
    fullname: "Omar Al-Mansour",
    username: "omar-mansour",
    email: "omar@mansourarch.ae",
    phoneNumber: "+971 50 482 1930",
    location: "Dubai, UAE",
    category: "Principal Architect & Urban Designer",
    urlimage: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&h=800&fit=crop&crop=faces&facepad=2.8&auto=format&q=85",
    about:
      "Licensed architect specializing in climate-responsive residential towers, cultural pavilions, and mixed-use urban districts across the Middle East. Dedicated to passive cooling, timeless stonework, and human-scale public plazas.",
    languages: ["Arabic : Native", "English : Bilingual", "French : Intermediate"],
    services: [
      "Architectural Concept Design: Feasibility studies, spatial massing, and signature facade design for residential and cultural developments.",
      "Sustainable Urban Planning: Shaded pedestrian masterplans with passive solar shading and low-carbon materials.",
      "BIM & Technical Delivery: Full Revit coordination from schematic stage through site supervision.",
    ],
    skills: [
      "CAD & BIM: Autodesk Revit, AutoCAD, Rhino 3D, Grasshopper",
      "Visualization: Lumion, V-Ray, Enscape, Adobe Creative Suite",
      "Sustainability: LEED AP, Passive Solar Design, Envelope Performance",
      "Delivery: Tender Documentation, Code Compliance, Site Supervision",
    ],
    experience: [
      {
        company: "Al-Noor Architecture Studio",
        role: "Principal Architect",
        startDate: "Jan 2021",
        endDate: "Present",
        description:
          "- Directed design and delivery for 5 waterfront residential and hospitality projects exceeding 180,000 sqm.\n- Cut projected cooling energy demand by 27% through perforated facade geometry.",
      },
      {
        company: "Foster & Partners Regional",
        role: "Project Architect",
        startDate: "Sep 2017",
        endDate: "Dec 2020",
        description:
          "- Coordinated structural and MEP consultants on a flagship cultural center in Abu Dhabi.\n- Produced competition-winning parametric roof structures and daylighting models.",
      },
    ],
    projects: [
      {
        title: "Al-Mina Waterfront Residences",
        description:
          "A 24-story terraced residential tower combining carved limestone facades with shaded sky gardens overlooking the harbor.",
        link: "https://archdaily.com",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000&auto=format&fit=crop&q=80",
        technologies: ["Revit", "Rhino 3D", "LEED Gold", "Facade Engineering"],
      },
      {
        title: "Courtyard Villa Collection",
        description:
          "Minimalist desert villas organized around central water courtyards and natural cross-ventilation corridors.",
        link: "https://archdaily.com",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&auto=format&fit=crop&q=80",
        technologies: ["Architecture", "Landscape", "Passive Cooling", "BIM"],
      },
    ],
    education: [
      {
        school: "ETH Zurich",
        degree: "Master of Architecture (M.Arch)",
        field: "Sustainable Building Technology",
        startYear: "2015",
        endYear: "2017",
      },
      {
        school: "American University of Sharjah",
        degree: "Bachelor of Architecture",
        field: "Architectural Design",
        startYear: "2010",
        endYear: "2015",
      },
    ],
    socials: {
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com",
    },
  }),

  11: makePersona({
    _id: "demo-kenji-takahashi",
    fullname: "Kenji Takahashi",
    username: "kenji-takahashi",
    email: "kenji@takahashi-ai.jp",
    phoneNumber: "+81 3 5550 1842",
    location: "Tokyo, Japan",
    category: "AI & Machine Learning Engineer",
    urlimage: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=800&h=800&fit=crop&crop=faces&facepad=2.5&auto=format&q=85",
    about:
      "Machine learning engineer building low-latency computer vision pipelines and production LLM applications. Passionate about model compression, robotics perception, and turning peer-reviewed research into reliable systems at scale.",
    languages: ["Japanese : Native", "English : Fluent"],
    services: [
      "Applied AI Systems: Custom retrieval pipelines, fine-tuned domain models, and evaluation harnesses.",
      "Computer Vision: Real-time object detection and quality inspection models for edge hardware.",
      "MLOps & Inference: GPU serving optimization, quantization, and automated model monitoring.",
    ],
    skills: [
      "Deep Learning: PyTorch, TensorRT, ONNX, Hugging Face, CUDA",
      "Engineering: Python, C++, FastAPI, Ray, Docker, Kubernetes",
      "Vision & NLP: Multimodal Models, RAG, OpenCV, Vector Search",
      "Cloud: GCP Vertex AI, AWS SageMaker, MLflow, Weights & Biases",
    ],
    experience: [
      {
        company: "Sakura Robotics AI",
        role: "Staff Machine Learning Engineer",
        startDate: "Apr 2022",
        endDate: "Present",
        description:
          "- Reduced onboard vision inference latency from 84ms to 19ms on Jetson Orin devices via INT8 TensorRT optimization.\n- Architected synthetic training pipelines covering 1.2M annotated warehouse scenes.",
      },
      {
        company: "Preferred Systems Tokyo",
        role: "Machine Learning Engineer",
        startDate: "Apr 2019",
        endDate: "Mar 2022",
        description:
          "- Built multilingual search ranking models serving 12M daily queries.\n- Published 2 conference papers on efficient transformer distillation.",
      },
    ],
    projects: [
      {
        title: "VisionEdge Industrial Inspector",
        description:
          "Sub-20ms defect detection system running on factory edge cameras with automated active-learning retraining loops.",
        link: "https://github.com",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1000&auto=format&fit=crop&q=80",
        technologies: ["PyTorch", "TensorRT", "C++", "Computer Vision"],
      },
      {
        title: "DocuMind Technical Assistant",
        description:
          "Hybrid semantic search and citation engine indexing 400K engineering manuals with strict hallucination guardrails.",
        link: "https://github.com",
        image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1000&auto=format&fit=crop&q=80",
        technologies: ["Python", "RAG", "FastAPI", "Vector DB"],
      },
    ],
    education: [
      {
        school: "University of Tokyo",
        degree: "M.S. in Computer Science",
        field: "Machine Learning & Intelligent Systems",
        startYear: "2017",
        endYear: "2019",
      },
    ],
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://x.com",
    },
  }),

  14: makePersona({
    _id: "demo-sofia-rossi",
    fullname: "Sofia Rossi",
    username: "sofia-rossi",
    email: "sofia@atelierrossi.it",
    phoneNumber: "+39 02 8941 2230",
    location: "Milan, Italy",
    category: "Brand & Creative Director",
    urlimage: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&h=800&fit=crop&crop=faces&facepad=2.7&auto=format&q=85",
    about:
      "Creative director crafting distinctive brand worlds for luxury lifestyle, hospitality, and modern design companies. I pair editorial typography with tactile packaging and digital flagships that give emerging brands instant authority.",
    languages: ["Italian : Native", "English : Fluent", "French : Intermediate"],
    services: [
      "Brand Identity Systems: Positioning, custom logotypes, color architecture, and comprehensive brand books.",
      "Art Direction: Campaign concepts, photography direction, and lookbook design.",
      "Packaging & Print: Tactile luxury packaging, editorial catalogs, and retail signage.",
    ],
    skills: [
      "Branding: Visual Identity, Typography, Art Direction, Brand Strategy",
      "Tools: Adobe Illustrator, InDesign, Photoshop, Figma, After Effects",
      "Production: Print Finishing, Paper Stock Selection, Photo Direction",
    ],
    experience: [
      {
        company: "Studio Veloce Milano",
        role: "Creative Director",
        startDate: "Feb 2021",
        endDate: "Present",
        description:
          "- Directed complete rebrands for 14 hospitality and fashion houses across Milan, Paris, and Zurich.\n- Led a multidisciplinary studio team of 8 designers, photographers, and copywriters.",
      },
      {
        company: "Nero Design Agency",
        role: "Senior Brand Designer",
        startDate: "Sep 2018",
        endDate: "Jan 2021",
        description:
          "- Created packaging and flagship launch campaigns for Italian skincare and coffee brands.",
      },
    ],
    projects: [
      {
        title: "Casa Solis Boutique Hotel",
        description:
          "Full brand identity, embossed stationery, custom signage, and editorial booking site for a Mediterranean retreat.",
        link: "https://behance.net",
        image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1000&auto=format&fit=crop&q=80",
        technologies: ["Brand Identity", "Art Direction", "Print", "Web Design"],
      },
      {
        title: "Vero Botanicals Packaging",
        description:
          "Minimalist glass packaging system and launch campaign celebrating organic Mediterranean ingredients.",
        link: "https://behance.net",
        image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1000&auto=format&fit=crop&q=80",
        technologies: ["Packaging", "Typography", "Photography", "Guidelines"],
      },
    ],
    education: [
      {
        school: "Politecnico di Milano",
        degree: "M.Sc. Communication Design",
        field: "Brand & Editorial Systems",
        startYear: "2016",
        endYear: "2018",
      },
    ],
    socials: {
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  }),

  15: makePersona({
    _id: "demo-marcus-vance",
    fullname: "Marcus Vance",
    username: "marcus-vance",
    email: "marcus@vancegrowth.com",
    phoneNumber: "+1 (212) 555-0194",
    location: "New York, USA",
    category: "Growth & Digital Marketing Lead",
    urlimage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&h=800&fit=crop&crop=faces&facepad=2.8&auto=format&q=85",
    about:
      "Data-driven growth strategist helping B2B SaaS and consumer startups scale predictable revenue through paid acquisition, conversion rate optimization, and organic search engines. Managed over $14M in profitable ad spend.",
    languages: ["English : Native", "Spanish : Professional"],
    services: [
      "Paid Acquisition: Full-funnel Meta, Google, and LinkedIn campaign architecture with strict ROAS tracking.",
      "Conversion Optimization: Landing page A/B testing, onboarding funnels, and retention email flows.",
      "SEO & Content Growth: High-intent organic content engines that compound inbound leads.",
    ],
    skills: [
      "Acquisition: Google Ads, Meta Ads, LinkedIn Ads, Programmatic",
      "Analytics: GA4, Mixpanel, SQL, Looker Studio, Attribution Modeling",
      "Lifecycle: HubSpot, Klaviyo, Braze, A/B Experimentation",
    ],
    experience: [
      {
        company: "PulseCloud Software",
        role: "Head of Growth Marketing",
        startDate: "May 2022",
        endDate: "Present",
        description:
          "- Grew annual recurring revenue from $4.2M to $16.5M while cutting customer acquisition cost by 34%.\n- Launched 60+ landing page experiments improving trial-to-paid conversion from 8% to 14.5%.",
      },
      {
        company: "Apex Media Group",
        role: "Senior Performance Strategist",
        startDate: "Aug 2019",
        endDate: "Apr 2022",
        description:
          "- Scaled acquisition channels for 11 venture-backed e-commerce and SaaS clients.",
      },
    ],
    projects: [
      {
        title: "SaaS Self-Serve Funnel Overhaul",
        description:
          "Rebuilt signup messaging, interactive product tour, and automated lifecycle emails lifting paid upgrades by 48%.",
        link: "https://linkedin.com",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&auto=format&fit=crop&q=80",
        technologies: ["CRO", "Mixpanel", "HubSpot", "A/B Testing"],
      },
      {
        title: "Multi-Market Paid Launch",
        description:
          "Expanded paid search and social acquisition into 5 European markets achieving 4.3x blended return on ad spend.",
        link: "https://linkedin.com",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&auto=format&fit=crop&q=80",
        technologies: ["Google Ads", "Meta Ads", "Looker", "Attribution"],
      },
    ],
    education: [
      {
        school: "New York University Stern",
        degree: "B.S. in Marketing & Data Science",
        field: "Digital Analytics & Consumer Strategy",
        startYear: "2015",
        endYear: "2019",
      },
    ],
    socials: {
      linkedin: "https://linkedin.com",
      twitter: "https://x.com",
    },
  }),

  16: makePersona({
    _id: "demo-nadia-karim",
    fullname: "Dr. Nadia Karim",
    username: "nadia-karim",
    email: "dr.nadia.karim@medclinic.fr",
    phoneNumber: "+33 1 42 68 53 10",
    location: "Paris, France",
    category: "Clinical Cardiologist & Researcher",
    urlimage: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&h=800&fit=crop&crop=faces&facepad=2.4&auto=format&q=85",
    about:
      "Board-certified cardiologist and clinical investigator specializing in preventive cardiology, cardiac imaging, and digital remote monitoring. Dedicated to evidence-based patient care and mentoring the next generation of physicians.",
    languages: ["French : Native", "Arabic : Native", "English : Fluent"],
    services: [
      "Preventive Cardiology: Comprehensive cardiovascular risk assessment and long-term care protocols.",
      "Cardiac Diagnostics: Echocardiography, stress testing, and remote telemetry interpretation.",
      "Clinical Research Advisory: Study design, peer review, and medical education workshops.",
    ],
    skills: [
      "Clinical Practice: Echocardiography, ECG Analysis, Preventive Care, Heart Failure",
      "Research: Clinical Trials, Biostatistics, Medical Writing, Peer Review",
      "Digital Health: Remote Patient Monitoring, EHR Systems, Telemedicine",
    ],
    experience: [
      {
        company: "Hopital Saint-Louis Paris",
        role: "Attending Cardiologist",
        startDate: "Nov 2020",
        endDate: "Present",
        description:
          "- Lead outpatient preventive cardiology clinic caring for 1,600+ annual patients.\n- Principal investigator on a multicenter remote blood-pressure monitoring study.",
      },
      {
        company: "Institut du Coeur Lyon",
        role: "Cardiology Fellow",
        startDate: "Nov 2017",
        endDate: "Oct 2020",
        description:
          "- Completed advanced fellowship in non-invasive cardiac imaging and acute coronary care.",
      },
    ],
    projects: [
      {
        title: "CardioTrack Remote Care Program",
        description:
          "Hospital tele-cardiology initiative reducing 30-day heart failure readmissions by 24% across 450 enrolled patients.",
        link: "https://pubmed.ncbi.nlm.nih.gov",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1000&auto=format&fit=crop&q=80",
        technologies: ["Clinical Trial", "Telemedicine", "Cardiology", "Biostatistics"],
      },
    ],
    education: [
      {
        school: "Sorbonne University Medical School",
        degree: "Doctor of Medicine (M.D.)",
        field: "Cardiovascular Medicine",
        startYear: "2011",
        endYear: "2017",
      },
    ],
    socials: {
      linkedin: "https://linkedin.com",
    },
  }),

  17: makePersona({
    _id: "demo-david-lindqvist",
    fullname: "David Lindqvist",
    username: "david-lindqvist",
    email: "david@lindqvistcapital.se",
    phoneNumber: "+46 8 501 24 90",
    location: "Stockholm, Sweden",
    category: "Senior Financial Analyst",
    urlimage: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&h=800&fit=crop&crop=faces&facepad=2.5&auto=format&q=85",
    about:
      "CFA charterholder specializing in corporate valuation, M&A financial modeling, and Nordic technology equities. I translate complex balance sheets and market cycles into clear executive investment recommendations.",
    languages: ["Swedish : Native", "English : Bilingual", "German : Conversational"],
    services: [
      "Financial Modeling: Three-statement models, DCF valuations, and scenario sensitivity analyses.",
      "M&A Due Diligence: Commercial and financial assessment for buy-side and sell-side deals.",
      "FP&A Advisory: Board reporting packs, cash runway planning, and KPI dashboards.",
    ],
    skills: [
      "Finance: DCF & LBO Modeling, Equity Valuation, Corporate Finance, M&A",
      "Tools: Excel VBA, Bloomberg Terminal, Capital IQ, Power BI, Python",
      "Credentials: CFA Charterholder, IFRS Reporting, Risk Management",
    ],
    experience: [
      {
        company: "Nordic Horizon Partners",
        role: "Vice President, Investment Analysis",
        startDate: "Jan 2022",
        endDate: "Present",
        description:
          "- Evaluated 45+ mid-market software and industrial investments across Scandinavia.\n- Built standardized valuation models supporting EUR 320M in deployed capital.",
      },
      {
        company: "SEB Corporate Finance",
        role: "Financial Analyst",
        startDate: "Aug 2018",
        endDate: "Dec 2021",
        description:
          "- Supported 9 cross-border M&A transactions and IPO readiness engagements.",
      },
    ],
    projects: [
      {
        title: "Nordic SaaS Valuation Benchmark",
        description:
          "Quarterly quantitative report tracking revenue multiples, retention ratios, and rule-of-40 metrics across 80 public firms.",
        link: "https://linkedin.com",
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1000&auto=format&fit=crop&q=80",
        technologies: ["DCF Modeling", "Bloomberg", "Power BI", "Python"],
      },
    ],
    education: [
      {
        school: "Stockholm School of Economics",
        degree: "M.Sc. in Finance",
        field: "Corporate Valuation & Capital Markets",
        startYear: "2016",
        endYear: "2018",
      },
    ],
    socials: {
      linkedin: "https://linkedin.com",
    },
  }),

  19: makePersona({
    _id: "demo-lucas-weber",
    fullname: "Lucas Weber",
    username: "lucas-weber",
    email: "lucas@webersec.de",
    phoneNumber: "+49 30 9018 4412",
    location: "Berlin, Germany",
    category: "Cybersecurity & Cloud Architect",
    urlimage: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&h=800&fit=crop&crop=faces&facepad=2.1&auto=format&q=85",
    about:
      "Security architect protecting cloud-native platforms through zero-trust design, automated threat detection, and rigorous penetration testing. Experienced helping fintech and SaaS organizations achieve ISO 27001 and SOC 2 compliance.",
    languages: ["German : Native", "English : Fluent"],
    services: [
      "Cloud Security Architecture: Zero-trust AWS & Kubernetes hardening, IAM governance, and secrets management.",
      "Penetration Testing: Web application, API, and cloud infrastructure red-team assessments.",
      "Compliance Readiness: Technical controls and audit preparation for SOC 2 Type II and ISO 27001.",
    ],
    skills: [
      "Security: Penetration Testing, OWASP, Threat Modeling, SIEM, Zero Trust",
      "Infrastructure: AWS, Terraform, Kubernetes, Linux Hardening, Vault",
      "Scripting: Go, Python, Bash, Automated Security CI/CD Pipelines",
    ],
    experience: [
      {
        company: "VaultGrid Technologies",
        role: "Principal Security Architect",
        startDate: "Feb 2022",
        endDate: "Present",
        description:
          "- Designed zero-trust multi-region cloud infrastructure securing 18M user accounts.\n- Automated container vulnerability scanning across 200+ microservices.",
      },
      {
        company: "RheinCyber Consulting",
        role: "Senior Security Engineer",
        startDate: "Jul 2019",
        endDate: "Jan 2022",
        description:
          "- Delivered 50+ web and cloud penetration tests for European banking and SaaS clients.",
      },
    ],
    projects: [
      {
        title: "SentinelK8s Policy Engine",
        description:
          "Open-source admission controller enforcing least-privilege workloads and runtime anomaly alerts in Kubernetes clusters.",
        link: "https://github.com",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1000&auto=format&fit=crop&q=80",
        technologies: ["Go", "Kubernetes", "OPA", "Terraform"],
      },
    ],
    education: [
      {
        school: "Technical University of Munich",
        degree: "M.Sc. in Information Security",
        field: "Network & Systems Security",
        startYear: "2017",
        endYear: "2019",
      },
    ],
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
    },
  }),

  20: makePersona({
    _id: "demo-elena-morales",
    fullname: "Elena Morales",
    username: "elena-morales",
    email: "hello@elenamorales.es",
    phoneNumber: "+34 93 551 7420",
    location: "Barcelona, Spain",
    category: "Commercial Photographer & Director",
    urlimage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=800&fit=crop&crop=faces&facepad=2.5&auto=format&q=85",
    about:
      "Visual storyteller capturing editorial portraits, architectural light, and short commercial brand films across Europe. Known for natural warm color grading, authentic human moments, and calm on-set direction.",
    languages: ["Spanish : Native", "Catalan : Native", "English : Fluent"],
    services: [
      "Editorial & Portrait Photography: Executive portraits, fashion editorials, and founder stories.",
      "Commercial Brand Films: Concept-to-grade short documentaries and launch reels.",
      "Post-Production: Fine-art retouching and cinema color grading in DaVinci Resolve.",
    ],
    skills: [
      "Photography: Natural & Studio Lighting, Medium Format, Portrait Direction",
      "Video: Cinematography, Storyboarding, DaVinci Resolve, Premiere Pro",
      "Retouching: Capture One, Lightroom Classic, Photoshop",
    ],
    experience: [
      {
        company: "Morales Visual Studio",
        role: "Founder & Lead Photographer",
        startDate: "Jan 2020",
        endDate: "Present",
        description:
          "- Shot 80+ editorial campaigns for lifestyle publications, hospitality groups, and independent designers.",
      },
      {
        company: "Lumina Production House",
        role: "Director of Photography",
        startDate: "May 2017",
        endDate: "Dec 2019",
        description:
          "- Directed visual cinematography for international travel and design documentaries.",
      },
    ],
    projects: [
      {
        title: "Mediterranean Craft Series",
        description:
          "Photo essay and 3-minute film documenting ceramicists, weavers, and architects along the Spanish coast.",
        link: "https://instagram.com",
        image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1000&auto=format&fit=crop&q=80",
        technologies: ["Editorial", "Medium Format", "Color Grading", "Film"],
      },
    ],
    education: [
      {
        school: "ESCAC Barcelona",
        degree: "B.A. in Cinematography",
        field: "Visual Storytelling & Lighting",
        startYear: "2013",
        endYear: "2017",
      },
    ],
    socials: {
      instagram: "https://instagram.com",
      youtube: "https://youtube.com",
      linkedin: "https://linkedin.com",
    },
  }),

  44: makePersona({
    _id: "demo-youssef-benali",
    fullname: "Youssef Benali",
    username: "youssef-benali",
    email: "youssef@benalidesign.ma",
    phoneNumber: "+212 6 61 48 92 15",
    location: "Casablanca, Morocco",
    category: "Industrial & Mobility Designer",
    urlimage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&fit=crop&crop=faces&facepad=2.8&auto=format&q=85",
    about:
      "Industrial designer focused on electric urban mobility, ergonomic consumer hardware, and sustainable manufacturing materials. I bridge concept sketching, precision CAD surfacing, and physical workshop prototyping.",
    languages: ["Arabic : Native", "French : Fluent", "English : Fluent"],
    services: [
      "Concept & Industrial Design: Sketch exploration, ergonomic packaging, and distinctive hardware language.",
      "3D CAD & Surfacing: Production-ready SolidWorks and Alias models engineered for tooling.",
      "Rapid Prototyping: Functional 3D-printed and CNC prototypes for real-world testing.",
    ],
    skills: [
      "CAD: SolidWorks, Autodesk Alias, Rhino 3D, Fusion 360",
      "Rendering: KeyShot, Blender Cycles, Material & CMF Specification",
      "Fabrication: 3D Printing, CNC Machining, Injection Molding DFM",
    ],
    experience: [
      {
        company: "Atlas Mobility Lab",
        role: "Senior Industrial Designer",
        startDate: "Mar 2021",
        endDate: "Present",
        description:
          "- Led exterior and cockpit design for a lightweight electric urban commuter scooter entering production in 2025.\n- Reduced enclosure part count by 32% through modular aluminum casting.",
      },
      {
        company: "Atelier Forma Paris",
        role: "Product Designer",
        startDate: "Sep 2018",
        endDate: "Feb 2021",
        description:
          "- Designed smart home audio and wearable hardware products shipped across 18 countries.",
      },
    ],
    projects: [
      {
        title: "E-Nomad Urban Electric Concept",
        description:
          "Compact modular city vehicle crafted with recycled aluminum body panels and swappable battery packs.",
        link: "https://behance.net",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1000&auto=format&fit=crop&q=80",
        technologies: ["SolidWorks", "KeyShot", "CMF", "Prototyping"],
      },
    ],
    education: [
      {
        school: "ENSCI Les Ateliers Paris",
        degree: "Master in Industrial Design",
        field: "Transportation & Hardware Design",
        startYear: "2016",
        endYear: "2018",
      },
    ],
    socials: {
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com",
    },
  }),

  48: makePersona({
    _id: "demo-hannah-meyer",
    fullname: "Hannah Meyer",
    username: "hannah-meyer",
    email: "hannah@meyerstudio.ch",
    phoneNumber: "+41 44 580 29 14",
    location: "Zurich, Switzerland",
    category: "Editorial & Graphic Designer",
    urlimage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&h=800&fit=crop&crop=faces&facepad=2.5&auto=format&q=85",
    about:
      "Swiss graphic designer rooted in typographic precision, modernist grid systems, and cultural exhibition design. I collaborate with museums, publishers, and architecture studios to produce books, posters, and timeless visual identities.",
    languages: ["German : Native", "English : Fluent", "French : Professional"],
    services: [
      "Editorial & Book Design: Exhibition monographs, magazines, and archival print editions.",
      "Poster & Exhibition Graphics: Wayfinding, cultural posters, and gallery typography.",
      "Visual Systems: Minimalist typographic identities built to age gracefully.",
    ],
    skills: [
      "Typography: Grid Systems, Custom Lettering, Editorial Layout, Prepress",
      "Software: InDesign, Illustrator, Glyphs, Photoshop, Figma",
      "Print: Offset Lithography, Swiss Binding, Risograph, Paper Specification",
    ],
    experience: [
      {
        company: "Kunsthalle Design Office",
        role: "Senior Graphic Designer",
        startDate: "Jan 2021",
        endDate: "Present",
        description:
          "- Designed 18 museum exhibition identities and bilingual art monographs.\n- Winner of the Swiss Design Award for Editorial Typography.",
      },
      {
        company: "Studio Normaal Basel",
        role: "Graphic Designer",
        startDate: "Oct 2018",
        endDate: "Dec 2020",
        description:
          "- Created modular poster series and web archives for European cultural institutions.",
      },
    ],
    projects: [
      {
        title: "Form & Structure Monograph",
        description:
          "320-page hardcover retrospective on postwar Swiss architecture featuring exposed thread binding and custom index grids.",
        link: "https://behance.net",
        image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1000&auto=format&fit=crop&q=80",
        technologies: ["InDesign", "Typography", "Print", "Book Design"],
      },
    ],
    education: [
      {
        school: "Zurich University of the Arts (ZHdK)",
        degree: "B.A. Visual Communication",
        field: "Typography & Editorial Design",
        startYear: "2015",
        endYear: "2018",
      },
    ],
    socials: {
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  }),

  52: makePersona({
    _id: "demo-theo-laurent",
    fullname: "Theo Laurent",
    username: "theo-laurent",
    email: "theo@laurentmotion.ca",
    phoneNumber: "+1 (514) 555-0183",
    location: "Montreal, Canada",
    category: "3D Motion Designer & Art Director",
    urlimage: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800&h=800&fit=crop&crop=faces&facepad=2.5&auto=format&q=85",
    about:
      "3D generalist and motion director creating bold product launch films, kinetic typography, and interactive WebGL visuals for tech and entertainment brands. Focused on tactile shaders, playful physics, and crisp storytelling.",
    languages: ["French : Native", "English : Bilingual"],
    services: [
      "3D Product Films: Photorealistic hardware reveals and animated feature stories.",
      "Motion Identity: Kinetic logo systems, title sequences, and broadcast toolkits.",
      "Interactive 3D: Lightweight Spline and Three.js assets for modern web experiences.",
    ],
    skills: [
      "3D & Rendering: Cinema 4D, Blender, Redshift, Octane, Houdini Basics",
      "Compositing: After Effects, Nuke, DaVinci Resolve",
      "Interactive: Spline 3D, Lottie, Rive, Three.js Integration",
    ],
    experience: [
      {
        company: "Kinetik Studio Montreal",
        role: "Lead Motion Director",
        startDate: "Jun 2021",
        endDate: "Present",
        description:
          "- Directed 25+ product launch trailers for global audio, gaming, and SaaS brands.\n- Built reusable procedural shader pipelines cutting render times by 40%.",
      },
      {
        company: "PixelForge Media",
        role: "3D Motion Artist",
        startDate: "May 2018",
        endDate: "May 2021",
        description:
          "- Animated broadcast packages and music festival stage visuals.",
      },
    ],
    projects: [
      {
        title: "Chroma Synth Launch Film",
        description:
          "60-second abstract 3D animation showcasing acoustic waves, anodized aluminum textures, and dynamic lighting.",
        link: "https://vimeo.com",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&auto=format&fit=crop&q=80",
        technologies: ["Cinema 4D", "Redshift", "After Effects", "Sound Design"],
      },
    ],
    education: [
      {
        school: "Concordia University",
        degree: "B.F.A. in Computation Arts",
        field: "3D Animation & Digital Media",
        startYear: "2014",
        endYear: "2018",
      },
    ],
    socials: {
      instagram: "https://instagram.com",
      youtube: "https://youtube.com",
      linkedin: "https://linkedin.com",
    },
  }),

  56: makePersona({
    _id: "demo-rachel-coleman",
    fullname: "Rachel Coleman",
    username: "rachel-coleman",
    email: "rachel@colemanpress.co.uk",
    phoneNumber: "+44 20 7946 0392",
    location: "London, United Kingdom",
    category: "Investigative Journalist & Editor",
    urlimage: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=800&h=800&fit=crop&crop=faces&facepad=2.5&auto=format&q=85",
    about:
      "Senior journalist and documentary editor covering global technology policy, climate economics, and urban innovation. Published across international print magazines, podcasts, and investigative audio series.",
    languages: ["English : Native", "Arabic : Fluent", "French : Intermediate"],
    services: [
      "Long-Form Reporting: Deep investigative features, profiles, and data-backed essays.",
      "Editorial Consulting: Publication strategy, newsletter architecture, and story editing.",
      "Documentary & Audio: Podcast scriptwriting, interviewing, and narrative production.",
    ],
    skills: [
      "Journalism: Investigative Research, Fact-Checking, Interviewing, FOIA Requests",
      "Editorial: Long-Form Editing, Feature Structuring, AP & Guardian Style",
      "Audio & Data: Descript, Audio Documentary, Data Journalism",
    ],
    experience: [
      {
        company: "The Meridian Review",
        role: "Senior Features Editor",
        startDate: "Jan 2021",
        endDate: "Present",
        description:
          "- Commissioned and edited 60+ cover stories reaching 1.8M monthly subscribers.\n- Co-created a weekly policy podcast ranked Top 10 in UK News.",
      },
      {
        company: "Global Dispatch Bureau",
        role: "Technology Correspondent",
        startDate: "Sep 2017",
        endDate: "Dec 2020",
        description:
          "- Reported from 14 countries on energy transition and digital infrastructure.",
      },
    ],
    projects: [
      {
        title: "Cities After Carbon - Special Issue",
        description:
          "Six-part investigative series exploring how coastal cities redesign transit, housing, and clean energy grids.",
        link: "https://medium.com",
        image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1000&auto=format&fit=crop&q=80",
        technologies: ["Investigative", "Editorial", "Data Reporting", "Podcast"],
      },
    ],
    education: [
      {
        school: "London School of Economics",
        degree: "M.Sc. Media & Communications",
        field: "International Journalism",
        startYear: "2016",
        endYear: "2017",
      },
    ],
    socials: {
      twitter: "https://x.com",
      linkedin: "https://linkedin.com",
    },
  }),

  60: makePersona({
    _id: "demo-meilin-tan",
    fullname: "Mei Lin Tan",
    username: "meilin-tan",
    email: "meilin@tananalytics.sg",
    phoneNumber: "+65 6789 4321",
    location: "Singapore",
    category: "Senior Data Scientist",
    urlimage: "https://images.unsplash.com/photo-1573497019236-17f8177b81e8?w=800&h=800&fit=crop&crop=faces&facepad=2.2&auto=format&q=85",
    about:
      "Data scientist turning raw behavioral and transactional data into forecasting engines, experimentation platforms, and executive intelligence. Focused on practical statistical rigor and measurable product outcomes.",
    languages: ["English : Native", "Mandarin : Native"],
    services: [
      "Predictive Analytics: Churn prediction, demand forecasting, and dynamic pricing models.",
      "Experimentation Systems: Causal inference, uplift modeling, and A/B testing frameworks.",
      "BI & Executive Dashboards: Self-serve dbt data models and clear stakeholder reporting.",
    ],
    skills: [
      "Data Science: Python, Pandas, Scikit-learn, XGBoost, Bayesian Statistics",
      "Data Stack: SQL, dbt, Snowflake, BigQuery, Apache Airflow",
      "Visualization: Tableau, Looker, Metabase, Executive Storytelling",
    ],
    experience: [
      {
        company: "StraitsPay Fintech",
        role: "Lead Data Scientist",
        startDate: "Feb 2022",
        endDate: "Present",
        description:
          "- Built real-time merchant risk scoring models cutting payment fraud losses by 38%.\n- Standardized KPI definitions across 120 analysts using dbt and Snowflake.",
      },
      {
        company: "SeaCommerce Labs",
        role: "Data Scientist",
        startDate: "Jul 2019",
        endDate: "Jan 2022",
        description:
          "- Improved marketplace recommendation click-through rates by 19% across Southeast Asia.",
      },
    ],
    projects: [
      {
        title: "DemandCast Inventory Engine",
        description:
          "Hierarchical time-series forecasting pipeline optimizing warehouse stock levels across 450 retail SKUs.",
        link: "https://github.com",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&auto=format&fit=crop&q=80",
        technologies: ["Python", "Snowflake", "dbt", "Forecasting"],
      },
    ],
    education: [
      {
        school: "National University of Singapore",
        degree: "M.Sc. in Statistics",
        field: "Applied Data Science",
        startYear: "2017",
        endYear: "2019",
      },
    ],
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
    },
  }),

  64: makePersona({
    _id: "demo-daniel-brooks",
    fullname: "Daniel Brooks",
    username: "daniel-brooks",
    email: "dbrooks@brookscounsel.com",
    phoneNumber: "+1 (312) 555-0147",
    location: "Chicago, USA",
    category: "Corporate Attorney & Legal Counsel",
    urlimage: "https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?w=800&h=800&fit=crop&crop=faces&facepad=2.3&auto=format&q=85",
    about:
      "Commercial attorney advising high-growth technology companies and institutional investors on venture financings, M&A transactions, and international data privacy compliance. Pragmatic counsel built for fast-moving founders.",
    languages: ["English : Native"],
    services: [
      "Corporate & Venture Counsel: Incorporation, Series A-C equity rounds, and board governance.",
      "Commercial Contracts: Enterprise SaaS MSAs, licensing agreements, and vendor negotiations.",
      "Privacy & Compliance: GDPR, CCPA, and AI governance frameworks for software businesses.",
    ],
    skills: [
      "Practice Areas: Venture Capital, M&A, Commercial Contracts, IP Licensing",
      "Compliance: GDPR, CCPA, Corporate Governance, Employment Law",
      "Bar Admissions: Illinois State Bar, New York State Bar",
    ],
    experience: [
      {
        company: "Midwest Ventures Legal",
        role: "Partner, Corporate & Technology",
        startDate: "Jan 2021",
        endDate: "Present",
        description:
          "- Closed 35+ venture financings and acquisitions totaling over $480M in deal value.\n- Serve as fractional general counsel for 12 growth-stage B2B companies.",
      },
      {
        company: "Kirkland & Sterling LLP",
        role: "Corporate Associate",
        startDate: "Sep 2017",
        endDate: "Dec 2020",
        description:
          "- Drafted purchase agreements and led regulatory diligence for mid-market buyouts.",
      },
    ],
    projects: [
      {
        title: "Founder Contract Playbook",
        description:
          "Plain-English enterprise SaaS negotiation guide helping startups shorten legal procurement cycles by 45%.",
        link: "https://linkedin.com",
        image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1000&auto=format&fit=crop&q=80",
        technologies: ["SaaS Law", "M&A", "GDPR", "Governance"],
      },
    ],
    education: [
      {
        school: "University of Chicago Law School",
        degree: "Juris Doctor (J.D.)",
        field: "Corporate & Commercial Law",
        startYear: "2014",
        endYear: "2017",
      },
    ],
    socials: {
      linkedin: "https://linkedin.com",
    },
  }),

  68: makePersona({
    _id: "demo-chloe-moreau",
    fullname: "Chloe Moreau",
    username: "chloe-moreau",
    email: "chloe@moreaucreative.fr",
    phoneNumber: "+33 6 48 19 20 77",
    location: "Lyon, France",
    category: "Social Media & Content Strategist",
    urlimage: "https://images.unsplash.com/photo-1548142813-c348350df52b?w=800&h=800&fit=crop&crop=faces&facepad=2.4&auto=format&q=85",
    about:
      "Content strategist helping lifestyle, beauty, and consumer tech brands build loyal organic communities on Instagram, TikTok, and YouTube. Combining sharp creative hooks with clear monthly performance reporting.",
    languages: ["French : Native", "English : Fluent", "Spanish : Intermediate"],
    services: [
      "Social Strategy: Editorial calendars, channel positioning, and short-form video formats.",
      "Creator Partnerships: Influencer casting, campaign briefs, and UGC production.",
      "Community Growth: Audience engagement systems and analytics dashboards.",
    ],
    skills: [
      "Platforms: Instagram, TikTok, YouTube Shorts, LinkedIn, Pinterest",
      "Production: CapCut, Premiere Pro, Canva, Notion Content Systems",
      "Strategy: Creator Marketing, Copywriting, Social Listening, Analytics",
    ],
    experience: [
      {
        company: "Maison Lumiere Paris",
        role: "Head of Social & Content",
        startDate: "Mar 2022",
        endDate: "Present",
        description:
          "- Scaled brand TikTok and Instagram channels from 18K to 340K organic followers in 16 months.\n- Managed 90+ creator collaborations generating 14M organic views.",
      },
      {
        company: "Vague Digital Studio",
        role: "Content Strategist",
        startDate: "Sep 2019",
        endDate: "Feb 2022",
        description:
          "- Built weekly short-form content engines for 10 direct-to-consumer brands.",
      },
    ],
    projects: [
      {
        title: "Summer Rituals Creator Campaign",
        description:
          "30-day multi-creator video series driving 6.2M organic views and a 3.4x lift in branded search traffic.",
        link: "https://instagram.com",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000&auto=format&fit=crop&q=80",
        technologies: ["TikTok", "Instagram", "UGC", "Campaign Strategy"],
      },
    ],
    education: [
      {
        school: "Sciences Po Lyon",
        degree: "Master in Digital Communication",
        field: "Brand Strategy & Social Media",
        startYear: "2017",
        endYear: "2019",
      },
    ],
    socials: {
      instagram: "https://instagram.com",
      tiktok: "https://tiktok.com",
      linkedin: "https://linkedin.com",
    },
  }),

  72: makePersona({
    _id: "demo-mateo-silva",
    fullname: "Mateo Silva",
    username: "mateo-silva",
    email: "mateo@silvainteriors.pt",
    phoneNumber: "+351 21 894 3120",
    location: "Lisbon, Portugal",
    category: "Interior & Spatial Designer",
    urlimage: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=800&h=800&fit=crop&crop=faces&facepad=2.5&auto=format&q=85",
    about:
      "Spatial designer crafting serene residential apartments, boutique cafes, and sculptural lighting installations. Inspired by Atlantic natural light, raw travertine, warm oak joinery, and quiet functional layouts.",
    languages: ["Portuguese : Native", "English : Fluent", "Spanish : Fluent"],
    services: [
      "Interior Architecture: Space planning, bespoke millwork, and full residential renovations.",
      "Hospitality Spaces: Boutique hotels, specialty coffee bars, and curated retail environments.",
      "Lighting & FF&E: Custom furniture curation, natural material palettes, and lighting plans.",
    ],
    skills: [
      "Design Tools: AutoCAD, SketchUp, Rhino, 3ds Max, Corona Renderer",
      "Craft: Custom Joinery Detailing, Lighting Architecture, Textile & Stone Sourcing",
      "Delivery: Contractor Coordination, Budget Management, Turnkey Styling",
    ],
    experience: [
      {
        company: "Atelier Tejo Lisbon",
        role: "Founder & Lead Interior Designer",
        startDate: "Feb 2020",
        endDate: "Present",
        description:
          "- Completed 22 residential and boutique hospitality interiors across Lisbon, Porto, and Algarve.\n- Featured in Architectural Digest Spain and Wallpaper.",
      },
      {
        company: "Nordic Space Studio",
        role: "Interior Architect",
        startDate: "Jun 2017",
        endDate: "Jan 2020",
        description:
          "- Developed bespoke furniture packages and material specifications for hotel suites.",
      },
    ],
    projects: [
      {
        title: "Chiado Limestone Loft",
        description:
          "Historic 180 sqm Lisbon apartment restored with lime-washed walls, fluted oak cabinetry, and custom brass lighting.",
        link: "https://instagram.com",
        image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1000&auto=format&fit=crop&q=80",
        technologies: ["Interior Design", "Custom Joinery", "Lighting", "Renovation"],
      },
      {
        title: "Miradouro Studio Workspace",
        description:
          "Calm sunlit creative studio designed with acoustic timber slats and modular stone worktables.",
        link: "https://instagram.com",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1000&auto=format&fit=crop&q=80",
        technologies: ["Spatial Design", "Acoustics", "FF&E", "Architecture"],
      },
    ],
    education: [
      {
        school: "University of Lisbon",
        degree: "Master in Interior Architecture",
        field: "Spatial & Furniture Design",
        startYear: "2015",
        endYear: "2017",
      },
    ],
    socials: {
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  }),

  76: makePersona({
    _id: "demo-samuel-osei",
    fullname: "Dr. Samuel Osei",
    username: "samuel-osei",
    email: "samuel@oseistructural.ca",
    phoneNumber: "+1 (416) 555-0168",
    location: "Toronto, Canada",
    category: "Civil & Structural Engineer",
    urlimage: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=800&h=800&fit=crop&crop=faces&facepad=2.4&auto=format&q=85",
    about:
      "Licensed structural engineer with a Ph.D. in seismic resilience, leading bridge design, transit stations, and mass-timber commercial structures across North America. Committed to durable, low-carbon public infrastructure.",
    languages: ["English : Native", "French : Intermediate"],
    services: [
      "Structural Engineering: Steel, concrete, and mass-timber primary structural design.",
      "Seismic & Wind Analysis: Finite element modeling and performance-based retrofits.",
      "Project Delivery: Construction engineering, peer reviews, and field inspections.",
    ],
    skills: [
      "Analysis: SAP2000, ETABS, SAFE, ANSYS, Finite Element Modeling",
      "Codes & BIM: CSA, AISC, Eurocode, Revit Structure, Tekla",
      "Specialties: Bridge Engineering, Seismic Retrofitting, Mass Timber",
    ],
    experience: [
      {
        company: "Northern Infrastructure Group",
        role: "Senior Structural Lead",
        startDate: "May 2020",
        endDate: "Present",
        description:
          "- Led structural design for 4 cable-stayed pedestrian and transit bridges valued at $190M.\n- Pioneered hybrid CLT mass-timber floor systems cutting embodied carbon by 36%.",
      },
      {
        company: "Arup Canada",
        role: "Structural Engineer",
        startDate: "Sep 2016",
        endDate: "Apr 2020",
        description:
          "- Delivered seismic analysis and foundation engineering for high-rise civic buildings.",
      },
    ],
    projects: [
      {
        title: "Harbourfront Pedestrian Bridge",
        description:
          "115-meter slender steel arch bridge engineered for harsh lakefront wind dynamics and 100-year service life.",
        link: "https://linkedin.com",
        image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1000&auto=format&fit=crop&q=80",
        technologies: ["SAP2000", "Steel Arch", "Seismic", "BIM"],
      },
    ],
    education: [
      {
        school: "University of Toronto",
        degree: "Ph.D. in Structural Engineering",
        field: "Seismic Resilience & Composite Materials",
        startYear: "2012",
        endYear: "2016",
      },
    ],
    socials: {
      linkedin: "https://linkedin.com",
    },
  }),

  80: makePersona({
    _id: "demo-leila-alfarsi",
    fullname: "Leila Al-Farsi",
    username: "leila-alfarsi",
    email: "leila@alfarsiadvisory.sa",
    phoneNumber: "+966 50 384 9120",
    location: "Riyadh, Saudi Arabia",
    category: "Management Consultant & Strategy Lead",
    urlimage: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=800&fit=crop&crop=faces&facepad=2.5&auto=format&q=85",
    about:
      "Strategy director partnering with executive teams across the GCC on digital transformation, market entry, and operational excellence. Proven track record aligning C-suite vision with measurable quarterly execution.",
    languages: ["Arabic : Native", "English : Bilingual"],
    services: [
      "Corporate Strategy: Market expansion roadmaps, competitive positioning, and portfolio planning.",
      "Digital Transformation: Operating model redesign, enterprise PMO, and governance.",
      "Operational Excellence: Supply chain optimization and KPI performance management.",
    ],
    skills: [
      "Strategy: Market Sizing, Operating Models, Post-Merger Integration, Board Advisory",
      "Execution: Enterprise PMO, Change Management, OKR Architecture, Financial Modeling",
      "Industries: Logistics, Healthcare, Retail, Public Sector Transformation",
    ],
    experience: [
      {
        company: "Crescent Strategy Partners",
        role: "Engagement Director",
        startDate: "Jan 2021",
        endDate: "Present",
        description:
          "- Led a 14-consultant transformation program for a regional logistics operator, lifting on-time delivery to 98.4%.\n- Advised 6 national enterprises on 5-year digital growth roadmaps.",
      },
      {
        company: "Bain & Company Middle East",
        role: "Senior Strategy Consultant",
        startDate: "Sep 2017",
        endDate: "Dec 2020",
        description:
          "- Delivered commercial due diligence and market entry strategies across Saudi Arabia and UAE.",
      },
    ],
    projects: [
      {
        title: "National Logistics Digitization",
        description:
          "End-to-end operating model and ERP rollout uniting 28 regional distribution hubs under real-time executive telemetry.",
        link: "https://linkedin.com",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1000&auto=format&fit=crop&q=80",
        technologies: ["Strategy", "Transformation", "PMO", "Operations"],
      },
    ],
    education: [
      {
        school: "INSEAD",
        degree: "Master of Business Administration (MBA)",
        field: "Corporate Strategy & Leadership",
        startYear: "2016",
        endYear: "2017",
      },
    ],
    socials: {
      linkedin: "https://linkedin.com",
      twitter: "https://x.com",
    },
  }),
};

// Map all 160 theme IDs (every 8-color family) to its unique representative persona
const FAMILY_ID_MAP = {
  // Family 1: classic-glass -> Adam Carter
  1: 1, 25: 1, 26: 1, 27: 1, 84: 1, 85: 1, 86: 1, 87: 1,
  // Family 2: tabbed-pro -> Clara Bennett
  2: 2, 3: 2, 6: 2, 7: 2, 8: 2, 9: 2, 10: 2, 13: 2,
  // Family 3: vertical-showcase -> Omar Al-Mansour
  4: 4, 5: 4, 12: 4, 88: 4, 89: 4, 90: 4, 91: 4, 92: 4,
  // Family 4: space-hud -> Kenji Takahashi
  11: 11, 28: 11, 29: 11, 30: 11, 93: 11, 94: 11, 95: 11, 96: 11,
  // Family 5: bento-glass -> Sofia Rossi
  14: 14, 31: 14, 32: 14, 33: 14, 97: 14, 98: 14, 99: 14, 100: 14,
  // Family 6: aurora-bento -> Marcus Vance
  15: 15, 24: 15, 34: 15, 35: 15, 101: 15, 102: 15, 103: 15, 104: 15,
  // Family 7: editorial-magazine -> Dr. Nadia Karim
  16: 16, 23: 16, 36: 16, 37: 16, 105: 16, 106: 16, 107: 16, 108: 16,
  // Family 8: sticky-sidebar -> David Lindqvist
  17: 17, 18: 17, 38: 17, 39: 17, 109: 17, 110: 17, 111: 17, 112: 17,
  // Family 9: cyber-terminal -> Lucas Weber
  19: 19, 22: 19, 40: 19, 41: 19, 113: 19, 114: 19, 115: 19, 116: 19,
  // Family 10: centered-spotlight -> Elena Morales
  20: 20, 21: 20, 42: 20, 43: 20, 117: 20, 118: 20, 119: 20, 120: 20,
  // Family 11: split-stage -> Youssef Benali
  44: 44, 45: 44, 46: 44, 47: 44, 121: 44, 122: 44, 123: 44, 124: 44,
  // Family 12: swiss-poster -> Hannah Meyer
  48: 48, 49: 48, 50: 48, 51: 48, 125: 48, 126: 48, 127: 48, 128: 48,
  // Family 13: brutal-studio -> Theo Laurent
  52: 52, 53: 52, 54: 52, 55: 52, 129: 52, 130: 52, 131: 52, 132: 52,
  // Family 14: magazine-press -> Amira Haddad
  56: 56, 57: 56, 58: 56, 59: 56, 133: 56, 134: 56, 135: 56, 136: 56,
  // Family 15: folder-tabs -> Priya Nair
  60: 60, 61: 60, 62: 60, 63: 60, 137: 60, 138: 60, 139: 60, 140: 60,
  // Family 16: paper-resume -> Daniel Brooks
  64: 64, 65: 64, 66: 64, 67: 64, 141: 64, 142: 64, 143: 64, 144: 64,
  // Family 17: cover-card -> Chloe Moreau
  68: 68, 69: 68, 70: 68, 71: 68, 145: 68, 146: 68, 147: 68, 148: 68,
  // Family 18: arch-canvas -> Mateo Silva
  72: 72, 73: 72, 74: 72, 75: 72, 149: 72, 150: 72, 151: 72, 152: 72,
  // Family 19: center-chronicle -> Dr. Samuel Osei
  76: 76, 77: 76, 78: 76, 79: 76, 153: 76, 154: 76, 155: 76, 156: 76,
  // Family 20: banded-agency -> Leila Al-Farsi
  80: 80, 81: 80, 82: 80, 83: 80, 157: 80, 158: 80, 159: 80, 160: 80,
  // Family 21: monolith-rail -> Omar Al-Mansour
  161: 4, 162: 4, 163: 4, 164: 4, 165: 4, 166: 4, 167: 4, 168: 4,
  // Family 22: gallery-frame -> Elena Morales
  169: 20, 170: 20, 171: 20, 172: 20, 173: 20, 174: 20, 175: 20, 176: 20,
  // Family 23: horizon-ribbon -> Daniel Brooks
  177: 64, 178: 64, 179: 64, 180: 64, 181: 64, 182: 64, 183: 64, 184: 64,
  // Family 24: minimal-folio -> Clara Bennett
  185: 2, 186: 2, 187: 2, 188: 2, 189: 2, 190: 2, 191: 2, 192: 2,
  // Family 25: studio-mosaic -> Sofia Rossi
  193: 14, 194: 14, 195: 14, 196: 14, 197: 14, 198: 14, 199: 14, 200: 14,
  // Family 26: executive-slate -> Leila Al-Farsi
  201: 80, 202: 80, 203: 80, 204: 80, 205: 80, 206: 80, 207: 80, 208: 80,
  // Family 27: card-deck -> Marcus Vance
  209: 15, 210: 15, 211: 15, 212: 15, 213: 15, 214: 15, 215: 15, 216: 15,
  // Family 28: diagonal-cut -> Theo Laurent
  217: 52, 218: 52, 219: 52, 220: 52, 221: 52, 222: 52, 223: 52, 224: 52,
  // Family 29: ledger-sheet -> David Lindqvist
  225: 17, 226: 17, 227: 17, 228: 17, 229: 17, 230: 17, 231: 17, 232: 17,
  // Family 30: spotlight-band -> Chloe Moreau
  233: 68, 234: 68, 235: 68, 236: 68, 237: 68, 238: 68, 239: 68, 240: 68,
  // Family 31: capsule-dock -> Adam Carter
  241: 1, 242: 1, 243: 1, 244: 1, 245: 1, 246: 1, 247: 1, 248: 1,
  // Family 32: dual-pane -> Dr. Nadia Karim
  249: 16, 250: 16, 251: 16, 252: 16, 253: 16, 254: 16, 255: 16, 256: 16,
  // Family 33: journal-column -> Amira Haddad
  257: 56, 258: 56, 259: 56, 260: 56, 261: 56, 262: 56, 263: 56, 264: 56,
  // Family 34: blueprint-grid -> Dr. Samuel Osei
  265: 76, 266: 76, 267: 76, 268: 76, 269: 76, 270: 76, 271: 76, 272: 76,
  // Family 35: atelier-portrait -> Mateo Silva
  273: 72, 274: 72, 275: 72, 276: 72, 277: 72, 278: 72, 279: 72, 280: 72,
  // Family 36: nordic-blocks -> Hannah Meyer
  281: 48, 282: 48, 283: 48, 284: 48, 285: 48, 286: 48, 287: 48, 288: 48,
  // Family 37: metro-tiles -> Kenji Takahashi
  289: 11, 290: 11, 291: 11, 292: 11, 293: 11, 294: 11, 295: 11, 296: 11,
  // Family 38: pill-workspace -> Priya Nair
  297: 60, 298: 60, 299: 60, 300: 60, 301: 60, 302: 60, 303: 60, 304: 60,
  // Family 39: prestige-crest -> Lucas Weber
  305: 19, 306: 19, 307: 19, 308: 19, 309: 19, 310: 19, 311: 19, 312: 19,
  // Family 40: horizon-split -> Youssef Benali
  313: 44, 314: 44, 315: 44, 316: 44, 317: 44, 318: 44, 319: 44, 320: 44,
  // Family 41: book-spread -> Amira Haddad
  321: 56, 322: 56, 323: 56, 324: 56, 325: 56, 326: 56, 327: 56, 328: 56,
  // Family 42: tri-pillar -> Sofia Rossi
  329: 14, 330: 14, 331: 14, 332: 14, 333: 14, 334: 14, 335: 14, 336: 14,
};

// Map extra 6-color expansions (IDs 337..588) to their exact family persona
const EXTRA_RANGE_MAP = [
  [337, 342, 1],   // Family 1
  [343, 348, 2],   // Family 2
  [349, 354, 4],   // Family 3
  [355, 360, 11],  // Family 4
  [361, 366, 14],  // Family 5
  [367, 372, 15],  // Family 6
  [373, 378, 16],  // Family 7
  [379, 384, 17],  // Family 8
  [385, 390, 19],  // Family 9
  [391, 396, 20],  // Family 10
  [397, 402, 44],  // Family 11
  [403, 408, 48],  // Family 12
  [409, 414, 52],  // Family 13
  [415, 420, 56],  // Family 14
  [421, 426, 60],  // Family 15
  [427, 432, 64],  // Family 16
  [433, 438, 68],  // Family 17
  [439, 444, 72],  // Family 18
  [445, 450, 76],  // Family 19
  [451, 456, 80],  // Family 20
  [457, 462, 4],   // Family 21
  [463, 468, 20],  // Family 22
  [469, 474, 64],  // Family 23
  [475, 480, 2],   // Family 24
  [481, 486, 14],  // Family 25
  [487, 492, 80],  // Family 26
  [493, 498, 15],  // Family 27
  [499, 504, 52],  // Family 28
  [505, 510, 17],  // Family 29
  [511, 516, 68],  // Family 30
  [517, 522, 1],   // Family 31
  [523, 528, 16],  // Family 32
  [529, 534, 56],  // Family 33
  [535, 540, 76],  // Family 34
  [541, 546, 72],  // Family 35
  [547, 552, 48],  // Family 36
  [553, 558, 11],  // Family 37
  [559, 564, 60],  // Family 38
  [565, 570, 19],  // Family 39
  [571, 576, 44],  // Family 40
  [577, 582, 56],  // Family 41
  [583, 588, 14],  // Family 42
];
for (const [start, end, personaKey] of EXTRA_RANGE_MAP) {
  for (let id = start; id <= end; id++) {
    FAMILY_ID_MAP[id] = personaKey;
  }
}

export function getDemoPersona(themeId) {
  const familyKey = FAMILY_ID_MAP[Number(themeId)] || 1;
  return DEMO_PERSONAS[familyKey] || adamData;
}
