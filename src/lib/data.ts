import { Instagram, Framer, X } from 'lucide-react';
import { SupaBloxIcon, HypeBloxIcon, FrameBloxIcon, UltraBloxIcon } from '@/components/icons';

export const siteConfig = {
  name: 'Folioblox',
  url: 'https://folioblox.example.com',
  description: "I'm a creative director and product designer focused on building clean, intuitive interfaces that solve real-world problems.",
};

export const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
];

export const cta = {
  primary: {
    name: 'Get in touch',
    href: 'mailto:hello@folioblox.com',
  },
};

export const hero = {
  eyebrow: "Hey, I'm a",
  title: 'Creative Director',
  description: 'From logo to language, I build brands that connect and convert.',
  services: [
    {
      number: '01',
      name: 'Brand Strategy',
    },
    {
      number: '02',
      name: 'Brand Identity Design',
    },
    {
      number: '03',
      name: 'Packaging Design',
    },
    {
      number: '04',
      name: 'Creative Direction',
    },
  ],
  trustedBy: [
    { name: 'Supa Blox', icon: SupaBloxIcon },
    { name: 'Hype Blox', icon: HypeBloxIcon },
    { name: 'Frame Blox', icon: FrameBloxIcon },
    { name: 'Ultra Blox', icon: UltraBloxIcon },
  ],
};

export const showcase = {
  eyebrow: 'Behind the Designs',
  title: 'Shaping Experiences That Make Life Simpler',
  description: "I'm a product designer focused on building clean, intuitive interfaces that solve real-world problems.",
  cta: "Let's Build Something Meaningful Together",
  projects: [
    {
      id: 'project-puffer-jacket',
      name: 'Puffer Jacket',
    },
    {
      id: 'project-headphones',
      name: 'Headphones',
    },
    {
      id: 'project-cosmetic-bottle',
      name: 'Cosmetic Bottle',
    },
  ],
};

export const footer = {
  social: [
    {
      name: 'Instagram',
      href: '#',
      icon: Instagram,
    },
    {
      name: 'X',
      href: '#',
      icon: X,
    },
    {
      name: 'Framer',
      href: '#',
      icon: Framer,
    },
  ],
};
