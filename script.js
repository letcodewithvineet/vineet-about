/*
 * Vineet Assistant — PDF-powered chat (drop-in replacement)
 * Uses your existing DOM IDs & classes: #open-chat, #chat-widget, #close-chat,
 * #chat-body, #chat-input, #send-btn and .message/.user-message/.bot-message
 */

// --- Knowledge base distilled from Vineet_Resume_Sept2025.pdf ---
const KB = {
  summary:
    "Dynamic and results-oriented SDET & QA Automation Engineer with strong experience designing robust end-to-end test frameworks; proven Agile delivery for multinational clients.",
  skills: [
    "Cypress",
    "Selenium",
    "TestNG",
    "JUnit",
    "Rest Assured",
    "GraphQL",
    "Postman",
    "GitLab",
    "Azure",
    "Bitbucket",
    "Functional/Regression/Smoke/Integration testing",
    "Datadog (RUM, logs, synthetics)",
  ],
  experience: [
    {
      company: "Bounteous x Accolite",
      title: "QA Functional & Automation Engineer",
      period: "Feb 2025 – Present, Remote",
      highlights: [
        "Automation across Tribute Technology suite (Tribute Book, Tribute Video, Ecommerce Legacy, Front Runner, Front Runner Pro, TCO, Funeral Tech).",
        "End-to-end QA for high-quality releases.",
      ],
    },
    {
      company: "LTIMindtree Ltd.",
      title: "QA Functional & Automation Engineer",
      period: "Oct 2021 – Feb 2025, Powai, Mumbai",
      highlights: [
        "Cypress & Selenium (POM), Cucumber BDD for UI/API.",
        "Led testing for Coldwell Banker platforms & Exclusive Look; API tests with Postman & GraphQL; Datadog monitoring.",
      ],
    },
    {
      company: "Hexaware Technology Ltd.",
      title: "Software Tester",
      period: "Jun 2019 – Oct 2020, Navi Mumbai",
      highlights: [
        "Manual/functional testing for ticketing systems; Java Selenium UI automation; configuration accuracy.",
        "ALM/JIRA defect life-cycle management.",
      ],
    },
    {
      company: "Conneqt Business Solutions Limited",
      title: "Associate",
      period: "Jul 2018 – Mar 2019, Thane",
      highlights: ["Network testing and enterprise support solutions."],
    },
  ],
  projects: [
    {
      name: "eCommerce Legacy Touch",
      tech: "Shopify",
      role: "Full-stack QA Engineer",
    },
    {
      name: "Front Runner & Front Runner Pro",
      tech: "Web + Mgmt + Florist + Tribute",
      role: "Full-stack QA Engineer",
    },
    {
      name: "Funeral Tech",
      tech: "Industry solution suite",
      role: "Full-stack QA Engineer",
    },
    {
      name: "Coldwell Banker",
      tech: "Next.js, React, Django, REST, Datadog",
      wins: ["+80% coverage", "Optimized regression/smoke"],
    },
    {
      name: "Exclusive Look",
      tech: "Angular, Django, GraphQL",
      wins: ["30% faster E2E", "GraphQL validations"],
    },
    {
      name: "Coldwell Banker Homes",
      tech: ".NET + JS, SQL, REST",
      wins: ["+40% coverage", "On-time deployments"],
    },
  ],
  education: [
    "B.Sc. IT — Birla College, University of Mumbai (2015–2018)",
    "HSC — Panna Jr College, University of Mumbai (2013–2015)",
    "SSC — Don Bosco English High School (2013)",
  ],
  certs: [
    "E2E Cypress Automation (LTIMindtree, 2022)",
    "CAST (Excelsis, 2021)",
    "Core Java, JUnit, TestNG, UI & API Selenium (Excelsis, 2021)",
    "MERN Full Stack Developer (Coding Ninja, 2024–2025)",
    "GenAI for Everyone & IBM WatsonxAI (LTIMindtree, 2024)",
  ],
  personal: {
    dob: "20 March 1997",
    languages: ["English", "Hindi", "Marathi"],
    strengths: ["Adaptable", "Detail-oriented", "Active listener"],
  },
  contact: {
    phone: "+91-7498367949",
    email: "this.vineetpandey@gmail.com",
    linkedin: "https://www.linkedin.com/in/vineetpandey",
  },
};

// --- Intent detection + fallback retrieval ---
function normalize(s) {
  return (s || "").toLowerCase();
}

const INTENTS = [
  {
    key: "summary",
    tests: ["summary", "about", "overview", "who is vineet", "intro"],
  },
  {
    key: "skills",
    tests: [
      "skills",
      "competenc",
      "stack",
      "tools",
      "technology",
      "tech stack",
    ],
  },
  {
    key: "experience",
    tests: [
      "experience",
      "work history",
      "companies",
      "roles",
      "job",
      "career",
    ],
  },
  {
    key: "projects",
    tests: ["projects", "highlights", "case studies", "portfolio"],
  },
  { key: "education", tests: ["education", "degree", "college", "school"] },
  {
    key: "certs",
    tests: ["certification", "certifications", "courses", "training"],
  },
  { key: "contact", tests: ["contact", "email", "phone", "linkedin", "reach"] },
  {
    key: "personal",
    tests: ["personal", "dob", "languages", "strengths", "bio"],
  },
];

function detectIntent(q) {
  const nq = normalize(q);
  for (const it of INTENTS) {
    for (const t of it.tests) if (nq.includes(t)) return it.key;
  }
  // small heuristics
  if (/(cypress|selenium|rest|postman|graphql|datadog)/.test(nq))
    return "skills";
  if (
    /(bounteous|accolite|ltimindtree|hexaware|conneqt|experience|role)/.test(nq)
  )
    return "experience";
  if (/(project|coldwell|exclusive|front runner|funeral|shopify)/.test(nq))
    return "projects";
  return null;
}

function answer(intent, q) {
  switch (intent) {
    case "summary":
      return KB.summary;

    case "skills":
      return "Key skills: " + KB.skills.join(", ") + ".";

    case "experience":
      return KB.experience
        .map(
          (e) =>
            `• ${e.company} — ${e.title} (${e.period}). ${(
              e.highlights || []
            ).join(" ")}`
        )
        .join("\n");

    case "projects":
      return KB.projects
        .map(
          (p) =>
            "• " +
            p.name +
            (p.tech ? ` — ${p.tech}` : "") +
            (p.wins ? ` — Wins: ${p.wins.join("; ")}` : "") +
            (p.role ? ` — Role: ${p.role}` : "")
        )
        .join("\n");

    case "education":
      return KB.education.map((x) => "• " + x).join("\n");

    case "certs":
      return KB.certs.map((x) => "• " + x).join("\n");

    case "personal":
      return `DOB: ${KB.personal.dob}\nLanguages: ${KB.personal.languages.join(
        ", "
      )}\nStrengths: ${KB.personal.strengths.join(", ")}`;

    case "contact":
      return `Phone: ${KB.contact.phone}\nEmail: ${KB.contact.email}\nLinkedIn: ${KB.contact.linkedin}`;

    default:
      // Fallback: simple keyword-overlap retrieval across all sections
      const nq = normalize(q);
      const docs = [];
      docs.push(["summary", KB.summary]);
      docs.push(["skills", KB.skills.join(", ")]);
      docs.push([
        "experience",
        KB.experience
          .map((e) =>
            [e.company, e.title, e.period, (e.highlights || []).join(" ")].join(
              " — "
            )
          )
          .join("\n"),
      ]);
      docs.push([
        "projects",
        KB.projects
          .map((p) =>
            [p.name, p.tech, (p.wins || []).join(" "), p.role]
              .filter(Boolean)
              .join(" — ")
          )
          .join("\n"),
      ]);
      docs.push(["education", KB.education.join(" | ")]);
      docs.push(["certs", KB.certs.join(" | ")]);
      docs.push([
        "personal",
        `DOB ${KB.personal.dob}; Lang ${KB.personal.languages.join(", ")}`,
      ]);
      docs.push(["contact", Object.values(KB.contact).join(" | ")]);

      let best = docs[0],
        scoreBest = 0;
      for (const d of docs) {
        const text = normalize(d[1]);
        const tokens = nq.split(/[^a-z0-9+]+/).filter(Boolean);
        let score = 0;
        for (const t of tokens) if (text.includes(t)) score += 1;
        if (score > scoreBest) {
          scoreBest = score;
          best = d;
        }
      }
      if (scoreBest === 0)
        return "I didn’t find that in Vineet’s resume. Try asking about his experience, projects, skills, education, or contact details.";
      return best[1];
  }
}

// --- UI wiring (keeps your existing structure/styles) ---
document.addEventListener("DOMContentLoaded", () => {
  const openChatButton = document.getElementById("open-chat");
  const chatWidget = document.getElementById("chat-widget");
  const closeChatButton = document.getElementById("close-chat");
  const chatBody = document.getElementById("chat-body");
  const chatInput = document.getElementById("chat-input");
  const sendButton = document.getElementById("send-btn");

  function appendMessage(text, sender) {
    const messageDiv = document.createElement("div");
    messageDiv.classList.add(
      "message",
      sender === "user" ? "user-message" : "bot-message"
    );
    messageDiv.textContent = text;
    chatBody.appendChild(messageDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function handleUserMessage() {
    const text = (chatInput.value || "").trim();
    if (!text) return;
    appendMessage(text, "user");
    chatInput.value = "";

    const intent = detectIntent(text);
    const response = answer(intent, text);

    setTimeout(() => appendMessage(response, "bot"), 300);
  }

  // open/close preserve your existing behavior
  openChatButton.addEventListener("click", () => {
    chatWidget.classList.remove("closed");
    chatWidget.setAttribute("aria-hidden", "false");
    openChatButton.style.display = "none";
    chatInput.focus();
  });

  closeChatButton.addEventListener("click", () => {
    chatWidget.classList.add("closed");
    chatWidget.setAttribute("aria-hidden", "true");
    openChatButton.style.display = "block";
  });

  sendButton.addEventListener("click", handleUserMessage);
  chatInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleUserMessage();
    }
  });
});
