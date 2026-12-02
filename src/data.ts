export const profile = {
  name: 'Nate Landon',
  fullName: 'Nathaniel Landon',
  title: 'Senior full-stack software engineer',
  home: 'Lewisville, Texas',
  email: 'nate@natelandon.dev',
  linkedin: 'https://www.linkedin.com/in/natelandon/',
  github: 'https://github.com/natelandon',
  githubUser: 'natelandon',
  resume: '/Nathaniel-Landon-Resume.pdf',
  intro:
    'I build enterprise web applications end to end, from the SQL data model to the screen people use every day. Eight-plus years across C#/.NET, SQL Server, React and TypeScript, for government, healthcare, energy and finance.',
  story:
    'Before I wrote software, I was a National Park Ranger. I earned a master’s in resource interpretation, the craft of helping visitors make sense of complicated places, and spent my days doing exactly that. I still work that way, and I still head for the desert Southwest whenever I can. Good software should make a complicated system feel like an easy drive.',
}

export const stats = [
  { value: '9,000+', label: 'state employees on apps I modernized' },
  { value: '2M+', label: 'customers on a portal my team shipped' },
  { value: '40%', label: 'faster page loads after a React rebuild' },
]

export type Stop = {
  year: string
  role: string
  place: string
  dates: string
  note: string
  stack: string[]
}

/** Chronological, oldest first: the order you'd drive it. */
export const route: Stop[] = [
  {
    year: '2008',
    role: 'Web Developer',
    place: 'National Association for Interpretation',
    dates: '2008 – 2011, remote',
    note: 'Built the WordPress site for the Zoos, Wildlife Parks & Aquaria section, my first stretch of road in web development.',
    stack: ['WordPress', 'HTML', 'CSS'],
  },
  {
    year: '2020',
    role: 'Full Stack Engineer',
    place: 'Premier Inc.',
    dates: 'Sep 2020 – Mar 2021, contract',
    note: 'Healthcare analytics apps in C#, ASP.NET Core Web API and React for 1,000+ hospital clients.',
    stack: ['C#', 'ASP.NET Core', 'React'],
  },
  {
    year: '2021',
    role: 'Web Developer',
    place: 'Jewelry Television',
    dates: 'Mar 2021 – Sep 2021',
    note: '30+ responsive production pages across two major launches for a retail site with 500K+ monthly visitors.',
    stack: ['JavaScript', 'jQuery', 'Oracle ATG'],
  },
  {
    year: '2021',
    role: 'Senior Frontend Developer',
    place: 'IBM',
    dates: 'Sep 2021 – Feb 2023',
    note: 'React, TypeScript and Lightning Web Component work for Fortune 500 clients including Blue Yonder, Shell and Toyota Canada.',
    stack: ['React', 'TypeScript', 'LWC'],
  },
  {
    year: '2023',
    role: 'Senior Full-Stack Developer Consultant',
    place: 'Fortimize',
    dates: 'Feb 2023 – Jun 2023',
    note: 'Moved a major financial institution onto React + TypeScript SPAs and cut support tickets by 35%.',
    stack: ['React', 'TypeScript', 'Salesforce'],
  },
  {
    year: '2023',
    role: 'Senior Frontend Engineer, Tech Lead',
    place: 'Entergy',
    dates: 'Sep 2023 – Dec 2023, contract',
    note: 'Led 10 engineers delivering a customer portal for 2M+ people, on a TypeScript component library with 85%+ test coverage.',
    stack: ['React', 'TypeScript', 'Testing'],
  },
  {
    year: '2024',
    role: 'Senior Application Developer',
    place: 'State of Vermont',
    dates: 'Dec 2024 – May 2026',
    note: 'Led the modernization of 3 legacy government apps into React + TypeScript SPAs for 9,000+ employees, 40% faster.',
    stack: ['React', 'TypeScript', 'Azure Functions', '.NET'],
  },
  {
    year: '2026',
    role: 'Senior Application Developer',
    place: 'Boulder County',
    dates: 'May 2026 – today, contract',
    note: 'Redesigning the data model for Coshie, the county’s referral platform, plus role-based access, self-service agency profiles and WCAG 2.1 AA fixes.',
    stack: ['C#', 'ASP.NET Core', 'SQL Server', 'Knockout.js'],
  },
]

export const toolbox = [
  { group: 'Front end', items: ['React', 'TypeScript', 'Next.js', 'TanStack Query & Router', 'Redux Toolkit', 'D3.js', 'Knockout.js'] },
  { group: 'Back end and data', items: ['C#', 'ASP.NET Core', '.NET', 'Node.js', 'Python / FastAPI', 'SQL Server', 'T-SQL'] },
  { group: 'AI and quality', items: ['LLM integration', 'Structured output', 'GitHub Copilot', 'WCAG 2.1 AA', 'Playwright', 'Vitest'] },
  { group: 'Cloud and tools', items: ['Azure', 'Azure DevOps', 'Docker', 'CI/CD', 'Git'] },
]

export type Project = {
  name: string
  url: string
  demoUrl: string
  /** Button text for demoUrl; defaults to "Try the live demo". */
  demoLabel?: string
  summary: string
  detail: string
  stack: string[]
}

/** Shown on the Projects page as billboards, top to bottom. */
export const projects: Project[] = [
  {
    name: 'SpeakerSite: Speaking Website and Booking CRM',
    url: 'https://github.com/natelandon/CRM',
    demoUrl: 'https://natelandon.com',
    demoLabel: 'Visit the live site',
    summary:
      'A public website for a professional speaker with a private CRM behind it. An inquiry on the site becomes a lead, moves through a pipeline, and turns into a booked event that carries its contract, invoices and payments.',
    detail:
      'It’s built for the paperwork real bookings bring. Invoice status is calculated from the payments recorded, an event with money against it can’t be deleted, follow-up tasks appear on their own, and engagements paid by healthcare companies get Open Payments (Sunshine Act) fields. Claude tailors contract clauses from the event details, never names or contact info, and falls back to standard clauses. The public site is live; the CRM itself sits behind an admin sign-in.',
    stack: ['.NET 9', 'EF Core', 'PostgreSQL', 'React', 'TypeScript', 'TanStack Router', 'TanStack Query', 'Claude API'],
  },
  {
    name: 'Giant Sequoia: An Interactive Field Guide',
    url: 'https://github.com/natelandon/GiantSequoia',
    demoUrl: 'https://giant-sequoia.vercel.app',
    summary:
      'A 3D model of a giant sequoia, built to the measurements of the General Sherman Tree, that you can walk around, take a 10-stop guided tour of, and grow from seedling to 2,200 years old.',
    detail:
      'Play a natural ground fire beside a modern megafire, change the season and time of day, follow a squirrel up the trunk, and read 2,200 years of real tree-ring and fire-scar data from NOAA. A map shows all 81 groves and the 2020–21 fires. It holds 60 fps on an integrated laptop GPU and works with the keyboard and screen readers.',
    stack: ['three.js', 'JavaScript', 'GLSL shaders', 'Vite', 'Python', 'NOAA data', 'Vercel'],
  },
  {
    name: 'Arches Visitation Analytics',
    url: 'https://github.com/natelandon/arches-visitation',
    demoUrl: 'https://arches-visitation-nate-landons-projects.vercel.app',
    summary:
      'A dashboard of visitor numbers for Arches National Park since 1929, where a local AI model explains each chart in plain language.',
    detail:
      'The model isn’t trusted to get numbers right on its own. It returns structured claims, every number is checked against the field it cites, and only fully verified explanations are cached and shown.',
    stack: ['React', 'TypeScript', 'D3', 'Zustand', 'FastAPI', 'SQLite', 'Mistral via Ollama'],
  },
  {
    name: 'Lineup Card: Live MLB Rosters',
    url: 'https://github.com/natelandon/baseball-roster-app',
    demoUrl: 'https://baseball-roster-app.vercel.app',
    summary:
      'Browse any MLB team’s active roster and open a card with each player’s bio and career stats, all pulled live from the league’s own data feed.',
    detail:
      'The browser never talks to MLB directly. A typed Express API turns away anything that isn’t a real team or player, passes along only the fields the page needs, and caches at the edge, so a free public feed can sit behind a public site without getting hammered.',
    stack: ['React', 'TypeScript', 'TanStack Query', 'Express', 'Zod', 'Vitest', 'Vercel'],
  },
  {
    name: 'Splits: MERN Training Log',
    url: 'https://github.com/natelandon/mern-exercise-tracker',
    demoUrl: 'https://mern-exercise-tracker-xi.vercel.app',
    summary:
      'Log workouts for a small squad, keep a roster, and watch the week’s minutes add up on a stadium-style scoreboard. It started as a 2020 tutorial app and is now rebuilt end to end in TypeScript on MongoDB, Express, React and Node.',
    detail:
      'Accessibility and security are tested, not assumed. Forms use the browser’s own validation, backed by the same rules on the server, and every error is tied to its field and announced to screen readers. axe checks each screen in the test suite, the API rejects NoSQL injection attempts, and the scoreboard is a single MongoDB aggregation.',
    stack: ['React', 'TypeScript', 'Express', 'MongoDB', 'Mongoose', 'Zod', 'Vitest', 'Vercel'],
  },
]

export type Badge = { name: string; earned: string; url?: string; note?: string }
export type BadgeGroup = { issuer: string; tone: 'microsoft' | 'google' | 'aws' | 'ibm';profile?: { label: string; url: string }; badges: Badge[] }

const googleProfile = 'https://www.skills.google/public_profiles/52d69d25-5905-4eb8-b4f2-3bf3e3aa0de2'
const msAchievements = 'https://learn.microsoft.com/en-us/users/natelandon-4726/achievements?tab=tab-learning-paths'
const credly = (id: string) => `https://www.credly.com/badges/${id}`

export const badgeGroups: BadgeGroup[] = [
  {
    issuer: 'Microsoft',
    tone: 'microsoft',
    profile: { label: 'Microsoft Learn transcript', url: 'https://learn.microsoft.com/en-us/users/natelandon-4726/transcript' },
    badges: [
      { name: 'Pro Badge: GitHub Copilot – Proficient', earned: 'Nov 2026' },
      { name: 'Azure Fundamentals: Describe Azure architecture and services', earned: 'Nov 2026', url: msAchievements, note: 'Learning path trophy' },
      { name: 'Write your first code using C#', earned: 'Nov 2026', url: msAchievements, note: 'Learning path trophy' },
      {
        name: 'Microsoft Certified: Azure Fundamentals',
        earned: 'Mar 2025',
        url: 'https://learn.microsoft.com/en-us/users/natelandon-4726/transcript',
        note: 'Credential ID 655857-61E5H6',
      },
      { name: 'Azure Fundamentals: Describe Azure management and governance', earned: 'Mar 2025', url: msAchievements, note: 'Learning path trophy' },
      { name: 'Azure Fundamentals: Describe cloud concepts', earned: 'Mar 2025', url: msAchievements, note: 'Learning path trophy' },
    ],
  },
  {
    issuer: 'Google Cloud',
    tone: 'google',
    profile: { label: 'Google Skills profile', url: googleProfile },
    badges: [
      { name: 'Gen AI Apps: Transform Your Work', earned: 'Nov 2026', url: googleProfile },
      { name: 'Gen AI: Navigate the Landscape', earned: 'Nov 2026', url: googleProfile },
      { name: 'Gen AI: Unlock Foundational Concepts', earned: 'Nov 2026', url: googleProfile },
      { name: 'Gen AI: Beyond the Chatbot', earned: 'Nov 2026', url: googleProfile },
      { name: 'Responsible AI: Applying AI Principles with Google Cloud', earned: 'Sep 2023', url: googleProfile },
      { name: 'Introduction to Image Generation', earned: 'Aug 2023', url: googleProfile },
      { name: 'Generative AI Fundamentals', earned: 'Aug 2023', url: googleProfile },
      { name: 'Introduction to Responsible AI', earned: 'Aug 2023', url: googleProfile },
      { name: 'Introduction to Large Language Models', earned: 'Aug 2023', url: googleProfile },
      { name: 'Introduction to Generative AI', earned: 'Aug 2023', url: googleProfile },
    ],
  },
  {
    issuer: 'Amazon Web Services',
    tone: 'aws',
    badges: [
      { name: 'Amazon CodeWhisperer – Getting Started', earned: 'Oct 2023', note: 'AWS Skill Builder course' },
      { name: 'AWS Messaging Services Overview', earned: 'Oct 2023', note: 'AWS Skill Builder course' },
      { name: 'Getting into the Serverless Mindset', earned: 'Jul 2023', note: 'AWS Skill Builder course' },
      { name: 'AWS Cloud Practitioner Essentials: Cloud Concepts', earned: 'Jul 2023', note: 'AWS Skill Builder course' },
      { name: 'Job Roles in the Cloud', earned: 'Jun 2023', note: 'AWS Skill Builder course' },
    ],
  },
  {
    issuer: 'IBM',
    tone: 'ibm',
    profile: { label: 'Credly profile', url: 'https://www.credly.com/users/natelandon' },
    badges: [
      { name: 'R for Data Science', earned: 'Jan 2023', url: credly('b58e222a-a175-4e20-8248-5a27a4b2022e') },
      { name: 'Enterprise Design Thinking – Team Essentials for AI', earned: 'Jan 2023', url: credly('947fe3de-44fa-41bf-b61c-0a3a2548f209') },
      { name: 'IBM Cloud Advocate Essentials', earned: 'Jan 2023', url: credly('f85badf8-9ae6-42f0-9082-d4f4e6dbcc3c') },
      { name: 'Docker Essentials: A Developer Introduction', earned: 'Nov 2022', url: credly('28fb0c08-a4c6-4f03-8a43-a4ef373b552e') },
      { name: 'IBM Consulting Way Habits – Foundational', earned: 'Sep 2022', url: credly('933a9e57-c18e-4a30-a6f0-7e766bb6b45a') },
      { name: 'Security and Privacy by Design Foundations', earned: 'Sep 2022', url: credly('4625ae3d-3231-4810-893f-4231fe245c9c') },
      { name: 'IBM Garage Foundation', earned: 'Jul 2022', url: credly('0a73f774-832e-49e4-a70c-d8153565f4cc') },
      { name: 'Method Essential', earned: 'Feb 2022', url: credly('e6b02882-40a1-4230-9f8b-3b72ccce042d') },
      { name: 'IBM Blockchain Essentials V2', earned: 'Feb 2022', url: credly('ac9b2ddf-8029-48e3-b295-46f2f75ba8f6') },
      { name: 'IBM Agile Explorer', earned: 'Dec 2021', url: credly('943ba0fe-8b29-4bdd-9062-e5c3212bd625') },
      { name: 'IBM Garage Essentials', earned: 'Dec 2021', url: credly('687ae69e-192e-412e-b95e-cb4676632e09') },
      { name: 'IBM Salesforce Essentials', earned: 'Dec 2021', url: credly('89e5ec16-a955-491d-ae4c-667310a6d602') },
      { name: 'Enterprise Design Thinking Practitioner', earned: 'Nov 2021', url: credly('83a5e246-bb56-46d4-a384-b6cc57e7b0ac') },
    ],
  },
]
