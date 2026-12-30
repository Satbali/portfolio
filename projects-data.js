/**
 * ============================================================
 *  PROJECTS DATA — Edit this file to add or update projects
 * ============================================================
 *  How to add a new project with a screenshot & unique link:
 *  1. Save your screenshot image inside:  ./images/projects/
 *     (e.g. ./images/projects/my-site.png)
 *  2. Copy one of the project objects below and paste it inside
 *     the PROJECTS_DATA array.
 *  3. Give it a UNIQUE "id" (lowercase letters, numbers, hyphens).
 *     Its specific shareable link will automatically be:
 *       ./projects.html?project=YOUR_UNIQUE_ID
 *  4. Fill in:
 *     - id            : UNIQUE slug (e.g. "my-site")
 *     - title         : Project name
 *     - category      : "web" | "wordpress" | "design"
 *     - categoryLabel : Badge text shown on the card
 *     - description   : Short 1–2 sentence summary
 *     - tags          : Array of tools/technologies used
 *     - image         : Path to screenshot (e.g. "./images/projects/my-site.png")
 *                       Leave "" to display a clean gradient placeholder.
 *     - thumbStyle    : Fallback gradient color:
 *                       "thumb-indigo" | "thumb-emerald" | "thumb-cyan" | "thumb-amber"
 *     - liveUrl       : Full link that opens the live site/project
 *     - liveLabel     : Button label (optional, default: "Visit Live Site")
 *     - date          : Year or date label (optional, e.g. "2026")
 */

const PROJECTS_DATA = [
  {
    id: "stride",
    title: "Modern SaaS / Agency Landing Page",
    category: "web",
    categoryLabel: "Frontend UI",
    description:
      "Lightweight, zero-dependency static landing page built for high conversion, crisp responsive layout, and instant loading.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    image: "./images/projects/s1.png", // Add screenshot e.g. "./images/projects/s1.png"
    thumbStyle: "thumb-cyan",
    liveUrl: "https://satbali.github.io/stride/",
    liveLabel: "Visit Live Site",
    date: "2026",
  },
 {
    id: "kesar and crumb",
    title: "Modern SaaS / Agency Landing Page",
    category: "web",
    categoryLabel: "Frontend UI",
    description:
      "Lightweight, zero-dependency static landing page built for high conversion, crisp responsive layout, and instant loading.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    image: "./images/projects/s2.png", // Add screenshot e.g. "./images/projects/s1.png"
    thumbStyle: "thumb-cyan",
    liveUrl: "https://satbali.github.io/kesarcrumb/",
    liveLabel: "Visit Live Site",
    date: "2026",
  },
   {
    id: "patna coaching finder",
    title: "Modern SaaS / Agency Landing Page",
    category: "web",
    categoryLabel: "Frontend UI",
    description:
      "Lightweight, zero-dependency static landing page built for high conversion, crisp responsive layout, and instant loading.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    image: "./images/projects/s3.png", // Add screenshot e.g. "./images/projects/s1.png"
    thumbStyle: "thumb-cyan",
    liveUrl: "https://patnacoachingfinder.vercel.app/",
    liveLabel: "Visit Live Site",
    date: "2026",
  },
  {
    id: "patna chronicle",
    title: "A webapp",
    category: "MERN",
    categoryLabel: "MERN Web App",
    description:
      "Full-stack timed testing platform with JSON question-bank uploads, performance analytics, and downloadable PDF reports. ",
    tags: ["React", "Vite", "node"],
    image: "./images/projects/s4.png", // Add screenshot e.g. "./images/projects/s1.png"
    thumbStyle: "thumb-cyan",
    liveUrl: "https://patnachronicle.vercel.app/",
    liveLabel: "Visit Live Site",
    date: "2026",
  },
  {
    id: "red velvet bakery",
    title: "A webapp",
    category: "MERN",
    categoryLabel: "MERN Web App",
    description:
      "Full-stack timed testing platform with JSON question-bank uploads, performance analytics, and downloadable PDF reports. ",
    tags: ["React", "Vite", "node"],
    image: "./images/projects/s5.png", // Add screenshot e.g. "./images/projects/s1.png"
    thumbStyle: "thumb-cyan",
    liveUrl: "https://redvelvetbakery.vercel.app/",
    liveLabel: "Visit Live Site",
    date: "2026",
  },
  {
    id: "quiz-platform",
    title: "Interactive Quiz & Assessment Platform",
    category: "web",
    categoryLabel: "MERN Web App",
    description:
      "Full-stack timed testing platform with JSON question-bank uploads, performance analytics, and downloadable PDF reports.",
    tags: ["React.js", "Express", "MongoDB"],
    image: "", // Add screenshot e.g. "./images/projects/quiz-platform.png"
    thumbStyle: "thumb-indigo",
    liveUrl: "https://YOUR_LIVE_DEMO_LINK_1",
    liveLabel: "Visit Live Site",
    date: "2026",
  },
  {
    id: "coaching-website",
    title: "Business & Coaching Landing Website",
    category: "wordpress",
    categoryLabel: "WordPress Site",
    description:
      "Responsive WordPress website with custom sections, fast load speed, and lead-capture forms designed for local businesses.",
    tags: ["WordPress", "CSS3", "SEO"],
    image: "", // Add screenshot e.g. "./images/projects/coaching-site.png"
    thumbStyle: "thumb-emerald",
    liveUrl: "https://YOUR_LIVE_DEMO_LINK_2",
    liveLabel: "Visit Live Site",
    date: "2026",
  },
  {
    id: "brand-kit",
    title: "Brand Identity & Promotional Kit",
    category: "design",
    categoryLabel: "Graphic Design",
    description:
      "Cohesive logos, social media templates, and print-ready posters crafted in Adobe Illustrator and Photoshop.",
    tags: ["Illustrator", "Photoshop", "Branding"],
    image: "", // Add screenshot e.g. "./images/projects/brand-kit.png"
    thumbStyle: "thumb-amber",
    liveUrl: "https://www.behance.net/YOUR_USERNAME",
    liveLabel: "Open Showcase",
    date: "2026",
  },
];
