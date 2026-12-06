// Each section has its own page: '/' for home, '/work' for work, and so on.
export const navItems = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'work', label: 'Work', icon: 'work' },
  { id: 'about', label: 'About', icon: 'about' },
  { id: 'github', label: 'GitHub', icon: 'github' },
  { id: 'achievements', label: 'Achievements', icon: 'trophy' },
  { id: 'writing', label: 'Writing', icon: 'writing' },
  { id: 'guestbook', label: 'Guestbook', icon: 'guestbook' },
] as const;

export const href = (id: string) => (id === 'home' ? '/' : `/${id}`);
