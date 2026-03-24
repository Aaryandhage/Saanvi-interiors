import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-sa-charcoal text-sa-beige pt-20 pb-10">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2 space-y-6">
          <Link href="/">
            <span className="font-serif text-3xl font-bold tracking-wider">SAANVI <span className="font-light text-sa-gold">INTERIORS</span></span>
          </Link>
          <p className="max-w-md text-sa-sage/80 font-light leading-relaxed">
            Crafting timeless, luxurious interiors that reflect your vision. We believe in the power of spaces to inspire and elevate everyday life.
          </p>
          <div className="flex space-x-6 pt-2">
            <a href="#" className="hover:text-sa-gold transition-colors text-sm uppercase tracking-widest">Instagram</a>
            <a href="#" className="hover:text-sa-gold transition-colors text-sm uppercase tracking-widest">Facebook</a>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-xl mb-6">Explore</h4>
          <ul className="space-y-3 flex flex-col font-light text-sa-sage/80">
            <Link href="/" className="hover:text-sa-gold transition-colors">Home</Link>
            <Link href="/projects" className="hover:text-sa-gold transition-colors">Projects</Link>
            <Link href="/services" className="hover:text-sa-gold transition-colors">Services</Link>
            <Link href="/about" className="hover:text-sa-gold transition-colors">About Us</Link>
            <Link href="/contact" className="hover:text-sa-gold transition-colors">Contact</Link>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-xl mb-6">Contact</h4>
          <ul className="space-y-4 font-light text-sa-sage/80">
            <li className="flex items-start space-x-3">
              <MapPin className="top-1 relative shrink-0 text-sa-gold" size={18} />
              <span>Saanvi Interiors, Bibwewadi<br />Pune, India</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="shrink-0 text-sa-gold" size={18} />
              <span>+91 9028848718 / +91 7020279846</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="shrink-0 text-sa-gold" size={18} />
              <span>Sanvi_Interiors@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-sa-beige/10 text-center text-sm font-light text-sa-sage/60">
        &copy; {new Date().getFullYear()} Saanvi Interiors. All rights reserved.
      </div>
    </footer>
  );
}
