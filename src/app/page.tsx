import { HeroParallax } from '@/components/home/HeroParallax';
import { AboutPreview } from '@/components/home/AboutPreview';
import { FeaturedProjects } from '@/components/home/FeaturedProjects';
import { ServicesOverview } from '@/components/home/ServicesOverview';
import { Testimonials } from '@/components/home/Testimonials';

export default function Home() {
  return (
    <div className="w-full -mt-24">
      {/* -mt-24 offsets the pt-24 in layout so hero is full screen */}
      <HeroParallax />
      <AboutPreview />
      <FeaturedProjects />
      <ServicesOverview />
      <Testimonials />
    </div>
  );
}
