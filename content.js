// Edit this file only. Empty links and empty lists are hidden on the page.
window.SITE = {
  name: "Rahul Talreja",
  handle: "rahul70-code",
  role: "Technical lead",
  tagline: "I build enterprise backend systems, developer tools and AI applications.",
  location: "Pune, Maharashtra, India",
  about: [
    "I'm a technical lead in Pune with 6+ years of building enterprise-scale distributed systems. Day to day I lead backend architecture and AI work on Avaya's social media hub, the platform that connects Twitter/X, Facebook and Instagram to contact centers.",
    "Away from the day job, I explain system design, AWS and AI in plain language on Instagram (@archwithrahul), and write about what I build on Medium and DEV. My Quora answers have passed 3 million views.",
    "My side projects lean towards privacy and running things on your own machine: DairyGPT is a journal whose AI runs locally, and db-unkernal lets you query databases from a browser tab.",
    "When I'm not at a keyboard I'm playing badminton, travelling, or contributing to society."
  ],
  // Leave "" to hide. Use full URLs; for email use "you@example.com".
  links: {
    github: "https://github.com/rahul70-code",
    npm: "https://www.npmjs.com/package/db-unkernal",
    linkedin: "https://www.linkedin.com/in/rahul-talreja-84097b167/",
    x: "https://x.com/jior3257",
    quora: "https://www.quora.com/profile/Rahul-Talreja-13",
    medium: "https://medium.com/@talrejarahul51",
    leetcode: "https://leetcode.com/u/rt5420/",
    instagram: "https://www.instagram.com/rahultalreja01/",
    archwithrahul: "https://www.instagram.com/archwithrahul/",
    facebook: "https://www.facebook.com/talrejar/",
    email: "jior3257@gmail.com"
  },
  work: [
    { role: "Technical Lead", org: "Infinite Computer Solution (Avaya SMH)", period: "Jun 2025 – Present",
      note: "Enterprise social media hub for contact centers. Shipped the XChat end-to-end-encrypted DM integration ahead of X's deadline. Built an AI log analyser (pip/npm) that compresses 50 MB logs to 5–10 KB for AI root-cause analysis, used as a JIRA plugin. Led Node.js 8→18 and Redis 4→LTS migrations on Docker Swarm/Kubernetes, and a Ruby 2.6→3.2 / Rails 5.2→6.1 upgrade with a 3x performance gain." },
    { role: "SDE II", org: "Outsized.com", orgUrl: "https://outsized.com", period: "Jan 2024 – Jun 2025",
      note: "Talent marketplace for Fortune 500 clients. Event-driven onboarding on SQS, EventBridge and Lambda (+30% completion), matching API latency down 45%, Elasticsearch revamp (3x faster search), and an AI matching engine at 85% accuracy that lifted placements 40%." },
    { role: "Senior Backend Engineer", org: "Precitaste", orgUrl: "https://precitaste.com", period: "May 2021 – Dec 2023",
      note: "Domain-driven microservices that cut release cycles from weeks to days, an ML data-labelling tool (React + Node.js), and a real-time KPI pipeline handling 50K+ daily data points with Azure and Power BI." },
    { role: "Full Stack Engineer", org: "Helo.ai", orgUrl: "https://helo.ai", period: "Jan 2020 – May 2021",
      note: "Messaging platform handling 1 billion SMS a month at 99.95% delivery and 10K requests/sec peak, with circuit-breaker fault tolerance and DLT components for banking clients." },
    { role: "Jr Backend Developer", org: "Orbo.ai", orgUrl: "https://orbo.ai", period: "Aug 2019 – Dec 2019",
      note: "Backend for an AI image-enhancement product (up to 4K), plus API rate limiting and payment integration on the MEAN stack." }
  ],
  projects: [
    { name: "db-unkernal", url: "https://github.com/rahul70-code/db-unkernal", featured: true, img: "assets/db-workbench.jpg",
      desc: "Open-source database workbench in the browser. Rust drivers compiled to WebAssembly for PostgreSQL, MySQL, Redis, MongoDB, Cassandra and Qdrant, plus a small local bridge. Try: npx db-unkernal@latest",
      tags: ["Rust", "WebAssembly", "React", "npm"] },
    { name: "Nirlopa Games", url: "https://nirlopagames.com",
      desc: "Real-time multiplayer tournament platform with Socket.io matchmaking and Razorpay payments; 30% throughput improvement.",
      tags: ["Node.js", "TypeScript", "Socket.io"] },
    { name: "DairyGPT", url: "https://github.com/rahul70-code/diarygpt", live: "https://dairygpt.onrender.com", img: "assets/dairygpt-chat.jpg",
      desc: "AI journal with voice, mood insights and memory across entries. Runs locally with Ollama by default; cloud providers are opt-in.",
      tags: ["JavaScript", "Ollama", "LLMs"] },
    { name: "Order processing system", url: "https://github.com/rahul70-code/aws-order-processing-system",
      desc: "Event-driven serverless orders: API Gateway, Lambda, SNS and SQS fan-out, DynamoDB, with an AI fraud check, defined in AWS CDK.",
      tags: ["TypeScript", "AWS CDK", "Serverless"] },
    { name: "faultline-ai", url: "https://github.com/rahul70-code/faultline-ai",
      desc: "TypeScript tool with scanners, risk scoring and report generation.",
      tags: ["TypeScript"] },
    { name: "Code review preprocessors", url: "",
      desc: "Python package that cleans, deduplicates, classifies and scores source code and docs before they reach an LLM.",
      tags: ["Python", "LLM tooling"] },
    { name: "Trading bot (paper)", url: "",
      desc: "Rust bot for Binance spot: SMA/EMA strategy, backtester and simulated live trading. Never places real orders.",
      tags: ["Rust", "Backtesting"] },
    { name: "LLM-as-a-judge", url: "",
      desc: "Small evaluation script that grades RAG answers for faithfulness against a strict JSON schema.",
      tags: ["Python", "Evals"] }
  ],
  demos: [
    { id: "dairygpt", name: "DairyGPT", tag: "AI journal · RAG · Gemini / Ollama",
      blurb: "Write entries (or dictate them), ask questions across your whole diary, and let a short \"Me\" profile keep the chat grounded. These are real screenshots of the hosted demo with sample data.",
      links: [{ label: "Live demo ↗", url: "https://dairygpt.onrender.com" }, { label: "Source", url: "https://github.com/rahul70-code/diarygpt" }],
      note: "Free hosting: the first load after a quiet spell can take up to a minute to wake.",
      shots: [
        { src: "assets/dairygpt-journal.jpg", caption: "Journal library with sample entries" },
        { src: "assets/dairygpt-chat.jpg", caption: "Ask the diary: answers drawn from your own entries" },
        { src: "assets/dairygpt-insights.jpg", caption: "Mood patterns across entries" },
        { src: "assets/dairygpt-me.jpg", caption: "\"Me\" profile the assistant keeps as memory" }
      ],
      anim: { type: "chat", q: "What patterns do you see in my mood this month?",
        a: "Looking across your entries, I see a clear rhythm between heavy, high-tension stress and genuine moments of lightness.\n\n• Night vs daylight: anxiety spikes in the dark, like waking at 3 a.m. doing rent maths in your head.\n• Quick repair: when you snapped at Sam over the dishes, you stepped back, apologised and talked it through.\n• Unhurried joy: reading on the balcony, the data course news, the mountain trip." } },
    { id: "db-unkernal", name: "db-unkernal", tag: "Rust · WebAssembly · React · npm",
      blurb: "A database workbench that runs in a browser tab. The protocols and TLS are Rust compiled to WebAssembly; a tiny local bridge only forwards bytes. Screenshots use built-in demo data.",
      links: [{ label: "npm", url: "https://www.npmjs.com/package/db-unkernal" }, { label: "Source", url: "https://github.com/rahul70-code/db-unkernal" }],
      note: "Try it: npx db-unkernal@latest (Node 18+, macOS or Linux).",
      shots: [
        { src: "assets/db-workbench.jpg", caption: "SQL editor, table cards and results" },
        { src: "assets/db-console.jpg", caption: "Console with \\d and history" },
        { src: "assets/db-connect.jpg", caption: "Connect to PostgreSQL, MySQL, Redis, MongoDB, Cassandra, Qdrant" }
      ],
      anim: { type: "term", lines: [
        { t: "$ npx db-unkernal@latest", cmd: true },
        { t: "db-unkernal bridge on http://127.0.0.1:7432/#token=…" },
        { t: "Keep this link private: it grants access to databases reachable from this machine." },
        { t: "→ opens the workbench in your browser", dim: true } ] } }
  ],
  skills: ["Node.js", "NestJS", "Ruby on Rails", "PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "Docker", "Kubernetes", "RAG", "AWS Bedrock", "Ollama", "Rust", "TypeScript", "Python", "JavaScript", "WebAssembly", "AWS", "React", "LLM applications"],
  writing: [
    { title: "How I built a 9-stage log analysis pipeline that writes its own incident reports", note: "Medium", url: "https://medium.com/@talrejarahul51/how-i-built-a-9-stage-log-analysis-pipeline-that-writes-its-own-incident-reports-d32e0884f336" },
    { title: "I stopped sending raw logs to LLMs. Everything changed.", note: "Medium", url: "https://medium.com/@talrejarahul51/i-stopped-sending-raw-logs-to-llms-everything-changed-7b0a7b2d7d19" },
    { title: "How CLAUDE.md saves you 80% of your AI coding tokens", note: "Medium", url: "https://medium.com/@talrejarahul51/how-claude-md-saves-you-85-of-your-ai-coding-tokens-with-real-examples-from-dairygpt-fcebd090c0e6" },
    { title: "I built a private AI journal. Here's how it actually works", note: "Medium · May 2026", url: "https://medium.com/@talrejarahul51/i-built-a-private-ai-journal-heres-how-it-actually-works-c3dcdac0939f" },
    { title: "Building a private RAG system: lessons from a local-first AI journal", note: "DEV · May 2026", url: "https://dev.to/rahul_talreja_946a8621542/building-a-private-rag-system-lessons-from-a-local-first-ai-journal-2dol" }
  ],
  recognition: [
    { title: "AWS Solutions Architect", note: "Certification, Amazon Web Services" },
    { title: "3M views on Quora", note: "", url: "https://www.quora.com/profile/Rahul-Talreja-13" },
    { title: "Best Team Member", note: "Vivaconnect DLT" },
    { title: "BTS Hero", note: "Interproductec" }
  ],
  creator: {
    handle: "@archwithrahul",
    url: "https://www.instagram.com/archwithrahul/",
    title: "Software Architect",
    desc: "System design, AWS & AI, explained simply."
  },
  hobbies: [
    { title: "Badminton", note: "" },
    { title: "Travelling", note: "" }
  ],
  lifestyle: [
    { title: "Contributing to society", note: "" }
  ]
};
