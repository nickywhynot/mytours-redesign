(()=>{'use strict';
const q=(s)=>document.querySelector(s), form=q('#trip'), city=q('#city'), place=q('#place'), date=q('#date'), result=q('#result');
const slides=[['Стамбул','Туры в Стамбул','assets/cover.webp'],['Вьетнам','Туры во Вьетнам','assets/vietnam.webp'],['Египет','Туры в Египет','assets/egypt.webp']];
const cover=q('.cover'), coverAction=q('.foot .action');
let current=0; date.min=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
document.querySelectorAll('[data-slide]').forEach(btn=>btn.addEventListener('click',()=>{
  current=(current+Number(btn.dataset.slide)+slides.length)%slides.length;
  const [name,title]=slides[current], next=slides[(current+1)%slides.length];
  cover.dataset.slide=String(current); q('h1').textContent=name; coverAction.dataset.place=name;
  q('#cover-cta').textContent=title; q('#next-place').textContent=next[0]; q('#next-image').src=next[2];
  cover.classList.remove('is-switching'); requestAnimationFrame(()=>requestAnimationFrame(()=>cover.classList.add('is-switching')));
}));
document.querySelectorAll('[data-place]').forEach(el=>el.addEventListener('click',()=>{
  place.value=el.dataset.place; city.value=el.dataset.place==='Куба'?'Москва':'Тюмень';
}));
const menu=q('#menu'), menuButton=q('.menu-button');
function openMenu(open){menu.classList.toggle('is-open',open);menuButton.setAttribute('aria-expanded',String(open));}
menuButton.addEventListener('click',()=>openMenu(menuButton.getAttribute('aria-expanded')!=='true'));
menu.addEventListener('click',()=>openMenu(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('is-open')){openMenu(false);menuButton.focus()}});
function showTrip(){
  if(!form.reportValidity())return;
  const day=date.value?new Intl.DateTimeFormat('ru-RU',{dateStyle:'long',timeZone:'UTC'}).format(new Date(date.value+'T12:00Z')):'даты не выбраны';
  q('#trip-summary').textContent=city.value+' → '+place.value+' · '+day+' · '+q('#nights').value+' ночей · '+q('#party').value;
  result.showModal();
}
q('#trip-button').addEventListener('click',showTrip);
form.addEventListener('submit',e=>{e.preventDefault();showTrip()});
q('.close-bar button').addEventListener('click',()=>result.close());
})();