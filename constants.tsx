
import { Project, Service, Experience, Testimonial } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'B2B MARKETING CAMPAIGN',
    category: 'Digital Strategy',
    description: 'Developed comprehensive B2B marketing strategies for Griya Cantique wedding venue, targeting key planners and vendors.',
    imageUrl: 'https://images.unsplash.com/photo-1519222970733-f746152ee63b?auto=format&fit=crop&q=80&w=2070',
    featured: true
  },
  {
    id: '2',
    title: 'SOCIAL MEDIA REVAMP',
    category: 'Content Strategy',
    description: 'Increased engagement by 150% for Dapur Mamazia through high-quality food content and strategic posting.',
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=2070',
    featured: true
  },
  {
    id: '3',
    title: 'BRAND IDENTITY DEVELOPMENT',
    category: 'Creative Direction',
    description: 'Led visual identity and social media presence for Web Wirausaha, establishing a cohesive brand voice.',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070',
    featured: true
  },
  {
    id: '4',
    title: 'DIGITAL TRANSFORMATION',
    category: 'Marketing Lead',
    description: 'Steered digital marketing initiatives and brand positioning for PT Ishwari Amertha Gemilang.',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2070',
    featured: true
  }
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    number: '01.',
    title: 'DIGITAL MARKETING STRATEGY',
    description: 'Building data-driven roadmaps that scale your brand visibility and conversion rates across all digital touchpoints.'
  },
  {
    id: 's2',
    number: '02.',
    title: 'SOCIAL MEDIA & CONTENT',
    description: 'Creating scroll-stopping visual and written content that fosters genuine community connection and high engagement.'
  },
  {
    id: 's3',
    number: '03.',
    title: 'BRANDING & VISUAL DESIGN',
    description: 'Developing unique visual identities that stand out in crowded markets and resonate with your ideal audience.'
  },
  {
    id: 's4',
    number: '04.',
    title: 'CAMPAIGN PLANNING',
    description: 'End-to-end execution of marketing campaigns, from creative conceptualization to performance monitoring.'
  },
  {
    id: 's5',
    number: '05.',
    title: 'COPYWRITING',
    description: 'Persuasive storytelling and punchy copy that converts passive observers into loyal brand advocates.'
  },
  {
    id: 's6',
    number: '06.',
    title: 'CREATIVE DIRECTION',
    description: 'Overseeing the visual and conceptual direction of projects to ensure brand consistency and high-impact results.'
  }
];

export const EXPERIENCES: Experience[] = [
  {
    role: 'Digital Marketing & Creative Executive',
    company: 'PT Ishwari Amertha Gemilang',
    period: '2024 - Present'
  },
  {
    role: 'Social Media Marketing',
    company: 'Dapur Mamazia',
    period: '2024'
  },
  {
    role: 'B2B Digital Marketing',
    company: 'Griya Cantique Wedding',
    period: '2024'
  },
  {
    role: 'Social Media Specialist',
    company: 'Web Wirausaha',
    period: '2023'
  },
  {
    role: 'Freelance Designer',
    company: 'Various Clients',
    period: '2020 - Present'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Sarah Jenkins',
    role: 'Wedding Planner',
    content: "Annisa's strategy for our B2B outreach was a game-changer. We've seen a significant uptick in quality leads.",
    avatar: 'https://picsum.photos/id/64/100/100'
  }
];
