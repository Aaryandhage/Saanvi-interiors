import Image from 'next/image';
import Link from 'next/link';

export default function ProjectDetail() {
  const title = 'The Vertex Penthouse';
  
  return (
    <div className="pb-32 -mt-24">
      {/* Hero */}
      <section className="relative h-[70vh] w-full mb-24 overflow-hidden pt-24">
        <Image src="/images/IMG_0307.JPG" alt="Project Detail" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center pt-24">
          <div className="text-center text-white">
            <span className="uppercase tracking-[0.2em] text-xs font-semibold text-sa-gold mb-4 block">Residential</span>
            <h1 className="font-serif text-5xl md:text-7xl">{title}</h1>
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="container mx-auto px-6 md:px-12 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4 space-y-8">
            <div>
              <h4 className="font-serif text-xl text-sa-charcoal mb-2">Location</h4>
              <p className="text-sa-charcoal/70 font-light text-sm">New Delhi, India</p>
            </div>
            <div>
              <h4 className="font-serif text-xl text-sa-charcoal mb-2">Completion</h4>
              <p className="text-sa-charcoal/70 font-light text-sm">2025</p>
            </div>
            <div>
              <h4 className="font-serif text-xl text-sa-charcoal mb-2">Services</h4>
              <p className="text-sa-charcoal/70 font-light text-sm">Interior Architecture, Custom Furniture</p>
            </div>
          </div>
          <div className="md:col-span-8">
            <h3 className="font-serif text-3xl mb-6 text-sa-charcoal">Redefining Urban Luxury</h3>
            <p className="text-sa-charcoal/80 font-light text-lg leading-relaxed mb-6">
              This penthouse was designed to maximize natural light while offering panoramic views of the city. We incorporated warm wood tones, custom marble elements, and brass accents to create a space that feels both expansive and intimate.
            </p>
            <p className="text-sa-charcoal/80 font-light text-lg leading-relaxed mb-10">
              The open-plan living area features bespoke furniture designed locally, seamlessly integrating with the architectural lines of the building. Every detail was meticulously planned to cater to an executive lifestyle.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="relative h-[600px] w-full col-span-1 md:col-span-2">
            <Image src="/images/FBO03288.jpg" alt="Interior Details" fill className="object-cover" />
          </div>
          <div className="relative h-[500px] w-full">
            <Image src="/images/FBO03310.jpg" alt="Dining Area" fill className="object-cover" />
          </div>
          <div className="relative h-[500px] w-full">
            <Image src="/images/FBO03312.jpg" alt="Bedroom Setup" fill className="object-cover" />
          </div>
        </div>
        
        <div className="mt-24 text-center">
          <Link href="/projects" className="inline-flex items-center text-sm uppercase tracking-widest text-sa-charcoal hover:text-sa-gold transition-colors font-medium">
            <span className="mr-2">&larr;</span> Back to Projects
          </Link>
        </div>
      </section>
    </div>
  );
}
