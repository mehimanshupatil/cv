export const resume = {
  name: "Himanshu Patil",
  tagline: "Full-Stack Engineer · React, TypeScript & AWS · Building AI-powered tools",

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
    "Full-stack engineer with 7+ years shipping products end to end. Since 2021, core engineer on Cassini, a visual review platform, across its React web app, Chrome extension, Figma and Sketch plugins, AWS serverless backend and Razorpay billing. Also builds AI-powered tools at Canvs with the Claude API and generative UI.",

  experience: [
    {
      title: "Full-Stack Developer",
      company: "Canvs Creative Solutions Pvt Ltd",
      location: "Mumbai",
      from: "Mar 2021",
      to: "Present",
      context:
        "Cassini (cassiniapp.com): visual review platform for images, video and live websites. Core engineer since 2021.",
      bullets: [
        "Built the Cassini review workspace (React, TanStack Query): image and video markup, pinned comments, version overlays, sharing and entitlements; moved it to Tailwind tokens and Video.js 10, with Playwright tests.",
        "Built the ways work gets into Cassini: a Chrome extension (WXT) for reviewing live websites, Figma and Sketch plugins, and Electron desktop and menubar apps, all signing in through one shared auth handshake.",
        "Moved Cassini's shared UI component library and API client off MUI onto design-system components.",
        "Built Cassini's Razorpay subscription billing end to end: a React billing portal (upgrade, downgrade, cancellation, payment method, invoices) and the Java backend, designed for out-of-order webhooks and partial failures.",
        "Built 15+ AWS SAM services behind Cassini: screenshot capture, zip export, S3 signed URLs, Cognito triggers, Freshdesk support, and an image-metadata service that replaced imgix.",
        "Built the Cassini accounts portal (profile, password, MFA, subscriptions) and the Next.js marketing site.",
        "Built Canvs GenUI, a generative-UI chat app (Next.js, Claude API, AWS SAM/Lambda), including a design-translate pipeline that turns a brand seed into an accessible OKLCH colour system with WCAG contrast checks.",
        "Built the Omni Figma plugin: syncs design tokens into Figma Variables, flags drift, audits colours and contrast.",
        "Run Bitbucket deploy pipelines for SAM, ECS and Next.js apps, promoting one build across environments.",
        "Also: Angular 17 apps for a client platform, and Claude Code skills that automate team PRs, reviews and releases.",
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
        "Built an SEO-optimised Gatsby homepage for Bryzos, tuned with bundle analysis and code splitting.",
        "Built a dynamic form platform (Angular 9) for Aditya Birla Health Insurance, plus an Outlook add-in.",
        "Built features for a trading desktop app (React, Redux, OpenFin) and Angular SSR enterprise apps.",
      ],
    },
  ],

  skills: [
    { label: "Languages", items: "TypeScript, JavaScript, Java, HTML/CSS" },
    { label: "Frontend", items: "React, Next.js, Angular, TanStack Query, Zustand, Redux, Tailwind CSS" },
    { label: "Platforms", items: "Chrome Extensions (WXT), Figma Plugin API, Sketch Plugins, Electron" },
    { label: "Backend & AWS", items: "Node.js, Lambda, API Gateway, SAM, CloudFormation, S3, CloudFront, Cognito (Amplify)" },
    { label: "Testing", items: "Playwright, Vitest" },
    { label: "Tooling", items: "Vite, Webpack, Storybook, Biome, Sentry, Bitbucket Pipelines" },
    { label: "AI", items: "Claude API, generative UI, Claude Code skills" },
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
    {
      degree: "Diploma in Computer Technology",
      institution: "Maharashtra State Board of Technical Education, Mumbai",
      from: "2013",
      to: "2016",
    },
  ],
};
