export const site = {
  name: "Stan Hatko",
  description: "Portfolio and journal of Stan Hatko, a Ukrainian software engineer coming back to electronics.",
  email: "stan.hatk@gmail.com",
  repo: "stanhatk/stanhatk.github.io",
  googleAnalytics: "G-RYLP177T5W",
  googleSiteVerification: "SiMNU9XmnEx6zIcNUEglIfrrmkW23AXhCEDmLY1yXZ8",
};

export const nav = [
  { label: "About", href: "/" },
  { label: "Journal", href: "/blog/" },
  { label: "Portfolio", href: "/projects/" },
  { label: "GitHub", href: "/repositories/" },
  { label: "CV", href: "/cv/" },
];

export const social = [
  { label: "Email", href: `mailto:${site.email}` },
  { label: "WhatsApp", href: "https://wa.me/380994707479" },
  { label: "GitHub", href: "https://github.com/stanhatk" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/stan-hatko/" },
  { label: "GitLab", href: "https://gitlab.com/stanhatk" },
];

// Shown on the homepage. Every entry also appears under skills in resume.json.
export const toolbox = [
  "JavaScript",
  "React.js",
  "Vuetify",
  "Nest.js",
  "Express.js",
  "GraphQL",
  "Laravel / Lumen",
  "WordPress",
  "SQL",
  "AWS",
  "Google Cloud",
  "Webpack",
  "Vite",
  "SASS",
  "GSAP",
];

export const giscus = {
  repo: site.repo,
  repoId: "R_kgDOLyWGog",
  category: "General",
  categoryId: "DIC_kwDOLyWGos4Ce5C5",
};

export const github = {
  user: "stanhatk",
  repos: ["stanhatk/blind-typing-tutor", "stanhatk/lara-jwt-vue-rest", "stanhatk/showcases"],
};
