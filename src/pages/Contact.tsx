import React from 'react';
import { Helmet } from 'react-helmet-async';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>Contact Us | Dubai Car Recovery Service</title>
        <meta name="description" content="Contact Dubai Car Recovery for immediate roadside assistance. Call 0588716292. Available 24/7 across all Dubai locations." />
      </Helmet>

      <div className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Contact Us</h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            We are standing by 24/7 to assist you. Call or WhatsApp for immediate dispatch.
          </p>
        </div>
      </div>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-display font-bold mb-8">Get in Touch</h2>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-50 p-4 rounded-xl text-primary">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Emergency 24/7 Line</h3>
                    <p className="text-slate-600 mb-2">Call us anytime for immediate assistance.</p>
                    <a href="tel:0588716292" className="text-2xl font-bold text-primary hover:text-blue-800 transition">058 871 6292</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-blue-50 p-4 rounded-xl text-primary">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Office Location</h3>
                    <p className="text-slate-600">Al Quoz Industrial Area<br />Dubai, United Arab Emirates</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-blue-50 p-4 rounded-xl text-primary">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Email Inquiry</h3>
                    <p className="text-slate-600 mb-2">For business or non-urgent queries.</p>
                    <a href="mailto:nadeem4466khan@gmail.com" className="font-bold text-primary hover:text-blue-800 transition">nadeem4466khan@gmail.com</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Area */}
            <div className="bg-slate-50 p-4 sm:p-8 rounded-3xl border border-slate-100 flex flex-col h-full min-h-[400px]">
              <h3 className="text-2xl font-bold mb-6">Our Location</h3>
              <div className="flex-grow w-full rounded-2xl overflow-hidden relative">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115456.34771701389!2d55.156557876802425!3d25.138407409543164!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f69f21b777a63%3A0xc3e16dd31a547fc3!2sAl%20Quoz%20-%20Dubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Al Quoz Dubai Map"
                ></iframe>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
