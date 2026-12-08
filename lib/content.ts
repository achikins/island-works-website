// Page copy in one place, so wording can change without touching layout.

export const navStart = [
  { href: "#challenges", label: "Challenges" },
  { href: "#services", label: "Services" },
  { href: "#how", label: "How we work" },
];

export const navEnd = [
  { href: "#about", label: "About" },
  { href: "#faq", label: "FAQ" },
];

export const allSections = [
  ...navStart,
  { href: "#process", label: "Process" },
  ...navEnd,
  { href: "#contact", label: "Contact" },
];

export const footerLinks = [...navStart, ...navEnd, { href: "#contact", label: "Contact" }];

export const challenges = [
  { title: "NDIS audits", line: "Proving who could see what, and when." },
  { title: "Participant data privacy", line: "Sensitive records in shared drives and inboxes." },
  { title: "Essential Eight", line: "Knowing your maturity level and what lifts it." },
  { title: "Onboarding and offboarding", line: "Starters without logins. Leavers who keep theirs." },
  { title: "SIL devices", line: "House tablets and phones nobody manages." },
  { title: "Too many systems", line: "Rostering, CRM, notes and payroll that don’t talk." },
];

// Sample record shown in the hero. Replace with a real (anonymised) weekly report when available.
export const supportWeek = {
  week: "Week of 7 Dec",
  used: "3.5 h",
  of: "of 6 h used this week, Example Supports",
  items: [
    { title: "Leaver offboarded", note: "Accounts closed, laptop wiped", status: "Done" },
    { title: "MFA on the rostering app", note: "Every staff member enrolled", status: "Done" },
    { title: "SIL house tablet", note: "Replaced and enrolled", status: "Done" },
    { title: "Access review for audit", note: "Thursday morning", status: "Booked" },
  ],
};

export const managedIt = {
  title: "Managed IT",
  line: "Support, security and devices for your office, your staff and your SIL houses.",
  facts: [
    ["Help desk", "Your staff ask, we sort it out."],
    ["Security", "MFA, patching and backups to Essential Eight."],
    ["Devices", "Laptops, phones and house tablets, enrolled."],
    ["Accounts", "Starters set up, leavers removed, all recorded."],
  ],
  register: [
    ["Office laptops", "Enrolled, encrypted, patched"],
    ["SIL house tablets", "Enrolled and locatable"],
    ["Staff accounts", "MFA on for everyone"],
    ["Backups", "Restore tested on Friday"],
  ],
};

export const software = {
  title: "Software development",
  line: "Tools built around the way your organisation already runs.",
  facts: [
    ["Integrations", "Rostering, CRM, notes and payroll, connected."],
    ["Internal tools", "Forms, portals and dashboards for your staff."],
    ["Reporting", "The figures your board and auditors ask for."],
    ["After launch", "Maintained under your weekly support block."],
  ],
  sources: ["Rostering", "CRM", "Case notes", "Payroll"],
  record: [
    ["Plan", "1 Jul to 30 Jun"],
    ["This week", "3 shifts rostered"],
    ["Latest note", "Tuesday, by the team leader"],
    ["Claims", "Matched to payroll"],
  ],
};

export const stages = [
  { name: "Consultation", what: "We talk through your organisation and systems.", get: "A clear place to start" },
  { name: "Review", what: "We check accounts, devices and data handling.", get: "A written summary of risks" },
  { name: "Proposal", what: "We suggest a support block and any projects.", get: "Fixed estimates, in writing" },
  { name: "Onboarding", what: "We take over day-to-day support.", get: "Your first weekly report" },
];

export const places = [{ name: "Melbourne", note: "Our base" }, { name: "Sydney" }, { name: "Adelaide" }, { name: "Tasmania" }];

export const faqs = [
  {
    q: "What does the weekly support block cover?",
    a: "Support requests, maintenance and small changes, up to the hours we agree. If a week runs over, we tell you before going further.",
  },
  {
    q: "How do fixed estimates work?",
    a: "We write down what the project includes and leaves out, then give you one figure. Changes to the scope get their own estimate first.",
  },
  {
    q: "Can you help us prepare for an NDIS audit?",
    a: "Yes, on the IT side: who has access, how devices are managed, how participant data is handled, and the records that show it.",
  },
  {
    q: "What is the Essential Eight?",
    a: "The Australian Cyber Security Centre’s baseline of eight security strategies. We assess where you stand and plan the steps to a level that suits you.",
  },
  {
    q: "We’re not technical. Is that a problem?",
    a: "No. We explain things in plain language and put every decision in writing, so you always know what was done and why.",
  },
  {
    q: "How much does it cost?",
    a: "It depends on your team, your sites and your systems. You get figures in writing after the review, before you commit to anything.",
  },
];

export const regions = ["Melbourne", "Sydney", "Adelaide", "Tasmania", "Somewhere else"];

// Leave empty until a form service exists; the form says plainly that nothing was sent.
export const contactEndpoint = "";
