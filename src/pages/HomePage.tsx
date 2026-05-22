import { HeroSection } from '../components/sections/HeroSection';
import { CreativeCityPulse } from '../components/widgets/CreativeCityPulse';
import { HeritageTechGrid } from '../components/widgets/HeritageTechGrid';
import { demoBentoCells, demoEvents } from '../data/homepage';

export function HomePage() {
  return (
    <main id="main-content">
      <HeroSection />

      <section
        id="creative"
        aria-labelledby="creative-section-label"
        className="bg-brand-50 py-section"
      >
        <div className="section-container">
          <h2 id="creative-section-label" className="sr-only">
            Creative City
          </h2>
          <CreativeCityPulse events={demoEvents} />
        </div>
      </section>

      <HeritageTechGrid cells={demoBentoCells} />
    </main>
  );
}
