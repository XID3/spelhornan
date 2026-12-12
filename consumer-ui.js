// Consumer comparison only. Source snapshot preserved without modifying verification statuses.
const review75=consumerReview75;
const tr75=(sv,en)=>lang==='sv'?sv:en;
const esc75=(s)=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const alias75={'gogo-casino':'gogo','golden-bull':'goldenbull','happy-casino':'happy','jalla-casino':'jalla','svenska-spel':'svenska','yoyo-casino':'yoyo','lyllo-casino':'lyllo','vera-john':'verajohn'};
const cats75=['casino','live_casino','sportsbetting'];
const cat75=k=>({casino:'Casino',live_casino:'Live casino',sportsbetting:tr75('Sportsbetting','Sportsbook')})[k];
const status75=k=>lang==='sv'?(review75.verification_status_sv[k]||k):({verified:'Verified in source report',partially_verified:'Partially verified',conflicting_sources:'Conflicting sources',not_verified:'No current offer verified',no_current_offer_observed:'No current offer observed',not_licensed_for_category:'Not licensed for category',shared_offer:'Shared offer'})[k]||k;
const safe75=u=>{try{const x=new URL(u);return x.protocol==='https:'?esc75(x.href):''}catch{return ''}};
const risk75=()=>`<p class="risk731">18+ · ${tr75('Spel kan leda till beroende och förlust.','Gambling can lead to addiction and loss.')} <a href="https://stodlinjen.se/">Stödlinjen</a> · <a href="https://spelpaus.se/">Spelpaus</a></p>`;
const image75=(a,ad=true)=>`<div class="brand-cover731"><img src="assets/brands/${alias75[a.id]||a.id}.webp" alt="${esc75(a.name)}">${ad?`<span class="ad731">${tr75('Reklam','Advertisement')}</span>`:''}</div>`;
const money75=n=>n==null?tr75('Ej verifierat','Not verified'):new Intl.NumberFormat(lang==='sv'?'sv-SE':'en-GB').format(n)+' '+tr75('kr','SEK');
function component75(c){
  let t='';
  switch(c.type){
    case 'deposit_match': t=(c.match_percent==null?'':c.match_percent+' % ')+tr75('upp till ','up to ')+money75(c.max_sek); break;
    case 'free_spins': t=(c.count??'—')+' '+tr75('gratissnurr','free spins')+(c.stake_per_spin_sek==null?'':' × '+money75(c.stake_per_spin_sek)); break;
    case 'free_bet': t=tr75('Gratisspel ','Free bet ')+money75(c.max_sek); break;
    case 'free_chips': t=tr75('Gratismarker ','Reward chips ')+money75(c.face_value_sek); break;
    case 'cash': t=tr75('Kontantbonus ','Cash bonus ')+money75(c.amount_sek); break;
    default: t=tr75('Se källvillkor','See source terms');
  }
  return t+(c.game?' · '+c.game:'');
}
const amounts75=o=>(o.bonus_components||[]).map(component75).join(' + ')||tr75('Belopp ej verifierat','Amount not verified');
const siteLink751=(a,bonus=false)=>safe75(a.official_site?.url)?`<a class="guide-nav74 source-link751" href="${safe75(a.official_site.url)}" target="_blank" rel="noopener noreferrer nofollow">${bonus?tr75('Hämta bonus','Claim bonus'):tr75('Gå till casino','Go to casino')}</a>`:'';
const field75=(k,v)=>`<div><dt>${esc75(k)}</dt><dd>${esc75(v??tr75('Ej verifierat','Not verified'))}</dd></div>`;
const compactValue75=v=>v==null||v===''?tr75('Ej verifierat','Not verified'):v;
const withdrawal75=(a,o)=>o?.withdrawal?.description||a.account_withdrawal?.note_sv||tr75('Ej verifierat','Not verified');
function detail75(a,o){
  return `<section class="review-detail75"><dl class="group-facts731 compact-facts75">${field75(tr75('Bonusdelar','Bonus components'),amounts75(o))}${field75(tr75('Omsättning','Wagering'),compactValue75(o.turnover?.description))}${field75(tr75('Minsta insättning','Minimum deposit'),money75(o.minimum_qualifying_deposit_sek))}${field75(tr75('Giltighet','Validity'),compactValue75(o.validity?.description))}${field75(tr75('Uttag','Withdrawals'),compactValue75(withdrawal75(a,o)))}</dl></section>`;
}
function typeSelector75(a,mode){
  if(mode==='sport') return `<p class="offer-type75">${cat75('sportsbetting')}</p>`;
  const options=cats75.filter(k=>a.welcome_offers_by_category[k]?.status!=='not_licensed_for_category');
  return `<label class="category-label731"><span>${tr75('Erbjudandetyp','Offer type')}</span><select class="category731">${options.map(k=>`<option value="${k}">${cat75(k)}</option>`).join('')}</select></label>`;
}
function card75(a,mode){
  return `<article class="group-card731 review-card75" data-id="${esc75(a.id)}">${image75(a,true)}<div class="group-body731"><h2>${esc75(a.name)}</h2>${typeSelector75(a,mode)}<div class="review-content75"></div>${siteLink751(a,true)}${risk75()}</div></article>`;
}
function fill75(el,a,k){
  const c=a.welcome_offers_by_category[k];
  const offers=a.offers.filter(o=>c?.offer_ids?.includes(o.id));
  const summary = offers.length
    ? offers.map(o=>`<p><strong>${esc75(amounts75(o))}</strong></p>`).join('')
    : `<p>${esc75(status75(c?.status))}</p>`;
  const content=el.querySelector('.review-content75');
  content.innerHTML=`<div class="offer-summary751">${summary}</div><button type="button" class="terms-toggle77" aria-expanded="false">${tr75('Visa mer – villkor','Show more – terms')}</button>`;
  el.querySelector('.terms-panel77')?.remove();
  const panel=document.createElement('section');
  panel.className='terms-panel77'; panel.hidden=true;
  panel.id='terms77-'+(++termsSerial77);
  panel.innerHTML=offers.map(o=>detail75(a,o)).join('')||`<p>${esc75(status75(c?.status))}</p>`;
  el.append(panel);
  const toggle=content.querySelector('button'); toggle.setAttribute('aria-controls',panel.id);
  toggle.addEventListener('click',()=>{panel.hidden=!panel.hidden; toggle.setAttribute('aria-expanded',String(!panel.hidden)); toggle.textContent=panel.hidden?tr75('Visa mer – villkor','Show more – terms'):tr75('Visa mindre – villkor','Show less – terms');});
  scheduleCards77();
}
function catalogueCard75(a){
  return `<article class="catalogue-card731 review-card75">${image75(a,true)}<div class="catalogue-body731"><h3>${esc75(a.name)}</h3>${siteLink751(a)}</div></article>`;
}
function render75(host,mode){
  if(!host) return;
  const all=review75.operators.filter(a=>mode!=='sport'||a.license.licenses.some(l=>l.type==='commercial_betting')).sort((a,b)=>a.name.localeCompare(b.name,lang));
  const q=host.querySelector('input')?.value||'';
  host.className='review-host75';
  host.innerHTML=`<div class="register-controls65"><input type="search" placeholder="${tr75('Sök spelbolag','Search operators')}" aria-label="${tr75('Sök spelbolag','Search operators')}"></div><p class="review-count75"></p><div class="market-grid73"></div>`;
  const input=host.querySelector('input');
  input.value=q;
  const grid=host.querySelector('.market-grid73');
  function draw(){
    const entries=all.filter(a=>a.name.toLowerCase().includes(input.value.toLowerCase()));
    host.querySelector('.review-count75').textContent=entries.length+' '+tr75('spelbolag','operators');
    grid.innerHTML=entries.map(a=>mode==='catalogue'?catalogueCard75(a):card75(a,mode)).join('');
    if(mode!=='catalogue'){
      for(const el of grid.children){
        const a=entries.find(x=>x.id===el.dataset.id), sel=el.querySelector('select');
        fill75(el,a,sel?.value||'sportsbetting');
        sel?.addEventListener('change',()=>fill75(el,a,sel.value));
      }
    }
  }
  input.addEventListener('input',draw);
  draw();
}
function refresh75(){
  render75(document.querySelector('[data-register]'),'offers');
  render75(document.querySelector('#casino-operators'),'catalogue');
  for(const id of ['sportsbook-operators','betting-operators']) render75(document.getElementById(id),'sport');
  const home=document.querySelector('#home-offers65');
  if(home){
    const selected=['leovegas','betmgm','expekt'].map(id=>review75.operators.find(a=>a.id===id));
    home.innerHTML=selected.map(a=>`<article class="group-card731 review-card75">${image75(a,true)}<div class="group-body731"><h2>${esc75(a.name)}</h2><p class="offer-type75">Casino</p><div class="review-content75"></div>${siteLink751(a,true)}${risk75()}</div></article>`).join('');
    [...home.children].forEach((el,i)=>fill75(el,selected[i],'casino'));
  }
}
let termsSerial77=0;
let frame77=0;
function alignCards77(){
  frame77=0;
  for(const grid of document.querySelectorAll('#home-offers65,.review-host75 .market-grid73,.demo-grid76')){
    if(!grid.getClientRects().length || !grid.clientWidth) continue;
    const cards=[...grid.children];
    const selectors=['.group-body731 h2','.category-label731, .offer-type75','.offer-summary751','.risk731','.catalogue-body731 h3','.demo-body76 h3','.demo-body76 p'];
    for(const selector of selectors){
      const nodes=cards.map(c=>c.querySelector(selector)).filter(Boolean);
      nodes.forEach(n=>n.style.minHeight='');
      const h=Math.ceil(Math.max(0,...nodes.map(n=>n.getBoundingClientRect().height)));
      nodes.forEach(n=>n.style.minHeight=h+'px');
    }
  }
}
function scheduleCards77(){if(!frame77)frame77=requestAnimationFrame(alignCards77);}
window.addEventListener('resize',scheduleCards77);
window.addEventListener('hashchange',scheduleCards77);
document.fonts?.ready.then(scheduleCards77);
const cardObserver77=new MutationObserver(scheduleCards77);
cardObserver77.observe(document.querySelector('main')||document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','class']});
refresh75();
document.querySelector('#language').addEventListener('click',refresh75);

// 0.7.8 — rotating editorial directory, with internal navigation only.
let demoSelection78=[];
let demoRoute78=null;
function selectDemo78(pool,previous){
  const shuffled=pool.slice();
  for(let i=shuffled.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}
  const result=shuffled.slice(0,5);
  if(pool.length>5 && result.every(a=>previous.some(b=>a.id===b.id))) result[4]=shuffled[5];
  return result;
}
let demoMarqueeHandle78=0;
function stopDemoMarquee78(){if(demoMarqueeHandle78){cancelAnimationFrame(demoMarqueeHandle78);demoMarqueeHandle78=0;}}
function startDemoMarquee78(host){
  stopDemoMarquee78();
  const viewport=host.querySelector('.demo-marquee76');
  const track=host.querySelector('.demo-track76');
  if(!viewport||!track) return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const half=track.scrollWidth/2;
  let last=0;
  const speed=.045;
  function frame(ts){
    if(document.hidden || host.offsetParent===null){last=ts; demoMarqueeHandle78=requestAnimationFrame(frame); return;}
    if(!last) last=ts;
    const dt=ts-last; last=ts;
    viewport.scrollLeft += dt*speed;
    if(viewport.scrollLeft>=half) viewport.scrollLeft -= half;
    demoMarqueeHandle78=requestAnimationFrame(frame);
  }
  viewport.scrollLeft=0;
  demoMarqueeHandle78=requestAnimationFrame(frame);
}
function renderDemoInfo76(){
  const host=document.getElementById('demo-info76');
  if(!host) return;
  const route=location.hash;
  if(!route.startsWith('#spelbibliotek/') || document.getElementById('game-detail66').hidden){demoRoute78=null;stopDemoMarquee78();return;}
  if(route!==demoRoute78){demoSelection78=selectDemo78(review75.operators.filter(a=>a.license?.status==='verified_active'),demoSelection78);demoRoute78=route;}
  host.setAttribute('aria-label',tr75('Spelbolagsinformation','Operator information'));
  const cardHtml=demoSelection78.map(a=>`<article class="demo-card76" data-id="${esc75(a.id)}">${image75(a,true)}<div class="demo-body76"><h3>${esc75(a.name)}</h3><a class="demo-info-link76" href="${safe75(a.official_site?.url)}" target="_blank" rel="noopener noreferrer nofollow">${tr75('Hämta bonus','Claim bonus')}</a></div></article>`).join('');
  host.innerHTML=`<div class="demo-marquee76"><div class="demo-grid76 demo-track76">${cardHtml}${cardHtml}</div></div><p class="demo-risk76">18+ · ${tr75('Spel kan leda till beroende och förlust.','Gambling can lead to addiction and loss.')} <a href="https://stodlinjen.se/">Stödlinjen</a> · <a href="https://spelpaus.se/">Spelpaus</a></p>`;
  scheduleCards77();
  startDemoMarquee78(host);
}
renderDemoInfo76();
window.addEventListener('hashchange',renderDemoInfo76);
// Reset catalogue search on route transitions, including browser back/forward.
let catalogueRoute081=location.hash;
window.addEventListener('hashchange',()=>{
  const next=location.hash;
  if(next!==catalogueRoute081){
    for(const input of document.querySelectorAll('.review-host75 input[type=search]')){if(input.value){input.value='';input.dispatchEvent(new Event('input',{bubbles:true}));}}
    catalogueRoute081=next;
  }
});
document.querySelector('#language').addEventListener('click',renderDemoInfo76);

// 0.8.2 — independent operator information routes; no search-state coupling.
function renderOperatorPages082(){
  const directory=document.getElementById('casino-svenska');
  if(!directory)return;
  for(const a of review75.operators){
    const id='casino-bolag-'+a.id;
    let page=document.getElementById(id);
    if(!page){page=document.createElement('section');page.id=id;page.className='editorial-page casino-page';page.hidden=true;directory.after(page);}
    page.innerHTML=`<article class="full-guide operator-info082"><h1 class="operator-brand083"><img src="assets/brands/${alias75[a.id]||a.id}.webp" alt="${esc75(a.name)}"></h1><div class="operator-action084">${siteLink751(a)}</div><p class="lead">${tr75('Licens- och konsumentinformation','Licence and consumer information')}</p><dl class="group-facts731">${field75(tr75('Licenshavare','Licence holder'),a.license.holder)}${field75(tr75('Uttagsvillkor','Withdrawal terms'),a.account_withdrawal?.note_sv)}</dl>${risk75()}</article>`;
  }
}
renderOperatorPages082();
if(location.hash.startsWith('#casinon/bolag-'))route();
document.querySelector('#language').addEventListener('click',()=>{renderOperatorPages082();if(location.hash.startsWith('#casinon/bolag-'))route();});

// 0.9.3: compact-card pointer navigation. The existing anchor stays the sole keyboard link.
(() => {
  const selector = '.demo-card76, .catalogue-card731.review-card75';
  const interactive = 'a, button, input, select, textarea, label, [role="button"], [contenteditable]';
  let gesture = null;
  const cardOf = e => e.target instanceof Element ? e.target.closest(selector) : null;
  document.addEventListener('pointerdown', e => {
    const card = cardOf(e);
    gesture = card && e.isPrimary && e.button === 0 ? {card, id:e.pointerId, x:e.clientX, y:e.clientY, moved:false} : null;
  }, {capture:true, passive:true});
  document.addEventListener('pointermove', e => {
    if (gesture && gesture.id === e.pointerId && Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y)>10) gesture.moved=true;
  }, {capture:true, passive:true});
  document.addEventListener('pointercancel', e => {
    if (gesture && gesture.id === e.pointerId) gesture.moved=true;
  }, {capture:true, passive:true});
  document.addEventListener('pointerup', e => {
    if (gesture && gesture.id === e.pointerId && (cardOf(e)!==gesture.card || Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y)>10)) gesture.moved=true;
  }, {capture:true, passive:true});
  document.addEventListener('click', e => {
    const card=cardOf(e);
    if (!card || e.detail===0 || e.button!==0) return;
    const blocked=gesture && (gesture.moved || gesture.card!==card);
    gesture=null;
    if (blocked) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    if (e.target.closest(interactive) || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || window.getSelection()?.toString()) return;
    const link=card.querySelector('.demo-info-link76[href], .source-link751[href]');
    if (!link || !link.getAttribute('href')) return;
    e.preventDefault();
    link.click();
  }, true);
})();
