(()=>{
 const page=document.getElementById('casino'), preview=document.getElementById('casino-brand-preview'), demos=document.getElementById('casino-demo-grid');
 const brands=review75.operators.map(a=>({name:a.name,src:'assets/brands/'+(alias75[a.id]||a.id)+'.webp'}));
 const track=preview.querySelector('.casino-slide-track086'), motion=matchMedia('(prefers-reduced-motion: reduce)');
 let active=false,raf=0,last=0,offset=0,previous=[];
 function stop(){if(raf){cancelAnimationFrame(raf);raf=0;}}
 function fillTrack(){
   track.innerHTML='';
   const items=[...brands,...brands];
   for(const brand of items){
     const img=document.createElement('img');
     img.className='casino-category-image';
     img.alt=brand.name;
     img.src=brand.src;
     track.append(img);
   }
   offset=0; track.style.transform='translateX(0)';
 }
 function start(){
   stop();
   if(!active||motion.matches||document.hidden) return;
   const half=track.scrollWidth/2;
   last=0;
   const speed=.04;
   function frame(ts){
     if(!active||document.hidden){last=ts; raf=requestAnimationFrame(frame); return;}
     if(!last) last=ts;
     const dt=ts-last; last=ts;
     offset += dt*speed;
     if(offset>=half) offset-=half;
     track.style.transform=`translateX(${-offset}px)`;
     raf=requestAnimationFrame(frame);
   }
   raf=requestAnimationFrame(frame);
 }
 function sync(){
   const next=!page.hidden;
   if(next&&!active){
     const pool=mockGames.slice();
     const chosen=[];
     for(let i=0;i<5&&pool.length;i++) chosen.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
     if(pool.length&&chosen.every(g=>previous.includes(g.id))) chosen[chosen.length-1]=pool.find(g=>!previous.includes(g.id))||pool[0];
     previous=chosen.map(g=>g.id);
     demos.replaceChildren(...chosen.map(card));
     fillTrack();
   }
   active=next;
   start();
 }
 motion.addEventListener('change',start);window.addEventListener('hashchange',sync);document.getElementById('language').addEventListener('click',sync);document.addEventListener('visibilitychange',start);sync();
})();
