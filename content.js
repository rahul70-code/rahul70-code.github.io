// Edit this file only. Empty links and empty lists are hidden on the page.
window.SITE = {
  name: "Rahul Talreja",
  handle: "rahul70-code",
  role: "Technical lead",
  tagline: "I build backend systems, developer tools and AI applications.",
  location: "",            // e.g. "Bengaluru, India"
  about: [
    "Technical lead at Avaya. I work on backend systems and ship side projects in Rust, TypeScript and Python."
    // Add more paragraphs about yourself here.
  ],
  // Leave "" to hide. Use full URLs; for email use "you@example.com".
  links: {
    github: "https://github.com/rahul70-code",
    npm: "https://www.npmjs.com/package/db-unkernal",
    linkedin: "",
    x: "",
    medium: "",
    leetcode: "",
    instagram: "",
    facebook: "",
    email: ""
  },
  work: [
    { role: "Technical Lead", org: "Avaya", period: "", note: "" }
    // { role: "...", org: "...", period: "2021 – 2023", note: "What you did." }
  ],
  projects: [
    { name: "db-unkernal", url: "https://github.com/rahul70-code/db-unkernal", featured: true,
      desc: "Open-source database workbench in the browser. Rust drivers compiled to WebAssembly for PostgreSQL, MySQL, Redis, MongoDB, Cassandra and Qdrant, plus a small local bridge. Try: npx db-unkernal@latest",
      tags: ["Rust", "WebAssembly", "React", "npm"] },
    { name: "DairyGPT", url: "https://github.com/rahul70-code/diarygpt",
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
  skills: ["Rust", "TypeScript", "Python", "JavaScript", "WebAssembly", "AWS", "Node.js", "React", "LLM applications"],
  hobbies: [
    // { title: "Cricket", note: "Weekend matches." }
  ],
  lifestyle: [
    // { title: "Morning runs", note: "5 km before work." }
  ]
};
