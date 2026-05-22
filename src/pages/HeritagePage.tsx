import { HeritageCarousel } from '../components/heritage/HeritageCarousel';
import { HeritageHero } from '../components/heritage/HeritageHero';
import { heritageCarouselItems } from '../data/heritage';

export function HeritagePage() {
  return (
    <main id="main-content">
      <HeritageHero />
      <HeritageCarousel sites={heritageCarouselItems} />
    </main>
  );
}
