'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function AboutPreview() {
  return (
    <section className="py-24 md:py-32 bg-sa-beige overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-2 lg:order-1"
          >
            <SectionHeading title="A Legacy of Elegance & Precision" subtitle="About Studio" />
            <p className="text-sa-charcoal/80 font-light text-lg leading-relaxed mb-8">
              Founded on the principles of timeless design and meticulous craftsmanship, Saanvi Interiors transforms houses into personalized sanctuaries. Our approach merges architectural integrity with carefully curated aesthetics, resulting in spaces that are both breathtaking and highly functional.
            </p>
            <p className="text-sa-charcoal/80 font-light text-lg leading-relaxed mb-10">
              Every project is a unique collaboration, celebrating the individuality of our clients through bespoke solutions, premium materials, and an unwavering commitment to excellence.
            </p>
            <Button href="/about" variant="outline">Discover Our Story</Button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="order-1 lg:order-2 relative h-[500px] md:h-[650px] w-full"
          >
            <Image 
              src="/images/FBO03288.jpg" 
              alt="Studio Interior"
              fill
              className="object-cover rounded-sm shadow-xl"
            />
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -left-6 w-48 h-48 md:w-64 md:h-64 border-l-2 border-b-2 border-sa-gold z-[-1]" />
            <div className="absolute -top-6 -right-6 w-48 h-48 md:w-64 md:h-64 border-r-2 border-t-2 border-sa-gold z-[-1]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
