(function(){
"use strict";
/* ============ CONTENT: edit text here ============ */
var ERAS=[
 ['1944','The first workshop','The familyÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â‚¬Å¾Ã‚Â¢s jewellery trade begins in Mumbai.','#4a1220'],
 ['1970','A registered maker','The business is registered as a jewellery manufacturer.','#4d3a10'],
 ['1980','ORO-Z','The ORO-Z bangle brand is founded.','#173a2a'],
 ['2004','A new generation','The next generation takes on day-to-day control.','#102f4d'],
 ['2021','Making responsibly','A certification in sustainable jewellery manufacturing.','#0d3a3a'],
 ['Today','One family, many brands','Design, technology and craft under one group.','#3a1446']];
var STEPS=[
 ['Sketch','Every piece starts as a drawing of its shape and proportion.'],
 ['CAD design','The drawing becomes an exact 3D model with a seat for each stone.'],
 ['Waxing','The model is made in wax, an exact copy of the final piece.'],
 ['Casting','The wax is melted out of a mould and molten metal takes its place.'],
 ['Filing','Casting marks are filed away and the surface is shaped.'],
 ['Polishing','Buffing brings the metal from dull to mirror bright.'],
 ['Stone setting','Stones are placed one by one and held by small claws.'],
 ['Plating','A layer of rich gold is applied by electroplating.'],
 ['Fine jewellery','After a quality check the piece is ready.']];
var BRANDS=[
 ['DVNJewelry','D','Jewellery design and manufacturing, including custom design.','#0f4a55','https://design.dvnjewelry.com'],
 ['Aurlet','A','Gold jewellery, including low-karat gold.','#6b5014','https://www.aurlet.com/en/'],
 ['Gold Plated Bangles','G','Gold plated, silver plated and three-tone bangles.','#6d1a2e','https://goldplatedbangles.com'],
 ['Diamond','ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬ÂÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¡','Add your diamond brand name and story here.','#232d60',''],
 ['ORO-Z','O','CNC-crafted bangles.','#2f2f35','']];

var PEOPLE=[['Dinesh (Kaka) Choksi','Founder','dinesh-choksi'],['Dr. Sudha Choksi','Founder','sudha-choksi'],['Dr. Deven Choksi','Managing Director','deven-choksi'],['Niraj Choksi','Global Sales, Marketing and Business Development Director','niraj-choksi'],['Vishal Choksi','Director, customised jewellery manufacturing','vishal-choksi']];
var TEAM=[['Kajal Patelia','Creative Head, DVN Jewelry','kajal-patelia'],['Shilpa Pawar','Financial analyst and advisor','shilpa-pawar']];
var DEPTS=[
 ['Information Technology','Builds and looks after the group\u2019s software, websites and online stores.'],
 ['CAD','Turns jewellery sketches into exact 3D models, ready for casting.'],
 ['Digital Marketing','Plans the online campaigns that bring each brand to its customers.'],
 ['Graphic and Video Editing','Creates the images, graphics and films used across every brand.'],
 ['Accounts','Keeps the group\u2019s finances, billing and records in order.'],
 ['Production','Makes the jewellery: casting, filing, setting, plating and quality checks.']];

/* ============ helpers ============ */
function $(id){return document.getElementById(id)}
function all(s){return Array.prototype.slice.call(document.querySelectorAll(s))}
function el(parent,tag,html,cls){var e=document.createElement(tag);e.innerHTML=html;if(cls)e.className=cls;parent.appendChild(e);return e}
function clamp(v,a,b){return Math.max(a===undefined?0:a,Math.min(b===undefined?1:b,v))}
function smooth(v){v=clamp(v);return v*v*(3-2*v)}
var calm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function goTo(y){window.scrollTo({top:y,behavior:calm?'auto':'smooth'})}

/* ============ build content ============ */
var eras=ERAS.map(function(e){return el($('eras'),'article','<div class="arch"><img src="assets/images/history/'+e[0].toLowerCase()+'.jpg" alt="" onerror="this.remove()"></div><div><div class="year">'+e[0]+'</div><h3>'+e[1]+'</h3><p>'+e[2]+'</p></div>','era')});
$('history').style.height=(ERAS.length*90+30)+'vh';
$('craft').style.height=(STEPS.length*80+100)+'vh';
$('brands').style.height=(BRANDS.length*70+100)+'vh';
var stepLis=STEPS.map(function(s,i){var li=el($('steps'),'li','<button type="button">'+s[0]+'</button>');li.firstChild.onclick=function(){var c=$('craft');goTo(c.offsetTop+(i+.6)/STEPS.length*(c.offsetHeight-innerHeight))};return li});
var cards=BRANDS.map(function(b){return el($('ring'),'article','<em>'+b[1]+'</em><h3>'+b[0]+'</h3><p>'+b[2]+'</p>'+(b[4]?'<a class="btn" href="'+b[4]+'" target="_blank" rel="noopener">Visit brand</a>':''),'card')});
[[PEOPLE,'people'],[TEAM,'team']].forEach(function(g){g[0].forEach(function(p,i){var ini=p[0].replace(/\(.*?\)|Dr\./g,'').trim().split(/\s+/).map(function(w){return w[0]}).join('');var d=el($(g[1]),'a','<div class="face">'+ini+'<img src="assets/images/leaders/'+p[2]+'.jpg" alt="'+p[0]+'" onerror="this.remove()"></div><h3>'+p[0]+'</h3><p>'+p[1]+'</p>','person rise');d.href=p[2]+'.html';d.style.setProperty('--d',i*.12+'s')})});
$('departments').style.height=(DEPTS.length*70+100)+'vh';
var tiles=DEPTS.map(function(d,i){var t=el($('floor'),'div',d[0],'tile');t.onclick=function(){var c=$('departments');goTo(c.offsetTop+(i+.5)/DEPTS.length*(c.offsetHeight-innerHeight))};return t});
var dLis=DEPTS.map(function(d,i){var li=el($('dsteps'),'li','<button type="button">'+d[0]+'</button>');li.firstChild.onclick=tiles[i].onclick;return li});
var lastDept=-1;
$('story').innerHTML=$('story').textContent.split(' ').map(function(w){return '<span>'+w+'</span>'}).join(' ');
var words=all('#story span');
var sections=all('[data-name]');
var dots=sections.map(function(s){var a=el($('dots'),'a','<span>'+s.dataset.name+'</span><i></i>');a.href='#'+s.id;return a});

/* ============ menu ============ */
function setMenu(open){document.body.classList.toggle('menu',open);$('mbtn').setAttribute('aria-expanded',open);$('mbtn').firstChild.textContent=open?'Close':'Menu'}
$('mbtn').onclick=function(){setMenu(!document.body.classList.contains('menu'))};
$('menu').onclick=function(e){if(e.target.tagName==='A')setMenu(false)};
document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});
all('#menu .big a').forEach(function(a){a.onmouseenter=a.onfocus=function(){var d=a.dataset,s=$('menu').style;s.setProperty('--m1',d.c);s.setProperty('--m2',d.d||d.c);s.setProperty('--mx',d.x||'50%');s.setProperty('--my',d.y||'45%');s.setProperty('--ms',d.s||'75%')}});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});all('.rise').forEach(function(e){io.observe(e)})}
else all('.rise').forEach(function(e){e.classList.add('in')});

/* ============ 3D ============ */
var T=window.THREE,R=null,scene,cam,craft={},prods={},sparks,active=null;
try{R=new T.WebGLRenderer({antialias:true,alpha:true});}catch(e){}
if(R)init3d();
function init3d(){
 R.setPixelRatio(Math.min(devicePixelRatio,1.75));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.localClippingEnabled=true;R.domElement.id='gl';
 scene=new T.Scene();cam=new T.PerspectiveCamera(36,1,.1,60);cam.position.set(0,.2,9);
 var env=new T.Scene();env.add(new T.Mesh(new T.SphereGeometry(20,32,16),new T.MeshBasicMaterial({color:0x4a4038,side:T.BackSide})));
 [[0,12,2,14,6,5],[-11,2,5,3,14,3.5],[11,4,-3,4,12,2.5],[3,-3,12,8,2,1.6],[-4,5,-11,10,3,2]].forEach(function(p){var m=new T.Mesh(new T.PlaneGeometry(p[3],p[4]),new T.MeshBasicMaterial({color:new T.Color(1,.97,.92).multiplyScalar(p[5]),side:T.DoubleSide}));m.position.set(p[0],p[1],p[2]);m.lookAt(0,0,0);env.add(m)});
 scene.environment=new T.PMREMGenerator(R).fromScene(env,.03).texture;

 var c=document.createElement('canvas');c.width=c.height=256;var g=c.getContext('2d');g.fillStyle='#888';g.fillRect(0,0,256,256);
 for(var i=0;i<900;i++){var v=Math.random()*255|0;g.fillStyle='rgba('+v+','+v+','+v+',.5)';g.beginPath();g.arc(Math.random()*256,Math.random()*256,1+Math.random()*5,0,7);g.fill()}
 craft.rough=new T.CanvasTexture(c);craft.rough.wrapS=craft.rough.wrapT=T.RepeatWrapping;craft.rough.repeat.set(5,2);

 function mat(color,metal,rough){var m=new T.MeshStandardMaterial({metalness:metal,roughness:rough,envMapIntensity:1.15});m.color.setHex(color).convertSRGBToLinear();return m}
 var gemMat=new T.MeshPhysicalMaterial({color:0xf4f8ff,metalness:1,roughness:0,flatShading:true,envMapIntensity:4,emissive:0x0d141c});
 function torus(r,t,m){return new T.Mesh(new T.TorusGeometry(r,t,40,150),m)}
 function gem(s,m){var q=new T.Group(),big=s>.2,
   pts=(big?[[0,-.75],[.28,-.5],[.62,-.24],[1,0],[1,.07],[.86,.2],[.66,.31],[.54,.38],[0,.38]]:[[0,-.75],[.5,-.3],[1,0],[1,.07],[.6,.38],[0,.38]]).map(function(p){return new T.Vector2(p[0]*s,p[1]*s)});
  var st=new T.Mesh(new T.LatheGeometry(pts,big?16:8),gemMat);st.position.y=s*.78;st.rotation.y=Math.PI/8;q.add(st);q.userData.stone=st;q.userData.y=s*.78;
  var stem=new T.Mesh(new T.CylinderGeometry(s*.2,s*.34,s*.4,16),m);stem.position.y=s*.14;q.add(stem);
  var rail=new T.Mesh(new T.TorusGeometry(s*.62,s*.055,10,40),m);rail.rotation.x=Math.PI/2;rail.position.y=s*.42;q.add(rail);
  var n=big?4:4,tilt=Math.atan(.55/.8);
  for(var i=0;i<n;i++){var a=i*Math.PI*2/n+Math.PI/4,g=new T.Group(),p=new T.Mesh(new T.CylinderGeometry(s*.06,s*.095,s*.98,8),m);
   p.position.set(s*.72,s*.42,0);p.rotation.z=-tilt;g.add(p);var tip=new T.Mesh(new T.SphereGeometry(s*.1,10,8),m);tip.position.set(s*1.0,s*.84,0);g.add(tip);g.rotation.y=-a;q.add(g)}
  return q}

 /* shank: comfort-fit band, slim at the shoulders and broader underneath, like a real solitaire */
 var RR=1.25;
 function wid(d){return .34+.26*Math.pow(d/Math.PI,.8)}
 function thk(d){return .15+.07*(d/Math.PI)}
 function shankGeo(){var N=180,M=28,v=[],ix=[],i,j;
  for(i=0;i<N;i++){var th=i/N*Math.PI*2,d=Math.acos(Math.cos(th-Math.PI/2)),w=wid(d),t=thk(d);
   for(j=0;j<M;j++){var u=j/M*Math.PI*2,c=Math.cos(u),s=Math.sin(u),rr=RR+t/2*Math.sign(c)*Math.pow(Math.abs(c),.55),z=w/2*Math.sign(s)*Math.pow(Math.abs(s),.4);
    v.push(Math.cos(th)*rr,Math.sin(th)*rr,z)}}
  for(i=0;i<N;i++)for(j=0;j<M;j++){var a=i*M+j,b=((i+1)%N)*M+j,c2=((i+1)%N)*M+(j+1)%M,d2=i*M+(j+1)%M;ix.push(a,b,d2,b,c2,d2)}
  var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return g}
 var SHANK=shankGeo();
 function arch(sg,m){var c=new T.QuadraticBezierCurve3(new T.Vector3(sg*1.0,.9,0),new T.Vector3(sg*.98,1.36,0),new T.Vector3(sg*.27,1.55,0));return new T.Mesh(new T.TubeGeometry(c,24,.055,10),m)}
 function makeRing(m){var q=new T.Group();q.add(new T.Mesh(SHANK,m));
  var head=gem(.52,m);head.position.y=1.28;q.add(head);q.add(arch(1,m),arch(-1,m));
  var side=[];for(var i=0;i<7;i++)[-1,1].forEach(function(sg){var d=.45+i*.2,a=Math.PI/2+sg*d,r=RR+thk(d)/2+.01,s=gem(.085,m);
   s.position.set(Math.cos(a)*r,Math.sin(a)*r,0);s.rotation.z=a-Math.PI/2;q.add(s);side.push(s)});
  q.userData={stones:[head].concat(side)};return q}
 craft.mat=mat(0xd8c49a,1,.4);craft.plateMat=mat(0xf2ad2c,1,.13);
 craft.clipUp=new T.Plane(new T.Vector3(0,1,0),0);craft.clipDown=new T.Plane(new T.Vector3(0,-1,0),0);
 craft.base=makeRing(craft.mat);craft.plated=makeRing(craft.plateMat);
 craft.group=new T.Group();craft.group.add(craft.base,craft.plated);scene.add(craft.group);
 craft.grid=new T.GridHelper(7,14,0x39c9e6,0x1c6f80);craft.grid.rotation.x=Math.PI/2;craft.grid.position.z=-1.2;craft.grid.material.transparent=true;craft.grid.material.opacity=.5;craft.group.add(craft.grid);
 /* sketch lines drawn gradually */
 var pts=[];function seg(x1,y1,x2,y2,z){pts.push(x1,y1,z||0,x2,y2,z||0)}
 function loop(r,z){for(var i=0;i<160;i++){var a=i/160*Math.PI*2,b=(i+1)/160*Math.PI*2;seg(Math.cos(a)*r,Math.sin(a)*r,Math.cos(b)*r,Math.sin(b)*r,z)}}
 loop(1.15,0);loop(1.35,0);
 [1,-1].forEach(function(sg){var c=new T.QuadraticBezierCurve3(new T.Vector3(sg*1,.9,0),new T.Vector3(sg*.98,1.36,0),new T.Vector3(sg*.27,1.55,0)),p=c.getPoints(24);for(var i=0;i<24;i++)seg(p[i].x,p[i].y,p[i+1].x,p[i+1].y)});
 [[-.5,1.66,.5,1.66],[-.5,1.66,-.3,1.9],[.5,1.66,.3,1.9],[-.3,1.9,.3,1.9],[-.5,1.66,0,1.3],[.5,1.66,0,1.3],[-.3,1.9,0,1.66],[.3,1.9,0,1.66],[-2.1,0,2.1,0],[0,-1.9,0,2.2],[-1.5,-1.6,1.5,-1.6],[-1.5,-1.68,-1.5,-1.52],[1.5,-1.68,1.5,-1.52]].forEach(function(l){seg(l[0],l[1],l[2],l[3])});
 var lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(pts,3));
 craft.lines=new T.LineSegments(lg,new T.LineBasicMaterial({color:0xf5e2b0,transparent:true}));craft.group.add(craft.lines);craft.count=pts.length/3;

 /* sparks: molten pour, filing dust, final glitter */
 var sg=new T.BufferGeometry(),sp=[];for(i=0;i<260;i++)sp.push(0,0,0);sg.setAttribute('position',new T.Float32BufferAttribute(sp,3));
 var sc=document.createElement('canvas');sc.width=sc.height=32;var s2=sc.getContext('2d'),gr=s2.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'#fff');gr.addColorStop(1,'rgba(255,255,255,0)');s2.fillStyle=gr;s2.fillRect(0,0,32,32);
 sparks=new T.Points(sg,new T.PointsMaterial({map:new T.CanvasTexture(sc),size:.12,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));scene.add(sparks);
 var tc=document.createElement('canvas');tc.width=tc.height=64;var t2=tc.getContext('2d');t2.translate(32,32);var tg=t2.createRadialGradient(0,0,0,0,0,32);tg.addColorStop(0,'rgba(255,255,255,1)');tg.addColorStop(.15,'rgba(255,255,255,.55)');tg.addColorStop(1,'rgba(255,255,255,0)');t2.fillStyle=tg;t2.beginPath();t2.moveTo(0,-32);t2.quadraticCurveTo(2,-2,32,0);t2.quadraticCurveTo(2,2,0,32);t2.quadraticCurveTo(-2,2,-32,0);t2.quadraticCurveTo(-2,-2,0,-32);t2.fill();
 craft.tw=[];for(i=0;i<8;i++){var sp2=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(tc),transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending}));sp2.visible=false;scene.add(sp2);craft.tw.push(sp2)}
 craft.seed=[];for(i=0;i<260;i++)craft.seed.push([Math.random(),Math.random(),Math.random()]);

}

function mount(sec){ /* one canvas, moved to whichever scene needs it */
 if(active===sec)return;active=sec;
 var st=sec.querySelector('.stage');st.insertBefore(R.domElement,st.firstChild);
 R.setSize(st.clientWidth,st.clientHeight,false);cam.aspect=st.clientWidth/st.clientHeight;cam.updateProjectionMatrix();
}
addEventListener('resize',function(){active=null});
function place(group,t){var narrow=cam.aspect<1;cam.position.z=narrow?Math.max(11,6.4/cam.aspect):9;group.position.set(narrow?0:1.7,narrow?1.5:0,0);if(!calm)group.position.y+=Math.sin(t*1.2)*.06}

var lastStep=-1,lastProd=-1;
function renderCraft(p,t){
 var f=p*STEPS.length,i=Math.min(STEPS.length-1,Math.floor(f)),k=clamp(f-i);
 if(i!==lastStep){lastStep=i;var box=$('steptext');box.innerHTML='<h3>'+STEPS[i][0]+'</h3><p>'+STEPS[i][1]+'</p>';box.classList.remove('swap');void box.offsetWidth;box.classList.add('swap');
  stepLis.forEach(function(li,j){li.className=(j<=i?'done ':'')+(j===i?'now':'')})}
 if(!R)return;
 var m=craft.mat,k2=smooth(k*1.4);
 craft.group.children.forEach(function(c){c.visible=false});
 craft.lines.visible=i<2;craft.base.visible=i>0;craft.grid.visible=i===1;
 craft.lines.geometry.setDrawRange(0,i===0?Math.floor(craft.count*smooth(k*1.25)/2)*2:craft.count);
 craft.lines.material.opacity=i===1?1-k2:1;
 m.wireframe=i===1;m.emissive.setHex(0);m.bumpMap=null;m.clippingPlanes=null;
 var color=0xd8c49a,metal=1,rough=.1;
 if(i===1){color=0x7fe3ff;metal=0;rough=1;m.emissive.setHex(0x1a5566)}
 else if(i===2){color=0x2fb59a;metal=0;rough=.32;m.emissive.setHex(0x0b3d33)}
 else if(i===3){color=0xc9b083;rough=.65;m.emissive.setRGB(1,.28,.02).multiplyScalar(1.6*(1-k2));m.bumpMap=craft.rough;m.bumpScale=.05}
 else if(i===4){color=0xc9b083;rough=.65-.3*k2;m.bumpMap=craft.rough;m.bumpScale=.05*(1-k2)}
 else if(i===5){rough=.35-.27*k2}
 m.color.setHex(color).convertSRGBToLinear();m.metalness=metal;m.roughness=rough;m.needsUpdate=true;
 /* stones appear only at setting; they drop into their seats one by one */
 craft.base.userData.stones.concat(craft.plated.userData.stones).forEach(function(s,j){
  var n=j%11,a=i<6?0:i>6?1:smooth(k*1.5*1.8-n*.14);
  var st=s.userData.stone;st.visible=a>0;st.position.y=s.userData.y+(1-a)*.55;st.scale.setScalar(.7+.3*a);});
 /* plating: gold rises from bottom to top */
 if(i>=7){var y=i===7?-1.8+4.4*smooth(k*1.2):5;
  craft.plated.visible=true;craft.group.updateMatrixWorld();
  var wy=craft.group.position.y+y;craft.clipDown.constant=wy;craft.clipUp.constant=-wy;
  craft.plateMat.clippingPlanes=[craft.clipDown];m.clippingPlanes=[craft.clipUp];
  craft.plated.userData.stones.forEach(function(s){s.userData.stone.material.clippingPlanes=null})}
 craft.group.rotation.set(i<2?0:.18,i===0?0:(i===1?smooth(k)*.7:.7+(f-2)*.55+(calm?0:t*.12)),0);
 /* diamond sparkle: twinkling glints on the set stones */
 var tw=craft.plated.userData.stones,vp=new T.Vector3();craft.group.updateMatrixWorld(true);
 craft.tw.forEach(function(sp,j){var st=tw[j===0?0:(j*2)%tw.length],on=i>=6&&!calm&&st.userData.stone.visible&&(i>=7||k>.5);sp.visible=on;if(!on)return;
  vp.set(0,st.userData.y+.05,0);st.localToWorld(vp);sp.position.copy(vp);var ph=Math.sin(t*2.6+j*1.9),s=Math.max(0,ph)*(j===0?.95:.42);sp.scale.set(s,s,1);sp.material.rotation=t*.4+j});
 /* sparks */
 var pos=sparks.geometry.attributes.position,mode=i===3?'pour':i===4?'file':i===8?'glit':'';
 sparks.visible=!!mode&&!calm;
 if(sparks.visible){sparks.material.color.setHex(mode==='glit'?0xfff2cc:0xff9a2e);var gx=craft.group.position.x,gy=craft.group.position.y;
  craft.seed.forEach(function(s,j){var u=(s[0]+t*(mode==='glit'?.08:.8))%1,x,y,z;
   if(mode==='pour'){x=gx+(s[1]-.5)*.25*(1+u*3);y=gy+4-u*2.6;z=(s[2]-.5)*.3}
   else if(mode==='file'){x=gx+1.3+u*(.4+s[1]*1.6);y=gy+(s[2]-.5)*u*2-u*u*1.4;z=(s[1]-.5)*u}
   else{x=gx+(s[1]-.5)*5;y=gy+(s[2]-.5)*5-u*.4;z=(s[0]-.5)*2}
   pos.setXYZ(j,x,y,z)});pos.needsUpdate=true}
}

/* ============ main loop: everything follows the scroll position ============ */
var shown={};
function progress(id){var s=$(id),r=s.getBoundingClientRect(),target=clamp(-r.top/(r.height-innerHeight));
 var v=shown[id]===undefined||calm?target:shown[id]+(target-shown[id])*.12;shown[id]=v;return v}
function onScreen(id){var r=$(id).getBoundingClientRect();return r.top<innerHeight&&r.bottom>0}
var clock=Date.now();
function frame(){
 requestAnimationFrame(frame);
 var t=(Date.now()-clock)/1000;
 if(onScreen('history')){
  var p=progress('history'),raw=p*(ERAS.length-1),x=Math.floor(raw)+smooth((raw-Math.floor(raw)-.25)/.5); /* each year rests, then moves */
  eras.forEach(function(e,i){var d=x-i,o=d>0?1-d*2.2:1+d*1.5;
   e.style.transform='none';e.style.opacity=clamp(calm?1-Math.abs(d)*2:o);e.style.visibility=o>0&&Math.abs(d)<1.3?'visible':'hidden';e.style.zIndex=100-i});
  $('history').querySelector('.stage').style.backgroundColor=ERAS[Math.round(x)][3];
  $('history').querySelector('.stage').style.setProperty('--bg',ERAS[Math.round(x)][3]);
  $('hbar').style.transform='scaleX('+p+')';
 }
 if(onScreen('brands')){
  var q=progress('brands'),n=BRANDS.length,pos=q*(n-1),step=360/n,rad=innerWidth<860?250:430;
  $('ring').style.transform='translateZ('+(-rad)+'px) rotateY('+(-pos*step)+'deg)';
  cards.forEach(function(c,i){c.style.transform='rotateY('+i*step+'deg) translateZ('+rad+'px)';var near=i===Math.round(pos);c.style.opacity=near?1:.4;c.style.pointerEvents=near?'auto':'none'});
  $('brands').querySelector('.stage').style.setProperty('--c',BRANDS[Math.round(pos)][3]);
 }
 if(onScreen('departments')){var dp=progress('departments'),df=dp*DEPTS.length,di=Math.min(DEPTS.length-1,Math.floor(df));
  if(di!==lastDept){lastDept=di;var bx=$('dstext');bx.innerHTML='<h3>'+DEPTS[di][0]+'</h3><p>'+DEPTS[di][1]+'</p>';bx.classList.remove('swap');void bx.offsetWidth;bx.classList.add('swap');
   tiles.forEach(function(t,j){t.className='tile'+(j<di?' done':j===di?' on':'')});dLis.forEach(function(li,j){li.className=(j<=di?'done ':'')+(j===di?'now':'')})}
  $('floor').style.transform=calm?'rotateX(58deg) rotateZ(-30deg)':'rotateX('+(62-dp*8)+'deg) rotateZ('+(-40+dp*12)+'deg)'}
 var wr=$('story').getBoundingClientRect(),lit=clamp((innerHeight*.85-wr.top)/(wr.height+innerHeight*.25))*words.length;
 words.forEach(function(w,i){w.classList.toggle('lit',i<lit)});
 var cur=0;sections.forEach(function(s,i){if(s.getBoundingClientRect().top<innerHeight*.5)cur=i});
 dots.forEach(function(a,i){a.classList.toggle('on',i===cur)});
 var ab=$('about').getBoundingClientRect();document.querySelector('header').classList.toggle('light',ab.top<40&&ab.bottom>40);
 $('dots').style.color=sections[cur].id==='about'?'#241012':'';

 var which=onScreen('craft')?'craft':null;
 if(R){craft.group.visible=which==='craft';sparks.visible=false}
 if(which){
  if(R){mount($(which));if(which==='craft'){place(craft.group,t);craft.group.position.y-=cam.aspect<1?.55:.5}}
  renderCraft(progress(which),t);
  if(R)R.render(scene,cam);
 }
}
frame();

})();
