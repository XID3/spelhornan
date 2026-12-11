// Guide topic navigation is independent of the site's hash router.
document.addEventListener('click', event => {
  const button=event.target.closest('.guide-tab080');
  if(!button)return;
  const page=button.closest('.guide-page');
  page.querySelectorAll('.guide-tab080').forEach(item=>item.setAttribute('aria-expanded',String(item===button)));
  page.querySelectorAll('.guide-panel080').forEach(panel=>panel.hidden=panel.id!==button.dataset.guidePanel);
});

// 0.8.5.2 — bilingual terminology, with separate visual lines.
function formatTerms852(){
 for(const cell of document.querySelectorAll('.bj-bilingual852')){
  const strong=document.createElement('strong');
  strong.textContent=lang==='sv'?cell.dataset.termSv:cell.dataset.termEnglish;
  cell.replaceChildren(strong);
  if(lang==='sv'){const small=document.createElement('span');small.className='bj-english852';small.textContent=cell.dataset.termEn;cell.append(small);}
 }
}
formatTerms852();document.querySelector('#language').addEventListener('click',formatTerms852);
