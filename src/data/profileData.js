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
    ogImageAlt: "Safwan Kajas - Software Engineer and 3D Web Developer",
    headline: "Safwan Kajas | Software Engineer & 3D Web Developer",
    description:
      "Portfolio of Safwan Kajas (Safwan K), a Software Engineer specializing in React, Node.js, Three.js, 3D visuals, and scalable full-stack web applications.",
    keywords: [
      "Safwan Kajas",
      "Safwan K",
      "safwankajas",
      "Software Engineer",
      "Full Stack Developer",
      "React Developer",
      "Node.js Developer",
      "Three.js Developer",
      "3D Web Developer",
      "Portfolio",
      "Kerala",
      "India",
    ],
  },

  profile: {
    jobTitle: "Software Engineer",
    heroGreeting: "Hi, I'm",
    heroTagline: "I develop 3D visuals, user interfaces and web applications",
    aboutSubtitle: "INTRODUCTION",
    aboutTitle: "Overview.",
    aboutBio:
      "I'm a skilled software developer with experience in Frontend and Backend, and expertise in frameworks like React, Node.js, and Three.js. I'm a quick learner and collaborate closely with clients to create efficient, scalable, and user-friendly solutions that solve real-world problems. Let's work together to bring your ideas to life!",
    workSubtitle: "WHAT I HAVE DONE SO FAR",
    workTitle: "Work Experience.",
    projectsSubtitle: "MY WORK",
    projectsTitle: "Projects.",
    projectsIntro:
      "Following projects showcases my skills and experience through real-world examples of my work. Each project is briefly described with links to code repositories and live demos in it. It reflects my ability to solve complex problems, work with different technologies, and manage projects effectively.",
    contactSubtitle: "Get in touch",
    contactTitle: "Contact.",
    contactEmail: "safwankajas@gmail.com",
    publicEmail: "safwankajas02@gmail.com",
    location: {
      city: "Malappuram",
      region: "Kerala",
      country: "IN",
      label: "Malappuram, Kerala, India",
    },
    alumniOf: {
      name: "Government Engineering College Idukki",
      degree: "B.Tech",
      branch: "Computer Science and Engineering",
      cgpa: "8.07/10 CGPA",
      years: "2018-2022",
    },
    currentCompany: "Tata Consultancy Services",
  },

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
    { id: "projects", title: "Projects" },
    { id: "contact", title: "Contact" },
  ],

  services: [
    { title: "Web Developer", iconKey: "web" },
    { title: "React Native Developer", iconKey: "mobile" },
    { title: "Backend Developer", iconKey: "backend" },
    { title: "Content Creator", iconKey: "creator" },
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
      title: "React.js Developer",
      company_name: "Lazim Hostel",
      iconKey: "lazim_hostel",
      iconBg: "#fff",
      date: "March 2023",
      points: [
        "Developing and maintaining web applications using React.js and other related technologies.",
        "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
        "Implementing responsive design and ensuring cross-browser compatibility.",
      ],
    },
    {
      title: "HTML, Google Apps Script & Sheets",
      company_name: "Placement Cell",
      iconKey: "placement",
      iconBg: "#fff",
      date: "Jan 2021 - March 2022",
      points: [
        "Developing and maintaining web applications using HTML, Google Apps Script, and Google Sheets related technologies.",
        "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
        "Implementing responsive design and ensuring cross-browser compatibility.",
      ],
    },
  ],

  projects: [
    {
      name: "Lazim Hostel",
      description:
        "A web-based platform that enables users to look for, reserve, and manage hostel accommodations offers a practical and effective solution for hostel demands.",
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
      description:
        "Web application that enables students to examine their details, update their CGPA, and adjust their backlog number at any time.",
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
      title: "Safwan Kajas | Software Engineer & 3D Web Developer",
      description:
        "Portfolio of Safwan Kajas (Safwan K), a Software Engineer specializing in React, Node.js, Three.js, 3D visuals, and scalable full-stack web applications.",
      path: "/",
      robots: "index, follow, max-image-preview:large",
      ogType: "website",
    },
    resume: {
      title: "Resume | Safwan K (Safwan Kajas) — Software Engineer",
      description:
        "Resume of Safwan K (Safwan Kajas): Software Engineer skilled in HTML, CSS, JavaScript, Python, SQL, Google Cloud, and full-stack web development.",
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
