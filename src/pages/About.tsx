import React from 'react';
import { Helmet } from 'react-helmet-async';
import { ShieldCheck, Users, Trophy, Truck } from 'lucide-react';

const Stat = ({ icon: Icon, number, label }: { icon: any, number: string, label: string }) => (
  <div className="text-center">
    <div className="w-16 h-16 mx-auto bg-blue-50 text-primary rounded-full flex items-center justify-center mb-4">
      <Icon size={32} />
    </div>
    <div className="text-4xl font-display font-bold text-slate-900 mb-2">{number}</div>
    <div className="text-slate-600 font-medium">{label}</div>
  </div>
);

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us | Dubai Car Recovery Service</title>
        <meta name="description" content="Learn about Dubai's most trusted car recovery service. Established in 2010, providing licensed, professional 24/7 roadside assistance." />
      </Helmet>

      <div className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">About Us</h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Setting the standard for professional vehicle recovery in the UAE since 2010.
          </p>
        </div>
      </div>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <h2 className="text-3xl font-display font-bold mb-6">Our Mission</h2>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                At Dubai Car Recovery Service, our mission is simple: to provide the fastest, safest, and most reliable roadside assistance in Dubai. We understand that a vehicle breakdown is stressful, which is why our team is trained to deliver not just towing services, but peace of mind.
              </p>
              <p className="text-slate-600 text-lg leading-relaxed">
                Operating a modern fleet of GPS-equipped recovery trucks, we ensure that whether you drive a standard sedan or a high-end luxury sports car, your vehicle is handled with the utmost care and zero-damage protocols.
              </p>
            </div>
            <div>
               <img src="/src/assets/images/uae_pickup_towing_1783502885367.jpg" alt="Our Fleet" className="rounded-2xl shadow-xl w-full" />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-t border-slate-100">
            <Stat icon={Trophy} number="15+" label="Years Experience" />
            <Stat icon={Users} number="10k+" label="Happy Customers" />
            <Stat icon={Truck} number="25+" label="Recovery Units" />
            <Stat icon={ShieldCheck} number="100%" label="Licensed & Insured" />
          </div>
        </div>
      </section>
    </>
  );
}
