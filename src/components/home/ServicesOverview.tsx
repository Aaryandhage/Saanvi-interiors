'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Home, Compass, Lightbulb, Box } from 'lucide-react';

const services = [
  {
    title: 'Interior Architecture',
    description: 'Comprehensive space planning and architectural enhancements that elevate the flow and function of your home.',
    icon: <Home size={32} className="text-sa-gold" />
  },
  {
    title: 'Bespoke Furnishings',
    description: 'Custom furniture design and sourcing to ensure every piece perfectly fits your space and aesthetic vision.',
    icon: <Box size={32} className="text-sa-gold" />
  },
  {
    title: 'Lighting Design',
    description: 'Strategic illumination plans that transform the mood, highlight architectural details, and create ambiance.',
    icon: <Lightbulb size={32} className="text-sa-gold" />
  },
  {
    title: 'Project Management',
    description: 'End-to-end execution, from concept to final styling, ensuring a seamless and stress-free transformation.',
    icon: <Compass size={32} className="text-sa-gold" />
  }
];

export function ServicesOverview() {
  return (
    <section className="py-24 md:py-32 bg-sa-charcoal text-sa-beige">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading title="Our Expertise" subtitle="Services" centered={true} />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mt-20">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              className="text-center group"
            >
              <div className="w-16 h-16 mx-auto bg-sa-beige/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-sa-gold/20 transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="font-serif text-2xl mb-4">{service.title}</h3>
              <p className="font-light text-sa-sage/80 leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
