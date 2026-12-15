(function (global) {
  'use strict';

  var CURRICULUM_DATA = {
    sectionId: 'semester-curriculum',
    title: '學期課程',
    subtitle: '2027 春季課程規劃',
    weeklySchedule: '每週三 19:00–21:00',
    defaultActiveId: 'experience',
    groups: [
      {
        id: 'experience',
        title: '企業參訪、業師指導與創業實戰',
        titleSegments: [
          '企業參訪、',
          '業師指導與',
          '創業實戰'
        ],
        icon: 'briefcase-business',
        imageKey: 'experience',
        courses: [
          '社會企業實地參訪',
          '業師專題指導｜創業競賽技巧',
          '一日社會創新創業戰鬥營'
        ]
      },
      {
        id: 'innovation',
        title: '社會創新、設計思考與跨校交流',
        titleSegments: [
          '社會創新、',
          '設計思考與',
          '跨校交流'
        ],
        icon: 'network',
        imageKey: 'innovation',
        courses: [
          '社會創新創業入門',
          '社會企業專題演講',
          '設計思考工作坊｜找痛點與發想',
          '跨校社團創業發想交流日'
        ]
      },
      {
        id: 'skills',
        title: 'AI、簡報與品牌行銷',
        titleSegments: [
          'AI、',
          '簡報與',
          '品牌行銷'
        ],
        icon: 'presentation',
        imageKey: 'skills',
        courses: [
          'AI 融入創業實戰教學',
          '迎新活動｜創意故事力',
          '簡報與說故事技巧',
          '社群行銷與個人品牌'
        ]
      }
    ],
    courseDescriptions: {
          "社會企業實地參訪": "走進社會企業現場，了解團隊如何運作，以及面對的真實營運挑戰。",
          "業師專題指導｜創業競賽技巧": "了解創業競賽的評審重點、提案與簡報技巧，透過業師指導改善專案構想。",
          "一日社會創新創業戰鬥營": "透過一日實作挑戰，練習整合議題探索、創業思維與團隊協作。",
          "社會創新創業入門": "認識社會創新、社會企業與商業模式，探索如何兼顧社會目標及經營需求。",
          "社會企業專題演講": "透過實務經驗分享，了解社會企業的創業歷程、營運挑戰與社會影響力。",
          "設計思考工作坊｜找痛點與發想": "從使用者需求出發，練習釐清問題、找出痛點並發想解決方案。",
          "跨校社團創業發想交流日": "與不同學校及背景的夥伴交流創業點子，從多元觀點拓展構想。",
          "AI 融入創業實戰教學": "探索如何運用 AI 工具輔助創業發想、資料整理與方案驗證。",
          "迎新活動｜創意故事力": "認識新夥伴與學期課程，透過創意故事練習建立交流與表達能力。",
          "簡報與說故事技巧": "練習組織故事與簡報內容，清楚傳達專案的核心價值。",
          "社群行銷與個人品牌": "認識受眾、內容企劃與社群經營，學習傳達專案及個人品牌的價值。"
    },
    images: {
      experience: {
        basePath: 'assets/curriculum/experience/experience',
        widths: [480, 768, 1024],
        width: 1024,
        height: 576,
        alt: '臺大社會創新社成員與校友在室內交流活動後於螢幕前合影，桌上擺放討論便利貼。',
        focalPoint: {
          desktop: { x: 0.50, y: 0.42 },
          mobile: { x: 0.50, y: 0.42 }
        }
      },
      innovation: {
        basePath: 'assets/curriculum/innovation/innovation',
        widths: [480, 768, 1024],
        width: 1024,
        height: 576,
        alt: '多組學生在教室內圍坐討論，成員搭配平板、筆電與筆記進行分組交流。',
        focalPoint: {
          desktop: { x: 0.50, y: 0.50 },
          mobile: { x: 0.56, y: 0.48 }
        }
      },
      skills: {
        basePath: 'assets/curriculum/skills/skills',
        widths: [480, 768, 1024],
        width: 1024,
        height: 576,
        alt: '學生團隊在教室前方手持麥克風展示海報簡報，台下成員使用筆電與筆記聆聽討論。',
        focalPoint: {
          desktop: { x: 0.50, y: 0.42 },
          mobile: { x: 0.48, y: 0.36 }
        }
      }
    },
    icons: {
      'briefcase-business':
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M12 12h.01"/>' +
        '<path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>' +
        '<path d="M22 13a18.15 18.15 0 0 1-20 0"/>' +
        '<rect width="20" height="14" x="2" y="6" rx="2"/>' +
        '</svg>',
      'network':
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<rect x="16" y="16" width="6" height="6" rx="1"/>' +
        '<rect x="2" y="16" width="6" height="6" rx="1"/>' +
        '<rect x="9" y="2" width="6" height="6" rx="1"/>' +
        '<path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/>' +
        '<path d="M12 12V8"/>' +
        '</svg>',
      'presentation':
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M2 3h20"/>' +
        '<path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/>' +
        '<path d="m7 21 5-5 5 5"/>' +
        '</svg>',
      'chevron-right':
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="m9 18 6-6-6-6"/>' +
        '</svg>'
    }
  };

  global.NTUNI_CURRICULUM_DATA = CURRICULUM_DATA;
})(typeof window !== 'undefined' ? window : this);
