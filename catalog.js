(()=>{
'use strict';
const games={didaozhan:{name:'地道战 · 保卫高家庄',href:'didaozhan.html'},harbor:{name:'航战之港区奇袭',href:'harbor-raid.html'},drawer:{name:'抽屉对对碰',href:'play.html?game=drawer'},night:{name:'夜市出餐员',href:'play.html?game=night'}};
const read=(key)=>{try{return JSON.parse(localStorage.getItem(key)||'null');}catch{return null;}};
const filterButtons=[...document.querySelectorAll('[data-filter]')];
const cards=[...document.querySelectorAll('[data-category]')];
for(const button of filterButtons)button.addEventListener('click',()=>{
 const category=button.dataset.filter;
 for(const item of filterButtons){const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active));}
 let visible=0;
 for(const card of cards){card.hidden=category!=='all'&&card.dataset.category!==category;if(!card.hidden)visible++;}
 const grid=document.querySelector('.games-grid');
 grid.classList.toggle('filtered',category!=='all');grid.classList.toggle('two',visible===2);grid.classList.toggle('single',visible===1);
 document.querySelector('#game-count').textContent=(category==='all'?'全部 ':'')+visible+' 款';
});
for(const link of document.querySelectorAll('[data-track]'))link.addEventListener('click',()=>{
 const id=link.dataset.track;if(!Object.hasOwn(games,id))return;
 try{localStorage.setItem('pocket-arcade-recent',JSON.stringify({id,at:Date.now()}));}catch{}
});
function refreshProgress(){
 const recent=read('pocket-arcade-recent');
 const resume=document.querySelector('#resume');
 if(recent&&Object.hasOwn(games,recent.id)){
  resume.href=games[recent.id].href;resume.dataset.track=recent.id;
  document.querySelector('#resume-name').textContent=games[recent.id].name;resume.hidden=false;
 }
 const battle=read('ddz_v1');
 if(battle?.stars&&typeof battle.stars==='object'){
  const count=Object.entries(battle.stars).filter(([id,value])=>Number.isInteger(Number(id))&&Number(id)>=0&&Number(id)<20&&[1,2,3].includes(value)).length;
  if(count)document.querySelector('[data-progress="didaozhan"]').textContent='已通关 '+count+' / 20';
 }
 const pocket=read('pocket-playtest-v1');
 if(Array.isArray(pocket?.attempts))for(const id of ['drawer','night']){
  const total=id==='drawer'?20:3;
  const levels=new Set(pocket.attempts.filter(a=>a&&a.game===id&&a.status==='won'&&Number.isInteger(a.level)&&a.level>=0&&a.level<total).map(a=>a.level));
  if(levels.size)document.querySelector('[data-progress="'+id+'"]').textContent='已通关 '+levels.size+' / '+total;
 }
}
refreshProgress();window.addEventListener('pageshow',refreshProgress);window.addEventListener('storage',refreshProgress);
// A single worker keeps the game hall and all four games available together.
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 window.addEventListener('load',()=>{
  navigator.serviceWorker.register('sw.js',{scope:'./',updateViaCache:'none'}).then(registration=>{
   registration.update().catch(()=>{});
   return navigator.serviceWorker.ready;
  }).then(registration=>{
   const channel=new MessageChannel();
   channel.port1.onmessage=event=>{
    if(event.data?.ready)document.querySelector('#offline-state').textContent='离线内容已备好，下次断网也能玩。';
    channel.port1.close();
   };
   registration.active?.postMessage({type:'POCKET_OFFLINE_CHECK'},[channel.port2]);
  }).catch(()=>{});
 });
}
})();
