/**
 * Projects, achievements and writing. Add entries by copying an existing one.
 * Numbers are generated from order, so you never need to renumber.
 */

export type Project = {
  name: string;
  description: string;
  category: string;
  tech?: string[];
  href: string;
  linkLabel: string;
};

export type ProjectGroup = { title: string; items: Project[] };

export type Role = {
  role: string;
  company: string;
  dates: string;
  kind: string; // Internship, Freelance, …
  place?: string;
  description: string;
  tags?: string[]; // what the work involved; shown as small chips
  // Proof, e.g. { label: 'Certificate', href: '…' } or { label: 'Website', href: '…' }.
  links?: { label: string; href: string }[];
};

// Newest first.
export const experience: Role[] = [
  {
    role: 'Automation Engineer',
    company: 'Krunalkumar Shah',
    dates: 'Sep – Nov 2026',
    kind: 'Internship',
    place: 'Remote',
    description:
      'Built scraping and ingestion pipelines that handled 50–100 leads a day, and a Gmail outreach tool using the OpenAI API and Gmail OAuth that wrote personal emails and sent follow-up reminders on its own.',
    tags: ['Scraping', 'Data pipelines', 'OpenAI API', 'Gmail OAuth', 'Outreach automation'],
  },
  {
    role: 'Automation Engineer',
    company: 'Utservio',
    dates: 'Jun – Aug 2026',
    kind: 'Internship',
    place: 'Remote',
    description:
      'Built a system that keeps an eye on competitors: their pricing, services and market moves. Also set up the KPI framework and planned the dashboard, from where each number comes from to how it is defined.',
    tags: ['Competitor tracking', 'KPI framework', 'Dashboard planning'],
  },
  {
    role: 'Web Developer',
    company: 'ArMedias',
    dates: 'Apr – May 2026',
    kind: 'Internship',
    place: 'Remote / Hybrid',
    description:
      'Worked on the frontend and backend of three live client and internal sites with HTML, CSS, JavaScript and Flask. My UI fixes cut reported production bugs by about 40%.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Flask'],
  },
  {
    role: 'AI Engineer',
    company: 'Mindrift',
    dates: 'Feb – Apr 2026',
    kind: 'Freelance',
    description:
      'Reviewed AI responses across 50+ structured prompts, and built scraping and automation workflows to collect training data.',
    tags: ['AI evaluation', 'Scraping', 'Automation'],
  },
];

export const projectGroups: ProjectGroup[] = [
  {
    title: 'Client Work',
    items: [
      {
        name: 'Dubai Burqa Collections',
        description:
          'An e-commerce storefront for premium abayas and Islamic wear, with product collections, category navigation and a shopping flow.',
        category: 'Client Website',
        href: 'https://dubaiburqacollections.in/home.php',
        linkLabel: 'Visit Website',
      },
      {
        name: 'ArMedias',
        description:
          'The website for a software development company. It lays out their services, what they can do and how to work with them.',
        category: 'Client / Business Website',
        href: 'https://armedias.com/',
        linkLabel: 'Visit Website',
      },
    ],
  },
  {
    title: 'Engineering & Experiments',
    items: [
      {
        name: 'Competitor Intelligence Engine',
        description:
          'Collects data from competitor websites, keeps an eye on changes and uses AI to turn it into insights you can act on.',
        category: 'AI Engineering / Backend',
        tech: ['Python', 'TypeScript'],
        href: 'https://github.com/mostlyunstable/competitor-intelligence-engine',
        linkLabel: 'Explore Repository',
      },
      {
        name: 'AURA — Autonomous Engineering & Agent Runtime',
        description:
          'A runtime for AI coding agents. It explores multi-agent orchestration, context retrieval, coding and debugging workflows, and checking the work independently.',
        category: 'AI Agents / Developer Infrastructure',
        tech: ['Python'],
        href: 'https://github.com/mostlyunstable/AURA--AUTOMATED-USER-RAG-AGENT',
        linkLabel: 'Explore Repository',
      },
    ],
  },
];

export type Achievement = {
  title: string;
  institution: string;
  position: string; // e.g. '3rd place'
  prize?: number; // in rupees
  story?: string; // slug of the post in `posts`
  // Optional — fill these in when you have them; they show up automatically.
  date?: string;
  certificate?: string;
};

export const achievements: Achievement[] = [
  {
    title: 'Build With Bharat 4.0',
    institution: 'KCC Institute of Technology & Management',
    position: '3rd place',
    prize: 20000,
    story: 'build-with-bharat-4',
  },
  {
    title: 'Ideathon',
    institution: 'KR Mangalam University',
    position: '2nd place',
    prize: 30000,
    story: 'ideathon-kr-mangalam',
  },
];

export const totalPrize = achievements.reduce((n, a) => n + (a.prize ?? 0), 0);

export const inr = (n: number) => '₹' + new Intl.NumberFormat('en-IN').format(n);

export type Post = {
  title: string;
  // `draft` shows as "coming soon". `published` gets its own page at /writing/<slug>.
  status: 'draft' | 'published';
  slug?: string;
  date?: string; // e.g. '2026-03-14'
  description?: string;
  // Small facts shown above the story. Leave a value out to hide it.
  facts?: { label: string; value: string }[];
  body?: string[]; // paragraphs. A line starting with '## ' becomes a subheading.
};

export const posts: Post[] = [
  {
    title: 'Third place at Build With Bharat 4.0',
    status: 'published',
    slug: 'build-with-bharat-4',
    description: 'What a hackathon at KCC Institute of Technology & Management taught me about building fast.',
    facts: [
      { label: 'Where', value: 'KCC Institute of Technology & Management' },
      { label: 'Result', value: '3rd place' },
      { label: 'Prize', value: '₹20,000' },
      // { label: 'Teams', value: '…' },
      // { label: 'What we built', value: '…' },
    ],
    body: [
      "Build With Bharat 4.0 is an experience I'll remember for a long time. We walked into a room full of teams who all believed their idea was the one, and we walked out in third place with ₹20,000.",
      '## The room',
      "The best part of a hackathon isn't the prize. It's being around people who are building at the same time as you. Everyone is stuck on something, everyone is shipping something, and the energy is hard to find anywhere else.",
      '## Building against the clock',
      "A hackathon squeezes a project into a few hours. You don't get time to over-plan. You pick the smallest version of the idea that still proves the point, build that, and keep cutting until it works in front of the judges.",
      "That pressure is useful. It shows you very quickly which parts of an idea actually matter and which parts were just nice to have.",
      '## What I took away',
      "Working software beats a perfect plan. A clear demo beats a long explanation. And a good team makes the hard hours feel short.",
      "Third place felt good. Building something real in that room felt better.",
    ],
  },
  {
    title: 'Second place at the KR Mangalam Ideathon',
    status: 'published',
    slug: 'ideathon-kr-mangalam',
    description: 'An ideathon is less about code and more about thinking clearly. Here is how it went.',
    facts: [
      { label: 'Where', value: 'KR Mangalam University' },
      { label: 'Result', value: '2nd place' },
      { label: 'Prize', value: '₹30,000' },
      // { label: 'Teams', value: '…' },
      // { label: 'Our idea', value: '…' },
    ],
    body: [
      'The Ideathon at KR Mangalam University was a different kind of competition. We finished second and won ₹30,000, competing with a lot of sharp people and good ideas.',
      '## Ideas first',
      "In a hackathon you can hide behind a demo. In an ideathon you can't. The idea has to stand on its own: what problem it solves, who it's for, and why it would actually work.",
      "That forced us to think clearly before thinking about code. Which turns out to be a good habit for everything else I build.",
      '## Explaining it well',
      "Having a good idea is half of it. The other half is explaining it so someone who has never thought about the problem understands it in a few minutes. We spent as much time on that as on the idea itself.",
      '## What I took away',
      "Start with the problem, not the technology. Keep the explanation simple. And listen to the questions people ask, because they show you exactly where the idea is weak.",
      'It was a great experience, and second place was a really nice way to end it.',
    ],
  },
  { title: 'Building with AI: Beyond the Prompt', status: 'draft' },
  { title: 'Why I Enjoy Automating Repetitive Work', status: 'draft' },
  { title: 'Experiments in Multi-Agent Systems', status: 'draft' },
  { title: 'Building Tools Instead of Collecting Tools', status: 'draft' },
  { title: 'Lessons From Building Real Products', status: 'draft' },
];
