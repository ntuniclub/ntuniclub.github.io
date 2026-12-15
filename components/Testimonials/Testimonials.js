(function(global){
'use strict';
var entries=[
  {
    "role": "陳柏亨｜創社元老",
    "detail": "Meta｜數據科學家",
    "quote": "對我而言 NI 最大的收穫是認識一群很棒很獨特的朋友，並陪伴他們做想嘗試的事情，或許有幫上忙，或許只是在旁邊看 XD，都好。無論如何，NI 會讓你看到滿不一樣的領域，Enjoy it.",
    "source": "https://www.instagram.com/p/C4RBSJFNfZW/?img_index=2",
    "highlights": [
      "認識一群很棒很獨特的朋友"
    ]
  },
  {
    "role": "桂筠茜｜第 10 屆專案部",
    "detail": "現任半導體外商",
    "quote": "很多人可能出社會的時候會覺得職場很不適應，但我覺得我超適應的 XD。因為我在社團的時候，就開始接觸到社會上各式各樣的人。每個人的溝通方式都不一樣，在意的東西也都不一樣。所以我很早就意識到這件事情，以至於我畢業後跟不同的人溝通時，就覺得沒有那麼不知所措。",
    "source": "https://www.instagram.com/p/C_-EPONy2aI/",
    "relatedSource": "https://www.instagram.com/p/C_2MZPuSkgO/?img_index=5",
    "highlights": [
      "接觸到社會上各式各樣的人",
      "跟不同的人溝通時，就覺得沒有那麼不知所措"
    ],
    "paragraphs": [
      "很多人可能出社會的時候會覺得職場很不適應，但我覺得我超適應的 XD。",
      "因為我在社團的時候，就開始接觸到社會上各式各樣的人。每個人的溝通方式都不一樣，在意的東西也都不一樣。",
      "所以我很早就意識到這件事情，以至於我畢業後跟不同的人溝通時，就覺得沒有那麼不知所措。"
    ]
  },
  {
    "role": "社長兼財務",
    "detail": "第 18 屆幹部",
    "quote": "一路走來學會如何在理想與現實間找到均衡，也更理解組織運作的細節及複雜性。",
    "source": "https://www.instagram.com/p/DKjiJmDyLds/?img_index=2",
    "highlights": [
      "在理想與現實間找到均衡"
    ]
  },
  {
    "role": "副社長兼學專",
    "detail": "第 18 屆幹部",
    "quote": "在NI讓我找到一群同樣關注議題並願意為社創努力的朋友！",
    "source": "https://www.instagram.com/p/DKjiJmDyLds/?img_index=3",
    "highlights": [
      "找到一群同樣關注議題並願意為社創努力的朋友"
    ]
  },
  {
    "role": "副社長兼學專",
    "detail": "第 18 屆幹部",
    "quote": "如果有想要嘗試的事情，大至辦一個展覽，小至揪團做手工藝，都很適合來社團實驗看看！",
    "source": "https://www.instagram.com/p/DKjiJmDyLds/?img_index=4",
    "highlights": [
      "都很適合來社團實驗看看"
    ]
  },
  {
    "role": "公關兼美編",
    "detail": "第 18 屆幹部",
    "quote": "我是在完全沒有社創相關經驗的情況下擔任幹部的，本來也很擔心能不能勝任，但邊做貼文、邊聽課，沒過多久就逐漸融入了！",
    "source": "https://www.instagram.com/p/DKjiJmDyLds/?img_index=5",
    "highlights": [
      "完全沒有社創相關經驗",
      "沒過多久就逐漸融入了"
    ]
  },
  {
    "role": "莊宇辰｜社長",
    "detail": "第 17 屆幹部",
    "quote": "大二加入 NI 始對專案執行有初步概念，幫助順利完成後續其他專案，受益良多。",
    "source": "https://www.instagram.com/p/C4RBSJFNfZW/?img_index=3",
    "highlights": [
      "對專案執行有初步概念"
    ]
  },
  {
    "role": "蔡居宸｜學專",
    "detail": "第 17 屆幹部",
    "quote": "在經歷一學期每週演講後受到啟發，萌生了想要用行動影響社會的念頭，於是繼續待在 NI，學習專案的執行與工具。",
    "source": "https://www.instagram.com/p/C4RBSJFNfZW/?img_index=4",
    "highlights": [
      "用行動影響社會的念頭",
      "學習專案的執行與工具"
    ]
  }
];
var arrow='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>';
// Meta mark: Simple Icons (simple-icons/simple-icons, icons/meta.svg).
var metaMark='<svg class="ntuni-t-company-mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor"><path d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z"/></svg>';
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function quoteHtml(e){
  return (e.paragraphs||[e.quote]).map(function(p){
    var content=esc(p);
    (e.highlights||[]).forEach(function(h){var term=esc(h);content=content.replace(term,'<strong>'+term+'</strong>')});
    return '<p>'+content+'</p>';
  }).join('');
}
function authorHtml(e,i){
  var parts=e.role.split('｜'),name=parts.shift(),role=parts.join('｜'),career=/^(Meta｜|現任半導體外商)/.test(e.detail);
  var meta=e.detail.indexOf('Meta｜')===0;
  var identity='<strong class="ntuni-t-name">'+esc(name)+'</strong>';
  if(role)identity+='<span class="ntuni-t-role">'+esc(role)+(career?'':' · '+esc(e.detail))+'</span>';
  else if(!career)identity+='<span class="ntuni-t-role">'+esc(e.detail)+'</span>';
  if(career)identity+='<span class="ntuni-t-career">'+(meta?metaMark:'')+esc(e.detail)+'</span>';
  return '<div class="ntuni-t-author"><div class="ntuni-t-identity">'+identity+'</div><div class="ntuni-t-sources"><a class="ntuni-t-source" href="'+esc(e.source)+'" target="_blank" rel="noopener noreferrer" aria-label="閱讀第 '+(i+1)+' 則心得原文（Instagram，另開視窗）">'+esc(e.sourceLabel||'閱讀原文 ↗')+'</a>'+(e.relatedSource?'<a class="ntuni-t-source" href="'+esc(e.relatedSource)+'" target="_blank" rel="noopener noreferrer">經驗分享圖卡 ↗</a>':'')+'</div></div>';
}
// Curated excerpts from the club's Instagram archive review, 2026-12-16.
var studentEntries=[
  {
    "role": "黃韻文",
    "detail": "曾參與 NI 專案｜Instagram 留言",
    "quote": "推～ 之前在NI 跟一群朋友去蘭嶼推廣海洋友善防曬乳🧴有拿青發署的計畫補助（💰）最後也在成果展拿到銀牌！但更重要的是我真的愛上了蘭嶼～ 推薦大家來報名嘿嘿",
    "source": "https://www.instagram.com/p/DKjiJmDyLds/",
    "sourceLabel": "查看貼文留言 ↗",
    "highlights": [
      "有拿青發署的計畫補助（💰）最後也在成果展拿到銀牌"
    ]
  },
  {
    "role": "社員回饋",
    "detail": "設計思考｜議題探索",
    "quote": "兩個小時一直有發生魔法的感覺... 沒想到可以在那麼短的時間內把龐大的議題找出想聚焦的部分，是個很新奇的體驗！",
    "source": "https://www.instagram.com/p/C47-drION8e/",
    "highlights": [
      "把龐大的議題找出想聚焦的部分"
    ]
  },
  {
    "role": "社員回饋",
    "detail": "業師指導｜專案期中回饋",
    "quote": "專家回饋讓我看見執行專案或訪談時的盲點，原來解決小群體需求、釐清期望傳遞的價值反而對現階段更加有利",
    "source": "https://www.instagram.com/p/C6Ji5-EyGRc/",
    "highlights": [
      "看見執行專案或訪談時的盲點"
    ]
  },
  {
    "role": "社員回饋",
    "detail": "ESG 講座｜職涯探索",
    "quote": "原本對 ESG 的認識只有環境、環保這幾個關鍵詞，但經過今天的分享後，發現 S 是指社會的意思。我未來想做跟弱勢議題有關的工作，也許這會是NGO以外的其他條路。有種發現新可能的感覺😊",
    "source": "https://www.instagram.com/p/C4Q0LQmRJWa/?img_index=4",
    "highlights": [
      "也許這會是NGO以外的其他條路"
    ]
  },
  {
    "role": "社員回饋",
    "detail": "專案成果發表｜專家回饋",
    "quote": "很謝謝專家們提供我們小組之後可以實際調整的方向！尤其是在訪談的部分可以訪當事人身邊的人是我本來沒有想過的。也謝謝你們過程中很認真地聆聽，讓我覺得自己做的專案有被好好重視的感覺！",
    "source": "https://www.instagram.com/p/C_F1VJOyIMq/",
    "highlights": [
      "可以實際調整的方向",
      "自己做的專案有被好好重視的感覺"
    ]
  },
  {
    "role": "社員回饋",
    "detail": "期末社課｜學期心得",
    "quote": "很棒的社團！！！值得被看到。專業工具與社會議題、創意與討論，分佈的鬆弛有度～",
    "source": "https://www.instagram.com/p/C_Ap_pnSzJU/?img_index=7",
    "highlights": [
      "專業工具與社會議題、創意與討論"
    ]
  },
  {
    "role": "社員回饋",
    "detail": "專案實作｜團隊合作",
    "quote": "過去在團隊中都偏向配合的組員，這次難得當領導專案進度的人很新鮮><也很感謝組員的努力和配合 大家都超棒的",
    "source": "https://www.instagram.com/p/C7O6v81BEcP/",
    "highlights": [
      "這次難得當領導專案進度的人"
    ]
  }
];
var surveyEntries=[
  {
    "percent": 85,
    "title": "人生百味講座",
    "context": "從貧窮議題與倡議經驗，理解當事人的處境及社會觀點。"
  },
  {
    "percent": 100,
    "title": "公民酒吧圓桌交流",
    "context": "認識組織經營、議題設計與核心價值如何落實於行動。",
    "breakdown": "60% 非常滿意、40% 滿意"
  },
  {
    "percent": 96,
    "title": "問題解決課程",
    "context": "將問題解決架構應用在生活反思、課堂討論與專題實作。"
  }
];
var surveySource='https://www.instagram.com/p/C4RA_G0r-jD/';
function renderCarousel(items,title){
  return '<div class="ntuni-t-shell"><div class="ntuni-t-rail" tabindex="0" role="region" aria-label="'+esc(title)+'輪播">'+items.map(function(e,i){return '<article class="ntuni-t-card" aria-label="心得 '+(i+1)+'，共 '+items.length+' 則"><blockquote><span class="ntuni-t-quote" aria-hidden="true">“</span><div class="ntuni-t-copy">'+quoteHtml(e)+'</div></blockquote>'+authorHtml(e,i)+'</article>'}).join('')+'</div><button type="button" class="ntuni-t-arrow ntuni-t-prev" aria-label="上一則'+esc(title)+'">'+arrow+'</button><button type="button" class="ntuni-t-arrow ntuni-t-next" aria-label="下一則'+esc(title)+'">'+arrow+'</button></div><div class="ntuni-t-dots" aria-label="選擇'+esc(title)+'">'+items.map(function(e,i){return '<button type="button" data-index="'+i+'" aria-label="第 '+(i+1)+' 則'+esc(title)+'"></button>'}).join('')+'</div>';
}
function renderSurvey(){
  return '<div class="wrap ntuni-t-survey" aria-labelledby="student-survey-title"><div class="ntuni-t-survey-heading"><h3 id="student-survey-title">歷屆社課問卷回饋</h3><p>從過去的社課問卷，看見社員對不同學習活動的評價。</p></div><div class="ntuni-t-survey-grid">'+surveyEntries.map(function(e){return '<article class="ntuni-t-survey-card"><h4>'+esc(e.title)+'</h4><div class="ntuni-t-survey-value"><strong>'+e.percent+'<span>%</span></strong><span>滿意度</span></div><div class="ntuni-t-survey-bar" aria-hidden="true"><span style="width:'+e.percent+'%"></span></div><p>'+esc(e.context)+'</p>'+(e.breakdown?'<p class="ntuni-t-survey-breakdown">'+esc(e.breakdown)+'</p>':'')+'</article>'}).join('')+'</div><p class="ntuni-t-survey-note">資料來源：<a href="'+esc(surveySource)+'" target="_blank" rel="noopener noreferrer">社團 Instagram 歷屆社課回饋彙整 ↗</a>（2024 年 3 月發布）。滿意度為各場活動「非常滿意」及「滿意」的比例，並非社團整體滿意度；目前整理資料未提供各場問卷樣本數。</p></div>';
}
function render(){
  return '<section id="testimonials" class="ntuni-testimonials" aria-labelledby="testimonials-title"><div class="wrap center"><div class="sechead center"><h2 id="testimonials-title">校友與幹部心得</h2></div><p class="ntuni-t-intro">從歷屆 NI 夥伴的經驗，看見社團如何連結職涯、組織經營與個人成長。</p></div>'+renderCarousel(entries,'校友與幹部心得')+'</section>'
  +'<section id="student-feedback" class="ntuni-testimonials ntuni-t-students" aria-labelledby="student-feedback-title"><div class="wrap center"><div class="sechead center"><h2 id="student-feedback-title">社員學習回饋</h2></div><p class="ntuni-t-intro">從真實專案、業師指導到跨領域交流，聽聽社員在 NI 的學習與實踐經驗。</p></div>'+renderCarousel(studentEntries,'社員學習回饋')+renderSurvey()+'</section>';
}
function init(root){
if(!root||root.dataset.tInit)return;root.dataset.tInit='1';
var rail=root.querySelector('.ntuni-t-rail'),cards=Array.from(rail.children),dots=Array.from(root.querySelectorAll('[data-index]')),prev=root.querySelector('.ntuni-t-prev'),next=root.querySelector('.ntuni-t-next'),index=0,frame=0;
function center(i){return cards[i].offsetLeft+(cards[i].offsetWidth-rail.clientWidth)/2;}
function sync(){var best=0;cards.forEach(function(c,i){if(Math.abs(center(i)-rail.scrollLeft)<Math.abs(center(best)-rail.scrollLeft))best=i;});index=best;cards.forEach(function(c,i){c.classList.toggle('is-current',i===index)});dots.forEach(function(d,i){if(i===index)d.setAttribute('aria-current','true');else d.removeAttribute('aria-current');});prev.disabled=index===0;next.disabled=index===cards.length-1;}
function go(i){i=Math.max(0,Math.min(cards.length-1,i));rail.scrollTo({left:center(i),behavior:global.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
prev.addEventListener('click',function(){go(index-1)});next.addEventListener('click',function(){go(index+1)});dots.forEach(function(d,i){d.addEventListener('click',function(){go(i)})});
rail.addEventListener('scroll',function(){if(frame)cancelAnimationFrame(frame);frame=requestAnimationFrame(sync)},{passive:true});
rail.addEventListener('keydown',function(e){if(e.target!==rail)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'||e.key==='Home'||e.key==='End'){e.preventDefault();go(e.key==='Home'?0:e.key==='End'?cards.length-1:index+(e.key==='ArrowLeft'?-1:1));}});
cards.forEach(function(c,i){c.addEventListener('click',function(e){if(e.target.closest('a'))return;if(i!==index&&!global.getSelection().toString())go(i)})});
sync();
}
global.NTUNITestimonials={render:render,init:init};
})(window);
