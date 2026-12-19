// Single source of truth for all site, profile, and portfolio content.
// Keep this file 100% JSON-serializable so it can be replaced with a fetch()
// API call or headless CMS response later without changing components.

export const PROFILE_DATA = {
  site: {
    name: "Safwan Kajas",
    shortName: "Safwan",
    lastName: "Kajas",
    fullName: "Safwan K",
    alternateNames: ["Safwan K", "Safwankajas", "safwankajas"],
    url: "https://safwankajas.netlify.app",
    resumePath: "/resume.html",
    resumePdfPath: "/safwankajas_site_resume.pdf",
    locale: "en_US",
    language: "en",
    themeColor: "#050816",
    ogImagePath: "/og-image.jpg",
    ogImageAlt: "Safwan Kajas - Frontend Engineer specializing in React, Next.js, and TypeScript",
    headline: "Safwan Kajas | Frontend Engineer — React.js, Next.js & TypeScript",
    description:
      "Portfolio of Safwan K (Safwan Kajas), a Frontend Engineer with 3+ years of experience building scalable E-commerce, Retail, and Real Estate web applications using React.js, Next.js, TypeScript, and Micro Frontends.",
    keywords: [
      "Safwan Kajas",
      "Safwan K",
      "safwankajas",
      "Frontend Engineer",
      "React.js Developer",
      "Next.js Developer",
      "TypeScript Developer",
      "Micro Frontends",
      "Module Federation",
      "E-commerce Developer",
      "Bengaluru",
      "Portfolio",
    ],
  },

  profile: {
    jobTitle: "Frontend Engineer",
    headlineTags: "React.js | Next.js | TypeScript | E-commerce | AI",
    experienceYears: "3+",
    heroGreeting: "Hi, I'm",
    heroTagline:
      "Frontend Engineer with 3+ years building scalable React.js, Next.js & TypeScript applications",
    aboutSubtitle: "INTRODUCTION",
    aboutTitle: "Overview.",
    aboutBio:
      "Frontend Engineer with 3+ years of experience building scalable, high-performance web applications across E-commerce, Retail, and Real Estate platforms using React.js, Next.js, TypeScript, and JavaScript. Experienced in developing responsive user interfaces, reusable React components, Design Systems, Micro Frontends, API integrations, and performance-optimized applications. Skilled in React Query, Redux, GraphQL, REST APIs, Tailwind CSS, and Module Federation. Proficient in AI-assisted development using GitHub Copilot, Claude, and GPT to improve development efficiency and code quality.",
    workSubtitle: "CAREER JOURNEY",
    workTitle: "Work Experience.",
    projectsSubtitle: "SELECTED WORK",
    projectsTitle: "Projects.",
    projectsIntro:
      "Enterprise retail and real estate platforms delivered for global clients alongside personal web applications. Focused on scalable architecture, Core Web Vitals, reusable design systems, and clean user experiences.",
    contactSubtitle: "Get in touch",
    contactTitle: "Contact.",
    contactEmail: "safwankajas@gmail.com",
    publicEmail: "safwankajas02@gmail.com",
    whatsappNumber: "+91 9562836973",
    whatsappUrl: "https://wa.me/919562836973",
    location: {
      city: "Bengaluru",
      region: "Karnataka",
      country: "IN",
      label: "Bengaluru, Karnataka, India",
    },
    alumniOf: {
      name: "Government Engineering College, Idukki",
      degree: "B.Tech",
      branch: "Computer Science Engineering",
      cgpa: "8.07/10 CGPA",
      years: "2018 – 2022",
    },
    currentCompany: "Blackrooksoft",
  },

  awards: [
    { title: "Special Initiative Award", count: 1 },
    { title: "Technical Excellence", count: 1 },
    { title: "Star of the Month", count: 2 },
    { title: "On the Spot Award", count: 3 },
  ],

  certifications: [
    { name: "Google Cloud Infrastructure (Basic)", issuer: "Google Cloud" },
    { name: "Python Programming", issuer: "HackerRank" },
    { name: "Java Programming", issuer: "HackerRank" },
    { name: "Ethical Hacking", issuer: "Offenso Hackers Academy" },
  ],

  skillGroups: [
    {
      category: "Frontend",
      items: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Material UI"],
    },
    {
      category: "State & Data",
      items: ["Redux Toolkit", "Context API", "React Query", "GraphQL", "REST APIs", "Zod"],
    },
    {
      category: "Backend & Caching",
      items: ["Node.js", "NestJS", "Flask", "Django (Basic)", "Redis", "Akamai CDN"],
    },
    {
      category: "Testing, DevOps & Tools",
      items: ["Jest", "React Testing Library", "SonarQube", "Netlify", "GCP", "Jenkins", "Kubernetes", "Git"],
    },
  ],

  socialLinks: [
    {
      id: "github",
      label: "GitHub",
      url: "https://github.com/safwankajas",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/safwankajas",
    },
    {
      id: "instagram",
      label: "Instagram",
      url: "https://www.instagram.com/safwankajas/",
    },
  ],

  navLinks: [
    { id: "about", title: "About" },
    { id: "work", title: "Work" },
    // { id: "projects", title: "Projects" }, // hidden until Projects section is re-enabled
    { id: "contact", title: "Contact" },
  ],

  services: [
    { title: "React.js & Next.js Engineering", iconKey: "web" },
    { title: "Design Systems & Responsive UI", iconKey: "mobile" },
    { title: "Micro Frontends & API Integration", iconKey: "backend" },
    { title: "Performance, SEO & AI Workflows", iconKey: "creator" },
  ],

  technologies: [
    { name: "HTML 5", iconKey: "html" },
    { name: "CSS 3", iconKey: "css" },
    { name: "JavaScript", iconKey: "javascript" },
    { name: "TypeScript", iconKey: "typescript" },
    { name: "React JS", iconKey: "reactjs" },
    { name: "Redux Toolkit", iconKey: "redux" },
    { name: "Tailwind CSS", iconKey: "tailwind" },
    { name: "Node JS", iconKey: "nodejs" },
    { name: "MongoDB", iconKey: "mongodb" },
    { name: "Three JS", iconKey: "threejspng" },
    { name: "Git", iconKey: "git" },
    { name: "Figma", iconKey: "figma" },
    { name: "Docker", iconKey: "docker" },
  ],

  experiences: [
    {
      title: "Frontend Engineer",
      company_name: "Blackrooksoft",
      client: "Sherry FitzGerald (Ireland)",
      monogram: "BR",
      iconBg: "#151030",
      date: "08/2026 – Present",
      points: [
        "Developed customer-facing property platform features using React.js, TypeScript, Vite, and Next.js.",
        "Built Login, Account, Dashboard, CRM, User Activity, and Buyer/Seller workflows supporting customer and seller journeys.",
        "Delivered Search & Listing (S&L), Property Detail, Saved Properties, Favourites, and My Lists with reusable UI components.",
        "Integrated REST APIs with React Query handling fetching, caching, loading states, and error recovery.",
        "Implemented Tailwind CSS components inside a custom React Design System and type-safe validation using TypeScript and Zod.",
      ],
    },
    {
      title: "Frontend Engineer",
      company_name: "TCS (Tata Consultancy Services)",
      client: "Tractor Supply Company (US Fortune 500 Retail & E-commerce)",
      monogram: "TCS",
      iconBg: "#100d25",
      date: "06/2023 – 07/2026",
      points: [
        "Modernized large-scale retail e-commerce applications across PLP, PDP, PCP, Search, Cart, and Checkout using React.js, Next.js, and TypeScript.",
        "Implemented Micro Frontend architecture using Module Federation for modular, independently deployable apps.",
        "Integrated GraphQL and REST APIs for product, pricing, inventory, and search workflows.",
        "Improved frontend performance, SEO, accessibility, and Core Web Vitals with Redis and Akamai CDN caching.",
        "Maintained Jest unit tests and supported high-traffic Black Friday and Cyber Monday releases in Agile delivery.",
      ],
    },
  ],

  projects: [
    {
      name: "Sherry FitzGerald Platform",
      badge: "Client · Real Estate",
      imageKey: "sherryfitz",
      description:
        "Customer-facing Irish real estate platform featuring Search & Listing, Property Detail, CRM, Dashboards, Saved Properties, Favourites, and Buyer/Seller workflows built on a custom React Design System.",
      tags: [
        { name: "react", color: "blue-text-gradient" },
        { name: "nextjs", color: "green-text-gradient" },
        { name: "typescript", color: "pink-text-gradient" },
        { name: "react-query", color: "blue-text-gradient" },
        { name: "zod", color: "green-text-gradient" },
      ],
      source_code_link: "https://www.sherryfitz.ie/",
    },
    {
      name: "Tractor Supply E-Commerce",
      badge: "Client · Fortune 500",
      imageKey: "tractorsupply",
      description:
        "High-traffic US retail e-commerce modernization covering PLP, PDP, PCP, Search, Cart & Checkout with Module Federation micro frontends, GraphQL, Redis, Akamai CDN caching, and Black Friday scale.",
      tags: [
        { name: "react", color: "blue-text-gradient" },
        { name: "module-federation", color: "pink-text-gradient" },
        { name: "graphql", color: "green-text-gradient" },
        { name: "redis", color: "orange-text-gradient" },
        { name: "jest", color: "blue-text-gradient" },
      ],
      source_code_link: "https://www.tractorsupply.com/",
    },
    {
      name: "Lazim Hostel",
      badge: "Live Project",
      description:
        "A web-based platform enabling users to search, reserve, and manage hostel accommodations with a clean, responsive booking experience.",
      tags: [
        { name: "react", color: "blue-text-gradient" },
        { name: "mongodb", color: "green-text-gradient" },
        { name: "tailwind", color: "pink-text-gradient" },
      ],
      imageKey: "lazim_hostel",
      source_code_link: "https://lazimhostel.in/",
    },
    {
      name: "Placement Cell",
      badge: "Live Project",
      description:
        "Web application allowing college students to view their profiles, update CGPA, and manage backlog records anytime using Google Apps Script.",
      tags: [
        { name: "google.site", color: "blue-text-gradient" },
        { name: "google_sheet", color: "green-text-gradient" },
        { name: "appscript", color: "pink-text-gradient" },
      ],
      imageKey: "placement",
      source_code_link: "https://sites.google.com/view/placement-cell-geci/login",
    },
  ],

  emailjs: {
    serviceId: "service_fpm5hy5",
    templateId: "template_ecr8cjg",
    publicKey: "3-m13A1ApiDp7P84W",
  },

  seo: {
    home: {
      title: "Safwan Kajas | Frontend Engineer — React.js, Next.js & TypeScript",
      description:
        "Portfolio of Safwan K (Safwan Kajas), a Frontend Engineer with 3+ years of experience building scalable E-commerce, Retail, and Real Estate web applications using React.js, Next.js, TypeScript, and Micro Frontends.",
      path: "/",
      robots: "index, follow, max-image-preview:large",
      ogType: "website",
    },
    resume: {
      title: "Resume | Safwan K (Safwan Kajas) — Frontend Engineer",
      description:
        "Resume of Safwan K (Safwan Kajas): Frontend Engineer with 3+ years of experience in React.js, Next.js, TypeScript, Micro Frontends, GraphQL, React Query, and AI-assisted development.",
      path: "/resume.html",
      robots: "index, follow",
      ogType: "profile",
    },
    terminal: {
      title: "Terminal | Safwan Kajas",
      description: "Interactive terminal utility on Safwan Kajas's portfolio site.",
      path: "/file",
      robots: "noindex, nofollow",
      ogType: "website",
    },
  },
};
