"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import PopupForm from "./components/PopupForm.jsx";
import Alert from "./components/Alert.jsx";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [popup, setPopup] = useState(false);
  const [alert, setAlert] = useState({ show: false, message: "" });

  // Handle Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  //popup logic
  useEffect(() => {
    const timer = setTimeout(() => {
      setPopup(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  function copyPhoneNumber() {
    navigator.clipboard.writeText(`${process.env.NEXT_PUBLIC_PHONE_NUMBER}`);
    setAlert({ show: true, message: "Phone number copied to clipboard" });
    setTimeout(() => setAlert({ show: false, message: "" }), 2000);
  }


  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 ">

      {/* 1. Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b-2 border-[#d4af37] ${isScrolled ? 'bg-[#0d1b2a] py-2 shadow-xl' : 'bg-[#0d1b2a]/95 py-4'
        }`}>
        <div className="mx-auto px-6 flex justify-between items-center">
          <div className="flex flex-col items-center">
            <h1 className="text-center  text-2xl font-serif font-bold text-[#d4af37] leading-none">KABRA SALES CORPORATION</h1>
            <span className="text-center text-[8px] sm:text-[10px] uppercase tracking-[5px] pt-0.5 text-slate-100">End-To-End Uniform Services</span>
          </div>
          <ul className="hidden md:flex gap-8 items-center text-sm uppercase tracking-wider text-slate-100">
            <li><a href="#home" className="hover:text-[#d4af37] transition-colors">Home</a></li>
            <li><a href="#sectors" className="hover:text-[#d4af37] transition-colors">Sectors</a></li>
            <li><a href="#process" className="hover:text-[#d4af37] transition-colors">Our Process</a></li>
            <li><a href="#footer" className="hover:text-[#d4af37] transition-colors">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* 2. Hero Section*/}
      <header id="home" className="relative h-[90vh] mt-[60px] flex flex-col justify-center items-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-slate-950/70 backdrop-brightness-75 transition-transform duration-1000 scale-105" />
        <div className="relative z-10 px-6 max-w-4xl">
          <h2 className="text-5xl md:text-7xl font-serif font-black text-[#d4af37] mb-4 leading-tight">
            Uniforms That  <br /> Define You
          </h2>
          <p className="text-xl text-slate-200 font-light mb-10 max-w-2xl mx-auto text-shadow text-shadow-black/75">
            We are a leading provider of end-to-end uniform services, specializing in custom tailoring for schools, hospitals, and corporate groups.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-6 sm:mb-16 z-30 justify-center">
            <a href={`https://wa.me/${process.env.NEXT_PUBLIC_PHONE_NUMBER}?text=Hi%20I%20am%20interested%20in%20your%20uniforms`} target='_blank' rel="noopener noreferrer" className="px-8 py-4 bg-[#d4af37] text-[#0d1b2a] font-bold uppercase tracking-widest hover:bg-transparent hover:text-[#d4af37] border border-[#d4af37] transition-all">
              Get in Touch
            </a>
          </div>
        </div>
      </header>

      {/* 3. Sectors Section edit many things here */}
      <section id="sectors" className="py-24 bg-slate-50">
        <div className="mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-[#0d1b2a] mb-4">Sectors We Serve</h2>
            <div className="w-16 h-1 bg-[#d4af37] mx-auto mb-6"></div>
            <p className="text-slate-600 max-w-xl mx-auto">From precision-fit scrubs to disciplined school blazers, we provide specialized attire for every industry.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Healthcare", desc: "Functional and hygienic medical apparel including scrubs, lab coats, and staff tunics designed for daily hospital use.", img: "/medical_uniform.jpg" },
              { title: "Education", desc: "Complete school uniform sets including shirts, trousers, and blazers made from durable fabrics for the academic year.", img: "/school_uniform.jpg" },
              { title: "Corporate", desc: "Formal office wear and hospitality uniforms tailored to maintain a consistent and professional team appearance.", img: "/corporate_uniform.jpg" }
            ].map((sector) => (
              <div key={sector.title} className={`group relative overflow-hidden rounded-sm shadow-lg aspect-6/5`}>
                <Image
                  src={sector.img}
                  alt={sector.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 group-hover:bg-black/70 transition-all z-10" />
                <div className="absolute inset-0 flex flex-col justify-end p-8 z-20">
                  <h3 className="text-2xl font-serif text-white mb-2">{sector.title}</h3>
                  <p className="text-slate-300 text-xs sm:text-sm sm:opacity-0 group-hover:opacity-100 transition-all transform sm:translate-y-4 group-hover:translate-y-0">
                    {sector.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. The Process (End-to-End) */}
      <section id="process" className="pt-24 pb-12 bg-white">
        <div className="mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-serif text-[#0d1b2a] mb-6">Craftsmanship in Every Stitch</h2>
              <p className="text-slate-700 text-lg mb-8 italic">Bringing decades of textile mastery to your organization through a seamless, end-to-end tailoring experience.</p>

              <div className="space-y-6">
                {[
                  { title: "Consultation", desc: "Selecting the perfect fabric weight and blend." },
                  { title: "On-Site Measurement", desc: "Our master tailors visit your facility." },
                  { title: "Precision Stitching", desc: "Bulk manufacturing with individual fit focus." },
                  { title: "Doorstep Delivery", desc: "Final goods reach you without a hassle" }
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
              <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d237.9952134532828!2d78.47481326142994!3d17.367417825061153!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9788210d54ff%3A0x60240a26c3467193!2sBG%20Market!5e0!3m2!1sen!2sin!4v1770412479268!5m2!1sen!2sin"
                  width="100%" height="100%" style={{ border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Footer */}
      <footer id="footer" className="bg-[#0d1b2a] py-8 border-t-4 border-[#d4af37]">
        <div className="container mx-auto px-6 text-center text-slate-400">
          <p className="mb-4">© 2026 Kabra Sales Corporation, Rikabgunj, Hyderabad.</p>
          <div className="flex justify-center gap-6 text-[#d4af37]">
            <span onClick={copyPhoneNumber} className="cursor-pointer hover:text-white transition-colors">Phone</span>
            <a href={`https://wa.me/${process.env.NEXT_PUBLIC_PHONE_NUMBER}?text=Hi%20I%20am%20interested%20in%20your%20uniforms`} target='_blank' rel="noopener noreferrer" className="cursor-pointer hover:text-white transition-colors">WhatsApp</a>
          </div>
        </div>
      </footer>

      {/* popup form */}
      {popup && (
        <PopupForm setPopup={setPopup} />
      )}

      {/* alert */}
      {alert.show && <Alert message={alert.message} />}
    </div>
  );
}