import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Truck, Battery, PenTool as Tool, Car, AlertTriangle, ShieldCheck, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServiceItem = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition">
    <div className="w-14 h-14 bg-blue-50 text-primary rounded-xl flex items-center justify-center mb-6">
      <Icon size={28} />
    </div>
    <h3 className="text-2xl font-display font-bold mb-4">{title}</h3>
    <p className="text-slate-600 leading-relaxed mb-6">{description}</p>
    <a href="tel:0588716292" className="text-primary font-semibold hover:text-blue-800 inline-flex items-center gap-2">
      Request Service &rarr;
    </a>
  </div>
);

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Our Services | Car Recovery Dubai</title>
        <meta name="description" content="Comprehensive car recovery services in Dubai: Emergency towing, battery jump start, accident recovery, and luxury car transport." />
      </Helmet>

      {/* Page Header */}
      <div className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Professional Recovery Services</h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Comprehensive roadside assistance and towing solutions tailored for every situation in Dubai.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceItem 
              icon={Truck}
              title="Emergency Towing"
              description="The safest method for vehicle transportation. Ideal for all vehicles including low-clearance, 4WD, and heavily damaged cars."
            />
            <ServiceItem 
              icon={ShieldCheck}
              title="Luxury Car Recovery"
              description="Specialized zero-damage handling protocols for exotic, sports, and luxury vehicles by highly trained operators."
            />
            <ServiceItem 
              icon={Battery}
              title="Battery Jump Start"
              description="Stuck with a dead battery? We provide safe, surge-protected jump starts and mobile battery replacement services."
            />
            <ServiceItem 
              icon={AlertTriangle}
              title="Accident Recovery"
              description="Swift and safe removal of vehicles involved in accidents. We coordinate with authorities and ensure secure transport."
            />
            <ServiceItem 
              icon={Tool}
              title="Flat Tire Assistance"
              description="Quick spare tire installation or secure transport to the nearest tire repair center if a spare is unavailable."
            />
            <ServiceItem 
              icon={Car}
              title="Desert Recovery"
              description="Stuck in the sand? Our specialized 4x4 winching and recovery units can pull your vehicle out of deep desert sand safely."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-display font-bold mb-6">Not sure what service you need?</h2>
          <p className="text-slate-600 text-lg mb-8">Describe your situation to our dispatcher and we'll send the right equipment immediately.</p>
          <a href="https://wa.me/971588716292" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-secondary text-slate-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-400 transition">
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
