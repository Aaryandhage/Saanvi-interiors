import Image from 'next/image';
import { SectionHeading } from '@/components/ui/SectionHeading';

export default function AboutPage() {
  return (
    <div className="pb-32 -mt-24">
      {/* Hero */}
      <section className="relative h-[60vh] w-full mb-24 overflow-hidden pt-24">
        <Image src="/images/FBO03280.jpg" alt="About Studio" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center pt-24">
          <div className="text-center text-white">
            <span className="uppercase tracking-[0.2em] text-xs font-semibold text-sa-gold mb-4 block">About Us</span>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl">Who We Are</h1>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-[#111111] py-24 md:py-32 mb-32">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h3 className="font-serif text-3xl md:text-5xl text-sa-gold leading-relaxed italic drop-shadow-sm">
              &quot;Design is not just what it looks like and feels like. Design is how it works.&quot;
            </h3>
            <p className="text-sa-beige/90 font-light text-xl leading-relaxed max-w-3xl mx-auto tracking-wide">
              At Saanvi Interiors, we believe that an interior should be a natural extension of its inhabitants. Our philosophy revolves around creating harmonious spaces that balance aesthetics with functionality, ensuring every project tells a unique story.
            </p>
          </div>
        </div>
      </section>

      {/* Story & Team */}
      <section className="bg-sa-beige py-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative h-[500px] w-full shadow-lg">
              <Image src="/images/IMG_0527.JPG" alt="Our Studio" fill className="object-cover" />
            </div>
            <div>
              <SectionHeading title="Our Journey" subtitle="The Studio" />
              <p className="font-light text-sa-charcoal/80 mb-6 leading-relaxed">
                From humble beginnings in 1992, our journey started as a dedicated furniture business founded by my father, built on craftsmanship, trust, and a passion for quality. Over the decades, the brand earned a strong reputation for delivering durable, thoughtfully designed furniture that became a part of countless homes.
              </p>
              <p className="font-light text-sa-charcoal/80 mb-6 leading-relaxed">
                In 2022, I took forward this legacy with a fresh vision and over 4 years of hands-on experience in interior design and execution. Blending traditional expertise with modern aesthetics, we evolved into a design-driven studio focused on creating functional yet visually stunning spaces.
              </p>
              <p className="font-light text-sa-charcoal/80 mb-6 leading-relaxed">
                Since then, we have successfully completed 12+ residential projects, each tailored to reflect the personality and lifestyle of our clients. From concept to completion, we emphasize detail, material quality, and seamless execution.
              </p>
              <p className="font-light text-sa-charcoal/80 mb-6 leading-relaxed">
                Today, we combine years of craftsmanship with contemporary design thinking—offering customized furniture and complete interior solutions that bring comfort, elegance, and purpose to every space we create.
              </p>
              <p className="font-serif xl:text-2xl text-xl text-sa-gold mt-10 italic">
                We believe a well-designed space is not just seen, but experienced.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
