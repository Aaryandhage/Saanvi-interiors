import { ServicesOverview } from '@/components/home/ServicesOverview';
import { SectionHeading } from '@/components/ui/SectionHeading';

export default function ServicesPage() {
  return (
    <div className="pb-32 -mt-24">
      {/* Reusing the ServicesOverview component from home but customizing the wrapper */}
      <div className="pt-24 bg-sa-charcoal min-h-screen flex items-center justify-center">
        <ServicesOverview />
      </div>
      
      <section className="container mx-auto px-6 md:px-12 py-32">
        <SectionHeading title="How We Work" subtitle="Process" centered={true} />
        <div className="max-w-4xl mx-auto mt-16 space-y-12">
          {['1. Consultation', '2. Concept Design', '3. Sourcing & Procurement', '4. Execution & Styling'].map((step, i) => (
            <div key={i} className="flex flex-col md:flex-row gap-6 items-start border-b border-sa-charcoal/10 pb-8">
              <h3 className="font-serif text-3xl text-sa-gold w-64 shrink-0">{step}</h3>
              <p className="font-light text-sa-charcoal/80 leading-relaxed text-lg">
                We believe in a transparent, collaborative process. Our designers work closely with you at every stage to ensure your vision is translated into exceptional reality without compromises.
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
