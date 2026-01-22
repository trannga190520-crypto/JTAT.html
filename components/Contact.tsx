import React from 'react';
import { CONTACT_INFO, COMPANY_INFO } from '../constants';
import { MapPin, Mail, Phone, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-blue-50/80 text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">联系我们</h2>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            无论是业务咨询还是技术合作，我们期待与您的每一次交流。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Contact Info */}
          <div className="space-y-8 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
             <div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900">{COMPANY_INFO.name}</h3>
                <p className="text-slate-600 leading-relaxed mb-8">
                   {COMPANY_INFO.description}
                </p>
             </div>

             <div className="space-y-8">
                <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                        <MapPin />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 uppercase tracking-wide font-semibold mb-1">公司地址</p>
                        <p className="font-medium text-lg text-slate-900">{CONTACT_INFO.address}</p>
                    </div>
                </div>

                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                        <Mail />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 uppercase tracking-wide font-semibold mb-1">电子邮箱</p>
                        <p className="font-medium text-lg text-slate-900">{CONTACT_INFO.email}</p>
                    </div>
                </div>

                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                        <Phone />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 uppercase tracking-wide font-semibold mb-1">联系电话</p>
                        <p className="font-medium text-lg text-slate-900">{CONTACT_INFO.phone}</p>
                    </div>
                </div>
             </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border-t-4 border-blue-600">
             <h3 className="text-xl font-bold mb-6 text-slate-900">在线留言</h3>
             <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">姓名</label>
                        <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all" placeholder="您的姓名" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">电话</label>
                        <input type="tel" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all" placeholder="联系方式" />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">企业名称</label>
                    <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all" placeholder="您的公司名称" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">留言内容</label>
                    <textarea rows={4} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all" placeholder="请简述您的需求..."></textarea>
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white font-bold py-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-200">
                    发送信息 <Send size={18} />
                </button>
             </form>
          </div>
        </div>
      </div>
    </section>
  );
};