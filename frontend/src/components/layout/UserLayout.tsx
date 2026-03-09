import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Menu, Scissors } from 'lucide-react';

export const UserLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <header className="fixed top-0 w-full bg-white border-b border-slate-100 z-50 shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center">
            <Link to="/" className="text-[#ED1C24] font-bold text-xl tracking-tight flex items-center gap-2">
              <Scissors className="w-6 h-6" />
              <span>Crown Cuts</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-slate-800 hover:text-[#ED1C24] font-medium transition-colors">Home</Link>
            <a href="#services" className="text-slate-800 hover:text-[#ED1C24] font-medium transition-colors">Services</a>
            <Link to="/queue" className="text-slate-800 hover:text-[#ED1C24] font-medium transition-colors">Walk-In Queue</Link>
            <Link to="/book" className="bg-[#ED1C24] text-white px-5 py-2.5 rounded-md font-medium hover:bg-opacity-90 transition-all shadow-sm">
              Book Now
            </Link>
          </div>

          <div className="md:hidden">
            <button className="text-slate-900 p-2">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </nav>
      </header>

      <main className="pt-20">
        <Outlet />
      </main>

      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-400">© {new Date().getFullYear()} Crown Cuts Barbershop. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};