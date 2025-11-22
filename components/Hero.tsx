import React from 'react';
import { ArrowRight, Clock, Smartphone, ThumbsUp, Bot, MessageSquare } from 'lucide-react';
import { GEMINI_BOT_LINK, CHATGPT_BOT_LINK } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-gradient-to-b from-orange-50 to-white">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-secondary/10 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-primary/10 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-6 text-center lg:text-left mb-12 lg:mb-0">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-orange-100 text-primary font-semibold text-sm mb-6">
              <span className="bg-primary text-white px-2 py-0.5 rounded-full text-xs mr-2">NEW</span>
              e-リハ専用 SNS運用ツール
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
              リハビリ業務に集中。<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-600">
                SNS投稿はAIにお任せ。
              </span>
            </h1>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              日々の業務で忙しい中、InstagramやFacebookの更新に悩んでいませんか？
              e-リハ専用ボットなら、日付を入れるだけで魅力的な投稿文を数秒で作成します。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a 
                href={GEMINI_BOT_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center px-6 py-4 border border-transparent text-lg font-bold rounded-xl text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                <Bot className="mr-2 h-5 w-5" />
                Gemini版を使う
              </a>
              <a 
                href={CHATGPT_BOT_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center px-6 py-4 border border-transparent text-lg font-bold rounded-xl text-white bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                <MessageSquare className="mr-2 h-5 w-5" />
                ChatGPT版を使う
              </a>
            </div>
            <p className="mt-3 text-xs text-gray-500">※ 普段お使いのプラットフォームを選んでください</p>

            <div className="mt-10 flex items-center justify-center lg:justify-start space-x-6 text-gray-500 text-sm font-medium">
              <div className="flex items-center"><Clock className="w-4 h-4 mr-1 text-secondary" /> 時短効果</div>
              <div className="flex items-center"><Smartphone className="w-4 h-4 mr-1 text-secondary" /> スマホで完結</div>
              <div className="flex items-center"><ThumbsUp className="w-4 h-4 mr-1 text-secondary" /> クオリティ向上</div>
            </div>
          </div>

          {/* Visual/Image Content */}
          <div className="lg:col-span-6 relative">
             <div className="relative rounded-2xl shadow-2xl bg-white p-4 border border-gray-100 transform rotate-1 hover:rotate-0 transition-transform duration-500">
                {/* Mockup of the UI */}
                <div className="bg-gray-50 rounded-xl overflow-hidden aspect-[4/3] relative flex flex-col">
                   <div className="h-8 bg-gray-200 w-full flex items-center px-3 space-x-2">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                   </div>
                   <div className="flex-1 p-6 flex flex-col items-center justify-center space-y-4">
                      <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center animate-pulse">
                        <Smartphone size={32} className="text-secondary" />
                      </div>
                      <div className="space-y-2 w-3/4">
                        <div className="h-4 bg-gray-200 rounded w-full"></div>
                        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                        <div className="h-4 bg-gray-200 rounded w-4/6"></div>
                      </div>
                      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 w-full mt-4">
                        <p className="text-xs text-gray-400 mb-2">Bot output:</p>
                        <p className="text-sm text-gray-700 font-medium">
                          📅 11/24の投稿案<br/>
                          今日も元気にリハビリ！<br/>
                          少しずつ動かすことが改善への第一歩です。<br/>
                          #eリハ #健康 #リハビリ
                        </p>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};