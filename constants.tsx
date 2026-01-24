import { Question, QuestionType } from './types';

export const COLORS = {
  primary: '#ecacbc',
  secondary: '#a7d4e0',
  success: '#9bcba6',
  warning: '#f3f0b8',
  lightBlue: '#d2e8f1',
  lightPink: '#f4d0da',
  text: '#4a4a4a',
  bg: '#fcfcfc'
};

export const QUESTIONS: Question[] = [
  {
    id: 'target_relationship',
    category: 'profile',
    text: '你好，我是你的照顧管家。接下來會詢問一些與家庭相關的問題，我們將會用多年的經驗，設計一套屬於你的照顧解決方案。請問這次想要評估的對象是？',
    guide: '了解對象後，我能為您提供更準確的風險判斷。',
    type: QuestionType.SINGLE_CHOICE,
    options: [
      { id: 'rel_1', label: '父母', icon: 'fa-user-tie', x: 0, y: 0 },
      { id: 'rel_2', label: '阿公阿嬤', icon: 'fa-blind', x: 0, y: 0 },
      { id: 'rel_3', label: '配偶', icon: 'fa-heart', x: 0, y: 0 },
      { id: 'rel_4', label: '家中其他家庭成員', icon: 'fa-home', x: 0, y: 0 }
    ]
  },
  {
    id: 'q1',
    category: 'physical',
    text: '目前影響被照顧者身體狀況最主要的原因是什麼？（可多選）',
    guide: '身體狀況是規劃照護的第一步趨勢。',
    type: QuestionType.MULTI_CHOICE,
    options: [
      { id: 'q1_1', label: '健康無疾病', icon: 'fa-smile-beam', x: 40, y: 20, fileId: '23', fileName: '老後生活規劃面向表', fileLink: 'https://drive.google.com/file/d/1q4dFATU5vTPF5AhSM7S0ksLSdgY8uTat/view?usp=sharing', reason: '預先規劃，能讓未來生活更有品質。', highlights: '需提早規畫老後生活質量與意義' },
      { id: 'q1_2', label: '體力開始衰退或行動不便', icon: 'fa-walking', x: 88, y: 30, fileId: '24', fileName: '跌倒預防檢核表', fileLink: 'https://drive.google.com/file/d/1q4dFATU5vTPF5AhSM7S0ksLSdgY8uTat/view?usp=sharing', reason: '行動受限時，居家安全點檢是首要任務。', highlights: '步態受限需重新點檢居家安全設施' },
      { id: 'q1_3', label: '慢性病：高血壓、糖尿病等', icon: 'fa-pills', x: 80, y: 25, fileId: '19', fileName: '生理數值紀錄表', fileLink: 'https://drive.google.com/file/d/101UQRbMxxAtJPP1HaMobkJxUZCz01F88/view?usp=sharing', reason: '穩定的數據紀錄是健康管理的核心。', highlights: '需追蹤紀錄基礎身體相關數值' },
      { id: 'q1_4', label: '失智症/帕金森氏症', icon: 'fa-brain', x: 90, y: 80, fileId: '10', fileName: '失智者常見行為與應對', fileLink: 'https://drive.google.com/file/d/1yFNoLqzgcNHYikFTa0UORPh5WRSlxMuv/view?usp=sharing', reason: '理解行為背後的意義，能大幅降低照顧壓力。', highlights: '家人出現行為異常需尋求處理對策' },
      { id: 'q1_5', label: '中風', icon: 'fa-user-injured', x: 85, y: 75, fileId: '13', fileName: '常見復健資源比較表', fileLink: 'https://drive.google.com/file/d/1LgK4HqpqmSCLLuExQFiY9i7KwnrBelCw/view?usp=sharing', reason: '復健黃金期需要精準的資源對接。', highlights: '欲決定復健路徑並考量預算與人力' },
      { id: 'q1_6', label: '癌症', icon: 'fa-ribbon', x: 35, y: 20, fileId: '7', fileName: '回診準備清單', fileLink: 'https://drive.google.com/file/d/1H0bhgoVSL5dFriWdxLFIt4ZhpFUQ92xF/view?usp=sharing', reason: '密集的醫療過程中，效率管理最重要。', highlights: '欲優化回診效率並準確記錄醫囑' },
      { id: 'q1_7', label: '身心狀況不佳', icon: 'fa-heartbeat', x: 82, y: 65, fileId: '10', fileName: '失智者常見行為與應對', fileLink: 'https://drive.google.com/file/d/1yFNoLqzgcNHYikFTa0UORPh5WRSlxMuv/view?usp=sharing', reason: '身心狀況不穩定往往伴隨行為改變，需要專業指引協助應對。', highlights: '家人出現行為異常需尋求處理對策' }
    ]
  },
  {
    id: 'q2',
    category: 'living',
    text: '目前被照顧者的居住狀況為何？',
    guide: '居住環境決定了資源導入的方式。',
    type: QuestionType.SINGLE_CHOICE,
    options: [
      { id: 'q2_1', label: '住家中（非獨居）', icon: 'fa-users', x: 75, y: 65, fileId: '11', fileName: '家庭照顧資源盤點表', fileLink: 'https://drive.google.com/file/d/1Tl7GDUSPSK8vvn65wUWhjPiOnOeaQef_/view?usp=sharing', reason: '盤點內部資源，才能達到更好的分工。', highlights: '釐清照顧分工和家庭內部資源' },
      { id: 'q2_2', label: '住家中（獨居）', icon: 'fa-user', x: 95, y: 85, fileId: '17', fileName: '獨居者生活照顧安排', fileLink: 'https://drive.google.com/file/d/18-fhoq7M8sC4uaB7OTCJCF2YC7suLX-/view?usp=sharing', reason: '獨居照護更需強化社會支持網絡。', highlights: '擔心家人長時間缺少社交互動' },
      { id: 'q2_3', label: '住院中', icon: 'fa-hospital', x: 85, y: 55, fileId: '1', fileName: '出院返家照顧準備清單', fileLink: 'https://drive.google.com/file/d/1jWVOk6m_6LActFEICAHxFSZXUeSzOGjL/view?usp=sharing', reason: '返家前的銜接是減少再住院的關鍵。', highlights: '面臨出院前的資源銜接與居家困境' },
      { id: 'q2_4', label: '住機構', icon: 'fa-hotel', x: 95, y: 95, fileId: '15', fileName: '照顧模式比較表', fileLink: 'https://drive.google.com/file/d/1c2zrzorujl8zCWsrHYB2y0iR4ZLOOV_A/view?usp=sharing', reason: '機構轉銜需要全方位的心理與財務評估。', highlights: '對於機構安置安排仍感到不確定' }
    ]
  },
  {
    id: 'q3',
    category: 'finance',
    text: '若以每月長照支出 4～6 萬元推算，是否有足夠的照顧預備基金？',
    guide: '財務儲備是長期照顧最重要的支柱。',
    type: QuestionType.SINGLE_CHOICE,
    options: [
      { id: 'q3_1', label: '充裕', icon: 'fa-coins', x: 40, y: 20, fileId: '23', fileName: '老後生活規劃面向表', fileLink: 'https://drive.google.com/file/d/1q4dFATU5vTPF5AhSM7S0ksLSdgY8uTat/view?usp=sharing', reason: '充裕的資金更應合理配置以保障長遠。', highlights: '需提早規畫老後生活質量與意義' },
      { id: 'q3_2', label: '吃緊不足夠', icon: 'fa-hand-holding-usd', x: 85, y: 20, fileId: '22', fileName: '社會資源盤點清單', fileLink: 'https://drive.google.com/file/d/1xAsjFSRdmfB9S_TUuGEe4u7whEPLmHu1/view?usp=sharing', reason: '有限預算下，社會資源的導入刻不容緩。', highlights: '想掌握各類補助與社會福利流程' }
    ]
  },
  {
    id: 'q4',
    category: 'labor',
    text: '若需長期照顧，目前家庭內部的分工狀態為何？',
    guide: '良好的溝通能讓照顧路走得更遠。',
    type: QuestionType.SINGLE_CHOICE,
    options: [
      { id: 'q4_1', label: '從未討論', icon: 'fa-comment-slash', x: 75, y: 65, fileId: '11', fileName: '家庭照顧資源盤點表', fileLink: 'https://drive.google.com/file/d/1Tl7GDUSPSK8vvn65wUWhjPiOnOeaQef_/view?usp=sharing', reason: '開啟對話的第一步是認清現有的資源點。', highlights: '釐清照顧分工和家庭內部資源' },
      { id: 'q4_2', label: '高度共識', icon: 'fa-handshake', x: 78, y: 60, fileId: '14', fileName: '照顧備援紀錄表', fileLink: 'https://drive.google.com/file/d/1c2zrzorujl8zCWsrHYB2y0iR4ZLOOV_A/view?usp=sharing', reason: '即便有共識，建立備援計畫能預防突發過勞。', highlights: '擔心照顧者病倒需建立緊急備援計畫' },
      { id: 'q4_3', label: '有歧見', icon: 'fa-user-friends', x: 75, y: 65, fileId: '11', fileName: '家庭照顧資源盤點表', fileLink: 'https://drive.google.com/file/d/1Tl7GDUSPSK8vvn65wUWhjPiOnOeaQef_/view?usp=sharing', reason: '透過客觀清單協商，減少情感衝突。', highlights: '照護分工不均需釐清家庭人力負擔' }
    ]
  },
  {
    id: 'q5',
    category: 'work',
    text: '若因照顧需要連續請假 1~2 週，對您工作的影響程度？',
    guide: '工作與照護的平衡是照顧者的必修課。',
    type: QuestionType.SINGLE_CHOICE,
    options: [
      { id: 'q5_1', label: '低影響', icon: 'fa-briefcase', x: 50, y: 50, fileId: '5', fileName: '日常照顧時間表', fileLink: 'https://drive.google.com/file/d/1tiQ9prTIvd3xSGpFERhIA6_GQEAT1oiu/view?usp=sharing', reason: '規律的時間表能幫助維持生活與工作平衡。', highlights: '每日照護作息適應期需建立流程' },
      { id: 'q5_2', label: '中度影響', icon: 'fa-balance-scale', x: 78, y: 60, fileId: '14', fileName: '照顧備援紀錄表', fileLink: 'https://drive.google.com/file/d/1c2zrzorujl8zCWsrHYB2y0iR4ZLOOV_A/view?usp=sharing', reason: '中度影響顯示您需要更穩健的外部備援系統。', highlights: '擔心照顧者病倒需建立緊急備援計畫' },
      { id: 'q5_3', label: '高度影響', icon: 'fa-exclamation-triangle', x: 98, y: 98, fileId: '16', fileName: '照顧者的自我覺察', fileLink: 'https://drive.google.com/file/d/1ufout4zBQewFeJskgM6W9XQmZM9hnOZ2/view?usp=sharing', reason: '高度壓力下，心理韌性的維持是目前的首要課題。', highlights: '情緒不穩且出現嚴重身心過勞警訊' }
    ]
  },
  {
    id: 'stress_problem',
    category: 'stress',
    text: '最後，能請您描述目前「最擔心」或「深感最具壓力」的一個問題是什麼嗎？',
    guide: '誠實地面對核心痛點，能讓我們為您提供更精確的諮詢建議處理方案。',
    type: QuestionType.TEXT,
    placeholder: '例如：擔心突然病倒沒人接手、財務壓力大、家人不諒解...'
  },
  {
    id: 'user_name',
    category: 'profile',
    text: '為了產出這份攻略，請告訴我您的稱呼。建議填寫真實姓名，以利後續提供更多協助。我們在呈現時會將姓名去識別化（如：陳Ｏ名），請放心填寫：',
    guide: '真實姓名能讓這份檔案更具正式感與準確性。',
    type: QuestionType.TEXT,
    placeholder: '您的名字'
  },
  {
    id: 'target_gender',
    category: 'profile',
    text: '被照顧者的性別是？',
    type: QuestionType.SINGLE_CHOICE,
    options: [
      { id: 'gender_m', label: '男性', icon: 'fa-male', x: 0, y: 0 },
      { id: 'gender_f', label: '女性', icon: 'fa-female', x: 0, y: 0 }
    ]
  },
  {
    id: 'target_birth',
    category: 'profile',
    text: '長輩今年大約幾歲。',
    type: QuestionType.TEXT,
    placeholder: '例：80'
  }
];