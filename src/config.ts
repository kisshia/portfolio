// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to update the site's content.
//  Empty strings ("") are hidden automatically.
//  Lines marked  ✏️ CONFIRM  are best guesses — check or replace them.
// ─────────────────────────────────────────────────────────────

const ASSET = import.meta.env.BASE_URL;
import portraitUrl from "./assets/portrait.webp";
import avatarUrl from "./assets/avatar.webp";

export type Project = {
  slug: string;
  title: string;
  subtitle: string; // the descriptive part after the name
  period: string; // as on your CV
  year: string; // short year for labels
  tags: ("Analytics" | "Web" | "Mobile")[];
  category: string;
  role: string;
  team: string;
  summary: string; // one line
  highlights: string[]; // what you did (from your CV)
  stack: string[];
  links: { label: string; url: string }[];
  images: string[]; // screenshots in /public/images/projects/ — none shows the drawn cover
  featured?: boolean; // the top 3 shown on the home page
};

// Screenshots live in src/assets/projects/ — drop a new .webp/.png/.jpg there and add its
// file name (without the extension) to a project's images.
const shots = import.meta.glob("./assets/projects/*.{webp,png,jpg,jpeg}", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const shot = (name: string) => Object.entries(shots).find(([k]) => k.includes(`/${name}.`))?.[1] ?? "";

export const config = {
  person: {
    firstName: "Kisshia",
    lastName: "De Jesus",
    fullName: "Kisshia De Jesus",
    initials: "KD",
    location: "Manila, Philippines",
    school: "University of Santo Tomas",
    degree: "BS Information Systems, Business Analytics",
    standing: "Fourth year · Class of 2027",
    direction: "Aspiring Data & Business Analyst",
    status: "Open to OJT & internship roles",
    // Main picture (your Memoji, background removed). Shown in full colour;
    // set portraitColor to false to show it in black and white.
    portrait: portraitUrl as string,
    // "cutout" = a picture with a transparent background, placed on a grey plate;
    // "photo" = a normal rectangular photo, cropped to fill the frame.
    portraitStyle: "cutout" as "cutout" | "photo",
    portraitColor: true,
    // the small face that sits inside the headline sentence
    avatar: avatarUrl as string,
  },

  // Hero headline. Text pieces in order; { chip: "…" } puts a small picture inside the
  // sentence ("data" = a chart, "ui" = a screen, "portrait" = your photo once it's set).
  headline: [
    { text: "I" },
    { chip: "portrait" },
    { text: "turn" },
    { chip: "data" },
    { text: "raw data into clear decisions, and" },
    { chip: "ui" },
    { text: "ideas into interfaces people", muted: true },
    { text: "enjoy using.", italic: true },
  ] as { text?: string; chip?: "data" | "ui" | "portrait"; muted?: boolean; italic?: boolean }[],

  // a small, human line under the hero (swap in something personal, e.g. "dog person")
  personality: ["data storyteller", "frontend builder", "design-minded"],

  about: {
    // "ink" = full colour, "italic" = serif italic, "muted" = the grey continuation
    statement: [
      { text: "I'm a fourth-year Information Systems student at the University of Santo Tomas, specializing in ", tone: "ink" },
      { text: "Business Analytics", tone: "italic" },
      { text: ". I turn business needs into data, data into dashboards, and ideas into working interfaces.", tone: "muted" },
    ],
    body: [
      "I work across data analysis and dashboard reporting with Python, SQL, Databricks and Data Studio, and build web and mobile interfaces with React, Next.js and React Native. In between, I translate business needs into data through requirements analysis, business process mapping and data modeling.",
      "I apply Agile methods to team projects and have led student teams of up to eight members across frontend development and data analytics. I'm highly organized, and I love turning ideas into working solutions.",
    ],
    beliefs: ["clarity", "insight", "decisions", "stories", "direction", "impact"],
  },

  expertise: [
    {
      title: "Data & Business Analytics",
      line: "Data analysis, data mining and dashboard reporting that turn records into decisions.",
      tools: ["Python", "SQL", "pandas", "scikit-learn", "Databricks", "Data Studio", "Power BI", "Excel", "Google Sheets"],
    },
    {
      title: "Web & Mobile Development",
      line: "Responsive web apps and mobile apps, from the interface down to the API and database.",
      tools: ["React", "Next.js", "React Native", "Expo", "TypeScript", "Node.js", "Express", "FastAPI", "Tailwind CSS", "MySQL", "PostgreSQL", "Supabase"],
    },
    {
      title: "Systems Analysis",
      line: "Turning business needs into requirements, process maps and data models a team can build from.",
      tools: ["Requirements Analysis", "Business Process Mapping", "Data Modeling", "Agile", "Jira", "Trello", "Miro"],
    },
    {
      title: "UI/UX Design",
      line: "Wireframes, prototypes and usability testing, and teaching others the basics of Figma.",
      tools: ["Figma", "Canva", "Wireframing", "Prototyping", "User Research", "Usability Testing"],
    },
  ],

  experience: [
    {
      period: "Sep 2026 — Present",
      role: "Executive Assistant to the Director for Community Development",
      org: "Technovation Society, UST",
      note: "Help coordinate the logistics and volunteers for the society's community development activities, and support the Director in planning ECOvation, an upcoming tree-planting activity.",
      tags: [] as string[],
    },
    {
      period: "Sep 2026 — Present",
      role: "Member",
      org: "AWS Cloud Club, UST",
      note: "Building cloud computing skills on Amazon Web Services alongside fellow student builders.",
      tags: ["AWS"],
    },
    {
      period: "Sep 2025 — May 2026",
      role: "Technical Director",
      org: "Community Achievers Association, UST",
      note: "Led the technical team behind the organization's events and multimedia, directing setup and deliverables so events ran on schedule.",
      tags: [],
    },
    {
      period: "Sep 2025 — May 2026",
      role: "Executive Assistant to the Director for UI/UX Design",
      org: "Technovation Society, UST",
      note: "Helped design the society's website with wireframes and prototypes in Figma, and taught the basics of Figma at the CIVITAS workshop.",
      tags: ["Figma"],
    },
    {
      period: "Sep 2025 — May 2026",
      role: "Community Development Committee Staff",
      org: "CICS Student Council, UST",
      note: "Helped organize the college's community development initiatives, including TALA: Empowering Youth through Heart and Innovation.",
      tags: [],
    },
    {
      period: "Jul 2024 — Mar 2025",
      role: "Corps Training & Education · Civil-Military Operations Sponsor",
      org: "Honorary Corps of Lady Sponsors, UST ROTC",
      note: "Led leadership training for aspiring Lady Sponsors, and the corps' community initiatives and publicity.",
      tags: [],
    },
  ],
  // ✏️ When you start your OJT / internship, add it to the top of the list above.

  certifications: [
    {
      name: "Lean Six Sigma White Belt",
      by: "The Council for Six Sigma Certification",
      date: "Mar 2026",
      credentialId: "vr2YX8aoCZ",
      url: "",
    },
    {
      name: "IT for Business Success",
      by: "HP LIFE",
      date: "Feb 2025",
      credentialId: "",
      url: "https://www.life-global.org/certificate/9910aeab-45bd-46f3-9fb7-4c6a89687de3",
    },
  ],

  projects: [
    {
      slug: "capstone",
      title: "USTH-MIS Decision Support System",
      subtitle: "Forecasting service demand & flagging attention areas",
      period: "Aug 2026 — Present",
      year: "2026",
      tags: ["Analytics"],
      category: "Undergraduate capstone",
      role: "Capstone researcher (Business Analytics)",
      team: "",
      summary: "A decision support system for the UST Hospital MIS Department that forecasts monthly service demand and flags areas needing management's attention.",
      highlights: [
        "Developing a decision support system in Data Studio that forecasts monthly MIS service demand from service reports, satisfaction surveys and device inventory.",
        "Flags areas that need management's attention, such as rising service requests or low satisfaction ratings.",
      ],
      stack: ["Data Studio", "Forecasting", "Service reports", "Satisfaction surveys"],
      // ✏️ visitors can only open this if the report is shared as "Anyone with the link can view"
      links: [{ label: "Data Studio report", url: "https://datastudio.google.com/reporting/4b013a3c-ba79-42e0-bffc-03386169f5a1" }],
      images: [shot("capstone-1"), shot("capstone-2"), shot("capstone-3")],
      featured: true,
    },
    {
      slug: "servease",
      title: "ServEase in Demand",
      subtitle: "Service marketplace, web & mobile",
      period: "Feb 2026 — May 2026",
      year: "2026",
      tags: ["Analytics", "Web", "Mobile"],
      category: "Service marketplace",
      role: "Data Analytics Chapter Lead · Front-End Chapter Lead",
      team: "4-member analytics team · 8-member frontend team",
      summary: "A marketplace for booking service workers, with apps for customers, providers and admins, and the dashboard that tracks it.",
      highlights: [
        "Led a 4-member data analytics team in building a 7-page Data Studio dashboard from Supabase data processed in Databricks, tracking the booking funnel, financial health, ratings and predictive insights.",
        "Led an 8-member frontend team in building a customer mobile app, a provider app for web and mobile, and an admin web portal, with 85+ web screens for bookings, earnings, payouts and reports.",
      ],
      stack: ["Data Studio", "Databricks", "Supabase", "Next.js", "React Native", "Expo", "Tailwind CSS"],
      // ✏️ the Data Studio copy can't reach its data right now ("Data Set Configuration Error");
      // once it loads, add: { label: "Data Studio dashboard", url: "https://datastudio.google.com/reporting/8a051aad-c02d-44f7-bcc7-ae26e310e7bc" }
      links: [{ label: "GitHub", url: "https://github.com/kisshia/servease" }],
      // web app, admin portal, provider sign-up, about page, then the Data Studio dashboard header
      images: [shot("servease-app-1"), shot("servease-app-2"), shot("servease-app-3"), shot("servease-app-4"), shot("servease-1")],
      featured: true,
    },
    {
      slug: "icsscentral",
      title: "ICSSCentral",
      subtitle: "Student council information platform",
      period: "Oct 2025 — May 2026",
      year: "2026",
      tags: ["Web"],
      category: "Student council platform",
      role: "Front-End Lead",
      team: "Frontend team",
      summary: "The CICS Student Council's website, with the council directory, STRAW Desk and FOI portal in one place.",
      highlights: [
        "Led the frontend team in building the council's website in React, TypeScript and Tailwind CSS.",
        "Turned user stories and functional and non-functional requirements into pages including the council directory, STRAW Desk and FOI portal.",
      ],
      stack: ["React", "TypeScript", "Tailwind CSS"],
      links: [{ label: "GitHub", url: "https://github.com/kisshia/icssc-central" }],
      images: [shot("icsscentral-1"), shot("icsscentral-2"), shot("icsscentral-3"), shot("icsscentral-4")],
      featured: true,
    },
    {
      slug: "lifestyle-roaster",
      title: "Lifestyle Roaster",
      subtitle: "E-wallet spending analyzer",
      period: "Apr 2026",
      year: "2026",
      tags: ["Analytics", "Web"],
      category: "Spending analyzer",
      role: "Front-End Lead · Python backend",
      team: "3-member team",
      summary: "Upload an e-wallet or bank statement and it sorts every transaction into impulse, essential or subscription spending, brutally honestly.",
      highlights: [
        "Led the frontend and helped code the Python backend of a web app that sorts transactions from uploaded statements (PDF, JPEG or CSV) using TF-IDF with scikit-learn.",
        "Flags recurring charges and exports the analysis as a PDF report.",
      ],
      stack: ["React", "TypeScript", "Python", "scikit-learn", "TF-IDF"],
      links: [{ label: "GitHub", url: "https://github.com/kisshia/lifestyle-roaster" }],
      images: [shot("lifestyle-roaster-1"), shot("lifestyle-roaster-2")],
    },
    {
      slug: "jollibee",
      title: "Jollibee Market Basket Analysis",
      subtitle: "Data mining dashboard",
      period: "Mar 2026",
      year: "2026",
      tags: ["Analytics"],
      category: "Market basket analysis",
      role: "Developer",
      team: "Group project",
      summary: "Finds which menu items customers buy together, and turns that into combo, upsell and promotion ideas.",
      highlights: [
        "Co-developed the Python data mining script (pandas, mlxtend) that groups customer orders into baskets and finds frequent item combinations with FP-Growth.",
        "Ranks association rules by lift, confidence and support to suggest combo, upsell and promotion opportunities.",
      ],
      stack: ["Python", "pandas", "mlxtend", "FP-Growth", "React"],
      links: [{ label: "GitHub", url: "https://github.com/kisshia/jollibee-market-basket-analysis" }],
      images: [shot("jollibee-1")],
    },
    {
      slug: "cuereserve",
      title: "CueReserve",
      subtitle: "Billiards table reservation system",
      period: "Nov 2025 — Dec 2025",
      year: "2025",
      tags: ["Web"],
      category: "Reservation system",
      role: "Project Lead",
      team: "7-member team",
      summary: "A full-stack system for reserving billiard tables, with a customer site and an admin dashboard.",
      highlights: [
        "Led a 7-member team in building a full-stack reservation system in React, Node.js (Express) and MySQL.",
        "Developed the backend database, REST API endpoints and secure JWT login, and designed the table booking interface.",
      ],
      stack: ["React", "Node.js", "Express", "MySQL", "JWT"],
      links: [{ label: "GitHub", url: "https://github.com/kisshia/cue-reserve" }],
      images: [shot("cuereserve-1"), shot("cuereserve-2"), shot("cuereserve-3")],
    },
    {
      slug: "swiftco",
      title: "Swift.co",
      subtitle: "E-commerce website for Ferrari merchandise",
      period: "Mar 2025 — Apr 2025",
      year: "2025",
      tags: ["Web"],
      category: "E-commerce website",
      role: "Project Lead",
      team: "5-member team",
      summary: "A responsive storefront for Ferrari-inspired merchandise, from product listings to checkout.",
      highlights: [
        "Led a 5-member team in building a responsive e-commerce website in React and Bootstrap.",
        "Built login, product listings, a shopping cart, checkout and payment pages.",
      ],
      stack: ["React", "Bootstrap"],
      links: [{ label: "GitHub", url: "https://github.com/kisshia/swift-co" }],
      images: [shot("swiftco-1"), shot("swiftco-2"), shot("swiftco-3")],
    },
  ] as Project[],

  contact: {
    email: "kisshia.dejesus@gmail.com",
    linkedin: "https://www.linkedin.com/in/kisshiadejesus",
    github: "https://github.com/kisshia",
    instagram: "https://www.instagram.com/kisshia.jpeg",
    resume: "", // link to your CV (e.g. a Google Drive share link)
  },
};

export const gmailHref = (to: string) => `https://mail.google.com/mail/?view=cm&fs=1&to=${to}`;
export const ASSET_BASE = ASSET;
export const featuredProjects = () => config.projects.filter((p) => p.featured).slice(0, 3);
export const projectBySlug = (slug: string) => config.projects.find((p) => p.slug === slug);
