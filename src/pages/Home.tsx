import { Hero } from '../components/Hero';
import { TrustBar } from '../components/TrustBar';
import { Services } from '../components/Services';
import { WhyAddisNova } from '../components/WhyAddisNova';
import { EngagementModels } from '../components/EngagementModels';
import { TechStack } from '../components/TechStack';
import { Industries } from '../components/Industries';
import { About } from '../components/About';
import { CTA } from '../components/CTA';

/**
 * The homepage is a single, scroll-anchored narrative. Each section is a
 * self-contained component, so reordering or extracting a section into its
 * own route later is a one-line change.
 */
export function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Services />
      <WhyAddisNova />
      <EngagementModels />
      <TechStack />
      <Industries />
      <About />
      <CTA />
    </>
  );
}
