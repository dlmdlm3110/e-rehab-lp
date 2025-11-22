
import React from 'react';
import { Zap } from 'lucide-react';
import { COMPANY_LINK, BRAND_NAME } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4 text-white">
              <Zap className="text-primary" fill="currentColor" />
              <span className="font-bold text-xl">{BRAND_NAME}</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              e-リハ（e-Rehab）のSNS運用をサポートするためのAIアシスタントツールです。
              日々の発信をもっと手軽に、もっと効果的に。
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Menu</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">ホーム</a></li>
              <li><a href="#features" className="hover:text-primary transition-colors">機能紹介</a></li>
              <li><a href="#usage" className="hover:text-primary transition-colors">使い方</a></li>
            </ul>
          </div>

          <div>
             <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Contact</h4>
             <p className="text-sm mb-2">ご不明な点はありませんか？</p>
             <a 
               href={COMPANY_LINK}
               target="_blank"
               rel="noreferrer"
               className="inline-block mt-2 bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded border border-gray-700 transition-colors text-sm"
             >
               お問い合わせ（公式サイト）
             </a>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} e-Rehab. All rights reserved.</p>
          <div className="mt-4 md:mt-0">
            Designed for Rehabilitation Professionals
          </div>
        </div>
      </div>
    </footer>
  );
};
