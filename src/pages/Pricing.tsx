import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Check, Phone } from 'lucide-react';

const PriceCard = ({ title, price, features, isPopular = false }: { title: string, price: string, features: string[], isPopular?: boolean }) => (
  <div className={`relative bg-white rounded-2xl p-8 border ${isPopular ? 'border-primary shadow-xl scale-105 z-10' : 'border-slate-100 shadow-md'} flex flex-col`}>
    {isPopular && (
      <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
        Most Requested
      </span>
    )}
    <h3 className="text-2xl font-display font-bold mb-4">{title}</h3>
    <div className="mb-6">
      <span className="text-slate-500">Starting from</span>
      <div className="flex items-baseline gap-2">
        <span className="text-xl font-bold text-slate-500">AED</span>
        <span className="text-5xl font-display font-bold text-slate-900">{price}</span>
      </div>
    </div>
    <ul className="space-y-4 mb-8 flex-grow">
      {features.map((feature, idx) => (
        <li key={idx} className="flex items-start gap-3">
          <Check className="text-secondary shrink-0 mt-0.5" size={20} />
          <span className="text-slate-600">{feature}</span>
        </li>
      ))}
    </ul>
    <a href="tel:0588716292" className={`w-full text-center py-3 rounded-xl font-bold transition flex items-center justify-center gap-2 ${isPopular ? 'bg-primary text-white hover:bg-blue-700' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`}>
      <Phone size={18} /> Call to Book
    </a>
  </div>
);

export default function Pricing() {
  return (
    <>
      <Helmet>
        <title>Pricing & Rates | Car Recovery Dubai</title>
        <meta name="description" content="Transparent and affordable pricing for car recovery and roadside assistance in Dubai. Starting from AED 99." />
      </Helmet>

      <div className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Transparent Pricing</h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            No hidden fees. Upfront quotes based on your location and vehicle type.
          </p>
        </div>
      </div>

      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <PriceCard 
              title="Basic Jump Start"
              price="80"
              features={[
                "Battery testing",
                "Safe jump start",
                "City limits response",
                "24/7 availability"
              ]}
            />
            <PriceCard 
              title="Standard Recovery"
              price="99"
              isPopular={true}
              features={[
                "Sedan & Hatchback",
                "Emergency towing",
                "Safe tie-down points",
                "To nearest garage/home",
                "15-30 min response time"
              ]}
            />
            <PriceCard 
              title="Luxury & SUV"
              price="199"
              features={[
                "Exotic & Heavy SUVs",
                "Zero-damage protocol",
                "Experienced operator",
                "Priority dispatch"
              ]}
            />
          </div>

          <div className="mt-20 max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">Accident or Desert Recovery?</h3>
            <p className="text-slate-600 mb-6 text-lg">
              Complex recoveries require specialized equipment. Contact us for an immediate custom quote.
            </p>
            <a href="https://wa.me/971588716292" className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#20bd5a] transition shadow-md">
              Request Custom Quote on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
