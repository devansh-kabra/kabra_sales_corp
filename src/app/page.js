"use client";

import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Image from 'next/image';

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Handle Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-amber-200">

      {/* 1. Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b-2 border-[#d4af37] ${isScrolled ? 'bg-[#0d1b2a] py-2 shadow-xl' : 'bg-[#0d1b2a]/95 py-4'
        }`}>
        <div className="mx-auto px-6 flex justify-between items-center">
          <div className="flex flex-col items-center">
            <h1 className="text-2xl font-serif font-bold text-[#d4af37] leading-none">KABRA SALES CORPORATION</h1>
            <span className="text-[10px] uppercase tracking-[5px] text-slate-100">End-To-End Uniform Services</span>
          </div>
          <ul className=" md:flex gap-8 items-center text-sm uppercase tracking-wider text-slate-100">
            <li><a href="#home" className="hover:text-[#d4af37] transition-colors">Home</a></li>
            <li><a href="#sectors" className="hover:text-[#d4af37] transition-colors">Sectors</a></li>
            <li><a href="#process" className="hover:text-[#d4af37] transition-colors">Our Process</a></li>
            <li><button onClick={() => setIsAdminOpen(true)} className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded hover:bg-white/20">
              <span className="text-[10px]">Admin</span>
            </button></li>
          </ul>
        </div>
      </nav>

      {/* 2. Hero Section (90vh with Overlay) */}
      <header id="home" className="relative h-[90vh] mt-[60px] flex flex-col justify-center items-center text-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1549488497-23a5ccbdbb4d?q=80&w=2670')` }}
        />
        {/* Your specific RGBA Overlay */}
        <div className="absolute inset-0 bg-[#0d1b2a]/60 backdrop-brightness-75" />

        <div className="relative z-10 px-6 max-w-4xl animate-in fade-in slide-in-from-bottom-5 duration-1000">
          <h2 className="text-5xl md:text-7xl font-serif text-[#d4af37] mb-6 leading-tight">
            Elegance Woven <br /> in Every Uniform
          </h2>
          <p className="text-xl md:text-2xl text-slate-200 font-light mb-10 max-w-2xl mx-auto">
            Professional end-to-end tailoring for schools, hospitals, and corporate groups.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="px-8 py-4 bg-[#d4af37] text-[#0d1b2a] font-bold uppercase tracking-widest hover:bg-transparent hover:text-[#d4af37] border border-[#d4af37] transition-all">
              Request a Quote
            </a>
          </div>
        </div>

        {/* Hero Bottom - The "People" Foundation we discussed */}
        <div className="absolute bottom-0 w-full flex justify-center items-end gap-2 md:gap-6 px-4 pointer-events-none opacity-80">
          <div className="w-24 md:w-40 h-32 md:h-56 bg-slate-400/20 rounded-t-full border-t border-white/20 backdrop-blur-sm flex items-end justify-center text-white/50 text-[10px] pb-2">Medical</div>
          <div className="w-24 md:w-40 h-40 md:h-72 bg-slate-400/20 rounded-t-full border-t border-white/20 backdrop-blur-sm flex items-end justify-center text-white/50 text-[10px] pb-2">School</div>
          <div className="w-24 md:w-40 h-36 md:h-64 bg-slate-400/20 rounded-t-full border-t border-white/20 backdrop-blur-sm flex items-end justify-center text-white/50 text-[10px] pb-2">Chef</div>
        </div>
      </header>

      {/* 3. Sectors Section */}
      <section id="sectors" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-[#0d1b2a] mb-4">Sectors We Serve</h2>
            <div className="w-16 h-1 bg-[#d4af37] mx-auto mb-6"></div>
            <p className="text-slate-600 max-w-xl mx-auto">From precision-fit scrubs to disciplined school blazers, we provide specialized attire for every industry.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {['Healthcare', 'Education', 'Hospitality'].map((sector) => (
              <div key={sector} className="group relative overflow-hidden rounded-sm shadow-lg aspect-[3/4] bg-[#0d1b2a]">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all z-10" />
                <div className="absolute inset-0 flex flex-col justify-end p-8 z-20">
                  <h3 className="text-2xl font-serif text-white mb-2">{sector}</h3>
                  <p className="text-slate-300 text-sm opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                    Custom measuring and bulk delivery solutions for {sector.toLowerCase()} institutions.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. The Process (End-to-End) */}
      <section id="process" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-serif text-[#0d1b2a] mb-6">The Legacy of Style</h2>
              <p className="text-slate-700 text-lg mb-8 italic">Based in Begum Bazaar, Hyderabad, bringing decades of textile expertise to your organization.</p>

              <div className="space-y-6">
                {[
                  { title: "Consultation", desc: "Selecting the perfect fabric weight and blend." },
                  { title: "On-Site Measurement", desc: "Our master tailors visit your facility." },
                  { title: "Precision Stitching", desc: "Bulk manufacturing with individual fit focus." }
                ].map((step, i) => (
                  <div key={i} className="flex gap-4 border-l-4 border-[#d4af37] pl-6 py-2">
                    <div>
                      <h4 className="font-bold text-[#0d1b2a]">{step.title}</h4>
                      <p className="text-slate-500 text-sm">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="h-[400px] bg-slate-200 relative rounded-sm shadow-2xl overflow-hidden">
              {/* Map or Image Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center text-slate-400">Map Interface</div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Footer */}
      <footer className="bg-[#0d1b2a] py-12 border-t-4 border-[#d4af37]">
        <div className="container mx-auto px-6 text-center text-slate-400">
          <p className="mb-4">© 2026 Jai Krishna Uniform Solutions. Begum Bazaar, Hyderabad.</p>
          <div className="flex justify-center gap-6 text-[#d4af37]">
            <span className="cursor-pointer hover:text-white transition-colors">Instagram</span>
            <span className="cursor-pointer hover:text-white transition-colors">WhatsApp</span>
            <span className="cursor-pointer hover:text-white transition-colors">Facebook</span>
          </div>
        </div>
      </footer>

      {/* Admin Modal */}
      {isAdminOpen && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-4xl rounded-lg overflow-hidden shadow-2xl h-[80vh] flex flex-col">
            <div className="bg-[#0d1b2a] p-4 text-white flex justify-between">
              <h3 className="font-serif text-xl">Store Management</h3>
              <button onClick={() => setIsAdminOpen(false)} className="hover:text-red-400">✕</button>
            </div>
            <div className="flex-1 p-8 grid md:grid-cols-2 gap-8 overflow-y-auto">
              <div className="space-y-4">
                <h4 className="font-bold border-b pb-2 text-[#0d1b2a]">Add New Design</h4>
                <input className="w-full border p-2 rounded" placeholder="Item Name" />
                <textarea className="w-full border p-2 rounded h-24" placeholder="Description" />
                <button className="w-full bg-[#0d1b2a] text-[#d4af37] py-3 rounded font-bold uppercase text-xs tracking-widest">Update Catalog</button>
              </div>
              <div className="bg-slate-50 p-4 rounded">
                <h4 className="font-bold mb-4">Current Inventory</h4>
                <div className="text-slate-400 text-center py-20 border-2 border-dashed rounded italic">No items found</div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}