import React, { useState } from 'react';
import ChatFlow from './components/ChatFlow';
import ResultDisplay from './components/ResultDisplay';
import { UserAnswers } from './types';

const App: React.FC = () => {
  const [step, setStep] = useState<'intro' | 'chat' | 'generating' | 'result'>('intro');
  const [answers, setAnswers] = useState<UserAnswers | null>(null);

  const startSurvey = () => setStep('chat');
  
  const handleRetake = () => {
    setAnswers(null);
    setStep('intro');
  };

  const handleComplete = async (userAnswers: UserAnswers) => {
    setAnswers(userAnswers);
    setStep('generating');

    // Preliminary Webhook Notification (After Chat Flow)
    try {
      fetch('https://hook.eu1.make.com/cip6y87qbr4ofgy9bzpfbs4vy7anqtmv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          event: 'chat_completed',
          timestamp: new Date().toISOString(),
          userName: userAnswers['user_name'],
          userAnswers: userAnswers,
          source: '星雲計畫互動對話初步結果',
          stage: 'preliminary'
        }),
      });
    } catch (error) {
      console.error('Failed to send preliminary webhook:', error);
    }

    // Mock generating delay for effect
    setTimeout(() => {
      setStep('result');
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-[#fcfcfc] flex flex-col items-center justify-start py-8">
      {step === 'intro' && (
        <div className="max-w-md w-full p-6 text-center animate-fade-in">
          <div className="mb-6">
            <img 
              src="https://www.ilong-termcare.com/uploads/photos/shares/articles-content/i1.png" 
              alt="Logo" 
              className="mx-auto h-16 object-contain"
            />
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xl shadow-pink-50 border border-pink-50 mb-6">
            <h1 className="text-xl font-bold text-gray-800 mb-2">專屬家庭照顧工具包</h1>
            <p className="text-sm text-gray-500 mb-6 leading-relaxed px-2">
              你也擔心長輩家中的照顧問題嗎？<br/>
              與我們分享你的照顧現況，愛長照將為你製作：<br/>
              <span className="text-pink-400 font-bold text-lg inline-block my-1">「專屬家庭照顧工具包」</span><br/>
              集合4000多個家庭經驗，為你分析關鍵照顧困難與解決方案
            </p>

            <div className="space-y-5 text-left mb-8">
              {/* Feature 1 */}
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex-shrink-0 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                  <i className="fas fa-magnifying-glass-chart text-xl"></i>
                </div>
                <div>
                  <h3 className="font-bold text-gray-700 text-sm">常見照顧問題的弱點分析</h3>
                  <p className="text-[11px] text-gray-400 leading-tight">精準定位照顧盲點，掌握潛在風險。</p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-green-50 rounded-2xl flex-shrink-0 flex items-center justify-center text-green-400 group-hover:scale-110 transition-transform">
                  <i className="fas fa-table-list text-xl"></i>
                </div>
                <div>
                  <h3 className="font-bold text-gray-700 text-sm">實務釐清表格與表單</h3>
                  <p className="text-[11px] text-gray-400 leading-tight">愛長照常用整理工具，助您快速釐清現況。</p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-orange-50 rounded-2xl flex-shrink-0 flex items-center justify-center text-orange-400 group-hover:scale-110 transition-transform">
                  <i className="fas fa-file-pdf text-xl"></i>
                </div>
                <div>
                  <h3 className="font-bold text-gray-700 text-sm">PDF 關鍵長照資源文件</h3>
                  <p className="text-[11px] text-gray-400 leading-tight">遇到重要緊急事項時，可直接點選了解資訊。</p>
                </div>
              </div>
            </div>

            <button 
              onClick={startSurvey}
              className="w-full bg-[#ecacbc] hover:bg-[#f4d0da] text-white font-bold py-4 rounded-2xl shadow-lg transition-all active:scale-95 text-lg"
            >
              製作解決方案 <i className="fas fa-arrow-right ml-2 text-sm opacity-50"></i>
            </button>
          </div>

          <div className="bg-blue-50/50 rounded-2xl p-4 border border-blue-100/50 text-center">
            <div className="flex items-center justify-center gap-2 text-blue-500 mb-1">
              <i className="fas fa-headset text-sm"></i>
              <span className="text-xs font-bold">真人專業諮詢</span>
            </div>
            <p className="text-[11px] text-gray-500 leading-relaxed px-4">
              如果你有任何想要找真人解決的方式，<span className="text-blue-600 font-medium">留下你的電話，我們就會直接跟你聯繫。</span>
            </p>
          </div>
        </div>
      )}

      {step === 'chat' && (
        <div className="w-full h-screen fixed inset-0">
          <ChatFlow onComplete={handleComplete} />
        </div>
      )}

      {step === 'generating' && (
        <div className="max-w-md w-full p-8 text-center animate-fade-in mt-20">
          <div className="relative w-20 h-20 mx-auto mb-8">
            <div className="absolute inset-0 border-4 border-pink-100 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-[#ecacbc] border-t-transparent rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
               <i className="fas fa-toolbox text-pink-300 animate-pulse"></i>
            </div>
          </div>
          <h2 className="text-lg font-bold text-gray-700 mb-2">工具包製作中...</h2>
          <p className="text-xs text-gray-400">正在調用多年經驗，為您設計專屬解決方案...</p>
        </div>
      )}

      {step === 'result' && answers && (
        <div className="w-full">
          <ResultDisplay answers={answers} onRetake={handleRetake} />
        </div>
      )}
    </div>
  );
};

export default App;