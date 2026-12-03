/**
 * Everything personal lives here. Edit this file instead of the components.
 * Leave a value as `null` to hide it. Nothing is shown unless it's real.
 */

export const site = {
  name: 'Mayank Kumar',
  shortName: 'mayank',
  role: 'AI Engineer & Developer',
  // Small line under the name in the sidebar.
  tagline: 'I build software, AI tools and automations.',
  location: 'Greater Noida, India',
  // Used for the pin on the dotted map.
  coordinates: { lat: 28.4744, lng: 77.504 },

  // Status: the short line shows in the sidebar and phone menu, the note under it in the hero.
  // Set availability to null to hide both.
  availability: 'Freelancing',
  availabilityNote: 'Building AI tools and automations for clients.' as string | null,

  // Profile photo. Swap for a local file (e.g. '/me.jpg' in /public) any time.
  photo: '/me.jpg',

  // Contact. Add your email to show the "Email" link.
  email: 'kumarmayank3689@gmail.com' as string | null,

  githubUsername: 'mostlyunstable',

  socials: [
    { label: 'GitHub', href: 'https://github.com/mostlyunstable' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mayank-kumar-01962432b/' },
    // Add your real profile URL to show it, e.g.
    // { label: 'X', href: 'https://x.com/your-handle' },
  ] as { label: string; href: string }[],

  interests: [
    'AI agents',
    'LLMs',
    'backend systems',
    'automation',
    'web scraping',
    'API integrations',
    'developer tools',
  ],

  seo: {
    title: 'Mayank Kumar — AI engineer and developer',
    description:
      'Mayank Kumar is an AI engineer and developer in Greater Noida, India. He builds software, AI tools and automations.',
  },
};

export const githubUrl = `https://github.com/${site.githubUsername}`;

export const linkedin = site.socials.find((s) => s.label === 'LinkedIn')?.href ?? null;
