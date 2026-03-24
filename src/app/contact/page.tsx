import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="pt-32 pb-32">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading title="Start Your Project" subtitle="Let's Talk" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mt-16">
          {/* Form */}
          <div>
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-sa-charcoal/60 mb-2 font-semibold">First Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-sa-charcoal/30 focus:border-sa-gold outline-none py-3 text-sa-charcoal transition-colors" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-sa-charcoal/60 mb-2 font-semibold">Last Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-sa-charcoal/30 focus:border-sa-gold outline-none py-3 text-sa-charcoal transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-sa-charcoal/60 mb-2 font-semibold">Email Address</label>
                <input type="email" className="w-full bg-transparent border-b border-sa-charcoal/30 focus:border-sa-gold outline-none py-3 text-sa-charcoal transition-colors" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-sa-charcoal/60 mb-2 font-semibold">Message</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-sa-charcoal/30 focus:border-sa-gold outline-none py-3 text-sa-charcoal transition-colors resize-none"></textarea>
              </div>
              <Button variant="primary" className="!px-12">Send Inquiry</Button>
            </form>
          </div>

          {/* Info */}
          <div className="bg-sa-charcoal text-sa-beige p-12 lg:p-16 flex flex-col justify-center">
            <h3 className="font-serif text-3xl md:text-4xl mb-10">Studio Information</h3>

            <ul className="space-y-8 font-light text-sa-sage/90">
              <li className="flex items-start space-x-4">
                <MapPin className="text-sa-gold shrink-0 mt-1" />
                <div>
                  <span className="block font-semibold uppercase tracking-widest text-xs text-sa-gold mb-1">Our Studio</span>
                  Saanvi Interiors,Bibwewadi<br />Pune , India
                </div>
              </li>
              <li className="flex items-start space-x-4">
                <Phone className="text-sa-gold shrink-0 mt-1" />
                <div>
                  <span className="block font-semibold uppercase tracking-widest text-xs text-sa-gold mb-1">Call Us</span>
                  +91 9028848718 / +91 7020279846
                </div>
              </li>
              <li className="flex items-start space-x-4">
                <Mail className="text-sa-gold shrink-0 mt-1" />
                <div>
                  <span className="block font-semibold uppercase tracking-widest text-xs text-sa-gold mb-1">Email Us</span>
                  Sanvi_Interiors@gmail.com
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
