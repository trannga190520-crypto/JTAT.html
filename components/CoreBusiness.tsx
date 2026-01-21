import React from 'react';
import { CORE_BUSINESS_OVERVIEW } from '../constants';

export const CoreBusiness: React.FC = () => {
  return (
    <section id="core-business" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">核心业务体系</h2>
          <div className="w-20 h-1.5 bg-teal-600 mx-auto rounded-full"></div>
          <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto">
            三大核心引擎，赋能企业数字化转型
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {CORE_BUSINESS_OVERVIEW.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="group relative bg-slate-50 p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:bg-white border border-slate-100 hover:border-teal-100">
                <div className="absolute top-0 right-0 w-24 h-24 bg-teal-50 rounded-bl-full -mr-4 -mt-4 transition-all group-hover:bg-teal-100"></div>
                
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-teal-600 rounded-lg flex items-center justify-center mb-6 shadow-lg shadow-teal-200">
                    <Icon className="text-white h-7 w-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.description}</p>
                  
                  <div className="mt-6">
                     <span className="text-teal-600 font-medium group-hover:underline">了解更多 &rarr;</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};