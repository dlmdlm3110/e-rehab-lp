import React from 'react';
import { MessageSquare, Zap, CheckCircle, Smile } from 'lucide-react';
import { FeatureItem } from '../types';

const FEATURES: FeatureItem[] = [
  {
    title: "話題を入力するだけ",
    description: "「腰痛予防」「夏の水分補給」など、キーワードや簡単なテーマを入力するだけで、AIが自動で文章を構成します。",
    icon: <MessageSquare className="w-6 h-6 text-white" />,
  },
  {
    title: "投稿作成時間を90%削減",
    description: "これまで30分かかっていた投稿作成が、わずか1分で完了。空いた時間を利用者様へのケアに使えます。",
    icon: <Zap className="w-6 h-6 text-white" />,
  },
  {
    title: "専門的かつ親しみやすく",
    description: "e-リハのブランドイメージに合わせ、専門性を保ちつつ、一般の方にも分かりやすいトーンで作成します。",
    icon: <Smile className="w-6 h-6 text-white" />,
  },
  {
    title: "ハッシュタグも自動提案",
    description: "投稿内容に最適なハッシュタグも自動で生成。拡散力を高めるための工夫もAIが行います。",
    icon: <CheckCircle className="w-6 h-6 text-white" />,
  },
];

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-2">Features</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
            なぜ、<span className="text-secondary">e-リハ Bot</span> なのか？
          </h3>
          <p className="mt-4 text-xl text-gray-500 max-w-3xl mx-auto">
            SNS運用の負担を減らし、本来の業務に集中するための機能が詰まっています。
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature, index) => (
            <div 
              key={index} 
              className="bg-gray-50 rounded-2xl p-8 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border border-transparent hover:border-orange-100"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center mb-6 shadow-md">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h4>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};