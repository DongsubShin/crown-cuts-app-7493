import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Star, ShieldCheck } from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section id="home" className="pt-12 pb-20 lg:pt-28 lg:pb-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block py-1 px-3 rounded-full bg-amber-100 text-amber-800 text-sm font-bold mb-6 uppercase tracking-wider">
                Premium Grooming Experience
              </span>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Where Every Cut is Fit for <span className="text-[#ED1C24]">Royalty</span>.
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-lg">
                Experience the finest barbering services in the city. From classic fades to modern styling, we ensure you leave looking like a king.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/book" className="bg-[#ED1C24] text-white px-8 py-4 rounded-md font-bold hover:bg-opacity-90 transition-all shadow-lg">
                  Book Appointment
                </Link>
                <Link to="/queue" className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-md font-bold hover:bg-slate-50 transition-all">
                  Join Walk-in Queue
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-slate-200 overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800" 
                  alt="Barber at work" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl hidden md:block">
                <div className="flex items-center gap-4 mb-2">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <span className="font-bold">4.9/5</span>
                </div>
                <p className="text-sm text-slate-500">Based on 500+ reviews</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl border border-slate-100 hover:border-[#ED1C24]/20 transition-colors">
              <Clock className="w-12 h-12 text-[#ED1C24] mb-6" />
              <h3 className="text-xl font-bold mb-4">Real-time Queue</h3>
              <p className="text-slate-600">Check wait times and join the queue from your phone. No more waiting in the shop.</p>
            </div>
            <div className="p-8 rounded-2xl border border-slate-100 hover:border-[#ED1C24]/20 transition-colors">
              <ShieldCheck className="w-12 h-12 text-[#ED1C24] mb-6" />
              <h3 className="text-xl font-bold mb-4">Expert Barbers</h3>
              <p className="text-slate-600">Our team consists of master barbers with years of experience in all hair types.</p>
            </div>
            <div className="p-8 rounded-2xl border border-slate-100 hover:border-[#ED1C24]/20 transition-colors">
              <Star className="w-12 h-12 text-[#ED1C24] mb-6" />
              <h3 className="text-xl font-bold mb-4">Premium Products</h3>
              <p className="text-slate-600">We use only the highest quality grooming products for your hair and skin.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};