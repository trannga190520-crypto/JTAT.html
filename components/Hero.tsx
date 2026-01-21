import React from 'react';
import { COMPANY_INFO } from '../constants';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-slate-50 overflow-hidden pt-20">
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-teal-50 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[500px] h-[500px] bg-slate-200 rounded-full blur-3xl opacity-50"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-teal-100 text-teal-800 text-sm font-semibold tracking-wide uppercase">
          {COMPANY_INFO.abbr} Technology
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight">
          {COMPANY_INFO.slogan}
        </h1>
        
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
          {COMPANY_INFO.description}
        </p>

        {/* Value Cards - The Definition of JTAT */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-4xl mx-auto mb-12">
          {COMPANY_INFO.values.map((val) => (
            <div key={val.letter} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="text-4xl font-bold text-teal-600 mb-2">{val.letter}</div>
              <div className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-1">{val.word}</div>
              <div className="text-xs text-slate-500">{val.meaning}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#contact" 
            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-teal-600 hover:bg-teal-700 md:text-lg transition-all"
          >
            联系我们 <ArrowRight className="ml-2 h-5 w-5" />
          </a>
          <a 
            href="#core-business" 
            className="inline-flex items-center justify-center px-8 py-3 border border-slate-300 text-base font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 md:text-lg transition-all"
          >
            了解业务
          </a>
        </div>
      </div>
    </section>
  );
};