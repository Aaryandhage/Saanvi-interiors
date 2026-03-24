'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Saanvi Interiors completely transformed our penthouse. Their attention to detail and ability to understand our vision was truly remarkable.",
    author: "Elena R.",
    role: "Homeowner"
  },
  {
    quote: "The team brought an incredible level of sophistication to our boutique. It's not just design; it's an experience they've created.",
    author: "Marcus T.",
    role: "Retail Owner"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-sa-beige">
      <div className="container mx-auto px-6 md:px-12 text-center">
        <SectionHeading title="Client Stories" subtitle="Testimonials" centered={true} />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-5xl mx-auto mt-16">
          {testimonials.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
              className="bg-white p-12 relative shadow-sm"
            >
              <Quote size={48} className="text-sa-gold/20 absolute top-8 left-8" />
              <p className="font-serif text-xl md:text-2xl text-sa-charcoal leading-relaxed mb-8 relative z-10 italic">
                &quot;{item.quote}&quot;
              </p>
              <div>
                <p className="font-bold tracking-wider uppercase text-sm">{item.author}</p>
                <p className="text-sa-gold text-sm font-semibold tracking-wider uppercase mt-1">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
