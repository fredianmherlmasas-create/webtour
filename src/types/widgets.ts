export type CulturalEvent = {
  id: string;
  title: string;
  date: string;
  category: 'festival' | 'exhibit' | 'performance' | 'workshop';
  isLive?: boolean;
};

export type BentoCell = {
  id: string;
  variant: 'heritage-lg' | 'heritage-sm' | 'tech-lg' | 'tech-sm' | 'stat';
  title: string;
  subtitle?: string;
  stat?: string;
  statLabel?: string;
  imageUrl?: string;
  theme: 'heritage' | 'tech' | 'neutral';
};
