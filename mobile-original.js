(()=>{
'use strict';
// Demo data adapter; replace with production data and router.
const wire=[{"id":"1481","cat":"মধ্যপ্রাচ্য","tags":["প্রধান শিরোনাম","এশিয়া","মধ্যপ্রাচ্য","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-05T13:00:13","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1481.webp","title":"মধ্যপ্রাচ্য বিভাগের নমুনা সংবাদ 1"},{"id":"1463","cat":"নির্বাচন","tags":["নির্বাচন"],"date":"2026-11-04T19:18:08","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1463.webp","title":"নির্বাচন বিভাগের নমুনা সংবাদ 2"},{"id":"1487","cat":"বিশ্ব","tags":["প্রধান শিরোনাম","বিশ্ব","আন্তর্জাতিক"],"date":"2026-11-05T16:15:21","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1487.webp","title":"বিশ্ব বিভাগের নমুনা সংবাদ 3"},{"id":"1484","cat":"মধ্যপ্রাচ্য","tags":["প্রধান শিরোনাম","মধ্যপ্রাচ্য","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-05T14:45:16","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1484.webp","title":"মধ্যপ্রাচ্য বিভাগের নমুনা সংবাদ 4"},{"id":"1483","cat":"আমেরিকা","tags":["প্রধান শিরোনাম","আমেরিকা","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-05T14:15:14","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1483.webp","title":"আমেরিকা বিভাগের নমুনা সংবাদ 5"},{"id":"1480","cat":"এশিয়া","tags":["প্রধান শিরোনাম","এশিয়া","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-05T12:45:14","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1480.webp","title":"এশিয়া বিভাগের নমুনা সংবাদ 6"},{"id":"1478","cat":"বিশ্ব","tags":["প্রধান শিরোনাম","বিশ্ব","আন্তর্জাতিক"],"date":"2026-11-05T10:45:14","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1478.webp","title":"বিশ্ব বিভাগের নমুনা সংবাদ 7"},{"id":"1476","cat":"আমেরিকা","tags":["প্রধান শিরোনাম","আমেরিকা","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-05T08:45:16","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1476.webp","title":"আমেরিকা বিভাগের নমুনা সংবাদ 8"},{"id":"1488","cat":"আমেরিকা","tags":["প্রধান শিরোনাম","আমেরিকা","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-05T16:45:17","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1488.webp","title":"আমেরিকা বিভাগের নমুনা সংবাদ 9"},{"id":"1486","cat":"বিশ্ব","tags":["প্রধান শিরোনাম","বিশ্ব","আন্তর্জাতিক"],"date":"2026-11-05T15:45:14","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1486.webp","title":"বিশ্ব বিভাগের নমুনা সংবাদ 10"},{"id":"1485","cat":"মধ্যপ্রাচ্য","tags":["প্রধান শিরোনাম","মধ্যপ্রাচ্য","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-05T15:15:15","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1485.webp","title":"মধ্যপ্রাচ্য বিভাগের নমুনা সংবাদ 11"},{"id":"1482","cat":"বিশ্ব","tags":["প্রধান শিরোনাম","বিশ্ব","আন্তর্জাতিক"],"date":"2026-11-05T13:30:17","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1482.webp","title":"বিশ্ব বিভাগের নমুনা সংবাদ 12"},{"id":"1477","cat":"আমেরিকা","tags":["প্রধান শিরোনাম","আমেরিকা","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-05T09:45:16","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1477.webp","title":"আমেরিকা বিভাগের নমুনা সংবাদ 13"},{"id":"1473","cat":"ইউরোপ","tags":["প্রধান শিরোনাম","ইউরোপ","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-05T04:15:14","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1473.webp","title":"ইউরোপ বিভাগের নমুনা সংবাদ 14"},{"id":"1468","cat":"প্রযুক্তি","tags":["প্রযুক্তি"],"date":"2026-11-05T00:08:36","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1468.webp","title":"প্রযুক্তি বিভাগের নমুনা সংবাদ 15"},{"id":"1465","cat":"আফ্রিকা","tags":["আফ্রিকা","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-04T19:31:27","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1465.webp","title":"আফ্রিকা বিভাগের নমুনা সংবাদ 16"},{"id":"1459","cat":"প্রতিরক্ষা","tags":["প্রধান শিরোনাম","প্রতিরক্ষা"],"date":"2026-11-04T11:30:15","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1459.webp","title":"প্রতিরক্ষা বিভাগের নমুনা সংবাদ 17"},{"id":"1458","cat":"মধ্যপ্রাচ্য","tags":["মধ্যপ্রাচ্য","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-04T06:44:19","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1458.webp","title":"মধ্যপ্রাচ্য বিভাগের নমুনা সংবাদ 18"},{"id":"1456","cat":"মধ্যপ্রাচ্য","tags":["প্রধান শিরোনাম","মধ্যপ্রাচ্য","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-03T22:45:14","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1456.webp","title":"মধ্যপ্রাচ্য বিভাগের নমুনা সংবাদ 19"},{"id":"1455","cat":"খেলা","tags":["খেলা"],"date":"2026-11-03T22:16:38","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1455.webp","title":"খেলা বিভাগের নমুনা সংবাদ 20"},{"id":"1454","cat":"ইউরোপ","tags":["ইউরোপ","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-03T22:13:50","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1454.webp","title":"ইউরোপ বিভাগের নমুনা সংবাদ 21"},{"id":"1450","cat":"এশিয়া","tags":["প্রধান শিরোনাম","এশিয়া","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-03T14:15:17","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1450.webp","title":"এশিয়া বিভাগের নমুনা সংবাদ 22"},{"id":"1443","cat":"মধ্যপ্রাচ্য","tags":["প্রধান শিরোনাম","মধ্যপ্রাচ্য","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-03T13:30:15","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1443.webp","title":"মধ্যপ্রাচ্য বিভাগের নমুনা সংবাদ 23"},{"id":"1438","cat":"প্রযুক্তি","tags":["প্রধান শিরোনাম","প্রযুক্তি"],"date":"2026-11-03T05:15:16","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1438.webp","title":"প্রযুক্তি বিভাগের নমুনা সংবাদ 24"},{"id":"1433","cat":"ইউরোপ","tags":["প্রধান শিরোনাম","ইউরোপ","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-03T00:15:12","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1433.webp","title":"ইউরোপ বিভাগের নমুনা সংবাদ 25"},{"id":"1429","cat":"প্রযুক্তি","tags":["প্রধান শিরোনাম","প্রযুক্তি"],"date":"2026-11-02T17:45:13","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1429.webp","title":"প্রযুক্তি বিভাগের নমুনা সংবাদ 26"},{"id":"1413","cat":"আমেরিকা","tags":["আমেরিকা","বিশেষ","আন্তর্জাতিক","বিশ্ব"],"date":"2026-11-01T14:47:40","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1413.webp","title":"আমেরিকা বিভাগের নমুনা সংবাদ 27"},{"id":"1393","cat":"আফ্রিকা","tags":["প্রধান শিরোনাম","আফ্রিকা","আন্তর্জাতিক","বিশ্ব"],"date":"2026-10-31T00:15:14","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1393.webp","title":"আফ্রিকা বিভাগের নমুনা সংবাদ 28"},{"id":"1376","cat":"আফ্রিকা","tags":["আফ্রিকা","আন্তর্জাতিক","বিশ্ব"],"date":"2026-10-28T20:37:37","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1376.webp","title":"আফ্রিকা বিভাগের নমুনা সংবাদ 29"},{"id":"1366","cat":"খেলা","tags":["খেলা"],"date":"2026-10-28T00:22:52","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1366.webp","title":"খেলা বিভাগের নমুনা সংবাদ 30"},{"id":"1352","cat":"প্রতিরক্ষা","tags":["প্রতিরক্ষা"],"date":"2026-10-26T19:05:26","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1352.webp","title":"প্রতিরক্ষা বিভাগের নমুনা সংবাদ 31"},{"id":"1347","cat":"বিশ্লেষণ","tags":["বিশ্লেষণ"],"date":"2026-10-26T13:17:53","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1347.webp","title":"বিশ্লেষণ বিভাগের নমুনা সংবাদ 32"},{"id":"1337","cat":"প্রতিরক্ষা","tags":["প্রতিরক্ষা"],"date":"2026-10-25T06:42:26","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1337.webp","title":"প্রতিরক্ষা বিভাগের নমুনা সংবাদ 33"},{"id":"1325","cat":"প্রযুক্তি","tags":["প্রযুক্তি","বিশেষ"],"date":"2026-10-24T06:44:24","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1325.webp","title":"প্রযুক্তি বিভাগের নমুনা সংবাদ 34"},{"id":"1318","cat":"বিশ্লেষণ","tags":["বিশ্লেষণ"],"date":"2026-10-23T19:56:47","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1318.webp","title":"বিশ্লেষণ বিভাগের নমুনা সংবাদ 35"},{"id":"1254","cat":"বিশেষ","tags":["বিশেষ"],"date":"2026-10-20T14:46:53","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1254.webp","title":"বিশেষ বিভাগের নমুনা সংবাদ 36"},{"id":"1237","cat":"প্রযুক্তি","tags":["প্রযুক্তি","বিশেষ"],"date":"2026-10-18T19:41:15","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1237.webp","title":"প্রযুক্তি বিভাগের নমুনা সংবাদ 37"},{"id":"1231","cat":"বাংলাদেশ","tags":["বাংলাদেশ","মধ্যপ্রাচ্য","আন্তর্জাতিক","বিশ্ব"],"date":"2026-10-18T06:58:54","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1231.webp","title":"বাংলাদেশ বিভাগের নমুনা সংবাদ 38"},{"id":"1212","cat":"প্রতিরক্ষা","tags":["অর্থনীতি","প্রতিরক্ষা"],"date":"2026-10-16T20:22:08","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1212.webp","title":"প্রতিরক্ষা বিভাগের নমুনা সংবাদ 39"},{"id":"1182","cat":"বাংলাদেশ","tags":["বাংলাদেশ"],"date":"2026-10-15T12:20:27","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1182.webp","title":"বাংলাদেশ বিভাগের নমুনা সংবাদ 40"},{"id":"1175","cat":"আমেরিকা","tags":["আমেরিকা","ব্যবসা","বিশেষ","আন্তর্জাতিক","বিশ্ব","অর্থনীতি"],"date":"2026-10-15T10:45:14","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1175.webp","title":"আমেরিকা বিভাগের নমুনা সংবাদ 41"},{"id":"1157","cat":"ইউরোপ","tags":["অর্থনীতি","ইউরোপ","আন্তর্জাতিক","বিশ্ব"],"date":"2026-10-14T11:55:11","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1157.webp","title":"ইউরোপ বিভাগের নমুনা সংবাদ 42"},{"id":"1147","cat":"এআই","tags":["প্রধান শিরোনাম","প্রযুক্তি","প্রতিরক্ষা","এআই"],"date":"2026-10-13T23:45:24","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1147.webp","title":"এআই বিভাগের নমুনা সংবাদ 43"},{"id":"1135","cat":"এআই","tags":["এআই","প্রযুক্তি"],"date":"2026-10-13T14:20:02","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1135.webp","title":"এআই বিভাগের নমুনা সংবাদ 44"},{"id":"1126","cat":"অর্থনীতি","tags":["প্রধান শিরোনাম","বিশ্ব","অর্থনীতি","আন্তর্জাতিক"],"date":"2026-10-13T02:15:26","image":"https://raw.githubusercontent.com/sa-noman/Ilham-International-Website/main/public/assets/news-1126.webp","title":"অর্থনীতি বিভাগের নমুনা সংবাদ 45"}].sort((a,b)=>b.date.localeCompare(a.date));
const icons={  dockFeed:'<circle cx="5" cy="19" r="1.5"/><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/>',
  dockWorld:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  dockTop:'<circle cx="12" cy="12" r="2"/><path d="M7.8 8a6 6 0 0 0 0 8m8.4-8a6 6 0 0 1 0 8M4.7 5a10 10 0 0 0 0 14M19.3 5a10 10 0 0 1 0 14"/>',
  dockAnalysis:'<path d="M11 3a9 9 0 1 0 10 10H11V3Zm3 0v7h7a9 9 0 0 0-7-7Z"/>',
  dockDefense:'<path d="M5 4h14l2 6-9 11-9-11 2-6Zm4 6 3 3 3-3"/>',
 search:'<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h12"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>',};
function icon(name){return '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>'}
const safe=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const bn=n=>Number(n).toLocaleString('bn-BD',{useGrouping:false});
const date=n=>new Date(n.date+'+06:00').toLocaleDateString('bn-BD',{day:'numeric',month:'long',timeZone:'Asia/Dhaka'});
const clock=n=>new Date(n.date+'+06:00').toLocaleTimeString('bn-BD',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Dhaka'});
const select=tag=>wire.filter(n=>n.cat===tag||n.tags.includes(tag));
const popularStories=()=>wire.slice(0,7).reverse();
const readComments=id=>wire.slice(0,3).some(n=>n.id===id)?[{replies:[]}]:[];
const url=(page,param='')=>'#'+page+(param?'/'+encodeURIComponent(param):'');
function pageState(){const p=location.hash.slice(1).split('/');try{return [p[0]||'home',decodeURIComponent(p.slice(1).join('/'))]}catch{return ['home','']}}

const dockSections = [
  {route:'home', label:'ফিড', icon:'dockFeed'},
  {route:'section', section:'বিশ্ব', label:'আন্তর্জাতিক', icon:'dockWorld', layout:'compact', limit:5, chips:['আন্তর্জাতিক','আমেরিকা','এশিয়া','ইউরোপ','আফ্রিকা']},
  {route:'latest', label:'শীর্ষ সংবাদ', icon:'dockTop', layout:'ranked', limit:7, chips:['সর্বশেষ','সবচেয়ে পঠিত','সবচেয়ে আলোচিত']},
  {route:'section', section:'বিশ্লেষণ', label:'বিশ্লেষণ', icon:'dockAnalysis', layout:'compact', limit:6, chips:['বিশ্লেষণ','মতামত','এক্সপ্লেইনার']},
  {route:'section', section:'প্রতিরক্ষা', label:'সামরিক', icon:'dockDefense', layout:'compact', chips:[]}
];
const dockMedia = matchMedia('(max-width: 700px)');
const dockMotion = matchMedia('(prefers-reduced-motion: reduce)');
let dockActive = -1, dockChip = 0, dockExpanded = false;
let dockOpen = false, dockClosing = false, dockHistoryPending = false;
let dockResize, dockHideTimer, dockScrollY = 0;

function mobileDock(page,param) {
  const tabs = dockSections.map(({route,section,label,icon:symbol}, index)=>{
    const current=dockActive<0 ? page===route&&(!section||param===section) : index===dockActive;
    return '<a data-dock-tab="'+index+'" '+(index===0?'':'aria-controls="dock-sheet" aria-expanded="false" ')+'href="'+url(route,section)+'"'+(current?' aria-current="page"':'')+'><span class="mobileDockIcon">'+icon(symbol)+'</span><span>'+label+'</span></a>';
  }).join('');
  return `<div id="dock-layer">
    <div class="dockScrim" data-dock-close hidden aria-hidden="true"></div>
    <section class="dockSheet" id="dock-sheet" hidden>
      <h2 class="dockSheetTitle" id="dock-title"></h2>
      <button type="button" class="dockClose" data-dock-close aria-label="বন্ধ করুন">${icon('close')}</button>
      <button type="button" class="dockHandle" aria-label="শিট বড় করুন" aria-expanded="false"><span></span></button>
      <div class="dockChips" role="group" aria-label="খবরের ধরন"></div>
      <div class="dockStories"></div>
      <div class="dockActions"><a class="dockMore"></a></div>
    </section>
    <nav class="mobileDock" aria-label="প্রধান বিভাগ">${tabs}</nav>
  </div>`;
}

function dockNews(index,chip) {
  const tag = dockSections[index].chips[chip];
  if (index===2 && chip===1) return popularStories();
  if (index===2 && chip===2) {
    return wire.map(item=>({item, count:readComments(item.id).reduce((total,c)=>total+1+(c.replies?.length||0),0)}))
      .filter(entry=>entry.count>0).sort((a,b)=>b.count-a.count).map(entry=>entry.item);
  }
  if (index===3) return select(tag);
  if (index===4) return select('প্রতিরক্ষা');
  if (tag==='সব' || index===2) return wire;
  return select(tag);
}

const thumbCache=new Map();const thumbBlank='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2260%22 height=%2260%22%3E%3Crect width=%2260%22 height=%2260%22 fill=%22%23e8e5d9%22/%3E%3C/svg%3E';
function hydrateThumbs(list){for(const img of list.querySelectorAll('img[data-thumb]')){const url=img.dataset.thumb;if(!thumbCache.has(url)){thumbCache.set(url,Promise.resolve(parent.ilhamThumb(url)).catch(()=>thumbBlank))}thumbCache.get(url).then(data=>{if(img.isConnected)img.src=data})}}
function renderDockStories() {
  const section = dockSections[dockActive];
  const list = document.querySelector('.dockStories');
  const ranked = section.layout==='ranked';
  const items = dockNews(dockActive,dockChip).slice(0,section.limit ?? (section.layout ? wire.length : 6));
  const rows = items.map((item,index)=>{
    const lead = !section.layout && index===0;
    const picture = ranked
      ? `<span class="dockRank" aria-hidden="true">${bn(index+1)}</span>`
      : `<img src="${thumbBlank}" data-thumb="${safe(item.image)}" alt="">`;
    return `<a class="dockStory${lead?' dockLead':''}" href="${url('article',item.id)}" style="--enter-delay:${140+index*40}ms">
      ${picture}<div><h3>${safe(item.title)}</h3>${lead||ranked?'':`<time>${date(item)} · ${clock(item)}</time>`}</div></a>`;
  }).join('');
  const target = dockActive===3 && dockChip>0 ? section.chips[dockChip] : section.section;
  list.innerHTML = (rows ? `<div class="dockStoryGroup${ranked?' dockRanked':''}">${rows}</div>` : '<p class="dockEmpty">এই বিভাগে এখনো কোনো খবর নেই।</p>');
  const moreLink = document.querySelector('.dockActions .dockMore');
  moreLink.href = url(section.route,target);
  moreLink.textContent = (ranked?'সব সর্বশেষ দেখুন':'সব দেখুন') + ' ›';
  list.scrollTop = 0;
  hydrateThumbs(list);
  if(dockOpen&&!dockMotion.matches){list.getAnimations().forEach(a=>a.cancel());list.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:300,easing:'ease-out'});}
}

function renderDockSection() {
  const section = dockSections[dockActive];
  document.getElementById('dock-title').textContent=section.label;
  const chips=document.querySelector('.dockChips');
  chips.innerHTML=section.chips.map((label,i)=>`<button type="button" data-dock-chip="${i}" aria-pressed="${i===0}">${label}</button>`).join('');
  chips.hidden=section.chips.length===0;
  chips.scrollLeft=0;
  document.querySelectorAll('[data-dock-tab]').forEach((tab,i)=>{
    const active=i===dockActive;
    if (i!==0) tab.setAttribute('aria-expanded',String(active));
    if(active) tab.setAttribute('aria-current','page');
    else tab.removeAttribute('aria-current');
  });
  renderDockStories();
}

function setDockBackgroundInert(inert) {
  document.querySelectorAll('#publication > :is(header,main,footer), body > .skip').forEach(el=>{el.inert=inert;});
}

function openDock(index) {
  if (dockClosing || dockHistoryPending) return;
  if (dockOpen && dockActive===index) { closeDock(); return; }
  dockActive=index;
  dockChip=0;
  renderDockSection();
  if (dockOpen) return;

  history.pushState({...history.state, ilhamDock:true},'');
  dockOpen=true;
  dockScrollY=window.scrollY;
  document.body.style.setProperty('--dock-scroll',`-${dockScrollY}px`);
  document.body.classList.add('dockLocked');
  setDockBackgroundInert(true);

  // Include the dock in the modal so its tabs remain keyboard accessible.
  const layer=document.getElementById('dock-layer');
  layer.setAttribute('role','dialog');
  layer.setAttribute('aria-modal','true');
  layer.setAttribute('aria-labelledby','dock-title');
  layer.querySelectorAll(':scope > [hidden]').forEach(el=>{el.hidden=false;});
  layer.classList.add('is-open');
  layer.querySelector('.dockClose').focus({preventScroll:true});
}

function finishDockClose(restoreFocus=true) {
  clearTimeout(dockHideTimer);
  dockResize?.cancel();
  dockResize=null;
  dockClosing=false;
  dockExpanded=false;
  const layer=document.getElementById('dock-layer');
  if (layer) {
    layer.classList.remove('is-closing','is-open');
    layer.removeAttribute('role');
    layer.removeAttribute('aria-modal');
    layer.removeAttribute('aria-labelledby');
    layer.querySelector('.dockScrim').hidden=true;
    const sheet=layer.querySelector('.dockSheet');
    sheet.hidden=true;
    sheet.classList.remove('is-expanded');
    const handle=sheet.querySelector('.dockHandle');
    handle.setAttribute('aria-expanded','false');
    handle.setAttribute('aria-label','শিট বড় করুন');
    layer.querySelectorAll('[data-dock-tab][aria-expanded]').forEach(tab=>tab.setAttribute('aria-expanded','false'));
  }
  setDockBackgroundInert(false);
  document.body.classList.remove('dockLocked');
  document.body.style.removeProperty('--dock-scroll');
  window.scrollTo(0,dockScrollY);
  if (restoreFocus) layer?.querySelector(`[data-dock-tab="${dockActive}"]`)?.focus({preventScroll:true});
}

function closeDock({fromHistory=false,destination}={}) {
  if (!dockOpen) return;
  dockOpen=false;
  dockClosing=true;
  const layer=document.getElementById('dock-layer');
  if(destination) {
    finishDockClose(false);
    if (destination===location.hash) {
      history.back();
    } else {
      location.replace(destination);
    }
    return;
  }
  if (!fromHistory && history.state?.ilhamDock) {
    dockHistoryPending=true;
    history.back();
  }
  dockResize?.cancel();
  layer.classList.add('is-closing');
  layer.classList.remove('is-open');
  dockHideTimer=setTimeout(finishDockClose,dockMotion.matches?10:240);
}

function toggleDockHeight() {
  if (dockResize || !dockOpen) return;
  const sheet=document.querySelector('.dockSheet');
  const handle=sheet.querySelector('.dockHandle');
  const isExpanding=!dockExpanded;
  const oldTop=sheet.getBoundingClientRect().top;
  sheet.classList.toggle('is-expanded',isExpanding);
  const distance=Math.abs(oldTop-sheet.getBoundingClientRect().top);
  if (!isExpanding) sheet.classList.add('is-expanded');
  dockExpanded=isExpanding;
  handle.setAttribute('aria-expanded',String(dockExpanded));
  handle.setAttribute('aria-label',dockExpanded?'শিট ছোট করুন':'শিট বড় করুন');
  dockResize=sheet.animate(isExpanding ? [{transform:`translateY(${distance}px)`},{transform:'translateY(0)'}] : [{transform:'translateY(0)'},{transform:`translateY(${distance}px)`}],{
    duration:dockMotion.matches?10:320,easing:'cubic-bezier(.3,.8,.3,1)'
  });
  dockResize.onfinish=()=>{
    sheet.classList.toggle('is-expanded',dockExpanded);
    dockResize=null;
  };
}

window.addEventListener('popstate',()=>{
  dockHistoryPending=false;
  if (dockOpen && !history.state?.ilhamDock) closeDock({fromHistory:true});
  else if (!dockOpen && history.state?.ilhamDock) history.back();
});
dockMedia.addEventListener('change',event=>{if(!event.matches) closeDock();});

document.addEventListener('keydown',event=>{
  if(!dockOpen) return;
  if(event.key==='Escape'){
    event.preventDefault();
    closeDock();
  }
  if(event.key!=='Tab') return;
  const stops=[...document.querySelectorAll('#dock-layer button, #dock-layer a')].filter(el=>!el.closest('[hidden]'));
  const index=stops.indexOf(document.activeElement);
  if(index<0 || (event.shiftKey?index===0:index===stops.length-1)){
    event.preventDefault();
    stops[event.shiftKey?stops.length-1:0]?.focus();
  }
});

document.addEventListener('click',event=>{
  const trigger=event.target.closest('[data-dock-tab]');
  if(trigger && dockMedia.matches){
    event.preventDefault(); event.stopImmediatePropagation();
    const index=Number(trigger.dataset.dockTab);
    if (index===0) {
      if (dockClosing || dockHistoryPending) return;
      const onFeed=pageState()[0]==='home';
      dockActive=0;
      document.querySelector('.mobileDock [aria-current]')?.removeAttribute('aria-current');
      trigger.setAttribute('aria-current','page');
      if (dockOpen) closeDock(onFeed ? {} : {destination:trigger.hash});
      else if (!onFeed) location.hash=trigger.hash;
      if (onFeed) {
        if (dockClosing) dockScrollY=0;
        else window.scrollTo(0,0);
      }
    } else {
      openDock(index);
    }
    return;
  }
  if(!dockOpen) return;
  if(event.target.closest('[data-dock-close]')) { closeDock(); return; }
  if(event.target.closest('.dockHandle')) { toggleDockHeight(); return; }
  const chip=event.target.closest('[data-dock-chip]');
  if(chip){
    event.preventDefault(); event.stopImmediatePropagation();
    if(dockChip===Number(chip.dataset.dockChip))return;
    dockChip=Number(chip.dataset.dockChip);
    chip.parentElement.querySelectorAll('[data-dock-chip]').forEach(b=>b.setAttribute('aria-pressed',String(b===chip)));
    chip.setAttribute('aria-pressed','true');
    renderDockStories();
    return;
  }
  const link=event.target.closest('.dockStories a, .dockActions a');
  if(link){
    event.preventDefault();
    closeDock({destination:link.hash});
  }
},true);


const pub=document.querySelector('[class*="ResponsiveHome-module__"][class*="__page"]');if(!pub)throw Error('Original mobile page missing');pub.id='publication';const originalHeader=pub.querySelector('header'),logo=originalHeader.querySelector('img').cloneNode(true);const header=document.createElement('header');header.className='ilhamMobileHeader';header.innerHTML='<button class="menu" aria-label="মেনু"><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button><a href="https://ilhamnews.com/" aria-label="Ilham News"></a><div class="right"><button class="search" aria-label="অনুসন্ধান"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/></svg></button><button class="bell" aria-label="বিজ্ঞপ্তি"><svg viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg></button></div>';header.querySelector('a').append(logo);originalHeader.replaceWith(header);pub.querySelectorAll('[class*="MobileBottomBar-module__"]').forEach(e=>e.remove());header.querySelector('.menu').onclick=()=>openDock(1);header.querySelector('.search').onclick=()=>{const q=prompt('সংবাদ খুঁজুন');if(q)window.open('https://ilhamnews.com/?s='+encodeURIComponent(q),'_blank','noopener')};header.querySelector('.bell').onclick=()=>openDock(2);
const main=pub.querySelector('main'),originalNodes=[...main.childNodes];let carouselTimer;function initCarousel(){clearInterval(carouselTimer);const section=main.querySelector('[class*="__headlineSection"]');if(!section)return;const track=section.querySelector('[class*="__carouselTrack"]'),slides=[...track.children],dots=[...section.querySelectorAll('[class*="__carouselDots"] button')],left=section.querySelector('[class*="__carouselArrowLeft"]'),right=section.querySelector('[class*="__carouselArrowRight"]'),pause=section.querySelector('[class*="__carouselPlaybackButton"]');let active=0,playing=true;const activeClass=dots.find(d=>[...d.classList].some(c=>c.endsWith('__carouselDotActive')))?.classList[0]||'ResponsiveHome-module__szx9Aa__carouselDotActive';function mark(i){active=i;dots.forEach((d,j)=>{d.classList.toggle(activeClass,j===i);d.setAttribute('aria-current',String(j===i))});slides.forEach((s,j)=>{const f=s.querySelector('[class*="__carouselProgressFill"]');if(f)f.style.transform='scaleX('+(j===i?0.75:0)+')'});left.disabled=i===0;right.disabled=i===slides.length-1}function go(i,smooth=true){i=(i+slides.length)%slides.length;track.scrollTo({left:i*track.clientWidth,behavior:smooth&&!dockMotion.matches?'smooth':'instant'});mark(i)}left.onclick=()=>go(active-1);right.onclick=()=>go(active+1);dots.forEach((d,i)=>d.onclick=()=>go(i));pause.onclick=()=>{playing=!playing;pause.textContent=playing?'Ⅱ':'▶';pause.setAttribute('aria-label',playing?'স্বয়ংক্রিয় খবর বদলানো বন্ধ করুন':'স্বয়ংক্রিয় খবর বদলানো চালু করুন')};pause.textContent='Ⅱ';track.addEventListener('scroll',()=>{const i=Math.max(0,Math.min(slides.length-1,Math.round(track.scrollLeft/track.clientWidth)));if(i!==active)mark(i)},{passive:true});requestAnimationFrame(()=>go(0,false));carouselTimer=setInterval(()=>{if(playing&&!dockOpen&&!document.hidden&&!dockMotion.matches)go(active+1)},6000)}
function renderDemo(){const [page,param]=pageState();clearInterval(carouselTimer);if(page==='home'){main.replaceChildren(...originalNodes);initCarousel()}else{const items=page==='article'?wire.filter(n=>n.id===param):page==='latest'?wire:select(param);main.innerHTML='<div class="ilhamDemoResults"><h2>'+safe(page==='article'?'সংবাদ প্রিভিউ':page==='latest'?'সর্বশেষ':param)+'</h2>'+items.map(n=>'<a href="https://ilhamnews.com/" target="_blank" rel="noopener">'+safe(n.title)+'<br><small>নমুনা ডেটা</small></a>').join('')+'</div>'}dockActive=-1;pub.querySelector('#dock-layer')?.remove();pub.insertAdjacentHTML('beforeend',mobileDock(page,param))}
window.addEventListener('hashchange',()=>{if(dockOpen)closeDock({fromHistory:true});if(dockClosing)finishDockClose(false);renderDemo();window.scrollTo(0,0)});renderDemo();
})();