/* ===== SETTINGS: the only things you normally need to edit ===== */
const SETTINGS={
  SITE:'https://www.swartlandrelocations.co.za',   /* your main Webflow website */
  ABOUT_PATH:'/about', SERVICES_PATH:'/services',   /* where the About and Our Services menu items go on your Webflow site */
  QUOTE:'https://swartlandrelo-jpg.github.io/online-moving-quote/',
  WA:'27791182258',                                 /* WhatsApp number: digits only, with country code */
  FORM_ENDPOINT:''                                  /* paste your Formspree form URL here so the quote forms really send */
};
const QUOTE=SETTINGS.QUOTE, WA=SETTINGS.WA;
const BASE=document.documentElement.dataset.base||'';
const U=id=>BASE?`${BASE}${id}/`:`#${id}`;
const HOME=BASE?SETTINGS.SITE+'/':'#cape-town';
const abs=p=>new URL(p,location.href).href;
async function sendForm(data){
  if(!SETTINGS.FORM_ENDPOINT)return {preview:true};
  const r=await fetch(SETTINGS.FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)});
  return {ok:r.ok};
}
/* ===== LOCATION DATA (one entry per page). The same fields feed the Webflow CMS import file. Link a page with page-url#slug ===== */
const TRUCK=BASE+'assets/truck.jpg', BOXES=BASE+'assets/boxes.png';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const byId=Object.fromEntries(LOC.map(l=>[l.id,l]));
const ARW='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const ICO={home:'<path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',office:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2"/>',sofa:'<path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM6 18v2M18 18v2"/>',box:'<path d="M3 7.500 12 3l9 4.500v9L12 21l-9-4.500z"/><path d="M3 7.500 12 12l9-4.500M12 12v9"/>',store:'<path d="M3 10 12 3l9 7v10H3z"/><path d="M8 20v-6h8v6"/>',car:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18M7 19v-3M17 19v-3"/><circle cx="8" cy="13" r="1"/><circle cx="16" cy="13" r="1"/>',pin:'<path d="M12 21s-7-6.200-7-11a7 7 0 0 1 14 0c0 4.800-7 11-7 11z"/><circle cx="12" cy="10" r="2.500"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.500" cy="8.500" r="1.500"/>',phone:'<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',cal:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4M16 3v4M4 10h16M9 15l2 2 4-4"/>',lpin:'<path d="M12 21s-6-5.200-6-10a6 6 0 0 1 12 0c0 4.800-6 10-6 10z"/><path d="M9.500 11.800 12 9.600l2.500 2.200V14.500h-5z"/>',route:'<circle cx="5" cy="18" r="2"/><circle cx="19" cy="6" r="2"/><path d="M7 18h6a3.500 3.500 0 0 0 0-7h-2a3.500 3.500 0 0 1 0-7h6"/>',omove:'<rect x="3" y="3" width="11" height="18" rx="1.500"/><path d="M6.500 7h4M6.500 11h4M6.500 15h4M17 12h4M19 9.500l2.500 2.500-2.500 2.500"/>',pack:'<path d="M3 7.500 12 3l9 4.500v9L12 21l-9-4.500z"/><path d="M3 7.500 12 12l9-4.500M12 12v9M7.500 5.200l9 4.500"/>',vcar:'<path d="M4 17v-4.500L5.800 8A2 2 0 0 1 7.700 7h8.600a2 2 0 0 1 1.900 1L20 12.500V17M3 17h18M6 17v2M18 17v2"/><path d="M4 12.500h16"/><circle cx="7.500" cy="15" r=".6"/><circle cx="16.500" cy="15" r=".6"/>',wh:'<path d="M3 9.500 12 4l9 5.500V20H3z"/><path d="M7 20v-6h10v6M7 16h10M7 18h10"/>',refresh:'<path d="M20 11a8 8 0 0 0-14-4M4 5v4h4M4 13a8 8 0 0 0 14 4M20 19v-4h-4"/>',paw:'<circle cx="6" cy="11" r="1.8"/><circle cx="10" cy="6.500" r="1.8"/><circle cx="14" cy="6.500" r="1.8"/><circle cx="18" cy="11" r="1.8"/><path d="M12 12c-3 0-5 3-5 5 0 1.700 1.500 2.500 3 2 .7-.2 1.300-.5 2-.5s1.300.3 2 .5c1.500.5 3-.3 3-2 0-2-2-5-5-5z"/>',truck:'<path d="M2 6h12v10H2zM14 9h4l3 3v4h-7zM6 19a2 2 0 1 0 0-.01M17 19a2 2 0 1 0 0-.01"/>'};
const svgi=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${ICO[n]}</svg>`;
const tipIco=(s,k)=>{s=s.toLowerCase();return /storage|store/.test(s)?'wh':/car|vehicle/.test(s)?'car':/shared|dedicated|load/.test(s)?'truck':/fragile|mirror|art|glass|electronic|book|pack/.test(s)?'box':['pin','clock','box'][k]};
const ic=n=>`<span class="ico">${svgi(n)}</span>`;
const SPK='<svg class="spk" viewBox="-40 -40 80 80" aria-hidden="true" fill="none" stroke="#ffc531" stroke-width="9" stroke-linecap="round"><path d="M-6 -22 L-16 -38"/><path d="M8 -20 L13 -40"/><path d="M-20 -2 L-38 -8"/></svg>';
const ELL='<svg viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true"><path d="M196 36 C190 8 120 2 70 6 C24 10 2 28 6 48 C10 68 60 78 110 74 C160 70 192 56 192 34 C192 20 170 12 140 8" fill="none" stroke="#ffc531" stroke-width="6" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>';
const CURL='<svg class="arrow" viewBox="0 0 150 70" aria-hidden="true" fill="none" stroke="#ffc531" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 50 C30 22 60 12 90 22 C110 30 96 58 80 50 C62 40 80 14 112 12 L142 8 M124 0 L144 8 L130 24"/></svg>';
const CHEV='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
const SIZES=['1 bedroom or studio','2 bedrooms','3 bedrooms','4 bedrooms','5 or more bedrooms','Small office (1 to 5 desks)','Medium office (6 to 15 desks)','Large office (16+ desks)'];

function names(k){return LOC.filter(l=>l.kind===k)}
function menus(cur){
  const mk=k=>names(k).map(l=>`<a href="${U(l.id)}"${l.id===cur?' aria-current="true"':''}>${esc(l.name)}</a>`).join('');
  $('dl').innerHTML=mk('Local');$('dn').innerHTML=mk('National');$('ml').innerHTML=mk('Local');$('mn').innerHTML=mk('National');
  const ftl=k=>names(k).map(l=>`<a href="${U(l.id)}">${k==='Local'?'Movers in':'Movers to'} ${esc(l.name)}</a>`).join('');
  $('ftl').innerHTML=ftl('Local');$('ftn').innerHTML=ftl('National');
}
function closeMenus(){$('drop').hidden=true;$('routesBtn').setAttribute('aria-expanded','false');$('nav').classList.remove('open');$('burger').setAttribute('aria-expanded','false')}
$('routesBtn').addEventListener('click',e=>{e.stopPropagation();const o=$('drop').hidden;$('drop').hidden=!o;$('routesBtn').setAttribute('aria-expanded',String(o))});
$('burger').addEventListener('click',e=>{e.stopPropagation();const o=!$('nav').classList.contains('open');$('nav').classList.toggle('open',o);$('burger').setAttribute('aria-expanded',String(o))});
document.addEventListener('click',e=>{if(!e.target.closest('#drop'))closeMenus();
  const g=e.target.closest('[data-go]');if(g){e.preventDefault();if(g.dataset.opt)selOpt(g.dataset.opt);const t=document.getElementById(g.dataset.go);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})}
  const tb=e.target.closest('.tab');if(tb)selOpt(tb.dataset.opt);
  const a=e.target.closest('.area');if(a){const f=document.getElementById('q_from');if(f){f.value=a.dataset.area;document.getElementById('quote').scrollIntoView({behavior:'smooth',block:'center'});setTimeout(()=>{const n=document.getElementById('q_name');n&&n.focus({preventScroll:true})},500)}}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenus()});
document.addEventListener('focusin',e=>{if(e.target.matches&&e.target.matches('input,select,textarea'))document.body.classList.add('kb')});document.addEventListener('focusout',()=>document.body.classList.remove('kb'));

function initSlider(id){const tr=document.getElementById(id);if(!tr)return;const w=tr.parentElement,p=w.querySelector('.slp'),nx=w.querySelector('.sln'),x=w.querySelector('.slx'),c=w.querySelector('.slc');
  const step=()=>{const s=tr.children[0];return s?s.getBoundingClientRect().width+(parseFloat(getComputedStyle(tr).columnGap)||0):300};
  const upd=()=>{const max=tr.scrollWidth-tr.clientWidth;c.hidden=max<=4;p.disabled=tr.scrollLeft<=4;nx.disabled=tr.scrollLeft>=max-4;x.textContent=Math.min(tr.children.length,Math.round(tr.scrollLeft/step())+1)+' of '+tr.children.length};
  p.onclick=()=>tr.scrollBy({left:-step(),behavior:'smooth'});nx.onclick=()=>tr.scrollBy({left:step(),behavior:'smooth'});
  tr.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();nx.click()}if(e.key==='ArrowLeft'){e.preventDefault();p.click()}});
  addEventListener('resize',upd);upd();
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){let hold=0,hov=false,vis=false;
    if(window.IntersectionObserver)new IntersectionObserver(es=>{vis=es[0].isIntersecting},{threshold:.3}).observe(tr);else vis=true;
    ['pointerdown','touchstart','focusin','wheel'].forEach(ev=>w.addEventListener(ev,()=>{hold=Date.now()+10000},{passive:true}));
    w.addEventListener('mouseenter',()=>{hov=true});w.addEventListener('mouseleave',()=>{hov=false});
    setInterval(()=>{if(hov||!vis||document.hidden||c.hidden||Date.now()<hold)return;const max=tr.scrollWidth-tr.clientWidth;if(tr.scrollLeft>=max-4)tr.scrollTo({left:0,behavior:'smooth'});else nx.click()},4500)}}

function fields(prefix,l){
  const nat=l.kind==='National';
  return {from:nat?'':'',to:''};
}
function hidden(l){
  let q;try{q=new URLSearchParams(location.search)}catch(e){q=new URLSearchParams('')}
  const keys=['gclid','utm_source','utm_medium','utm_campaign','utm_term','utm_content'];
  return `<input type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px"><input type="hidden" name="page" value="${esc(l.id)}"><input type="hidden" name="page_title" value="${esc(l.seo)}">`+keys.map(k=>`<input type="hidden" name="${k}" value="${esc(q.get(k)||'')}">`).join('');
}
let CARRAF=0;const SLIDE_MS=3000; /* wait between slides, in milliseconds */
const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.300 6.900.8-5.100 4.700 1.400 6.800L12 17.200 5.900 20.600l1.400-6.800L2.200 9.100l6.900-.8z"/></svg>';
const REVL=[{q:'Packing and loading were so careful that not a single glass broke. The team was on time, friendly and tidy.',n:'Lize van der Merwe',r:'Durbanville'},{q:'We relocated our office over a weekend and opened on Monday as normal. Clear communication from quote to last desk.',n:'Sipho Khumalo',r:'Bellville'},{q:'Our estate has strict moving rules and Swartland sorted it all beforehand. The calmest, safest move we have had.',n:'Michael Jacobs',r:'Somerset West'}];
const REVN=[{q:'Moving to Johannesburg felt daunting, but we always knew where our furniture was. It arrived in perfect condition.',n:'Thandi Mokoena',r:'Sandton, Johannesburg'},{q:'They moved our bakkie and our furniture together, and everything arrived safe and on schedule. Highly recommended.',n:'Pieter Steyn',r:'Gqeberha'},{q:'Honest advice on shared versus dedicated load saved us a lot of stress. Everything arrived exactly as it left.',n:'Anri Botha',r:'Umhlanga, Durban'}];
const OPT=[
 {id:'shared',tab:'Shared load',tag:'Most cost effective',h:'Shared load',p:'Your furniture travels on a scheduled route alongside other clients\u2019 goods. It is the more cost effective option, and the trade-off is a slower delivery than a dedicated truck.',pts:[['More cost effective','You share the truck, so you share the cost.'],['Slower delivery','Your goods travel on a scheduled route with other loads.'],['Best for smaller moves','Ideal for flats, smaller homes and part-loads with flexible dates.']]},
 {id:'dedicated',tab:'Dedicated load',tag:'Fastest option',h:'Dedicated load',p:'A truck loaded with your goods only, from collection to delivery. It is faster than a shared load because there are no other stops, and it is planned around your dates.',pts:[['Faster delivery','No other clients\u2019 goods to collect or drop off along the way.'],['Only your goods','Your furniture is not shared with anyone else.'],['Best for larger moves','Suited to larger homes, offices and commercial relocations.']]}];
const VEH={p:'Your vehicle is collected, secured and delivered with the same care as your furniture. Choose the option that suits you.',chips:['Cars','Bakkies','Motorbikes','Caravans','Trailers','And more'],dn:'Vehicles may be self-dropped or self-collected at our depots in the major provinces.',depots:['Cape Town (Bellville South)','Durban (Umbogintwini)','Johannesburg (Kaalfontein)','Gqeberha (Port Elizabeth)'],pts:[['Door to door','Collected from your address and delivered to your new one.'],['Depot to depot','Self-drop your vehicle at one of our depots and self-collect it from another at your destination.'],['Dealership to dealership','Moved between dealerships when you are buying or selling.']]};
function selOpt(id){
  const o=OPT.find(x=>x.id===id)||OPT[0],p=$('optpanel');if(!p)return;
  document.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.opt===o.id)));
  p.innerHTML=`<div><span class="ptag">${o.tag}</span><h3>${o.h}</h3><p>${o.p}</p>${o.chips?`<div class="chips">${o.chips.map(c=>`<span>${c}</span>`).join('')}</div>`:''}${o.depots?`<div class="dep"><b>Depot locations</b><small>Vehicles may be self-dropped or self-collected at our depots in the major provinces.</small><div class="chips">${o.depots.map(c=>`<span>${c}</span>`).join('')}</div></div>`:''}<a class="btn dk" href="${QUOTE}">Get a quote ${ARW.replace('<svg','<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"')}</a></div><ul class="pts">${o.pts.map(x=>`<li><div><b>${x[0]}</b>${x[1]}</div></li>`).join('')}</ul>`;
}
function render(){
  const l=byId[document.documentElement.dataset.page||(location.hash||'').slice(1)]||byId['cape-town'];
  const nat=l.kind==='National', n=esc(l.name);
  document.title=l.seo;
  let ld=document.getElementById('ldjson');if(!ld){ld=document.createElement('script');ld.type='application/ld+json';ld.id='ldjson';document.head.appendChild(ld)}const tok={'{{HOME}}':SETTINGS.SITE+'/','{{HUB}}':BASE?abs(BASE):SETTINGS.SITE+'/locations','{{PAGE}}':BASE?abs(BASE+l.id+'/'):SETTINGS.SITE+'/locations/'+l.id};
  ld.textContent=l.ldt.replace(/\{\{(HOME|HUB|PAGE)\}\}/g,m=>tok[m]);
  if(BASE){let c=document.querySelector('link[rel=canonical]');if(!c){c=document.createElement('link');c.rel='canonical';document.head.appendChild(c)}c.href=abs(BASE+l.id+'/')}
  menus(l.id);
  document.querySelectorAll('[data-quote]').forEach(x=>x.href=QUOTE);
  $('logoLink').href=HOME;
  if(BASE)document.querySelectorAll('[data-nav]').forEach(a=>{a.href=SETTINGS.SITE+({home:'/',about:SETTINGS.ABOUT_PATH,services:SETTINGS.SERVICES_PATH}[a.dataset.nav])});
  {const _w='https://wa.me/'+WA+'?text='+encodeURIComponent(`Hi Swartland Relocations, I would like a quote for a move ${nat?'to or from':'in'} ${l.name}.`);$('wa').href=_w;$('mwa').href=_w}
  const long=l.name.length>13;
  const keyw=long?`<span class="sq">${n}</span>`:`<span class="ell">${n}${ELL}</span>`;
  const h1=`Furniture Removals ${nat?'to and from':'in'} ${keyw}${SPK}`;
  const A=ARW.replace('<svg','<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"');
  const lede=nat?`Moving between the Western Cape and ${n}? Your furniture is wrapped, secured and looked after from collection to delivery, and we keep you updated all the way.`:`Your belongings, handled with care from the first box to the last. We plan every detail so your things arrive safe and you can simply settle in.`;
  const checks=nat?['Shared or dedicated load furniture removals','Vehicle transport for cars, bakkies, bikes and caravans','Packing, unpacking and storage available']:['Homes, flats, offices and businesses','Packing, unpacking and storage available','Upload your inventory online, or send our manual form'];
  const floatT=nat?'Homes, offices and vehicles':'Homes, offices and businesses';
  const floatP=nat?'Wrapped, secured and looked after all the way.':'Packed, protected and delivered on the day you choose.';
  const qbar=`<form class="qbar" id="quote" data-form="quick" aria-labelledby="qh">
     <h2 id="qh">Get your ${n} moving quote</h2>
     <div><label class="f" for="q_name">Your name</label><input id="q_name" name="name" required autocomplete="name"></div>
     <div><label class="f" for="q_phone">Phone number</label><input id="q_phone" name="phone" type="tel" required autocomplete="tel" inputmode="tel"></div>
     <div><label class="f" for="q_from">Moving from</label><input id="q_from" name="from" required placeholder="Suburb or town"></div>
     <div><label class="f" for="q_to">Moving to</label><input id="q_to" name="to" required placeholder="${nat?'Your new town':'Suburb or town'}"></div>
     <div><label class="f" for="q_date">Preferred date</label><input id="q_date" name="date" type="date"></div>
     <button class="btn" type="submit">Get my quote</button>
     ${hidden(l)}<div class="status" role="status" hidden style="grid-column:1/-1"></div></form>`;
  const extra=esc(l.extra);
  const tiles=nat?[['Your belongings','Wrapped, padded and secured'],['Furniture removals','Shared or dedicated load'],['Vehicle transport','Door to door, depot to depot or dealership']]:[['We relocate','Homes, flats, offices and businesses'],['Packing','Full or partial, your choice'],['Storage','For when your dates do not line up']];
  const nearby=nat?names('Local'):names('National');
  const rt=nearby.map(x=>`<a href="${U(x.id)}"><div><small>${nat?'Movers in':'Movers to'}</small><b>${esc(x.name)}</b></div><i class="ar">${ARW}</i></a>`).join('');
  const SV=[
   ['lpin','Local Moves','Moving across town or within the Western Cape? Your furniture is wrapped, protected and carried in with care, then set down where you want it.','#12294d',['Homes, flats and townhouses','Furniture wrapped and padded','Placed where you want it','Packing and storage on request']],
   ['route','National Moves','Moving provinces? Choose a shared load to save or a dedicated load to arrive sooner, and your belongings are looked after from door to door.','#76b5ff',['Shared load: more cost effective','Dedicated load: faster delivery','Collection and delivery dates confirmed','Updates along the way']],
   ['omove','Office Relocations','Moving your business? Desks, files, equipment and stock are packed, protected and moved to a plan that keeps your downtime short.','#ffc531',['Planned around your trading hours','Desks, files and IT equipment protected','A clear plan before the day','Packing and storage on request']],
   ['pack','Packing Services','Let us pack for you. Furniture, glassware, ornaments and valuables are wrapped and boxed so that they arrive safe and in one piece.','#12294d',['Full or partial packing','Glassware and fragile items','Unpacking available','Or pack yourself and we load the boxes']],
   ['paw','Pet Transport','Your pets are part of the family. We help them travel safely and comfortably to your new home, so that everyone arrives together.','#0a84ff',['Safe, comfortable transport','Planned alongside your move','Tailored to your pet\u2019s needs','Quoted with the rest of your move']],
   ['wh','Storage Solutions','Moving out before your new home is ready? Your belongings are stored safely and delivered to you on the day that suits you best.','#ffc531',['Bridges gaps in your dates','Belongings kept safe until delivery','Delivered when you are ready','Added to the same quote']]];
  const facts=nat?['What you are moving, by volume or number of rooms','Shared or dedicated load','Access at both ends: stairs, lifts and parking','Extras such as packing, storage and vehicle transport','Your collection and delivery dates']:['What you are moving, by volume or number of rooms','Whether it is a home, an office or a business','Access at both addresses: stairs, lifts and parking','Packing, unpacking and storage','Your moving date: month-end and weekends are busiest'];
  const proc3=nat?'Your belongings are wrapped, loaded and delivered with care, and we keep you updated along the way.':'Your belongings are wrapped, loaded and delivered with care, so you can focus on settling in.';
  $('page').innerHTML=`
  <section class="hero"><div class="in hin">
    <div>
      <div class="eyebrow">${esc(l.eyebrow)}</div>
      <h1>${h1}</h1>
      <p class="lede">${lede}</p>
      <div class="cta"><a class="btn" href="${QUOTE}">Get a quote ${A}</a><a class="btn line" href="tel:0220010989">022 001 0989</a></div>
    </div>
    <div class="pic"><img src="${TRUCK}" alt="Swartland Relocations yellow moving truck on a road in the Western Cape"></div>
  </div>
  <div class="in" style="padding-bottom:0">${qbar}</div></section>

  <section class="sec" style="padding-top:150px"><div class="in">
    <div class="hd"><div class="eyebrow">${nat?'Moving to or from':'Moving in'} ${n}</div><h2>${nat?'Long-distance relocations to and from':'Home, office and business relocations in'} ${n}</h2></div>
    <div class="cols"><p>${esc(l.intro[0])}</p><p>${esc(l.intro[1])}</p><p>${extra}</p></div>
    <div class="tiles">${tiles.map(x=>`<div><span>${x[0]}</span><b>${x[1]}</b></div>`).join('')}</div>
  </div></section>

  <section class="sec tint" style="overflow:hidden"><div class="in">
    <div class="top"><div class="hd"><div class="eyebrow">How it works</div><h2>Our <span class="ell">process${ELL}</span></h2><p>Your relocation, simplified into three clear steps.</p></div><a class="btn dk" href="${QUOTE}">Start your quote ${A}</a></div>
    <div class="proc">
      <div class="pc"><span class="ci" style="background:#12294d;margin:0 auto 22px;width:70px;height:70px"><svg viewBox="0 0 24 24" style="stroke:#fff">${ICO.calc}</svg></span><h3>1. Get Quote</h3><p>Complete your inventory online, or send our manual form, and receive a clear moving quote.</p></div>
      <div class="pc"><span class="ci" style="background:#76b5ff;margin:0 auto 22px;width:70px;height:70px"><svg viewBox="0 0 24 24" style="stroke:#fff">${ICO.cal}</svg></span><h3>2. Confirm Booking</h3><p>Choose your date${nat?' and load option':''}, and we confirm every detail of your relocation.</p></div>
      <div class="pc"><span class="ci" style="background:#ffc531;margin:0 auto 22px;width:70px;height:70px"><svg viewBox="0 0 24 24" style="stroke:#fff">${ICO.truck}</svg></span><h3>3. Moving Day</h3><p>${proc3}</p></div>
    </div>
  </div></section>

  <section class="ben"><div class="in"><div class="bpanel">
    <div class="eyebrow">Experience the difference</div><h2>Our Benefits</h2>
    <div class="bgrid">
      <div class="bi"><span class="ci" style="background:#ffc531">${svgi('pack')}</span><div><h3>Careful Handling</h3><p>Every item is wrapped, padded and secured, and your move is covered by R100 000 goods in transit insurance.</p></div></div>
      <div class="bi"><span class="ci" style="background:#76b5ff">${svgi('clock')}</span><div><h3>Full-Service Relocations</h3><p>From packing and storage to vehicle and pet transport, everything for your relocation, in one place.</p></div></div>
      <div class="bi"><span class="ci" style="background:#76b5ff">${svgi('phone')}</span><div><h3>Personal Support</h3><p>A dedicated contact from first enquiry to final delivery, so you always know where your move stands.</p></div></div>
    </div>
  </div></div></section>

  <section class="sec tint"><div class="in">
    <div class="hd center"><div class="eyebrow">Client reviews</div><h2>What our <span class="ell">clients${ELL}</span> say</h2></div>
    <div class="slw"><div class="slt rvt" id="rvt" tabindex="0" role="group" aria-label="Client reviews">${(nat?REVN:REVL).map(r=>`<figure class="rev"><div class="stars">${STAR.repeat(5)}</div><blockquote>${esc(r.q)}</blockquote><figcaption><b>${esc(r.n)}</b><span>${esc(r.r)}</span></figcaption></figure>`).join('')}</div>
      <div class="slc"><button type="button" class="slb slp" aria-label="Previous reviews">&#8249;</button><span class="slx" aria-live="polite"></span><button type="button" class="slb sln" aria-label="Next reviews">&#8250;</button></div></div>
  </div></section>

  <section class="reveal" id="services"><div class="in">
    <div class="rvh rvl"><div class="eyebrow">Everything your move needs</div><h2>Our <span class="ell">services${ELL}</span></h2><p>You have seen how we look after your belongings. Here is everything we can do for your move.</p></div>
    <div class="rg">${SV.map((s,k)=>`<article class="rc rvl" style="--d:${(k%2)*.12}s"><div class="rtop"><span class="ci" style="background:${s[3]}">${svgi(s[0])}</span><span class="rn">0${k+1}</span></div><h3>${s[1]}</h3><p>${s[2]}</p><ul>${s[4].map(x=>`<li>${x}</li>`).join('')}</ul><a class="more" href="${SETTINGS.SITE+SETTINGS.SERVICES_PATH}">Learn more ${CHEV}</a></article>`).join('')}</div>
    <div class="rvl" style="text-align:center;margin-top:48px"><a class="btn" href="${QUOTE}">Request your quote ${ARW.replace('<svg','<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"')}</a></div>
  </div></section>

  <section class="sec tint" id="vehicle"><div class="in">
    <div class="hd center"><div class="eyebrow">Vehicle transport</div><h2>Your vehicle, <span class="ell">looked after${ELL}</span> too</h2><p>Send your car, bakkie, bike or caravan with the rest of your relocation.</p></div>
    <div class="panel vpanel"><div><span class="ptag">Long-distance routes</span><p class="vlead">${VEH.p}</p><div class="chips">${VEH.chips.map(c=>`<span>${c}</span>`).join('')}</div><div class="dep"><b>Depot locations</b><small>${VEH.dn}</small><div class="chips">${VEH.depots.map(c=>`<span>${c}</span>`).join('')}</div></div><a class="btn dk" href="${QUOTE}">Get a quote ${ARW.replace('<svg','<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"')}</a></div>
    <ul class="pts">${VEH.pts.map(p=>`<li><div><b>${p[0]}</b>${p[1]}</div></li>`).join('')}</ul></div>
  </div></section>

  <section class="sec"><div class="in">
    <div class="hd"><div class="eyebrow">Areas we cover</div><h2>Movers in ${nat?n+' suburbs and towns':n+' and nearby areas'}</h2><p>Choose your area and we start your quote from there.</p></div>
    <div class="areas">${l.areaNotes.map(a=>`<button type="button" class="area" data-area="${esc(a[0])}"><div><b>${esc(a[0])}</b><span>${esc(a[1])}</span></div><i>${ARW}</i></button>`).join('')}</div>
    <p class="note">Is your area not listed? Call 022 001 0989 and we will confirm it.</p>
  </div></section>

  <section class="sec tint"><div class="in">
    <div class="pcard pwide"><div><div class="eyebrow">Your price</div><h2>What affects the cost of a move ${nat?'to or from':'in'} ${n}?</h2></div>
      <ul class="facts">${facts.map(f=>`<li>${f}</li>`).join('')}</ul></div>
    <div class="divd" aria-hidden="true"></div>
  </div></section>

  <section class="sec"><div class="in"><div class="tp">
    <div class="tpl">
      <div class="eyebrow">Planning your move</div>
      <h2>Three tips for your ${n} relocation</h2>
      <p class="tlead">${l.kind==='National'?'A long-distance move runs best when the details are settled early. These are the points that matter most on this route.':'A little local detail makes moving day easier. These are the three things that help most in '+n+'.'}</p>
      <div class="chk"><h3>Have these ready</h3>
        <ul><li>Your inventory, uploaded online or on our manual form</li><li>Both addresses, with stairs, lifts and parking</li><li>Your preferred dates</li></ul>
        <a class="btn" href="${QUOTE}" target="_blank" rel="noopener">Get my quote ${A}</a></div>
    </div>
    <ol class="tpr">${l.tips.map((t,k)=>`<li>${ic(tipIco(t[0],k))}<div><h3>${esc(t[0])}</h3><p>${esc(t[1])}</p></div></li>`).join('')}</ol>
  </div></div></section>

  <section class="bandwrap" style="padding-block:80px 0"><div class="in"><div class="band"><div class="bt"><div class="eyebrow">Ready when you are</div><h2>Start your relocation${SPK}</h2><p>Complete your inventory online and receive your quote in minutes. Book online and enjoy 6% off your move.</p><div class="cta"><a class="btn" href="${QUOTE}" target="_blank" rel="noopener">Calculate my move ${A}</a><a class="btn line" href="tel:0220010989">Speak to a consultant</a></div></div><img src="${BOXES}" alt="" aria-hidden="true"></div></div></section>

  <section class="sec tint" id="contact"><div class="in cf">
    <div class="cfcard">
      <div class="cfh"><h2 id="cfh">Send us your move details</h2><p>It takes about a minute. A consultant phones you to confirm the details.</p></div>
      <form id="cform" data-form="contact" aria-labelledby="cfh" class="cfg">
        <div class="w fgt">About you</div>
        <div><label class="f" for="c_name">Your name</label><input id="c_name" name="name" required autocomplete="name"></div>
        <div><label class="f" for="c_phone">Phone number</label><input id="c_phone" name="phone" type="tel" required autocomplete="tel" inputmode="tel"></div>
        <div class="w"><label class="f" for="c_email">Email address</label><input id="c_email" name="email" type="email" required autocomplete="email"></div>
        <div class="w fgt">About your move</div>
        <div class="w"><label class="f" for="c_type">Move type</label><select id="c_type" name="move_type" required><option value="" selected disabled>Choose your move type</option>${(nat?['Home or flat move','Office or business relocation','Vehicle transport','Packing and unpacking','Storage','Pet transport','Other']:['Home or flat move','Office or business relocation','Packing and unpacking only','Storage','Pet transport','Other']).map(o=>`<option>${o}</option>`).join('')}</select></div>
        <div><label class="f" for="c_from">Moving from</label><input id="c_from" name="from" placeholder="Suburb or town"></div>
        <div><label class="f" for="c_to">Moving to</label><input id="c_to" name="to" placeholder="${nat?'Your new town':'Suburb or town'}"></div>
        <div class="w"><label class="f" for="c_date">Preferred moving date</label><input id="c_date" name="date" type="date"></div>
        <div class="w"><label class="f" for="c_msg">Anything we should know? (optional)</label><textarea id="c_msg" name="message" rows="3" placeholder="Access, stairs, large or fragile items"></textarea></div>
        ${hidden(l)}
        <div class="w"><button class="btn cfb" type="submit">Send my enquiry ${A}</button><div class="status" role="status" hidden></div><p class="cfn">By sending this form you accept our <a href="https://swartlandrelo-jpg.github.io/online-moving-quote/privacy.html" target="_blank" rel="noopener">privacy policy</a>.</p></div>
      </form>
    </div>
    <aside class="cfr" aria-label="What happens next">
      <div class="eyebrow">After you send your details</div>
      <h2>What happens next</h2>
      <ol class="stp">
        <li><em>1</em><div><small>Step 1</small><b>You send your details</b><span>Fill in the form, or submit your inventory online.</span></div></li>
        <li><em>2</em><div><small>Step 2</small><b>Your consultant phones you</b><span>We confirm what you are moving and the access at both addresses.</span></div></li>
        <li><em>3</em><div><small>Step 3</small><b>You receive one clear quote</b><span>One formal quote, with 6% off when you submit your inventory online.</span></div></li>
      </ol>
    </aside>
  </div></section>

  <section class="sec" id="faq"><div class="in faqg">
    <div class="faql"><div class="eyebrow">FAQs</div><h2>Frequently asked questions</h2><p>Answers to common questions about moving ${nat?'to and from':'in'} ${n}.</p><a class="btn dk" href="${QUOTE}">Get a quote ${A}</a></div>
    <div class="faqs">${l.faq.map((x,k)=>`<details${k===0?' open':''}><summary><span>${esc(x[0])}</span><i></i></summary><p>${esc(x[1])}</p></details>`).join('')}</div>
  </div></section>

  <section class="sec tint" id="routes"><div class="in">
    <div class="hd"><div class="eyebrow">Our routes</div><h2>${nat?'Moving within the Western Cape?':'Moving further than '+n+'?'}</h2><p>${nat?'We also run local relocations across the Western Cape.':'We run long-distance relocations from '+n+' to cities across South Africa.'}</p></div>
    <div class="rt">${rt}</div>
  </div></section>`;
    selOpt('shared');
  const fixWrap=()=>document.querySelectorAll('#page p,#page li,#page blockquote').forEach(el=>{el.style.maxWidth='';el.style.textWrap='';if(el.tagName==='LI'&&el.children.length)return;const cs=getComputedStyle(el),lh=parseFloat(cs.lineHeight)||24;let h=el.getBoundingClientRect().height;if(h<=lh*6.5||cs.display==='none')return;const W=el.getBoundingClientRect().width,n=Math.round(h/lh);let lo=W*.55,hi=W;for(let i=0;i<9;i++){const m=(lo+hi)/2;el.style.maxWidth=m+'px';if(Math.round(el.getBoundingClientRect().height/lh)>n)lo=m;else hi=m}el.style.maxWidth=Math.ceil(hi)+1+'px'});
  fixWrap();addEventListener('resize',()=>{clearTimeout(window.__fw);window.__fw=setTimeout(fixWrap,150)});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fixWrap);
  initSlider('rvt');if(window.ResizeObserver){const _t=document.getElementById('rvt');if(_t)new ResizeObserver(()=>_t.dispatchEvent(new Event('scroll'))).observe(_t)}
  document.documentElement.classList.remove('anim');
  const rv=[...document.querySelectorAll('.rvl')];
  if(rv.length&&'IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('anim');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});rv.forEach(x=>io.observe(x))}
  document.querySelectorAll('#page form[data-form]').forEach(f=>f.addEventListener('submit',async e=>{
    e.preventDefault();const s=f.querySelector('.status'),d=Object.fromEntries(new FormData(f));if(d._gotcha)return;
    s.hidden=false;s.textContent='Taking you to your online quote...';
    if(f.dataset.form==='quick'){try{await sendForm({...d,_subject:`New quote request: ${l.name}`})}catch(_){}const q=new URLSearchParams({name:d.name||'',phone:d.phone||'',from:d.from||'',to:d.to||'',date:d.date||'',page:l.name});location.href=QUOTE+(QUOTE.includes('?')?'&':'?')+q.toString();return}
    s.textContent='Sending...';
    try{const r=await sendForm({...d,_subject:`New quote request: ${l.name}`});
      if(r.preview&&f.dataset.form==='contact'){const body=['Name: '+d.name,'Phone: '+d.phone,'Email: '+d.email,'Move type: '+d.move_type,'Moving from: '+(d.from||''),'Moving to: '+(d.to||''),'Preferred date: '+(d.date||''),'Page: '+l.name,'','Notes: '+(d.message||'')].join('\n');
        s.textContent='Thank you'+(d.name?', '+d.name:'')+'. Your email app is opening with your details ready to send. If it does not open, call 022 001 0989 or WhatsApp 079 118 2258.';
        location.href='mailto:info@swartlandrelocations.co.za?subject='+encodeURIComponent('Move enquiry: '+d.move_type+' ('+l.name+')')+'&body='+encodeURIComponent(body)}
      else if(r.preview)s.textContent=`Design preview only${d.name?', '+d.name:''}: nothing was sent. Add your Formspree link in the settings and this form sends the request to your inbox.`;
      else if(r.ok){s.textContent=`Thank you${d.name?', '+d.name:''}. We have your request and will be in touch shortly.`;f.reset()}
      else throw 0}catch(_){s.textContent='Sorry, that did not send. Please call 022 001 0989 or WhatsApp us.'}}));
}
$('nlform').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,s=$('nlstatus'),d=Object.fromEntries(new FormData(f));if(d._gotcha)return;s.hidden=false;s.textContent='Sending...';
  try{const r=await sendForm({email:d.email,type:'Newsletter signup',_subject:'New newsletter signup'});
    if(r.preview)s.textContent='Design preview only: nothing was sent. Add your Formspree link in the settings and this form works.';
    else if(r.ok){s.textContent='Thank you. You are subscribed.';f.reset()}else throw 0}catch(_){s.textContent='Sorry, that did not send. Please try again.'}});
if(!BASE)window.addEventListener('hashchange',()=>{closeMenus();render();window.scrollTo(0,0)});
render();
