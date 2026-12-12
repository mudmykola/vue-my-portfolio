import { Home, User, File, Briefcase, Envelope, Rss } from '@/utils/icons.js';

export const firstName = 'Mykola';
export const lastName = 'Mud';

export const menuItems = [
  { id: 1, name: 'Home', icon: Home, link: '/' },
  { id: 2, name: 'Portfolio', icon: Briefcase, link: '/portfolio' },
  { id: 3, name: 'About', icon: User, link: '/about' },
  { id: 4, name: 'Resume', icon: File, link: '/resume' },
  { id: 5, name: 'Blog', icon: Rss, link: '/blog' },
  { id: 6, name: 'Contact', icon: Envelope, link: '/contact' },
];
