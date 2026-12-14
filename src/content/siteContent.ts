/* =====================================================================
   EDIT YOUR PORTFOLIO HERE
   Everything on the site (except your GitHub repos) comes from this file.
   - Lists: add/remove items between the [ ] brackets.
   - Images/files: put them in /public and use '/file-name.png',
     or use a built-in icon like 'builtin:python' (see icons.ts).
   - GitHub repos: see github.config.json (no need to touch this file).
   ===================================================================== */
import type { SiteContent } from './types';
import { profile1, profileDark } from '../assets';

export const siteContent: SiteContent = {
  profile: {
    name: 'Earl Brian Baclohan',
    shortName: 'Earl Brian',
    navName: 'Earl Brian Baclohan',
    handle: 'earl.brian',
    roles: ['Graduating BS Information Technology Student', 'Full-Stack Developer', 'Web Developer', 'AI-Powered Development'],
    photo: profile1,
    photoDark: profileDark,
    cardLabel: 'UCLM · BSIT',
    resumeUrl: '/Earl_Brian_Baclohan_CV.pdf', // Word copy for download: /Earl_Brian_Baclohan_CV.docx
    // Line under your name on the link preview (Messenger / Facebook / LinkedIn) and in Google.
    // {role} = the first item in "roles" above, so changing that role updates the preview too.
    previewTagline: '{role}. Web developer with an AI-forward mindset.',
  },
  about: {
    org: 'UCLM · Information Technology',
    fields: [
      { label: 'Role', value: '4th-year IT Student (graduating)' },
      { label: 'Focus', value: 'Web & AI-powered development' },
      { label: 'Base', value: 'Mandaue City, Cebu' },
    ],
    status: 'Open to internships & OJT',
    terminalTitle: 'earl@portfolio: ~/about',
    cmdAbout: 'cat about.txt',
    paragraphs: [
      "I'm Earl Brian, a graduating 4th-year BS Information Technology student at the University of Cebu Lapu-Lapu and Mandaue, focused on building clean, functional, and user-centered web experiences.",
      'I have a growing interest in AI-powered development: using large language models and intelligent tooling to design smarter applications and speed up how modern products are built. I\'m currently looking for an internship or OJT placement.',
    ],
    cmdHighlights: 'ls highlights/',
    highlights: [
      "Dean's Lister · AY 2023–2024 and 1st Sem AY 2024–2025",
      'capstone: IntervAI — AI mock interview system (full-stack developer)',
      'UCLM working scholar · Senior High School Department',
      '{certCount} certifications & awards from {certIssuers}', // counts update live from Credly
    ],
  },
  projects: [
    {
      slug: 'travelpay',
      title: 'TravelPay',
      kind: 'Web app',
      // no `year` on purpose: the card shows "Ongoing" while the project is still being built
      summary: 'Group trip wallet for barkada and family: log shared expenses, see who owes who as it happens, and settle up by GCash, Maya, bank or cash.',
      icon: '',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vercel'],
      githubUrl: '', // no public repo
      overview: [
        'TravelPay keeps the money on a group trip friendly. The host creates a trip, the barkada or family joins by scanning a QR invite, and everyone logs what they paid as the trip goes.',
        'It works out who owes who in real time, suggests the fewest payments to square up, and lets members record how they paid each other back with proof. TravelPay never moves real money; it keeps the receipts. Still in active development.',
      ],
      features: [
        { title: 'Split It Your Way', description: 'Split each shared cost equally, by exact amounts or by shares.', icon: 'gauge' },
        { title: 'Who Owes Who, Live', description: 'Balances update as expenses are added, and Settle shows the fewest payments to square up.', icon: 'gauge' },
        { title: 'Settle with Proof', description: 'Record payments by GCash, Maya, bank or cash with a receipt; the other person confirms it.', icon: 'message' },
        { title: 'Personal Budget & Privacy', description: 'Set your own spending limit; personal expenses stay visible only to you.', icon: 'message' },
      ],
      highlights: [
        'Amounts are stored exactly to the centavo, with no rounding.',
        'Trip roles (host, co-host, members), QR invites, a trip map, activity feed and insights.',
        'English and Tagalog, with an interactive landing page that walks through a sample trip.',
      ],
      preview: { liveUrl: 'https://travel-pay.vercel.app/', video: '', images: [] },
      image: '/projects/travelpay.jpg', // hand-made screenshot (not auto-retaken)
    },
    {
      slug: 'intervai',
      title: 'IntervAI',
      summary: 'AI interview coaching web app that scores your answer, your voice and your face separately and coaches you after every session — our capstone project at UCLM.',
      icon: 'builtin:intervai',
      technologies: ['React Native', 'Expo', 'Firebase', 'Groq', 'Face-API.js'],
      githubUrl: '', // the repo is private, so no public link
      overview: [
        'IntervAI is our academic capstone project at the University of Cebu Lapu-Lapu and Mandaue. It helps job seekers, especially students and fresh graduates, practice interviews and get objective feedback on how they answer, not only what they say.',
        'The user picks a target job role, answers AI-generated questions out loud on camera, and gets three separate scores (answer, voice and facial) with personalized coaching tips, coaching videos and an improved model answer.',
      ],
      features: [
        { title: 'Job-Specific Questions', description: 'Generates interview questions for the chosen job role or a pasted job description through Groq.', icon: 'message' },
        { title: 'Speech & Voice Analysis', description: 'Live transcript through the browser\'s speech recognition; speaking pace, filler words and answer length are measured on the device.', icon: 'mic' },
        { title: 'Facial Expression & Framing', description: 'Face-API.js in the browser reads the main facial expression and head position from 68 facial landmarks.', icon: 'face' },
        { title: 'Scoring & Coaching', description: 'Answer, voice and facial scores, written coaching tips, coaching videos and an Answer Improvement Assistant.', icon: 'gauge' },
      ],
      highlights: [
        'Three separate scores: answer (relevance, clarity, completeness), voice (pace, fillers, length) and facial (composure, framing stability).',
        'Voice and face analysis run on the device; only the answer text and speech metrics go to Groq, without the user\'s name or email.',
        'Firebase authentication with email verification, plus an admin dashboard for sessions, reports and data export.',
        '502 automated unit tests and 42 integration tests on the real system, all passing.',
      ],
      preview: { liveUrl: 'https://interv-ai-eight.vercel.app/', video: '', images: [] },
      image: '/projects/intervai.jpg',
      caseStudy: {
        problem: 'Many applicants prepare for interviews through self-study, videos and advice from friends, none of which gives objective feedback, while professional coaching is costly or hard to reach. In our survey of 144 respondents, they agreed that the current way of preparing has these problems: they can\'t tell if their answers are clear, how fast they talk, how many filler words they use or how they look on camera.',
        solution: 'IntervAI is a web app that runs a realistic mock interview for a specific job role and measures three things separately: what you say, how you say it and how you come across on camera. It then tells you exactly what to improve and shows a better version of your answer.',
        howItWorks: [
          'The user chooses a target job role (or pastes a job description); Groq generates role-specific interview questions.',
          'Each question is answered out loud on camera; the browser\'s speech recognition shows a live transcript, waveform and answer timer.',
          'On the device, the app measures speaking pace, filler words per minute and answer length for the voice score, and Face-API.js samples the camera for facial expression and framing stability for the facial score.',
          'The answer text is sent to Groq, which rates relevance, clarity and completeness from 0 to 100 for the answer score.',
          'The results screen shows the three scores side by side with coaching tips for the weakest areas, coaching videos and an improved model answer on request.',
          'Sessions are saved in Firebase, so users can track their progress over time.',
        ],
        // TODO: describe exactly what you built (screens, features, integrations)
        role: 'Full-stack developer on a four-member capstone team. Built the web app, its Firebase backend and the AI integrations.',
        stack: ['React Native', 'Expo (web)', 'Firebase', 'Groq API', 'Face-API.js / TensorFlow.js', 'Web Speech API'],
        result: [
          'Survey respondents strongly agreed with the proposed features (weighted mean 4.47), with job-specific preparation rated highest (4.57).',
          'All 502 automated unit tests and 42 of 42 integration tests on the real system passed.',
          'Objective, repeatable feedback without needing a human coach.',
        ],
      },
    },
    {
      slug: 'satin-fuzz-flora',
      title: 'SatinFuzz Flora',
      kind: 'Web app',
      year: '2026',
      summary: 'Online ordering site for a small business selling handcrafted fuzzy wire and satin ribbon bouquets.',
      icon: '',
      technologies: ['Google Apps Script', 'JavaScript', 'HTML / CSS'],
      githubUrl: 'https://github.com/Earl1201/satinfuzz-flora-appscript',
      overview: [
        'SatinFuzz Flora is the online shop for a small business that makes handcrafted fuzzy wire and satin ribbon bouquets. Customers pick flowers, mix from several categories and place an order.',
        'Orders can be tracked afterwards, and the site shows reviews, business info and a link to the Facebook page.',
      ],
      features: [
        { title: 'Flower Catalog', description: 'Categories of bouquets with search, price filter and +/− quantity per flower.', icon: 'message' },
        { title: 'Most Ordered', description: 'Popular picks with live order counts at the top of the catalog.', icon: 'gauge' },
        { title: 'Order Tracking & Reviews', description: 'Customers track their order and read reviews from other buyers.', icon: 'message' },
        { title: 'Dark & Senior Mode', description: 'A dark theme and a larger, easier-to-read senior mode.', icon: 'gauge' },
      ],
      highlights: ['Live business site used by real customers.'],
      preview: { liveUrl: 'https://script.google.com/macros/s/AKfycbzFuca83ASPHV5W-0oAlw8BxvA0-qX6jwtUrzYjdVElJR3cDw1OQzEISD-TQi_qnPtv/exec', video: '', images: [] },
      image: '/projects/satinfuzz-flora.jpg', // hand-made screenshot (not auto-retaken)
    },
    {
      slug: 'home-expense-tracker',
      title: 'Home Expense Tracker',
      kind: 'Web app',
      year: '2026',
      summary: 'Family budget manager: expenses, budgets per category, bills due, savings goals and debts on one dashboard.',
      icon: '',
      technologies: ['Google Apps Script', 'JavaScript', 'HTML / CSS'],
      githubUrl: '', // private repo
      overview: [
        'Home Expense Tracker is a family budget manager built on Google Apps Script. It shows total expenses and net balance for any month or year at a glance.',
        'Each spending category has its own budget with a progress bar, bills show whether they are due soon or overdue, and goals and debts are tracked until they are paid off.',
      ],
      features: [
        { title: 'Dashboard', description: 'Expenses and net balance, filterable by month and year.', icon: 'gauge' },
        { title: 'Category Budgets', description: 'Budget limits per category (groceries, utilities, transport and more) with usage bars.', icon: 'gauge' },
        { title: 'Bills Due', description: 'Monthly bills with due days and "due soon" / "overdue" status.', icon: 'message' },
        { title: 'Goals, Debts & Reports', description: 'Savings goals, debts with percent paid, and spending reports.', icon: 'message' },
      ],
      highlights: ['Quick-add button for new expenses.', 'Light and dark mode.'],
      isDemo: true, // button says "Open demo"
      preview: { liveUrl: 'https://script.google.com/macros/s/AKfycbw2yabQ08PeP9EStA76XVnLW8xWc1s0t5Vz8tk49UzRvdakEK56LlR43MXcIN06vcKD9w/exec', video: '', images: [] },
      // hand-made screenshot with SAMPLE figures (real data replaced before capture; not auto-retaken)
      image: '/projects/home-expense.jpg',
    },
    {
      slug: 'sunpick-club',
      title: 'SunPick Pickle Club',
      kind: 'Web app',
      year: '2026',
      summary: 'Club app for a pickleball group: player logins, live matches, ratings, rankings, singles and doubles titles, tournaments and achievements.',
      icon: '',
      technologies: ['Google Apps Script', 'JavaScript', 'HTML / CSS'],
      githubUrl: '', // no public repo
      overview: [
        'SunPick is a web app for a local pickleball club. Players log in by picking their name and entering a 4-digit PIN, or browse as a guest.',
        'It tracks every match, updates player ratings, keeps singles and doubles title holders with their defenses, and awards achievements like Hat Trick and Rising Star.',
      ],
      features: [
        { title: 'PIN Login & Guest Mode', description: 'Players pick their name and enter a 4-digit PIN; guests can browse; admins have their own login.', icon: 'gauge' },
        { title: 'Ratings & Rankings', description: 'Each match result updates player ratings and the club rankings.', icon: 'gauge' },
        { title: 'Title Belts', description: 'Singles and doubles titles with defense counts; the winners of the next match claim a vacant title.', icon: 'message' },
        { title: 'Live, History & Tournaments', description: 'Live matches, full match history, tournaments and a locker room for the club.', icon: 'message' },
      ],
      highlights: [
        'Achievements awarded automatically (e.g. Kitchen Fire, Hat Trick, Rising Star).',
        'Light and dark mode, plus a QR code to share the app.',
      ],
      preview: { liveUrl: 'https://script.google.com/macros/s/AKfycbwPEyrro77CcXT9nZ49YtnE7jICtsxLHESwk4IOdgR-McKnRZDB4CylnuKjQH-_Z4rrqA/exec', video: '', images: [] },
      // hand-made screenshot with member names/photos blurred (not auto-retaken)
      image: '/projects/sunpick.jpg',
    },
  ],
  experience: [
    {
      title: 'Full-Stack Developer — TravelPay',
      company: 'Two-person team project · sole developer',
      location: 'Cebu',
      period: '2026 - Present',
      description: [
        'Build a group trip wallet where families and barkadas log shared expenses, see who owes who in real time and settle up by GCash, Maya, bank or cash with proof of payment.',
        'Built with Next.js, TypeScript, Tailwind CSS and Supabase, deployed on Vercel; English and Tagalog.',
      ],
    },
    {
      title: 'Full-Stack Developer — IntervAI',
      company: 'Team project · UCLM capstone',
      location: 'Mandaue City, Cebu',
      period: '2026 - Present',
      description: [
        'Develop an AI mock-interview system that scores answer content, voice and facial expression.',
        'Built with React Native (Expo web), Firebase and the Groq API, with on-device speech and face analysis.',
      ],
    },
    {
      title: 'Working Scholar',
      company: 'University of Cebu Lapu-Lapu and Mandaue — Senior High School Department',
      location: 'Mandaue City, Cebu',
      period: '2023 - Present',
      description: [],
    },
    {
      title: 'Web Developer — NeighborHub',
      company: 'IT-ELEC 2 project',
      location: 'Mandaue City, Cebu',
      period: '2026',
      description: [
        'Built a local community marketplace where neighbors buy and sell items, offer services, message each other and place orders.',
        'Full admin dashboard with analytics. React, Node.js / Express, MySQL, deployed on Vercel.',
      ],
    },
    {
      title: 'Web Developer — Satin Fuzz Flora',
      company: 'Online ordering site for a handcrafted flower bouquet business',
      location: 'Cebu',
      period: '2026',
      description: [
        'Built and launched an ordering site on Google Apps Script for fuzzy wire and satin ribbon bouquets: flower catalog, order tracking, reviews, dark mode and a senior-friendly mode.',
      ],
    },
  ],
  education: [
    { school: 'University of Cebu Lapu-Lapu and Mandaue', program: 'BS Information Technology', period: '2023 - Present', location: 'Mandaue City, Cebu' },
  ],
  skills: [
    { name: 'JavaScript', icon: 'builtin:javascript', group: 'Languages' },
    { name: 'TypeScript', icon: 'builtin:typescript', group: 'Languages' },
    { name: 'HTML', icon: 'builtin:html', group: 'Web technologies' },
    { name: 'CSS', icon: 'builtin:css', group: 'Web technologies' },
    { name: 'TailwindCSS', icon: '', group: 'Web technologies' },
    { name: 'React / Next.js', icon: 'builtin:react', group: 'Frameworks' },
    { name: 'React Native / Expo', icon: 'builtin:react', group: 'Frameworks' },
    { name: 'Node.js / Express', icon: '', group: 'Frameworks' },
    { name: 'MySQL', icon: '', group: 'Databases & backend' },
    { name: 'Firebase', icon: '', group: 'Databases & backend' },
    { name: 'Google Apps Script', icon: '', group: 'Databases & backend' },
    { name: 'Git & GitHub', icon: '', group: 'Tools' },
    { name: 'Vite', icon: '', group: 'Tools' },
    { name: 'Vercel', icon: '', group: 'Tools' },
    { name: 'Groq / LLM APIs', icon: '', group: 'Tools' },
  ],
  // Credly badges are loaded live from credly.com/users/earl-brian-baclohan (api/credly.js);
  // the two Credly entries below are only shown until that loads. Non-Credly items
  // (like the Dean's List certificates) always stay. Clicking a certificate opens the full image.
  certifications: [
    { title: 'Linux Essentials', subtitle: 'Cisco', image: 'https://images.credly.com/images/e8fe3d67-2967-43d0-bc4a-7a268a37f47b/image.png', credentialUrl: 'https://www.credly.com/badges/f7587211-3eda-46b8-83a8-d820b68e13ae/public_url' },
    { title: 'Data Fundamentals', subtitle: 'IBM SkillsBuild', image: 'https://images.credly.com/images/edaf0f19-2df0-4759-8871-7b1b44687f53/image.png', credentialUrl: 'https://www.credly.com/badges/1d4c3a84-e767-43bd-92ec-5a841fcb24c5/public_url' },
    { title: "Dean's Lister · 1st Sem AY 2024–2025", subtitle: 'UCLM College of Computer Studies', image: '/awards/deans-list-2024-2025.jpg', credentialUrl: '/awards/deans-list-2024-2025.jpg' },
    { title: "Dean's Lister · AY 2023–2024 (Academic Excellence Award)", subtitle: 'UCLM College of Computer Studies', image: '/awards/deans-list-2023-2024.jpg', credentialUrl: '/awards/deans-list-2023-2024.jpg' },
  ],
  contact: {
    tagline: "Graduating and looking for an internship or OJT. Let's talk.",
    email: 'Earlbrianbaclohan1201@gmail.com',
    phone: '', // left empty on purpose: public pages get scraped for spam calls
    github: 'https://github.com/Earl1201',
    linkedin: 'https://linkedin.com/in/earl-brian-baclohan-282a0b3a1/',
    facebook: 'https://www.facebook.com/earl.brian.baclohan.2025',
  },
};
