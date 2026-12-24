export const resume = {
  name: "Himanshu Patil",
  tagline: "Senior Full-Stack Engineer · Frontend & design systems · React, AWS & AI",

  // File name suggested when saving as PDF (browsers use the page title)
  pdfFileName: "Himanshu_Patil_Resume",

  // SEO fields — these appear in Google search results
  seo: {
    title: "Himanshu Patil — Full-Stack Engineer",
    description:
      "Full-stack engineer with 7+ years building AI-powered tools, Figma plugins and serverless products with React, Next.js, Angular, Java and AWS. Based in Mumbai.",
    url: "https://himanshupatil.dev", // ← your live domain
    ogImage: "/og.png",              // ← optional social preview image (drop in /public)
  },

  contact: {
    phone: "+91 82377 32718",
    email: "work@himanshupatil.dev",
    website: "himanshupatil.dev",
    linkedin: "linkedin.com/in/mehimanshupatil",
    github: "github.com/mehimanshupatil",
    location: "Mumbai, India",
  },

  summary:
    "Full-stack engineer with 7+ years shipping products end to end. Since 2021, owner of frontend decisions on Cassini, a visual review platform, working across its React web app, Chrome extension, Figma and Sketch plugins, AWS serverless backend and Razorpay billing. Also builds AI tools at Canvs with the Claude API.",

  experience: [
    {
      title: "Full-Stack Developer",
      company: "Canvs Creative Solutions Pvt Ltd",
      location: "Mumbai",
      from: "Mar 2021",
      to: "Present",
      context:
        "Cassini (cassiniapp.com): visual review platform for images and video. Owned its frontend decisions since 2021.",
      bullets: [
        "Owned the Cassini review workspace (React) since 2022 as code reviewer and hard-bug fixer; built entitlements and virtualisation, and moved it to TanStack Query 5 and Video.js 10.",
        "Built the ways work gets into Cassini: a Chrome extension (WXT) for reviewing live websites, Figma and Sketch plugins, and Electron desktop and menubar apps, all signing in through one shared auth handshake.",
        "Created and own Cassini's UI component library and API client library; led the move from MUI and SCSS to shadcn/Base UI and Tailwind design tokens across every Cassini app.",
        "Built Cassini's Razorpay billing portal (React): upgrades, downgrades, cancellation, payment method, invoices. Added the matching Java backend features, including checkout verification and out-of-order webhook handling.",
        "Built 15+ AWS SAM services behind Cassini: screenshot capture, zip export, S3 signed URLs, Cognito triggers, Freshdesk support, and an image-metadata service that replaced imgix.",
        "Built the Cassini accounts portal (profile, password, MFA, subscriptions) and the Next.js marketing site.",
        "Built Canvs GenUI, a generative-UI chat app (Next.js, Claude API, AWS SAM/Lambda), including a design-translate pipeline that turns a brand seed into an accessible OKLCH colour system with WCAG contrast checks.",
        "Ported the Omni Figma plugin's UI to React with TanStack Query, Base UI and Tailwind 4.",
        "Also: Angular apps for a client platform, and Claude Code skills that automate team PRs, reviews and releases.",
      ],
    },
    {
      title: "Software Developer",
      company: "Bizotics Tech Consultancy and Services Pvt Ltd",
      location: "Mumbai",
      from: "Jun 2019",
      to: "Feb 2021",
      bullets: [
        "Led the Bryzos Dashboard migration from Angular 5 to 8, removing legacy dependencies.",
        "Built a dynamic form platform (Angular 9) for Aditya Birla Health Insurance, plus an Outlook add-in.",
        "Built a Gatsby SEO homepage for Bryzos, and trading desktop app features (React, Redux, OpenFin).",
      ],
    },
  ],

  skills: [
    { label: "Languages", items: "TypeScript, JavaScript, Java, HTML/CSS" },
    { label: "Frontend", items: "React, Next.js, Angular, TanStack Query, Zustand, Redux, Tailwind CSS" },
    { label: "Platforms", items: "Chrome Extensions (WXT), Figma Plugin API, Sketch Plugins, Electron" },
    { label: "Backend & AWS", items: "Node.js, Lambda, API Gateway, SAM, CloudFormation, S3, CloudFront, Cognito (Amplify)" },
    { label: "Tooling", items: "Vite, Webpack, Storybook, Playwright, Vitest, Biome, Sentry, Bitbucket Pipelines" },
    { label: "AI", items: "Claude API, generative UI, Claude Code skills" },
  ],

  projects: [
    {
      name: "LocalKit",
      url: "https://github.com/mehimanshupatil/local-kit",
      description:
        "browser-only PDF, image, video and audio tools (FFmpeg WebAssembly) with peer-to-peer sharing.",
    },
    {
      name: "Mumbai Local",
      url: "https://github.com/mehimanshupatil/mumbai-local-sim",
      description:
        "real-time 3D simulation of Mumbai's Western line on its real timetable (React Three Fiber).",
    },
    {
      name: "Open source",
      url: "https://github.com/mehimanshupatil",
      description:
        "merged PRs in shadcn-ui/cn, WXT, webext-core, vite-plugin-svgr, Electron; js-properties-to-json.",
    },
  ],

  publications: [
    {
      title: "Building LocalKit to keep routine file jobs local",
      outlet: "Canvs Blog",
      date: "Aug 2026",
      url: "https://canvs.in/blog/building-localkit-to-keep-routine-file-jobs-local",
    },
    {
      title: "Validating vibe code: Notes from a developer",
      outlet: "Canvs Blog",
      date: "Jul 2025",
      url: "https://canvs.in/blog/notes-on-vibe-coding",
    },
    {
      title: "The tinkering mindset of a good developer",
      outlet: "Canvs Blog",
      date: "Oct 2024",
      url: "https://canvs.in/blog/the-tinkering-mindset-of-a-good-developer",
    },
  ],

  education: [
    {
      degree: "Bachelor of Engineering, Information Technology",
      institution: "Mumbai University, Mumbai",
      from: "2016",
      to: "2019",
    },
  ],
};
