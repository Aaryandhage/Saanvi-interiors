'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';

const projects = [
  { id: 1, title: 'The Vertex Penthouse', category: 'Residential', image: '/images/IMG_0307.JPG' },
  { id: 2, title: 'Lumina Boutique', category: 'Commercial', image: '/images/FBO03285.jpg' },
  { id: 3, title: 'Serenity Villa', category: 'Residential', image: '/images/FBO03308.jpg' },
  { id: 4, title: 'Aura Workspace', category: 'Commercial', image: '/images/FBO03366.jpg' },
];

export function FeaturedProjects() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20">
          <SectionHeading title="Selective Works" subtitle="Portfolio" />
          <div className="mb-4 md:mb-0">
            <Button href="/projects" variant="ghost" className="!px-0 flex items-center gap-2">
              View All Projects 
              <span className="text-xl leading-none">&rarr;</span>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
              className={`group cursor-pointer ${index % 2 !== 0 ? 'md:mt-24' : ''}`}
            >
              <Link href={`/projects/${project.id}`}>
                <div className="relative h-[450px] md:h-[550px] w-full overflow-hidden mb-6">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <Image 
                    src={project.image} 
                    alt={project.title}
                    fill
                    className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                <div>
                  <span className="uppercase tracking-[0.2em] text-xs font-semibold text-sa-gold mb-2 block">{project.category}</span>
                  <h3 className="font-serif text-2xl md:text-3xl text-sa-charcoal group-hover:text-sa-gold transition-colors duration-300">{project.title}</h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
