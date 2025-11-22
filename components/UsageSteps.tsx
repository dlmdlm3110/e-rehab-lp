import React, { useState } from 'react';
import { ArrowDown, Calendar, Image as ImageIcon, Share, Layers, Grid, Download, Clock, Copy } from 'lucide-react';

type Mode = 'daily' | 'weekly';

const DAILY_STEPS = [
  {
    num: '01',
    title: '日付を入力',
    desc: 'ボットに日付を入力します。',
    subDesc: '入力例：「11/24」',
    icon: <Calendar className="w-6 h-6" />
  },
  {
    num: '02',
    title: '内容確認・画像指示',
    desc: '内容が良ければ、「画像」と入力して画像を生成させます。',
    subDesc: '入力例：「画像」',
    icon: <ImageIcon className="w-6 h-6" />
  },
  {
    num: '03',
    title: '保存・コピー',
    desc: '生成された画像を保存し、テキストをコピーします。',
    subDesc: '',
    icon: <Download className="w-6 h-6" />
  },
  {
    num: '04',
    title: 'SNSへ投稿',
    desc: 'SNSへコピペし、画像を添付して投稿完了です。',
    subDesc: 'Instagram / Facebook等',
    icon: <Share className="w-6 h-6" />
  }
];

const WEEKLY_STEPS = [
  {
    num: '01',
    title: '期間を入力',
    desc: '1週間分の日付の範囲を入力します。',
    subDesc: '入力例：「11/23-11/29」',
    icon: <Calendar className="w-6 h-6" />
  },
  {
    num: '02',
    title: '表形式で保存',
    desc: '表形式で出力されるので、コピーして保存します。',
    subDesc: 'スプレッドシート等へペースト',
    icon: <Grid className="w-6 h-6" />
  },
  {
    num: '03',
    title: 'Canvaで一括生成',
    desc: '保存したデータを使用し、Canvaで画像を一括生成します。',
    subDesc: 'Canva「一括作成」機能を利用',
    icon: <Layers className="w-6 h-6" />
  },
  {
    num: '04',
    title: '予約投稿',
    desc: '投稿予約セットアップを行います。',
    subDesc: 'まとめて1週間分完了！',
    icon: <Clock className="w-6 h-6" />
  }
];

export const UsageSteps: React.FC = () => {
  const [mode, setMode] = useState<Mode>('daily');

  const activeSteps = mode === 'daily' ? DAILY_STEPS : WEEKLY_STEPS;

  return (
    <section id="usage" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            選べる2つの使い方
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            毎日のサクッと投稿も、週末のまとめ作りも。<br/>
            運用スタイルに合わせて使い分けられます。
          </p>

          {/* Toggle Switch */}
          <div className="inline-flex bg-white p-1 rounded-full shadow-md border border-gray-100">
            <button
              onClick={() => setMode('daily')}
              className={`px-6 py-3 rounded-full text-sm font-bold transition-all duration-200 ${
                mode === 'daily' 
                  ? 'bg-primary text-white shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              単日の投稿
            </button>
            <button
              onClick={() => setMode('weekly')}
              className={`px-6 py-3 rounded-full text-sm font-bold transition-all duration-200 ${
                mode === 'weekly' 
                  ? 'bg-secondary text-white shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              1週間分の投稿
            </button>
          </div>
        </div>

        <div className="relative grid md:grid-cols-4 gap-6">
          {/* Connector Line for Desktop */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gray-200 -z-10"></div>

          {activeSteps.map((step, idx) => (
            <div key={idx} className="relative flex flex-col items-center text-center group animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both" style={{ animationDelay: `${idx * 100}ms` }}>
              <div className={`w-20 h-20 rounded-full flex items-center justify-center shadow-sm mb-4 border-4 bg-white z-10 transition-colors duration-300 ${mode === 'daily' ? 'border-primary text-primary' : 'border-secondary text-secondary'}`}>
                {step.icon}
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full h-full flex flex-col items-center hover:shadow-md transition-shadow">
                <span className={`text-4xl font-black opacity-10 absolute top-4 right-4 select-none ${mode === 'daily' ? 'text-primary' : 'text-secondary'}`}>
                  {step.num}
                </span>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm mb-3 flex-grow">{step.desc}</p>
                {step.subDesc && (
                  <div className="text-xs bg-gray-50 py-1 px-2 rounded text-gray-500 w-full">
                    {step.subDesc}
                  </div>
                )}
              </div>

              {/* Mobile Arrow */}
              {idx < activeSteps.length - 1 && (
                <ArrowDown className="md:hidden text-gray-300 my-4" size={24} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};