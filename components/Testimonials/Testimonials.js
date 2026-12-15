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
  return '<div class="ntuni-t-author"><div class="ntuni-t-identity">'+identity+'</div><div class="ntuni-t-sources"><a class="ntuni-t-source" href="'+esc(e.source)+'" target="_blank" rel="noopener noreferrer" aria-label="閱讀第 '+(i+1)+' 則心得原文（Instagram，另開視窗）">閱讀原文 ↗</a>'+(e.relatedSource?'<a class="ntuni-t-source" href="'+esc(e.relatedSource)+'" target="_blank" rel="noopener noreferrer">經驗分享圖卡 ↗</a>':'')+'</div></div>';
}
function render(){
return '<section id="testimonials" class="ntuni-testimonials" aria-labelledby="testimonials-title"><div class="wrap center"><div class="sechead center"><h2 id="testimonials-title">幹部心得</h2></div></div><div class="ntuni-t-shell"><div class="ntuni-t-rail" tabindex="0" role="region" aria-label="幹部心得輪播">'+entries.map(function(e,i){return '<article class="ntuni-t-card" aria-label="心得 '+(i+1)+'，共 '+entries.length+' 則"><blockquote><span class="ntuni-t-quote" aria-hidden="true">“</span><div class="ntuni-t-copy">'+quoteHtml(e)+'</div></blockquote>'+authorHtml(e,i)+'</article>'}).join('')+'</div><button type="button" class="ntuni-t-arrow ntuni-t-prev" aria-label="上一則心得">'+arrow+'</button><button type="button" class="ntuni-t-arrow ntuni-t-next" aria-label="下一則心得">'+arrow+'</button></div><div class="ntuni-t-dots" aria-label="選擇心得">'+entries.map(function(e,i){return '<button type="button" data-index="'+i+'" aria-label="第 '+(i+1)+' 則心得"></button>'}).join('')+'</div></section>';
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
