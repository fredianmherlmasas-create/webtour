import type { BentoCell, CulturalEvent } from '../types/widgets';

export const demoEvents: CulturalEvent[] = [
  {
    id: '1',
    title: 'Sandugo Festival Street Dance',
    date: 'Jul 20-22, 2026',
    category: 'festival',
    isLive: true,
  },
  {
    id: '2',
    title: 'Creative City Gallery Pop-up',
    date: 'May 28, 2026',
    category: 'exhibit',
  },
  {
    id: '3',
    title: 'Kasingkasing Dance Workshop',
    date: 'Jun 5, 2026',
    category: 'workshop',
  },
];

export const demoBentoCells: BentoCell[] = [
  {
    id: 'sandugo',
    variant: 'heritage-lg',
    title: 'Blood Compact Shrine',
    subtitle: 'Where friendship became history, 1565',
    theme: 'heritage',
    imageUrl:
      'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'city-hall',
    variant: 'heritage-sm',
    title: 'City Hall Plaza',
    subtitle: 'Civic heart of Tagbilaran',
    theme: 'heritage',
  },
  {
    id: 'cathedral',
    variant: 'heritage-sm',
    title: 'St. Joseph Cathedral',
    subtitle: 'Spanish-era landmark',
    theme: 'heritage',
  },
  {
    id: 'stat-years',
    variant: 'stat',
    title: '',
    stat: '400+',
    statLabel: 'Years of friendship narratives',
    theme: 'neutral',
  },
  {
    id: 'smart-city',
    variant: 'tech-lg',
    title: 'Digital Tagbilaran',
    subtitle: 'E-governance, open data, and citizen services',
    theme: 'tech',
    imageUrl:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'creative-hub',
    variant: 'tech-sm',
    title: 'Creative Hub',
    subtitle: 'Design, music, and maker studios',
    theme: 'tech',
  },
  {
    id: 'transport',
    variant: 'tech-sm',
    title: 'Green Mobility',
    subtitle: 'Bike lanes & eco transport',
    theme: 'tech',
  },
];
