import { Instagram, Mail } from 'lucide-react';

export const siteConfig = {
  name: 'Astra Collective',
  url: 'https://astra-collective.example.com',
  description: 'A cinematic portfolio for the creative studio Astra Collective, specializing in storytelling and emotional engagement.',
};

export const navLinks = [
  { name: 'Work', href: '#work' },
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
];

export const cta = {
  primary: {
    name: "Let's Talk",
    href: '#contact',
  },
  secondary: {
    name: 'View Work',
    href: '#work',
  },
};

export const portfolio = {
  featuredVideo: {
    url: 'https://www.youtube.com/embed/s0wZ_4LmbA8',
    title: 'Featured Film',
  },
  sections: [
    {
      id: 'astra-prod',
      name: 'Astra Prod',
      description: 'Editing Services & Brand Films',
      href: 'https://www.instagram.com/astraa.prod',
      icon: Instagram,
    },
    {
      id: 'astra-music',
      name: 'Astra Music',
      description: 'Music Videos & Collaborations',
      href: 'https://www.instagram.com/astraa.music',
      icon: Instagram,
    },
    {
      id: 'astra-extras',
      name: 'Astra Extras',
      description: 'Entertainment & Fun Reels',
      href: 'https://www.instagram.com/astraa.extras',
      icon: Instagram,
    },
  ],
};

export const services = {
  title: 'We are Cinematic Storytellers',
  description:
    "Your brand has a story. It might be in the quiet confidence of a new product, the roaring energy of a live event, or the shared vision of your team. We find the narrative thread in everything. We craft visual experiences that don't just show, they make you feel. From sweeping brand films to intimate music videos, we translate your vision into a visual language that speaks directly to the heart.",
  list: [
    'Brand Films',
    'Commercials / Ads',
    'Product Videos',
    'Social Media Content',
    'Short Films',
    'Music Videos',
    'Event Coverage',
    'Photography',
    'Editing-Only Services',
    'Creative Direction',
    'Scriptwriting & Concept Development',
  ],
};

export const differentiators = {
  title: 'What Makes Us Different',
  description:
    'We search for the soul in the story. Many see advertising; we see a short film waiting to be made. It is this search for a deeper connection that defines our work. We don’t just create content; we build worlds, evoke targeted emotions, and tell complete stories.',
  quote: 'Even boring things can feel cinematic if framed right.',
};

export const about = {
  title: 'The People Behind the Work',
  description:
    "Astra Collective is not just a name; it's a mindset. We are a unit of filmmakers, musicians, and artists bound by a shared obsession with narrative. Our process is collaborative and deeply personal. We immerse ourselves in your world to understand not just what you do, but why you do it. The result is work that feels authentic, intentional, and human.",
};

export const contact = {
  title: "Let's Create Something Memorable",
  description: "Ready to tell your story? We're here to listen and help bring your vision to life.",
  links: [
    {
      name: 'Editing & Production',
      href: 'https://www.instagram.com/astraa.prod',
      icon: Instagram,
    },
    {
      name: 'Music Collaborations',
      href: 'https://www.instagram.com/astraa.music',
      icon: Instagram,
    },
    {
      name: 'Fun & Creative Projects',
      href: 'https://www.instagram.com/astraa.extras',
      icon: Instagram,
    },
    {
      name: 'Formal & Contract-based Projects',
      href: 'mailto:tk3productionss@gmail.com',
      icon: Mail,
    },
  ],
};
