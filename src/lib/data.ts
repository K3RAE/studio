import { Instagram, Framer, X, Youtube, Mail, Phone } from 'lucide-react';
import { SupaBloxIcon, HypeBloxIcon, FrameBloxIcon, UltraBloxIcon } from '@/components/icons';

export const siteConfig = {
  name: 'Astra Collective',
  url: 'https://astracollective.example.com',
  description: 'We are a collective of filmmakers, artists, and storytellers dedicated to crafting breathtaking cinematic experiences.',
};

export const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
];

export const cta = {
  primary: {
    name: 'Contact Us',
    href: 'mailto:hello@astracollective.com',
  },
};

export const hero = {
  eyebrow: 'We Are',
  title: 'Astra Collective',
  description: 'A cinematic journey through visual storytelling. We bring ideas to life on screen, creating unforgettable experiences that captivate and inspire.',
  services: [
    {
      number: '01',
      name: 'Film Production',
    },
    {
      number: '02',
      name: 'Visual Effects',
    },
    {
      number: '03',
      name: 'Color Grading',
    },
    {
      number: '04',
      name: 'Sound Design',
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
  eyebrow: 'Our Work',
  title: 'Capturing Moments, Crafting Legacies',
  description: "Explore a selection of our recent projects, where we've partnered with brands and artists to create compelling visual narratives that resonate with audiences.",
  cta: "Have a project in mind?",
  projects: [
    {
      id: 'project-neon-city',
      name: 'Cybernetic Echoes',
    },
    {
      id: 'project-forest-mist',
      name: 'Whispers of the Wild',
    },
    {
      id: 'project-desert-drive',
      name: 'Dusk till Dawn',
    },
  ],
};

export const about = {
  title: 'Forged in Passion, Driven by Story',
  description:
    "Founded by a group of passionate filmmakers and digital artists, Astra Collective was born from a shared desire to push the boundaries of visual storytelling. We believe that every frame has a purpose, and every scene should evoke emotion. Our mission is to transform visions into cinematic realities that leave a lasting impact.",
};

export const services = {
    title: 'Our Arsenal of Expertise',
    description: 'We offer a complete suite of services to take your project from concept to final cut. Our integrated approach ensures a seamless workflow and a cohesive final product.',
    list: [
        'Pre-Production & Scripting',
        'Full-service Cinematography',
        'Aerial & Drone Videography',
        'Advanced Post-Production',
        'Motion Graphics & VFX',
        'Immersive Sound Design & Mixing',
        'Professional Color Grading',
        'Editing & Final Delivery'
    ]
}

export const differentiators = {
  title: 'The Astra Advantage',
  description: 'What sets us apart is our relentless pursuit of perfection and our collaborative spirit. We don\'t just work for you; we work with you, becoming a true extension of your creative team.',
  quote: "Art is not what you see, but what you make others see."
}

export const contact = {
    title: "Let's Create Together",
    description: "Ready to start your next project or have a question for us? We'd love to hear from you. Reach out and let's discuss how we can bring your vision to the screen.",
    links: [
        { name: "Email Us", href: "mailto:hello@astracollective.com", icon: Mail },
        { name: "Call Us", href: "tel:+1234567890", icon: Phone },
    ]
}


export const footer = {
  social: [
    {
      name: 'YouTube',
      href: '#',
      icon: Youtube,
    },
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
  ],
};
