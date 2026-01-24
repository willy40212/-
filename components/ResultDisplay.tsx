import React, { useState } from 'react';
import { UserAnswers, Recommendation } from '../types';
import { QUESTIONS, COLORS } from '../constants';
import QuadrantChart from './QuadrantChart';

interface ResultDisplayProps {
  answers: UserAnswers;
  onRetake: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ answers, onRetake }) => {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [consultSubmitted, setConsultSubmitted] = useState(false);

  // Helper to de-identify name (e.g., 王小明 -> 王Ｏ名)
  const maskName = (name: string) => {
    if (!name) return '照顧者';
    if (name.length <= 1) return name;
    if (name.length === 2) return name[0] + 'Ｏ';
    return name[0] + 'Ｏ' + name.slice(2);
  };

  // 1. Generate Placements for Chart & Filter Recommendations
  const chartPlacements: any[] = [];
  const recs: Recommendation[] = [];
  const seenFileIds = new Set<string>();

  Object.entries(answers).forEach(([qId, ansVal]) => {
    const question = QUESTIONS.find(q => q.id === qId);
    if (!question || !question.options) return;

    const ansIds = Array.isArray(ansVal) ? ansVal : [ansVal];

    ansIds.forEach(ansId => {
      const opt = question.options!.find(o => o.id === ansId);
      if (opt && opt.x > 0) {
        chartPlacements.push(opt);
        // Ensure recommendation uniqueness based on fileId
        if (opt.fileId && !seenFileIds.has(opt.fileId)) {
          seenFileIds.add(opt.fileId);
          recs.push({
            title: opt.fileName || '',
            reason: opt.reason || '',
            highlights: opt.highlights || '',
            link: opt.fileLink || '#',
            score: opt.y // use importance for sorting
          });
        }
      }
    });
  });

  // Pick top 4 recommendations based on importance score
  const topRecs = recs.sort((a, b) => b.score - a.score).slice(0, 4);

  // 2. Future Risk Assessment Logic (3 Distinct Types based on answer patterns)
  const avgX = chartPlacements.reduce((acc, curr) => acc + curr.x, 0) / (chartPlacements.length || 1);
  const avgY = chartPlacements.reduce((acc, curr) => acc + curr.y, 0) / (chartPlacements.length || 1);
  
  let riskAssessmentLabel = "";
  let riskDesc = "";
  let riskIcon = "";

  if (avgX >= 65) {
    riskAssessmentLabel = "高壓挑戰・韌性防禦";
    riskIcon = "fa-shield-halved";
    riskDesc = "根據您的填答，目前正處於「高壓挑戰期」。照顧環境存在較多不確定性，對您的體力與心理韌性要求極高。目前的風險點在於「備援系統不足」，建議優先建立外部支撐網，避免單一照顧者長期超負荷運作。";
  } else if (avgY >= 65) {
    riskAssessmentLabel = "策略主導・風險預控";
    riskIcon = "fa-chess-knight";
    riskDesc = "您的填答顯示您對照顧品質與風險控管有高度自覺。目前的評估點在於「資源精準對接」。雖然現況相對穩定，但長照是不斷變動的過程，建議持續強化財務規劃與醫療決策的預備度，以維持現有的穩定品質。";
  } else {
    riskAssessmentLabel = "溫和起步・身心平衡";
    riskIcon = "fa-heart-pulse";
    riskDesc = "目前的照顧風險屬於「中低水平」，重心應放在維持被照顧者的尊嚴與照顧者的身心健康。建議善用現有的輕量級社會資源（如喘息服務、社交據點），在照顧初期就建立良好的生活律動，為長遠的照顧路程打好基礎。";
  }

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes('@')) setEmailSubmitted(true);
  };

  const handleConsultSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length >= 8) {
      setConsultSubmitted(true);
      
      // Webhook Notification
      try {
        await fetch('https://hook.eu1.make.com/cip6y87qbr4ofgy9bzpfbs4vy7anqtmv', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            timestamp: new Date().toISOString(),
            phone: phone,
            userName: answers['user_name'],
            userAnswers: answers,
            riskAssessment: riskAssessmentLabel,
            recommendedFiles: topRecs.map(r => r.title),
            chartData: chartPlacements.map(p => ({ label: p.label, x: p.x, y: p.y })),
            source: '星雲計畫諮詢預約系統'
          }),
        });
      } catch (error) {
        console.error('Failed to send webhook notification:', error);
      }
    }
  };

  const userName = answers['user_name'] as string || '';
  const targetRel = QUESTIONS.find(q => q.id === 'target_relationship')?.options?.find(o => o.id === answers['target_relationship'])?.label || '家人';

  return (
    <div className="max-w-md mx-auto bg-[#fcfcfc] min-h-screen p-4 pb-20 space-y-6 animate-fade-in">
      {/* Brand Logo */}
      <div className="flex justify-center pt-2">
        <img 
          src="https://www.ilong-termcare.com/uploads/photos/shares/articles-content/i1.png" 
          alt="愛長照" 
          className="h-10 object-contain"
        />
      </div>

      {/* Header Banner */}
      <div className="bg-[#ecacbc] rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/20 rounded-full blur-xl"></div>
        <h2 className="text-xl font-bold mb-1 text-center">專屬你的照顧攻略</h2>
        <p className="text-xs opacity-90 text-center">獨一無二的風險評估與資源指南</p>
      </div>

      {/* Basic Profile & Future Risk Assessment */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h3 className="text-gray-800 font-bold border-l-4 border-[#9bcba6] pl-3 mb-4">基本資料檔案</h3>
        <div className="space-y-2 text-sm text-gray-600 mb-6">
          <p><span className="font-medium text-gray-400 mr-2">照顧對象：</span>{targetRel}</p>
          <p><span className="font-medium text-gray-400 mr-2">照顧者：</span>{maskName(userName)}</p>
        </div>
        
        <div className="bg-[#f3f0b8]/30 rounded-2xl p-5 text-center">
          <p className="text-xs text-yellow-700 mb-2 font-medium tracking-widest flex items-center justify-center gap-2">
            <i className={`fas ${riskIcon} text-yellow-600`}></i> 未來風險綜合評估
          </p>
          <h4 className="text-xl font-bold text-gray-800 mb-3">【{riskAssessmentLabel}】</h4>
          <p className="text-[12px] text-gray-600 leading-relaxed text-left">{riskDesc}</p>
        </div>
      </div>

      {/* Quadrant Map */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h3 className="text-gray-800 font-bold border-l-4 border-[#a7d4e0] pl-3 mb-2">困擾落點分析</h3>
        <p className="text-[10px] text-gray-400 mb-4">系統根據您的填答，將挑戰進行視覺化分佈。</p>
        <QuadrantChart placements={chartPlacements} />
      </div>

      {/* Recommendations */}
      <div className="space-y-4">
        <h3 className="text-gray-800 font-bold border-l-4 border-[#f4d0da] pl-3">為你生成的專屬攻略</h3>
        {topRecs.length > 0 ? topRecs.map((rec, i) => (
          <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:border-pink-200 transition-all">
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-bold text-gray-800 text-sm">{rec.title}</h4>
              <a href={rec.link} target="_blank" rel="noopener noreferrer" className="text-[10px] text-pink-500 bg-pink-50 px-2 py-1 rounded-full font-medium">點擊查看</a>
            </div>
            <div className="space-y-2 text-[11px] text-gray-600">
              <p><span className="text-[10px] bg-blue-50 text-blue-500 px-1 py-0.5 rounded mr-1">推薦原因</span>{rec.reason}</p>
              <p><span className="text-[10px] bg-green-50 text-green-500 px-1 py-0.5 rounded mr-1">檔案重點</span>{rec.highlights}</p>
            </div>
          </div>
        )) : <p className="text-center text-gray-400 text-sm italic">暫無特定推薦檔案</p>}
      </div>

      {/* LINE CTA */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
        <h3 className="text-gray-800 font-bold mb-3">追蹤了解更多AI照顧工具</h3>
        <p className="text-xs text-gray-500 mb-4">加入愛長照 LINE 官方帳號，為您提供更多照顧攻略。</p>
        <a href="https://line.me/R/ti/p/@919zyykt" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#06c755] text-white px-6 py-3 rounded-full font-bold shadow-lg hover:opacity-90 active:scale-95 transition-all">
          <i className="fab fa-line text-xl"></i> 立即加入 LINE
        </a>
      </div>

      {/* Experts & Reports Section */}
      <div className="bg-[#d2e8f1] rounded-3xl p-6 shadow-md">
        {/* 1-on-1 Consultation Section */}
        <div className="bg-white rounded-2xl p-5 mb-4 shadow-sm border border-white/50">
          <h4 className="text-sm font-bold text-gray-800 mb-2">申請專家線上免費30分鐘諮詢</h4>
          <p className="text-[10px] text-gray-500 mb-4 leading-relaxed">
            針對您的未來風險，我們 provide 專人諮詢。費用由星展基金會、桂格食品、包大人等基金會及企業公益支持。
          </p>
          {consultSubmitted ? (
            <div className="text-center py-4 text-green-600"><p className="font-bold">申請已送出！</p><p className="text-xs">愛長照團隊將會致電與您聯繫。</p></div>
          ) : (
            <form onSubmit={handleConsultSubmit} className="space-y-3">
              <input type="tel" placeholder="輸入您的聯絡電話" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full p-3 text-sm rounded-xl border-2 border-blue-50 focus:border-blue-300 outline-none" required />
              <button type="submit" className="w-full bg-[#ecacbc] text-white font-bold py-3 rounded-xl shadow-lg active:scale-95 transition-all">立即申請預約</button>
            </form>
          )}
        </div>
        
        {/* Email Report Section */}
        <div className="bg-white/50 rounded-2xl p-5 shadow-sm border border-white/30">
          <h4 className="text-sm font-bold text-gray-800 mb-2">還想知道更多嗎？</h4>
          <p className="text-[10px] text-gray-500 mb-4">留下您的 Email，我們將寄送詳盡的「未來照顧風險評估報告」至您的信箱。</p>
          {emailSubmitted ? (
            <div className="text-center py-4 text-blue-600 font-bold text-sm">報告將於 3 分鐘內寄出！</div>
          ) : (
            <form onSubmit={handleEmailSubmit} className="space-y-3">
              <input type="email" placeholder="輸入您的電子信箱" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 text-sm rounded-xl border-2 border-blue-50 focus:border-blue-300 outline-none" required />
              <button type="submit" className="w-full bg-blue-400 text-white font-bold py-3 rounded-xl shadow-lg active:scale-95 transition-all">解鎖詳細報告</button>
            </form>
          )}
        </div>
      </div>

      <div className="flex justify-center pt-4">
        <button onClick={onRetake} className="flex items-center gap-2 text-gray-400 text-xs hover:text-pink-400 transition-all">
          <i className="fas fa-redo-alt"></i> 重新進行風險評估
        </button>
      </div>

      <div className="text-center pb-8 opacity-30 text-[10px]">
        <p>© 2024 照顧管家 - 您最貼心的長照應援團</p>
      </div>
    </div>
  );
};

export default ResultDisplay;