import React, { useState } from 'react';
import { generateSamplePost } from '../services/geminiService';
import { LoadingState } from '../types';
import { Sparkles, Copy, Check } from 'lucide-react';

export const DemoSection: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [result, setResult] = useState('');
  const [status, setStatus] = useState<LoadingState>(LoadingState.IDLE);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    
    setStatus(LoadingState.LOADING);
    setResult(''); // Clear previous
    
    const generatedText = await generateSamplePost(topic);
    
    setResult(generatedText);
    setStatus(LoadingState.SUCCESS);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="demo" className="py-20 bg-dark text-white relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20">
         <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary rounded-full blur-[100px]"></div>
         <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-full mb-4">
            <Sparkles className="text-yellow-300 w-6 h-6" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">AIの実力を体験する</h2>
          <p className="text-gray-300 text-lg">
            投稿したい「テーマ」を入力してみてください。<br className="hidden sm:block" />
            e-リハ Botがどのように文章を作成するか、ここでテストできます。
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 md:p-8 border border-white/10 shadow-2xl">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="例：高齢者向けの熱中症対策、新しいリハビリ器具の紹介..."
              className="flex-1 bg-white/10 border border-white/20 text-white placeholder-gray-400 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            />
            <button
              onClick={handleGenerate}
              disabled={status === LoadingState.LOADING || !topic.trim()}
              className="bg-gradient-to-r from-primary to-orange-600 hover:from-orange-400 hover:to-orange-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {status === LoadingState.LOADING ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  生成中...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2" />
                  生成する
                </>
              )}
            </button>
          </div>

          {/* Result Area */}
          <div className="min-h-[200px] bg-gray-900/50 rounded-xl p-6 border border-white/10 relative">
            {status === LoadingState.IDLE && (
              <div className="h-full flex flex-col items-center justify-center text-gray-500 py-10">
                <p>テーマを入力して「生成する」ボタンを押してください</p>
              </div>
            )}

            {status === LoadingState.LOADING && (
              <div className="h-full flex flex-col items-center justify-center text-gray-400 py-10 animate-pulse">
                <p>AIが文章を考えています...</p>
              </div>
            )}

            {status === LoadingState.SUCCESS && (
              <>
                <div className="prose prose-invert max-w-none whitespace-pre-wrap leading-relaxed">
                  {result}
                </div>
                <button
                  onClick={handleCopy}
                  className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-gray-300 hover:text-white"
                  title="コピー"
                >
                  {copied ? <Check size={20} className="text-green-400" /> : <Copy size={20} />}
                </button>
              </>
            )}
          </div>
          
          <p className="text-xs text-gray-500 mt-4 text-center">
            ※ これはデモ機能です。実際のボットではさらに詳細な設定が可能です。
          </p>
        </div>
      </div>
    </section>
  );
};