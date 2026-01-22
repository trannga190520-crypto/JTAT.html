import React from 'react';
import { COMPANY_INFO } from '../constants';
import { ArrowRight } from 'lucide-react';

export const CompanyIntro: React.FC = () => {
  return (
    <section id="intro" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <div className="mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">公司简介</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mb-8 rounded-full"></div>
            <p className="max-w-4xl mx-auto text-xl text-slate-600 leading-relaxed">
            {COMPANY_INFO.description}
            </p>
        </div>

        {/* Value Cards - The Definition of JTAT */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 max-w-5xl mx-auto mb-12">
          {COMPANY_INFO.values.map((val) => (
            <div key={val.letter} className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 hover:-translate-y-1">
              <div className="text-5xl font-bold text-blue-600 mb-3 font-mono">{val.letter}</div>
              <div className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-2">{val.word}</div>
              <div className="text-xs text-slate-500 font-medium">{val.meaning}</div>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
            <a 
            href="#core-business" 
            className="inline-flex items-center justify-center px-8 py-3 border border-slate-300 text-base font-medium rounded-full text-slate-700 bg-white hover:bg-slate-50 hover:border-blue-400 hover:text-blue-600 transition-all duration-300"
            >
            了解更多业务 <ArrowRight className="ml-2 h-4 w-4" />
            </a>
        </div>
      </div>
    </section>
  );
};