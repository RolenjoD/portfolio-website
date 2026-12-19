// Add a new project by adding one object to this list. Newest first.
// type: "Web", "Hackathon" or "Security" (a new type gets its own filter button automatically)
const projects = [
  {
    title: "Local service hub",
    type: "Web",
    status: "Completed",
    year: "2026",
    stack: "JavaScript, PHP, MySQL",
    summary: "A website where customers find expert service providers near them.",
    role: "Built solo, from scratch.",
    repo: "https://github.com/RolenjoD/local-service-hub",
    demo: ""
  },
  {
    title: "Online assessment management system",
    type: "Web",
    status: "In progress",
    year: "2026",
    stack: "PHP, MySQL",
    summary: "A system for creating and managing online assessments.",
    role: "Solo project, still being built.",
    repo: "https://github.com/RolenjoD/assessment-system",
    demo: ""
  },
  {
    title: "THREAD-IT (Jenga AI hackathon)",
    type: "Hackathon",
    status: "Presented",
    year: "Nov 2026",
    stack: "",
    summary: "Automates follow-up emails and reminders to applicants and keeps them out of spam folders.",
    role: "Business model, in a team.",
    repo: "https://github.com/nyandia-tech/enrollflow",
    demo: ""
  },
  {
    title: "mvuvi-care (Oceanhack)",
    type: "Hackathon",
    status: "3rd place",
    year: "Sep 2026",
    stack: "",
    summary: "Helps small fishermen connect with lenders, since many lenders only lend to groups.",
    role: "Business model, in a team of 5.",
    repo: "",
    demo: ""
  }
];

// One entry per lab write-up or self-audit. Link each one to its page in your security-journey repo.
const security = [
  {
    title: "Self-audit of the local service hub",
    date: "Add date",
    summary: "Tested my own project for common web vulnerabilities, fixed them and recorded before and after.",
    link: "https://github.com/your-username/security-journey"
  }
];

const certificates = [
  { title: "Introduction to Cybersecurity", issuer: "Cisco", date: "2026", link: "" },
  { title: "Ethical Hacking", issuer: "Cisco", date: "2026", link: "" }
];
