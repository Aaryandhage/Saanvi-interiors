'use client';

import Image from 'next/image';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { motion } from 'framer-motion';

const images = [
  '/images/FBO03279.jpg',
  '/images/FBO03308.jpg',
  '/images/FBO03310.jpg',
  '/images/FBO03312.jpg',
  '/images/FBO03326.jpg',
  '/images/FBO03356.jpg',
  '/images/FBO03366.jpg',
  '/images/FBO03431.jpg',
  '/images/IMG_0329.JPG',
];

export default function GalleryPage() {
  return (
    <div className="pt-32 pb-32 min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading title="Visual Diary" subtitle="Gallery" centered={true} />
        
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 mt-16">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative overflow-hidden break-inside-avoid group cursor-pointer"
            >
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none" />
              <Image
                src={src}
                alt="Gallery image"
                width={800}
                height={1200}
                className="w-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out h-auto"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
