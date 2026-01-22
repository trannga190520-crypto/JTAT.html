import React from 'react';
import { ServiceDetail as ServiceDetailType } from '../types';
import { CheckCircle2 } from 'lucide-react';

interface Props {
  data: ServiceDetailType;
  isReversed?: boolean; // Determines layout direction
  bgGray?: boolean;
}

export const ServiceDetail: React.FC<Props> = ({ data, isReversed = false, bgGray = false }) => {
  return (
    <section id={data.id} className={`py-20 md:py-32 ${bgGray ? 'bg-blue-50/80' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
          
          {/* Image Side */}
          <div className="w-full lg:w-1/2">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group border-4 border-white">
              <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-all duration-500 z-10"></div>
              <img 
                src={data.imageUrl} 
                alt={data.title} 
                className="w-full h-[400px] object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              {/* Decorative Frame */}
              <div className="absolute -inset-4 border-2 border-blue-500/20 rounded-2xl -z-10 transform translate-x-4 translate-y-4"></div>
            </div>
          </div>

          {/* Content Side */}
          <div className="w-full lg:w-1/2 space-y-6">
            <div className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-widest rounded-full mb-2">
              {data.subtitle}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              {data.title}
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              {data.description}
            </p>
            
            <div className="pt-4 grid grid-cols-1 gap-4">
              {data.points.map((point, idx) => (
                <div key={idx} className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="ml-3 text-slate-700 font-medium">{point}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};