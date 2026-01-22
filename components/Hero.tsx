import React from 'react';
import { COMPANY_INFO } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" 
          alt="Tech City Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/60 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-blue-900/40"></div>
        {/* Abstract Grid Overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-16">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight drop-shadow-lg">
          {COMPANY_INFO.slogan}
        </h1>
        
        <div className="w-24 h-1 bg-blue-400 mx-auto mb-8 rounded-full"></div>

        <p className="text-lg md:text-2xl text-blue-100 font-light tracking-wide max-w-4xl mx-auto drop-shadow-md">
          {COMPANY_INFO.hero_subtitle}
        </p>
      </div>
    </section>
  );
};