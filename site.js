'use strict';
const base=window.CONFERENCE;
const zh=new URLSearchParams(location.search).get('lang')==='zh';
const c=zh?{...base,...window.CONFERENCE_ZH,labels:{...base.labels,...window.CONFERENCE_ZH.labels},pageLabels:{...base.pageLabels,...window.CONFERENCE_ZH.pageLabels}}:base;
const tr=(en,cn)=>zh?cn:en;
document.documentElement.lang=zh?'zh-CN':'en';
const $=id=>document.getElementById(id);
function el(tag,attrs={},...children){const n=document.createElement(tag);for(const [k,v] of Object.entries(attrs))if(v!==undefined&&v!==null&&v!=='')n.setAttribute(k,v);for(const x of children.flat(Infinity))if(x!==null&&x!==undefined&&x!=='')n.append(x instanceof Node?x:document.createTextNode(String(x)));return n}
const p=(x,cls)=>x?el('p',{class:cls},x):null, arr=x=>Array.isArray(x)?x:x?[x]:[], txt=x=>arr(x).map(v=>p(v)), bullets=x=>arr(x).length?el('ul',{},arr(x).map(v=>el('li',{},v))):null;
function link(url,label,cls){if(!url||/^\s*(javascript|data):/i.test(url))return null;if(zh&&/^[a-z]+\.html(?:#.*)?$/.test(url))url=url.replace('.html','.html?lang=zh');return el('a',{href:url,class:cls},label)}
const links=x=>arr(x).length?el('div',{class:'linkrow'},arr(x).map(a=>a.placeholder&&!a.url?el('span',{class:'link-placeholder','aria-disabled':'true'},a.label):link(a.url,a.label||a.url))):null;
const groups={home:['about','announcements','dates','sponsors'],speakers:['speakers'],program:['programme','tutorials','orals','posters'],authors:['callForPapers','callForTutorials','submission','authorInstructions'],registration:['registration','travelSupport'],venue:['venue','travel'],organization:['organizers','committees','conduct'],resources:['resources','previous','gallery','faq']};
const names={about:'About',announcements:'News & Updates',dates:'Important Dates',sponsors:'Hosts & Sponsors',speakers:'Speakers',programme:'Programme',tutorials:'Tutorials & Workshops',orals:'Oral Presentations',posters:'Poster Sessions',callForPapers:'Call for Papers',callForTutorials:'Call for Tutorials',submission:'Submission',authorInstructions:'Author Information',registration:'Registration',travelSupport:'Student Travel Support',venue:'Venue',travel:'Travel & Accommodation',organizers:'Organizers',committees:'Committees',conduct:'Code of Conduct',resources:'Proceedings & Resources',previous:'Previous Conferences',gallery:'Gallery',faq:'FAQ'};
const pageNames={...(zh?{home:'首页',speakers:'报告嘉宾',program:'研讨会日程',authors:'参会邀请',registration:'注册',venue:'交通与会场',organization:'组织机构',resources:'研讨会资料'}:{home:'Home',speakers:'Speakers',program:'Programme',authors:'Authors',registration:'Registration',venue:'Travel & Venue',organization:'Organization',resources:'Resources'}),...c.pageLabels};
if(zh)Object.assign(names,{about:'研讨会介绍',announcements:'研讨会动态',dates:'重要日期',sponsors:'主办与赞助单位',speakers:'报告嘉宾',programme:'研讨会日程',tutorials:'专题研讨',orals:'口头报告',posters:'海报交流',callForPapers:'参会邀请',callForTutorials:'专题征集',submission:'投稿',authorInstructions:'作者指南',registration:'注册',travelSupport:'学生差旅资助',venue:'研讨会地点',travel:'交通与住宿',organizers:'研讨会举办单位',committees:'委员会',conduct:'行为规范',resources:'研讨会资料',previous:'往届研讨会',gallery:'照片',faq:'常见问题'});
const minimal=['about','announcements','dates','speakers','programme','organizers','registration','venue','sponsors'];
const enabled=id=>c.sections?.[id]??(c.preset==='conference'?true:minimal.includes(id));
const label=id=>c.labels?.[id]||names[id]||id;
const pageFor=id=>Object.keys(groups).find(k=>groups[k].includes(id))||'home';
const href=id=>(c.layout==='single'?'index.html':(pageFor(id)==='home'?'index.html':pageFor(id)+'.html'))+'#'+id;
const page=document.body.dataset.page||'home';
document.body.classList.add('page-'+page, zh?'lang-zh':'lang-en');
function empty(){return p(tr('TBD — To be announced.','待公布。'),'muted')}
function items(list,fn){return arr(list).length?arr(list).map(fn):empty()}
function table(headers,rows){return el('div',{class:'tablewrap'},el('table',{class:'schedule'},el('thead',{},el('tr',{},headers.map(h=>el('th',{scope:'col'},h)))),el('tbody',{},rows.map(r=>el('tr',{},r.map(v=>el('td',{},v)))))))}
function details(title,content,initiallyOpen=false){return content?el('details',initiallyOpen?{open:'open'}:{},el('summary',{},title),content):null}
function portrait(x){
 if(!x.photo)return el('div',{class:'avatar','aria-hidden':'true'},(x.name||'?').split(/\s+/).slice(0,2).map(v=>v[0]).join(''));
 const image=el('img',{class:'portrait',src:x.photo,alt:x.name,loading:'lazy'});
 return page==='organization'?el('div',{class:'portrait-frame','data-photo':x.photo},image):image;
}
function people(list){return arr(list).length?el('div',{class:'people'},list.map(x=>el('article',{class:'person'},portrait(x),p(x.role,'role'),el('h3',{},link(x.website,x.name)||x.name),p(x.affiliation,'muted'),p(x.title,'talk'),details(tr('Biography','个人简介'),x.bio?txt(x.bio):null,x.bioOpen===true),details(tr('Abstract','报告摘要'),x.abstract?txt(x.abstract):null),links(x.links)))):empty()}
function blocks(list){return items(list,x=>el('article',{class:'info-block'},el('h3',{},x.title),txt(x.text||x.description),bullets(x.items),links(x.links)))}
function call(x){return [txt(x?.description),p(x?.topicsIntro),bullets(x?.topics),links(x?.links)]}
function sessions(list){return items(list,x=>el('article',{class:'info-block'},el('h3',{},x.title),p([x.time,x.location,x.chair].filter(Boolean).join(' · '),'muted'),items(x.papers,y=>el('div',{class:'paper'},el('strong',{},[y.id,y.title].filter(Boolean).join(' · ')),p(y.authors),details(tr('Abstract','报告摘要'),y.abstract?txt(y.abstract):null),links(y.links))))) }
function legacyProgramme(){const wrapper=el('div',{}), types=[...new Set(arr(c.programme).flatMap(d=>arr(d.sessions).map(s=>s.type)).filter(Boolean))];const target=el('div',{});function draw(type){target.replaceChildren(...arr(items(c.programme,d=>{const list=arr(d.sessions).filter(s=>!type||s.type===type);return el('div',{class:'day'},el('h3',{},d.date),list.length?table(zh?['时间','环节','报告人','地点']:['Time','Session','Speaker','Location'],list.map(s=>[s.time,el('div',{},el('span',{class:'session-type'},s.type),el('strong',{},s.title),p(s.description),links(s.links)),s.speaker,s.location])):(type?p(tr('No matching sessions.','无匹配日程。'),'muted'):empty()))})));}wrapper.append(p(c.timezone,'muted'));if(c.programmeNote)wrapper.append(p(c.programmeNote));const pdf=link(c.programmePdf,tr('Download programme (PDF)','下载研讨会手册（PDF）'),'btn');if(pdf)wrapper.append(pdf);if(types.length){const select=el('select',{'aria-label':tr('Filter session type','筛选日程类型')},el('option',{value:''},tr('All session types','全部日程类型')),types.map(t=>el('option',{value:t},t)));select.addEventListener('change',()=>draw(select.value));wrapper.append(el('label',{class:'filter'},tr('Filter by session type ','按日程类型筛选 '),select));}wrapper.append(target);draw('');return wrapper}
function programme(){
 if(!arr(c.programme).some(d=>d.morning))return legacyProgramme();
 const common=(s)=>el('div',{},el('strong',{},s.title),p(s.description,'muted'));
 const person=(s)=>el('div',{},s.id?el('strong',{},s.id):null,p(s.speaker),p(s.affiliation,'muted'),p(s.talkTitle,'muted'));
 function scheduleTable(headers,rows){return el('div',{class:'tablewrap'},el('table',{class:'schedule'},el('thead',{},el('tr',{},headers.map(h=>el('th',{scope:'col'},h)))),el('tbody',{},rows.map(r=>el('tr',{},el('td',{},r.time),r.shared?el('td',{colspan:'2'},r.shared):r.cells.map(x=>el('td',{},x)))))));}
 const days=arr(c.programme).map(d=>{
 const morning=arr(d.morning).map(s=>s.speaker?{time:s.time,cells:[el('div',{},p(s.speaker),p(s.affiliation,'muted')),el('div',{},el('strong',{},s.title),p(s.talkTitle,'muted'))]}:{time:s.time,shared:common(s)});
 const trackDetails=d.tracks.map(t=>el('div',{},p(tr('Topic: ','主题：')+t.topic),p(tr('Room: ','会场：')+t.room),p(tr('Chair: ','主持：')+t.chair)));
 const afternoon=[{time:tr('Session details','分会信息'),cells:trackDetails},...arr(d.afternoon).map(s=>s.tracks?{time:s.time,cells:s.tracks.map(person)}:{time:s.time,shared:common(s)})];
 return el('div',{class:'day'},el('h3',{},d.date),el('h4',{},tr('Morning · Plenary Session','上午 · 全体会议')),p(tr('Plenary room: ','主会场：')+d.plenaryRoom+' · '+tr('Chair: ','主持人：')+d.plenaryChair,'muted'),scheduleTable([tr('Time','时间'),tr('Speaker & affiliation','报告人及单位'),tr('Talk / title','环节及题目')],morning),el('h4',{},tr('Afternoon · Parallel Sessions','下午 · 平行分会')),p(tr('Two concurrent sessions, each with six 30-minute talks.','两个分会场同时进行，每个分会场六位报告人，每位30分钟。'),'muted'),scheduleTable([tr('Time','时间'),...d.tracks.map(t=>t.title)],afternoon),p(tr('Plenary and joint activities take place in the plenary room; parallel talks take place in their respective rooms.','主旨报告与全体活动在主会场举行，分会报告在各自教室举行。'),'muted'));
 });
 return el('div',{},p(c.timezone,'muted'),p(c.programmeNote,'note'),link('assets/documents/GCW2027-tentative-programme.docx',tr('Download tentative programme (Word)','下载暂定日程（Word）'),'btn'),days);
}
function campusMap(){const v=c.venueDetails||{};if(!v.campusMap&&!v.campusMapRemote)return null;const caption=tr('HKUST(GZ) Campus Map','香港科技大学（广州）校园地图');const fallback=p(tr('The campus map is unavailable offline. Open the official map when connected, or run bash download-campus-map.sh to save a local copy.','离线地图尚未保存。联网时可打开官方地图，或运行 bash download-campus-map.sh 下载本地副本。'),'muted');fallback.hidden=true;const img=el('img',{class:'venue-photo',alt:caption});const full=el('a',{href:v.campusMap||v.campusMapRemote,target:'_blank',rel:'noopener'},img);let remote=false;img.addEventListener('error',()=>{if(!remote&&v.campusMapRemote&&navigator.onLine){remote=true;full.href=v.campusMapRemote;img.src=v.campusMapRemote;}else{full.hidden=true;fallback.hidden=false;}});img.src=v.campusMap||v.campusMapRemote;return el('article',{class:'info-block'},el('h3',{},caption),full,fallback,links([{label:tr('Open full-size official map','查看官方高清地图'),url:v.campusMapRemote},{label:tr('Official campus map and navigation guide','学校校园地图与导航指南'),url:v.campusMapSource}]),p(tr('Source: HKUST(GZ) student support. Exact GCW meeting rooms will be announced.','来源：香港科技大学（广州）学生服务官网。GCW 具体会场待公布。'),'muted'));}
const render={
 about:()=>[txt(c.about),arr(c.topics).length?el('h3',{},tr('Workshop Topics','研讨会主题')):null,p(c.topicsIntro),bullets(c.topics)],announcements:()=>items(c.announcements,a=>el('article',{class:'news'},p(a.date,'muted'),el('h3',{},a.title),p(a.text),links(a.links))),dates:()=>arr(c.dates).length?table(zh?['事项','日期','备注']:['Milestone','Date','Notes'],c.dates.map(d=>[d.label,el('div',{},d.previousDate?el('del',{},d.previousDate):null,' ',d.date),[d.status,d.note].filter(Boolean).join(' · ')])):empty(),
 speakers:()=>{const roles=[...new Set([...arr(c.speakerGroups),...arr(c.speakers).map(s=>s.role||label('speakers'))])];return roles.length?roles.map(r=>el('div',{},el('h3',{},r),people(c.speakers.filter(s=>(s.role||label('speakers'))===r)))):empty()},programme,tutorials:()=>items(c.tutorials,t=>el('article',{class:'info-block'},el('h3',{},t.title),p(t.organizers),p([t.time,t.location].filter(Boolean).join(' · '),'muted'),txt(t.description),arr(t.schedule).length?table(['Time','Topic'],t.schedule.map(s=>[s.time,s.title])):null,links(t.links))),orals:()=>sessions(c.orals),posters:()=>sessions(c.posters),
 callForPapers:()=>call(c.callForPapers),callForTutorials:()=>call(c.callForTutorials),submission:()=>[txt(c.submission?.description),bullets(c.submission?.instructions),links(c.submission?.links),p(c.submission?.contact)],authorInstructions:()=>blocks(c.authorInstructions),
 registration:()=>{const r=c.registration||{};return [txt(r.description),p(r.deadline?'Deadline: '+r.deadline:''),link(r.url,r.button||'Register now','btn'),r.fees?.columns?.length?table(r.fees.columns,r.fees.rows||[]):null,p(r.policy),links(r.links)]},travelSupport:()=>[txt(c.travelSupport?.description),bullets(c.travelSupport?.eligibility),p(c.travelSupport?.deadline),link(c.travelSupport?.url,'Apply','btn'),links(c.travelSupport?.links)],
 venue:()=>[p(c.venue),p(c.venueDetails?.address),p(c.venueDetails?.directions),campusMap(),c.venueDetails?.photo?el('img',{class:'venue-photo',src:c.venueDetails.photo,alt:'Conference venue'}):null,link(c.venueDetails?.mapUrl,tr('View map','查看地图')),arr(c.venueDetails?.locations).map(x=>el('article',{class:'info-block'},el('h3',{},x.name),p(x.address),p(x.description))),links(c.venueDetails?.links)],travel:()=>blocks(c.travel),organizers:()=>c.hostDetails?[p(c.hostDetails),arr(c.organizers).length?people(c.organizers):null]:people(c.organizers),committees:()=>items(c.committees,g=>el('div',{},el('h3',{},g.title),people(g.members))),conduct:()=>[txt(c.conduct?.description),p(c.conduct?.contact),link(c.conduct?.reportUrl,'Report a concern')],
 sponsors:()=>arr(c.sponsors).length?el('div',{class:'logos'},c.sponsors.map(s=>el('div',{},link(s.url,s.logo?el('img',{src:s.logo,alt:s.name}):s.name)|| (s.logo?el('img',{src:s.logo,alt:s.name}):s.name),p(s.level,'muted')))):empty(),resources:()=>blocks(c.resources),previous:()=>items(c.previous,x=>el('article',{class:'info-block'},el('h3',{},link(x.url,x.title)||x.title),p([x.year,x.location].filter(Boolean).join(' · ')),links(x.links))),gallery:()=>items(c.gallery,x=>el('figure',{},el('img',{class:'venue-photo',src:x.src,alt:x.alt||x.caption}),el('figcaption',{},x.caption))),faq:()=>items(c.faq,x=>details(x.question,txt(x.answer)))
};
function add(id){if(enabled(id)&&render[id])$('content').append(el('section',{id,class:'section'},el('h2',{},label(id)),render[id]()))}
document.title=(page==='home'?'':pageNames[page]+' | ')+c.title;for(const k of ['primary','accent'])if(c.theme?.[k])document.documentElement.style.setProperty('--'+k,c.theme[k]);
$('brand').replaceChildren(c.logo?el('img',{src:c.logo,alt:'Host logo'}):'',c.shortTitle||c.title);
$('brand').setAttribute('href','index.html'+(zh?'?lang=zh':''));
$('nav').append(link('index.html',pageNames.home));
for(const [key,ids] of Object.entries(groups)){const active=ids.filter(enabled);if(!active.length)continue;if(c.layout==='single'){for(const id of active)$('nav').append(link(href(id),label(id)));}else if(key!=='home'){$('nav').append(link(key+'.html',pageNames[key]));}}
const switchUrl=(page==='home'?'index.html':page+'.html')+(zh?'':'?lang=zh')+location.hash;
$('nav').append(el('a',{href:switchUrl,lang:zh?'en':'zh-CN',class:'lang-switch'},zh?'EN':'中文'));
$('menu').textContent=tr('Menu ☰','菜单 ☰');
 document.querySelector('.skip').textContent=tr('Skip to content','跳至正文');
 document.querySelector('noscript').textContent=tr('Please enable JavaScript to view conference details.','请启用 JavaScript 查看研讨会信息。');
if(c.theme?.heroImage){$('home').style.backgroundImage=`linear-gradient(90deg,rgba(10,29,45,.9),rgba(10,29,45,.55)),url(${JSON.stringify(c.theme.heroImage)})`;$('home').style.backgroundSize='cover';$('home').style.backgroundPosition=c.theme.heroPosition||'center'}
function homeTitle(){
 const word=tr('Control','控制'), idx=c.title.indexOf(word);
 if(idx<0)return el('h1',{},c.title);
 const before=c.title.slice(0,idx),after=c.title.slice(idx+word.length);
 return el('h1',{class:'flight-title','aria-label':c.title},
  el('span',{class:'title-prefix'},before),
  el('span',{class:'flight-word'},el('span',{class:'title-word-text'},word),el('img',{src:tr('assets/watermarks/title-control-en.png','assets/watermarks/title-control-zh.png'),alt:'','aria-hidden':'true'})),
  el('span',{class:'title-suffix'},after));
}
function drawFlightTrail(){
 const hero=$('home'),word=hero.querySelector('.flight-word img');if(!word)return;
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('class','flight-trail');svg.setAttribute('aria-hidden','true');
 const make=(tag,attrs)=>{const n=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));return n;};
 const defs=make('defs',{}),grad=make('linearGradient',{id:'flight-ink',x1:'0%',y1:'100%',x2:'100%',y2:'0%'});grad.append(make('stop',{offset:'0%','stop-color':'#347e8c','stop-opacity':'.9'}),make('stop',{offset:'48%','stop-color':'#76aeb4','stop-opacity':'.75'}),make('stop',{offset:'100%','stop-color':'#f7f9f5','stop-opacity':'.98'}));defs.append(grad);svg.append(defs);
 const halo=make('path',{fill:'none',stroke:'#f7faf7','stroke-width':'5','stroke-linecap':'round',opacity:'.76'}),path=make('path',{fill:'none',stroke:'url(#flight-ink)','stroke-width':'2.7','stroke-linecap':'round'});svg.append(halo,path);hero.prepend(svg);
 function update(){const b=hero.getBoundingClientRect(),r=word.getBoundingClientRect(),w=b.width,h=b.height,small=w<=850;
 if(!w||!h||!r.width)return;
 const sx=r.right-b.left-r.width*(zh?.018:.065),sy=r.top-b.top+r.height*(zh?.047:.30);
 // Artwork is scaled to exactly match the background plane position.
 const artH=small?Math.max(w/3,190):h,px=w*.703,py=artH*.135;
 const lift=zh?Math.max(12,r.height*.5):Math.max(9,r.height*.18);
 const d=small?`M ${sx} ${sy} C ${sx+15} ${sy-lift}, ${sx+25} ${sy-lift-10}, ${sx+42} ${sy-lift-16} S ${w*.95} ${artH*.70}, ${w*.91} ${artH*.36} C ${w*.88} ${artH*.10}, ${w*.79} ${artH*.09}, ${px} ${py}`:
 `M ${sx} ${sy} C ${sx+18} ${sy-lift}, ${sx+40} ${sy-lift-5}, ${sx+90} ${sy-lift-10} S ${w*.78} ${h*.24}, ${w*.88} ${h*.20} C ${w*.98} ${h*.15}, ${w*.94} ${h*.035}, ${w*.84} ${h*.055} S ${w*.75} ${h*.105}, ${px} ${py}`;
 svg.setAttribute('viewBox',`0 0 ${w} ${h}`);halo.setAttribute('d',d);path.setAttribute('d',d);
 }
 update();word.addEventListener('load',update);window.addEventListener('resize',update);if(document.fonts)document.fonts.ready.then(update);if(window.ResizeObserver)new ResizeObserver(update).observe(hero);
}
if(page==='home'){$('hero').replaceChildren(...el('div',{},el('div',{class:'eyebrow'},c.edition),homeTitle(),p(c.subtitle,'subtitle'),el('div',{class:'meta'},el('span',{},c.date),el('span',{},[c.venue,c.location].filter(Boolean).join(' · '))),p(c.host,'host'),enabled('programme')?link(href('programme'),tr('View programme','查看研讨会日程'),'btn'):null,enabled('callForPapers')?link(href('callForPapers'),tr('Call for participation','参会邀请'),'btn secondary'):null).childNodes);if(c.layout==='single'){for(const id of [...new Set([...arr(c.homeSections),...Object.values(groups).flat()])])add(id)}else{for(const id of [...new Set([...arr(c.homeSections),...groups.home])])add(id)}}else{$('home').classList.add('small-hero');$('hero').append(el('div',{class:'eyebrow'},c.shortTitle),el('h1',{},pageNames[page]));for(const id of groups[page]||[])add(id)}
if(page==='home')drawFlightTrail();
const footerWrap=el('div',{class:'footer-grid'},el('div',{class:'footer-text'},p(c.footer||c.title,'footer-title'),p(c.host),arr(c.footerRoles).length?el('div',{class:'footer-roles'},arr(c.footerRoles).map(x=>p(x,'footer-role'))):null,c.email?el('p',{},tr('Contact: ','联系：'),link('mailto:'+c.email,c.email)):null),c.footerLogo?el('div',{class:'footer-mark'},link(c.footerLogoUrl||'https://www.hkust-gz.edu.cn/',el('img',{src:c.footerLogo,alt:tr('HKUST(GZ) emblem','香港科技大学（广州）校徽'),class:'footer-logo'}))):null);$('footer').append(footerWrap);
$('menu').addEventListener('click',()=>{const open=$('nav').classList.toggle('open');$('menu').setAttribute('aria-expanded',String(open))});
