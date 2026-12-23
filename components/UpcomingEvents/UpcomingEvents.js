/* Upcoming events: edit this list to add or update an event. */
(function () {
  'use strict';
  const events = [
    {
      id: 'teacher-workshop-20270110',
      title: ['社會設計 & AI 實踐', '高中與大專院校教師培力工作坊'],
      poster: 'assets/events/2027-01-10-teacher-workshop.webp',
      date: '2027/01/10（日）',
      hours: '10:00–17:00',
      start: '2027-01-10T10:00:00+08:00',
      end: '2027-01-10T17:00:00+08:00',
      location: '淡江大學臺北校園 D316 教室',
      fee: '免費參加',
      url: 'https://www.scinarrative.com/courses/%E7%A4%BE%E6%9C%83%E8%A8%AD%E8%A8%88ai%E5%AF%A6%E8%B8%90-%E9%AB%98%E4%B8%AD%E8%88%87%E5%A4%A7%E5%B0%88%E9%99%A2%E6%A0%A1%E6%95%99%E5%B8%AB%E5%9F%B9%E5%8A%9B%E5%B7%A5%E4%BD%9C%E5%9D%8A'
    },
    {
      id: 'silver-entrepreneurship-20270114',
      title: ['「熟齡美學 × 五感商機」', '青銀創業一日營'],
      poster: 'assets/events/2027-01-14-silver-entrepreneurship.webp',
      date: '2027/01/14（四）',
      hours: '09:30–16:30',
      start: '2027-01-14T09:30:00+08:00',
      end: '2027-01-14T16:30:00+08:00',
      location: '臺灣大學第一活動中心 103 展示室',
      fee: '免費參加',
      url: 'https://www.scinarrative.com/courses/2027%E3%80%8C%E7%86%9F%E9%BD%A1%E7%BE%8E%E5%AD%B8X%E4%BA%94%E6%84%9F%E5%95%86%E6%A9%9F%E3%80%8D%E9%9D%92%E9%8A%80%E5%89%B5%E6%A5%AD%E4%B8%80%E6%97%A5%E7%87%9F'
    }
  ];
  const icon = {
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    plus: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M12 13v5M9.5 15.5h5"/>',
    pin: '<path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    external: '<path d="M7 17 17 7M9 7h8v8"/>'
  };
  const svg = key => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icon[key] + '</svg>';
  const esc = val => String(val).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const title = e => e.title.join('｜');
  const utc = value => new Date(value).toISOString().replace(/\.\d{3}Z$/, 'Z');
  const compact = value => utc(value).replace(/[-:]/g, '');
  const query = (base, params) => base + '?' + new URLSearchParams(params).toString();
  function calendarLinks(e) {
    return {
      google: query('https://calendar.google.com/calendar/render', {
        action: 'TEMPLATE', text: title(e), dates: compact(e.start)+'/'+compact(e.end),
        ctz: 'Asia/Taipei', location: e.location, details: e.url
      }),
      outlook: query('https://outlook.live.com/calendar/0/deeplink/compose', {
        subject: title(e), startdt: utc(e.start), enddt: utc(e.end), location: e.location, body: e.url
      })
    };
  }
  function card(e) {
    const links = calendarLinks(e);
    const external = ' target="_blank" rel="noopener noreferrer"';
    const href = ' href="' + esc(e.url) + '"' + external;
    return '<article class="ue-card">' +
      '<a class="ue-poster"'+href+' aria-label="'+esc(title(e)+'：活動詳情與報名')+'">' +
      '<img src="'+esc(e.poster)+'" width="674" height="402" alt="'+esc(title(e)+'海報')+'"></a>' +
      '<div class="ue-date">'+svg('calendar')+'<time datetime="'+esc(e.start)+'">'+esc(e.date)+'</time><span class="ue-hours">'+esc(e.hours)+'</span></div>' +
      '<div class="ue-info"><h2><a class="ue-title"'+href+'>'+e.title.map(esc).join('<br>')+'</a></h2>' +
      '<p class="ue-location">'+svg('pin')+'<span>'+esc(e.location)+'</span></p>' +
      '<p class="ue-fee"><span aria-hidden="true"></span>'+esc(e.fee)+'</p></div>' +
      '<div class="ue-actions"><a class="ue-primary"'+href+'>活動詳情與報名<span class="ue-arrow">'+svg('external')+'</span></a>' +
      '<details class="ue-calendar"><summary class="ue-secondary">'+svg('plus')+'<span>加入行事曆</span>'+svg('chevron')+'</summary>' +
      '<div class="ue-calendar-menu"><a href="'+esc(links.google)+'"'+external+'>Google 行事曆 ↗</a>' +
      '<a href="'+esc(links.outlook)+'"'+external+'>Outlook 行事曆 ↗</a>' +
      '<button type="button" data-ue-ics="'+esc(e.id)+'">下載行事曆檔案（.ics）</button></div></details></div></article>';
  }
  function render() {
    return '<section class="ntuni-upcoming" aria-labelledby="upcoming-heading"><div class="wrap ue-wrap">' +
      '<h1 id="upcoming-heading">近期活動</h1><div class="ue-grid">' +
      events.slice().sort((a,b)=>Date.parse(a.start)-Date.parse(b.start)).map(card).join('') +
      '</div></div></section>';
  }
  const icsEscape = val => String(val).replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,');
  // RFC 5545: fold long content lines by UTF-8 octets, not JS character count.
  function fold(line) {
    let output='', bytes=0;
    const encoder=new TextEncoder();
    for (const ch of line) {
      const n=encoder.encode(ch).length;
      if (bytes+n>75) { output+='\r\n ';bytes=1; }
      output+=ch;bytes+=n;
    }
    return output;
  }
  function download(e) {
    const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//NTU Net Impact//Upcoming Events//ZH-TW','CALSCALE:GREGORIAN',
      'BEGIN:VEVENT','UID:'+e.id+'@ntuniclub.github.io','DTSTAMP:'+compact(new Date()),
      'DTSTART:'+compact(e.start),'DTEND:'+compact(e.end),'SUMMARY:'+icsEscape(title(e)),
      'LOCATION:'+icsEscape(e.location),'DESCRIPTION:'+icsEscape('活動詳情與報名：'+e.url),
      'URL:'+e.url,'END:VEVENT','END:VCALENDAR'];
    const url = URL.createObjectURL(new Blob([lines.map(fold).join('\r\n')+'\r\n'],{type:'text/calendar;charset=utf-8'}));
    const a=document.createElement('a');
    a.href=url;a.download=e.id+'.ics';document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function closeMenus(except) {
    document.querySelectorAll('.ntuni-upcoming .ue-calendar[open]').forEach(d=>{if(d!==except)d.open=false;});
  }
  function init(root) {
    if (root.dataset.ueReady) return;
    root.dataset.ueReady='true';
    root.querySelectorAll('.ue-calendar').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)closeMenus(d);}));
    root.querySelectorAll('[data-ue-ics]').forEach(b=>b.addEventListener('click',()=>{
      const e=events.find(e=>e.id===b.dataset.ueIcs);
      if(e){download(e);closeMenus();}
    }));
    root.querySelectorAll('.ue-calendar-menu a').forEach(a=>a.addEventListener('click',()=>closeMenus()));
  }
  document.addEventListener('click', e => {if(!e.target.closest('.ue-calendar'))closeMenus();});
  document.addEventListener('keydown', e => {
    if(e.key!=='Escape')return;
    const d=document.querySelector('.ntuni-upcoming .ue-calendar[open]');
    if(d){d.open=false;d.querySelector('summary').focus();}
  });
  window.NTUNIUpcomingEvents={render,init};
})();
