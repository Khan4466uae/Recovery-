import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import { Phone, CheckCircle2, ShieldCheck, MapPin, Clock, Truck, Zap, Wrench, Shield, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const TrustBadge = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
    <div className="bg-secondary/20 p-3 rounded-lg text-secondary">
      <Icon size={24} />
    </div>
    <div>
      <h4 className="font-bold text-white leading-tight">{title}</h4>
      <p className="text-slate-300 text-sm">{desc}</p>
    </div>
  </div>
);

const ServiceCard = ({ icon: Icon, title, desc, img }: { icon: any, title: string, desc: string, img: string }) => (
  <motion.div 
    whileHover={{ y: -8 }}
    className="bg-white rounded-2xl overflow-hidden shadow-lg shadow-slate-200/50 border border-slate-100 group"
  >
    <div className="h-48 overflow-hidden relative">
      <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
      <div className="absolute bottom-4 left-4 bg-white p-2 rounded-lg text-primary shadow-md">
        <Icon size={24} />
      </div>
    </div>
    <div className="p-6">
      <h3 className="font-display font-bold text-xl mb-2 group-hover:text-primary transition-colors">{title}</h3>
      <p className="text-slate-600 mb-6 line-clamp-2">{desc}</p>
      <Link to="/services" className="inline-flex items-center gap-2 text-primary font-semibold hover:text-blue-800 transition">
        Learn More <ArrowRight size={18} />
      </Link>
    </div>
  </motion.div>
);

export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AutoTowing",
    "name": "Dubai Car Recovery Service",
    "image": "https://ais-pre-iymm3s2pq45sgq25afidks-392864245482.europe-west2.run.app/src/assets/images/dubai_hero_recovery_1783500030572.jpg",
    "@id": "",
    "url": "https://ais-pre-iymm3s2pq45sgq25afidks-392864245482.europe-west2.run.app",
    "telephone": "0588716292",
    "priceRange": "AED 99+",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Al Quoz",
      "addressLocality": "Dubai",
      "addressRegion": "Dubai",
      "postalCode": "00000",
      "addressCountry": "AE"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 25.1384,
      "longitude": 55.2412
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    }
  };

  return (
    <>
      <Helmet>
        <title>24/7 Car Recovery Dubai | Fast Roadside Assistance</title>
        <meta name="description" content="Premium 24/7 car recovery and roadside assistance in Dubai. Licensed professionals, emergency towing, battery jump start. Call 0588716292 now." />
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      </Helmet>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-slate-900 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/src/assets/images/dubai_hero_recovery_1783500030572.jpg" 
            alt="Luxury Car Recovery Dubai" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 font-semibold text-sm mb-6 uppercase tracking-wider">
                #1 Rated Recovery Service in Dubai
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-tight mb-6">
                24/7 Fast & Reliable <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-yellow-200">Car Recovery</span> Across Dubai
              </h1>
              <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
                Stranded on the road? Our premium advanced recovery trucks and professional roadside assistance team are just a call away. Quick dispatch, fully insured.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-16">
                <a href="tel:0588716292" className="flex items-center gap-2 bg-primary hover:bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-blue-500/30 transition-all hover:scale-105 active:scale-95">
                  <Phone size={24} className="animate-pulse" />
                  Call Now: 058 871 6292
                </a>
                <a href="https://wa.me/971588716292" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-green-500/30 transition-all hover:scale-105 active:scale-95">
                  WhatsApp Us
                </a>
              </div>
            </motion.div>

            {/* Trust Badges */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              <TrustBadge icon={Clock} title="24/7 Dispatch" desc="15-30 min arrival time" />
              <TrustBadge icon={ShieldCheck} title="Licensed & Insured" desc="100% safe transport" />
              <TrustBadge icon={MapPin} title="All Over Dubai" desc="Local expertise" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-primary font-semibold tracking-wide uppercase mb-3">Our Services</h2>
            <h3 className="text-4xl font-display font-bold text-slate-900 mb-6">Premium Roadside Assistance</h3>
            <p className="text-slate-600 text-lg">
              Equipped with modern fleet and highly trained professionals to handle any vehicle emergency with utmost care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard 
              icon={Truck}
              title="Emergency Towing"
              desc="Safe and secure transport for all vehicle types including low-clearance sports cars using modern recovery trucks."
              img="/src/assets/images/uae_towing_service_1783502386122.jpg"
            />
            <ServiceCard 
              icon={Zap}
              title="Battery Jump Start"
              desc="Dead battery? Our rapid response team will jump-start your car safely using professional-grade equipment."
              img="/src/assets/images/male_battery_jump_start_1783501550311.jpg"
            />
            <ServiceCard 
              icon={Shield}
              title="Luxury Car Recovery"
              desc="Specialized zero-damage recovery protocols for luxury, exotic, and high-performance vehicles."
              img="/src/assets/images/uae_luxury_transport_1783502401224.jpg"
            />
            {/* Additional cards can be added here */}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/services" className="inline-flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-800 transition shadow-lg">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-slate-900">How It Works</h2>
            <p className="text-slate-600 mt-4 text-lg">Fast, transparent, and hassle-free recovery process.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-slate-100 -z-10"></div>
            
            {[
              { step: '01', title: 'Call Us', desc: 'Dial 058 871 6292' },
              { step: '02', title: 'Share Location', desc: 'Send via WhatsApp' },
              { step: '03', title: 'Truck Dispatched', desc: 'Nearest unit arrives' },
              { step: '04', title: 'Safe Recovery', desc: 'Vehicle transported' }
            ].map((item, index) => (
              <div key={index} className="text-center relative">
                <div className="w-24 h-24 mx-auto bg-white border-4 border-slate-50 rounded-full flex items-center justify-center shadow-xl shadow-blue-900/5 mb-6 relative z-10">
                  <span className="text-2xl font-bold text-primary">{item.step}</span>
                </div>
                <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                <p className="text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-secondary font-semibold tracking-wide uppercase mb-3">Why Choose Us</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">Dubai's Most Trusted Recovery Service</h3>
              <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                Since 2010, we've been setting the standard for professional roadside assistance in Dubai. We understand that vehicle breakdowns are stressful, which is why we focus on rapid response times, transparent pricing, and unparalleled customer care.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  '15+ Years Experience',
                  '15-30 Minute Response',
                  'Affordable Pricing',
                  'Licensed & Insured',
                  'Modern Recovery Trucks',
                  'GPS Live Tracking',
                  'Professional Drivers',
                  'Damage-Free Guarantee'
                ].map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="text-secondary shrink-0" size={20} />
                    <span className="font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-primary rounded-3xl transform rotate-3 scale-105 opacity-20 blur-lg"></div>
              <img src="/src/assets/images/uae_pickup_towing_1783502885367.jpg" alt="Professional Towing Service" className="relative rounded-3xl shadow-2xl border border-slate-800" />
              
              {/* Floating Stat */}
              <div className="absolute -bottom-6 -left-6 bg-white text-slate-900 p-6 rounded-2xl shadow-xl flex items-center gap-4 border border-slate-100">
                <div className="bg-secondary/20 p-3 rounded-full text-secondary">
                  <Star size={32} className="fill-secondary" />
                </div>
                <div>
                  <div className="text-3xl font-display font-bold">4.9/5</div>
                  <div className="text-slate-500 font-medium text-sm">Customer Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Need Immediate Assistance?</h2>
          <p className="text-blue-100 text-xl mb-10">Our recovery units are stationed across Dubai for rapid dispatch.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="tel:0588716292" className="bg-white text-primary px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:bg-slate-50 transition flex items-center justify-center gap-2">
              <Phone size={24} />
              Call: 058 871 6292
            </a>
            <a href="https://wa.me/971588716292" target="_blank" rel="noopener noreferrer" className="bg-secondary text-slate-900 px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:bg-yellow-400 transition flex items-center justify-center gap-2">
              WhatsApp Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
