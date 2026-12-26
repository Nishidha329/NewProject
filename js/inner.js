(function(){
"use strict";
function $(i){return document.getElementById(i)}
function all(s){return Array.prototype.slice.call(document.querySelectorAll(s))}
function clamp(v,a,b){return Math.max(a===undefined?0:a,Math.min(b===undefined?1:b,v))}
var calm=window.matchMedia('(prefers-reduced-motion: reduce)').matches,cfg=document.body.dataset;
/* menu */
function setMenu(o){document.body.classList.toggle('menu',o);$('mbtn').setAttribute('aria-expanded',o);$('mbtn').firstChild.textContent=o?'Close':'Menu'}
$('mbtn').onclick=function(){setMenu(!document.body.classList.contains('menu'))};
$('menu').onclick=function(e){if(e.target.tagName==='A')setMenu(false)};
document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});
all('#menu .big a').forEach(function(a){a.onmouseenter=a.onfocus=function(){var d=a.dataset,s=$('menu').style;s.setProperty('--m1',d.c);s.setProperty('--m2',d.d||d.c);s.setProperty('--mx',d.x||'50%');s.setProperty('--my',d.y||'45%');s.setProperty('--ms',d.s||'75%')}});
/* 3D field: the camera flies through floating metal, gems and stone as you scroll */
var T=window.THREE,R=null,scene,cam,objs=[],mx=0,my=0,prog=0,mobile=innerWidth<860;
try{R=new T.WebGLRenderer({canvas:$('bg'),antialias:true,alpha:true})}catch(e){}
if(R&&T){
 var bg=new T.Color(getComputedStyle(document.body).getPropertyValue('--bg').trim()||('#'+cfg.bg)),metal=parseInt(cfg.metal,16),acc=parseInt(cfg.accent,16),shapes=cfg.shapes.split(',');
 R.setPixelRatio(Math.min(devicePixelRatio,1.5));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;
 scene=new T.Scene();scene.fog=new T.Fog(bg,6,34);cam=new T.PerspectiveCamera(48,1,.1,80);
 var env=new T.Scene();env.add(new T.Mesh(new T.SphereGeometry(20,24,12),new T.MeshBasicMaterial({color:0x4a4038,side:T.BackSide})));
 [[0,12,2,14,6,5],[-11,2,5,3,14,3.5],[11,4,-3,4,12,2.5],[3,-3,12,8,2,1.6],[-4,5,-11,10,3,2]].forEach(function(p){var m=new T.Mesh(new T.PlaneGeometry(p[3],p[4]),new T.MeshBasicMaterial({color:new T.Color(1,.97,.92).multiplyScalar(p[5]),side:T.DoubleSide}));m.position.set(p[0],p[1],p[2]);m.lookAt(0,0,0);env.add(m)});
 scene.environment=new T.PMREMGenerator(R).fromScene(env,.03).texture;
 var gold=new T.MeshStandardMaterial({color:metal,metalness:1,roughness:.16,envMapIntensity:1.2}),
     gemM=new T.MeshPhysicalMaterial({color:acc,metalness:.2,roughness:0,flatShading:true,envMapIntensity:2.6,clearcoat:1}),
     pearl=new T.MeshStandardMaterial({color:0xf3ece0,metalness:.4,roughness:.18,envMapIntensity:1.4}),
     stoneM=new T.MeshStandardMaterial({color:acc,metalness:.6,roughness:.3,envMapIntensity:1.2,flatShading:true});
 gold.color.convertSRGBToLinear();gemM.color.convertSRGBToLinear();stoneM.color.convertSRGBToLinear();
 var lathe=new T.LatheGeometry([[0,-.75],[1,0],[.97,.07],[.62,.38],[0,.38]].map(function(p){return new T.Vector2(p[0],p[1])}),12);
 var G={gem:function(){var m=new T.Mesh(lathe,gemM);m.scale.setScalar(.9);return m},
  ring:function(){return new T.Mesh(new T.TorusGeometry(.75,.2,24,64),gold)},
  pearl:function(){return new T.Mesh(new T.SphereGeometry(.6,24,16),pearl)},
  ico:function(){var g=new T.Group();g.add(new T.Mesh(new T.IcosahedronGeometry(.8,0),stoneM));var l=new T.LineSegments(new T.EdgesGeometry(new T.IcosahedronGeometry(1.15,1)),new T.LineBasicMaterial({color:metal,transparent:true,opacity:.6}));g.add(l);return g},
  box:function(){var h=1.6+Math.random()*3.4,m=new T.Mesh(new T.BoxGeometry(.9,h,.9),Math.random()<.5?gold:stoneM);m.userData.h=h;return m}};
 var N=mobile?22:46,L=70,i,seed=11;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
 for(i=0;i<N;i++){var o=G[shapes[i%shapes.length]](),side=rnd()<.5?-1:1;
  var k=.5+rnd()*.2;o.scale.multiplyScalar(k);o.userData.k=k;o.position.set(side*(3+rnd()*(mobile?2.2:6.5)),(rnd()-.5)*(mobile?9:8),-3-rnd()*L);
  o.rotation.set(rnd()*6,rnd()*6,rnd()*6);if(o.userData.h){o.rotation.set(0,rnd()*3,0);o.position.y=-3+o.userData.h*k/2-rnd()}
  o.userData.s=(rnd()-.5)*.6;scene.add(o);objs.push(o)}
 var dg=new T.BufferGeometry(),dp=[];for(i=0;i<500;i++)dp.push((rnd()-.5)*22,(rnd()-.5)*12,-rnd()*L);
 dg.setAttribute('position',new T.Float32BufferAttribute(dp,3));
 var sc=document.createElement('canvas');sc.width=sc.height=32;var s2=sc.getContext('2d'),gr=s2.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'#fff');gr.addColorStop(1,'rgba(255,255,255,0)');s2.fillStyle=gr;s2.fillRect(0,0,32,32);
 scene.add(new T.Points(dg,new T.PointsMaterial({map:new T.CanvasTexture(sc),color:0xffe3b0,size:.08,transparent:true,depthWrite:false,blending:T.AdditiveBlending})));
 function rs(){R.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
 addEventListener('resize',function(){mobile=innerWidth<860;rs()});rs();
 addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
}
/* hero tilt */
var tilt=document.querySelector('.tilt'),tx=0,ty=0;
/* scrubbed panels */
var panels=all('.panel'),cards=all('.rcard'),clock=Date.now();
function frame(){
 requestAnimationFrame(frame);
 var t=(Date.now()-clock)/1000,max=document.documentElement.scrollHeight-innerHeight,target=max>0?clamp(scrollY/max):0;
 prog+=(target-prog)*(calm?1:.07);
 if(R&&T){
  cam.position.set(mx*1.6,-my*1.1,-prog*(70-10));cam.lookAt(mx*.8,-my*.5,cam.position.z-10);
  objs.forEach(function(o,i){if(!calm&&!o.userData.h)o.rotation.y+=o.userData.s*.012;if(!calm&&!o.userData.h)o.rotation.x+=o.userData.s*.006});
  R.render(scene,cam)}
 if(tilt&&!calm){
  var sy=clamp(scrollY/innerHeight);
  tx+=((-my*16)-tx)*.08;ty+=((-14+mx*26)-ty)*.08;
  tilt.style.transform='rotateX('+(tx+sy*20)+'deg) rotateY('+(ty+sy*30)+'deg) translateZ('+(-sy*240)+'px)';
  tilt.style.opacity=1-sy*.8}
 panels.forEach(function(p,i){
  if(calm)return;var r=p.getBoundingClientRect(),c=(r.top+r.height/2-innerHeight/2)/(innerHeight*.6),tt=clamp(c,-1,1),a=Math.abs(tt),sd=i%2?1:-1;
  p.style.transform='perspective(1100px) translate3d(0,0,'+(-a*340)+'px) rotateX('+(tt*18)+'deg) rotateY('+(sd*a*-16)+'deg)';
  p.style.opacity=(1-a*a*.96).toFixed(3)});
 cards.forEach(function(c){if(calm)return;var r=c.getBoundingClientRect(),k=clamp((innerHeight-r.top)/(innerHeight*.55));c.style.transform='translateZ('+((k-1)*220)+'px) rotateX('+((1-k)*35)+'deg)';c.style.opacity=k})
}
frame();
setTimeout(function(){document.body.classList.add('ready')},100);
})();

;(function(){
var posts=[].slice.call(document.querySelectorAll('.post'));if(!posts.length)return;
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});posts.forEach(function(p,i){p.style.transitionDelay=(i%4)*80+'ms';io.observe(p)})}else posts.forEach(function(p){p.classList.add('in')});
var shots=posts.filter(function(p){return p.querySelector('img')}),lb=document.createElement('div'),k=0;
lb.id='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Photo viewer');
lb.innerHTML='<button class="x" aria-label="Close">&times;</button><button class="p" aria-label="Previous">&#8249;</button><figure><img alt=""><figcaption></figcaption></figure><button class="n" aria-label="Next">&#8250;</button>';
document.body.appendChild(lb);
function show(i){k=(i+shots.length)%shots.length;var s=shots[k],im=s.querySelector('img');lb.querySelector('img').src=im.src;lb.querySelector('img').alt=im.alt;lb.querySelector('figcaption').innerHTML=s.querySelector('figcaption').innerHTML;lb.classList.add('on')}
function hide(){lb.classList.remove('on')}
shots.forEach(function(s,i){var b=s.querySelector('button');if(b)b.addEventListener('click',function(){show(i)})});
lb.querySelector('.x').onclick=hide;lb.querySelector('.p').onclick=function(){show(k-1)};lb.querySelector('.n').onclick=function(){show(k+1)};
lb.addEventListener('click',function(e){if(e.target===lb)hide()});
document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')hide();if(e.key==='ArrowLeft')show(k-1);if(e.key==='ArrowRight')show(k+1)});
})();
