'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const allProjects = [
  { id: 1, title: 'The Vertex Penthouse', category: 'Residential', image: '/images/IMG_0307.JPG' },
  { id: 2, title: 'Lumina Boutique', category: 'Commercial', image: '/images/FBO03285.jpg' },
  { id: 3, title: 'Serenity Villa', category: 'Residential', image: '/images/FBO03308.jpg' },
  { id: 4, title: 'Aura Workspace', category: 'Commercial', image: '/images/FBO03366.jpg' },
  { id: 5, title: 'Oasis Restaurant', category: 'Hospitality', image: '/images/FBO03413.jpg' },
  { id: 6, title: 'Heritage Estate', category: 'Residential', image: '/images/FBO03279.jpg' },
];

const categories = ['All', 'Residential', 'Commercial', 'Hospitality'];

export default function ProjectsPage() {
  const [filter, setFilter] = useState('All');

  const filteredProjects = filter === 'All' 
    ? allProjects 
    : allProjects.filter(p => p.category === filter);

  return (
    <div className="pt-32 pb-32 min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 text-center">
          <span className="uppercase tracking-[0.2em] text-xs font-semibold text-sa-gold mb-4 block">Portfolio</span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-sa-charcoal">Selected Works</h1>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 mb-16">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-sm tracking-[0.2em] uppercase transition-colors duration-300 pb-2 border-b-2 ${filter === cat ? 'border-sa-gold text-sa-charcoal' : 'border-transparent text-sa-charcoal/50 hover:text-sa-charcoal'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group cursor-pointer"
              >
                <Link href={`/projects/${project.id}`}>
                  <div className="relative h-[450px] w-full overflow-hidden mb-6">
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
                    <Image 
                      src={project.image} 
                      alt={project.title}
                      fill
                      className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>
                  <div>
                    <span className="uppercase tracking-[0.2em] text-[10px] font-semibold text-sa-gold mb-2 block">{project.category}</span>
                    <h3 className="font-serif text-2xl text-sa-charcoal group-hover:text-sa-gold transition-colors duration-300">{project.title}</h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
