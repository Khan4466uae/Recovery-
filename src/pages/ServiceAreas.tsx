import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';

const areas = [
  'Dubai Marina', 'Downtown Dubai', 'Business Bay', 'Al Quoz', 
  'Jumeirah', 'Deira', 'Bur Dubai', 'Al Barsha', 
  'Dubai Hills', 'JVC', 'JVT', 'Dubai Silicon Oasis', 
  'International City', 'Motor City', 'Palm Jumeirah', 'Discovery Gardens', 
  'Mirdif', 'Dubai South', 'Dubai Investment Park', 'Sheikh Zayed Road'
];

export default function ServiceAreas() {
  return (
    <>
      <Helmet>
        <title>Service Areas | Car Recovery Dubai</title>
        <meta name="description" content="We provide 24/7 car recovery and towing services across all major locations in Dubai including Marina, Downtown, Al Barsha, and Sheikh Zayed Road." />
      </Helmet>

      <div className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Areas We Serve</h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Our fleet is strategically stationed across Dubai to ensure a rapid 15-30 minute response time wherever you are.
          </p>
        </div>
      </div>

      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {areas.map(area => (
              <div key={area} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center gap-3 hover:border-primary hover:shadow-md transition">
                <MapPin className="text-secondary shrink-0" size={20} />
                <span className="font-medium text-slate-800">{area}</span>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-blue-50 border border-blue-100 rounded-3xl p-8 md:p-12 text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Don't see your area listed?</h2>
            <p className="text-slate-600 mb-8 max-w-2xl mx-auto text-lg">
              We cover 100% of Dubai emirate, including highways and desert outskirts. If you are in Dubai, we can reach you.
            </p>
            <a href="tel:0588716292" className="inline-block bg-primary text-white font-bold px-8 py-4 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-500/30">
              Call Now for Immediate Dispatch
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
