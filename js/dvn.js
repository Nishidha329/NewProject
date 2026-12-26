(function(){
var $=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
/* Top menu: click, Escape and outside click */
var drops=$('.menu button');
function closeAll(except){drops.forEach(function(b){if(b!==except){b.parentNode.classList.remove('open');b.setAttribute('aria-expanded','false')}})}
drops.forEach(function(b){b.addEventListener('click',function(){var o=b.parentNode.classList.toggle('open');b.setAttribute('aria-expanded',o);closeAll(b)})});
document.addEventListener('click',function(e){if(!e.target.closest('.top'))closeAll()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeAll();setPageMenu(false)}});
var burger=document.querySelector('.burger'),menu=document.querySelector('.menu');
if(burger&&menu){
  burger.addEventListener('click',function(){burger.setAttribute('aria-expanded',menu.classList.toggle('show'))});
  menu.addEventListener('click',function(e){if(e.target.tagName==='A'){menu.classList.remove('show');closeAll()}});
}
var menuButton=document.getElementById('mbtn'),pageMenu=document.getElementById('menu');
function setPageMenu(open){
  document.body.classList.toggle('menu-open',open);
  if(menuButton){menuButton.setAttribute('aria-expanded',open);menuButton.querySelector('span').textContent=open?'Close':'Menu'}
}
if(menuButton&&pageMenu){
  menuButton.addEventListener('click',function(){setPageMenu(!document.body.classList.contains('menu-open'))});
  pageMenu.addEventListener('click',function(e){if(e.target.tagName==='A')setPageMenu(false)});
}
/* Side menu follows the section on screen */
var dots=$('.dots a');
function spy(){
  if(!dots.length)return;
  var cur=dots[0],mid=window.innerHeight*0.45;
  dots.forEach(function(a){var s=document.querySelector(a.getAttribute('href'));if(s&&s.getBoundingClientRect().top<=mid)cur=a});
  if(window.innerHeight+window.pageYOffset>=document.documentElement.scrollHeight-4)cur=dots[dots.length-1];
  dots.forEach(function(a){a.classList.toggle('on',a===cur)});
}
window.addEventListener('scroll',spy,{passive:true});spy();
/* Reveal effects */
var items=$('.flow,.years li,.story');
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.2});
  items.forEach(function(el){io.observe(el)});
}else items.forEach(function(el){el.classList.add('in')});
/* Brand panels */
var panels=$('.panel');
panels.forEach(function(p){['click','mouseenter','focusin'].forEach(function(ev){p.addEventListener(ev,function(){panels.forEach(function(q){q.classList.toggle('on',q===p)})})})});
})();

document.querySelectorAll('#menu .big a').forEach(function(a){a.onmouseenter=a.onfocus=function(){var d=a.dataset,s=document.getElementById('menu').style;s.setProperty('--m1',d.c);s.setProperty('--m2',d.d||d.c);s.setProperty('--mx',d.x||'50%');s.setProperty('--my',d.y||'45%');s.setProperty('--ms',d.s||'75%')}});
