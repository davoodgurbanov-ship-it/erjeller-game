/* ================= CENTRE VIEW: 3D when WebGL works, 2D picture when it doesn't ================= */
let canvas=$('c');const bub=$('bubble');let bubT=0,catJump=0,downAt=null,build3D=()=>{},mode3D=false;
function say(html,ms){bub.innerHTML=html.includes('<b>')?html:esc(html);bub.classList.add('on');bubT=performance.now()+(ms||4200)}
const HAS_GL=(()=>{try{const c=document.createElement('canvas');return!!(window.WebGLRenderingContext&&(c.getContext('webgl')||c.getContext('experimental-webgl')))}catch(e){return false}})();
const RW=8,RD=7,WH=2.6,GAP=.3;
const WALLS=['#fff3d6','#e3f0ff','#ffe6ee','#e2f6e6'],FLOORS=['#e9c48f','#d9b27c','#e2bb86','#cfd8dc'];
const SKIN=['#f6d2b0','#e8b68f','#d39c73','#f1c7a0'],HAIR=['#2b1d14','#4a2f1f','#1a1a1a','#6b4226'];
const DESKS=[];for(let r=0;r<3;r++)for(let c=0;c<4;c++)DESKS.push([-2.7+c*1.8,-.6+r*1.55]);
function viewGroup(r){const v=slotIndex(view);return groupAt(v.d,v.s,r)}
function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return c}
// shared pictures (used by 3D textures and the 2D view)
const PIC={
 planks:tex(256,256,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=['#e7c08a','#dcb27a','#e9c793','#d8ab72'][i%4];x.fillRect(0,i*32,w,32);x.fillStyle='rgba(120,80,40,.25)';x.fillRect(0,i*32,w,2);x.fillRect((i*97)%w,i*32,2,32)}}),
 tiles:tex(256,256,(x,w,h)=>{x.fillStyle='#d9e2e6';x.fillRect(0,0,w,h);x.strokeStyle='#b9c6cc';x.lineWidth=3;for(let i=0;i<=4;i++){x.beginPath();x.moveTo(i*64,0);x.lineTo(i*64,h);x.stroke();x.beginPath();x.moveTo(0,i*64);x.lineTo(w,i*64);x.stroke()}}),
 grass:tex(256,256,(x,w,h)=>{x.fillStyle='#8fd16a';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.fillStyle=Math.random()<.5?'#7cc25a':'#a3dc7c';x.fillRect(Math.random()*w,Math.random()*h,2,5)}}),
 board:tex(512,256,(x,w,h)=>{x.fillStyle='#fdfdfd';x.fillRect(0,0,w,h);x.font='bold 34px monospace';x.fillStyle='#2f7bf5';x.fillText('print("Salam!")',24,70);x.fillStyle='#e85d75';x.fillText('if robot.see():',24,130);x.fillStyle='#2fbf71';x.fillText('   turn_left()',24,180);x.strokeStyle='#ffb020';x.lineWidth=6;x.beginPath();x.arc(430,90,40,0,7);x.stroke()}),
 screen:tex(128,80,(x,w,h)=>{x.fillStyle='#1e2a4a';x.fillRect(0,0,w,h);const cs=['#ffb020','#2f7bf5','#9b5de5','#2fbf71'];for(let i=0;i<5;i++){x.fillStyle=cs[i%4];x.fillRect(10+(i%2)*10,8+i*13,50+((i*17)%30),10)}x.fillStyle='#5fb0ff';x.fillRect(86,10,32,60)}),
 poster1:tex(256,340,(x,w,h)=>{x.fillStyle='#1b2a6b';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='900 120px sans-serif';x.textAlign='center';x.fillText('</>',w/2,200);x.font='900 34px sans-serif';x.fillStyle='#ffb020';x.fillText('CODE',w/2,280)}),
 poster2:tex(256,340,(x,w,h)=>{x.fillStyle='#ffb020';x.fillRect(0,0,w,h);x.fillStyle='#1b2a6b';x.fillRect(78,90,100,90);x.fillRect(110,60,36,30);x.fillStyle='#fff';x.beginPath();x.arc(108,135,14,0,7);x.arc(148,135,14,0,7);x.fill();x.fillStyle='#1b2a6b';x.fillRect(60,190,136,26);x.font='900 40px sans-serif';x.textAlign='center';x.fillText('STEAM',w/2,290)}),
 logo:tex(512,200,(x,w,h)=>{x.fillStyle='#1b2a6b';x.beginPath();x.roundRect?x.roundRect(0,0,w,h,40):x.rect(0,0,w,h);x.fill();x.fillStyle='#fff';x.font='900 84px Nunito,sans-serif';x.textAlign='center';x.fillText('Erjeller',w/2,105);x.fillStyle='#5fb0ff';x.font='800 40px Nunito,sans-serif';x.fillText('IT Centre  </>',w/2,160)})
};

/* ---------------- 3D ---------------- */
if(HAS_GL){try{
const R=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=THREE.sRGBEncoding;
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();
const skyT=new THREE.CanvasTexture(tex(4,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5fb3ff');g.addColorStop(.6,'#bfe6ff');g.addColorStop(1,'#eaf7ff');x.fillStyle=g;x.fillRect(0,0,w,h)}));skyT.encoding=THREE.sRGBEncoding;
scene.background=skyT;scene.fog=new THREE.Fog('#cdeeff',70,150);
const cam=new THREE.PerspectiveCamera(45,1,.1,200);
const ctl=new THREE.OrbitControls(cam,canvas);
ctl.target.set(0,0.8,0.8);ctl.enableDamping=true;ctl.maxPolarAngle=1.35;ctl.minPolarAngle=.3;ctl.minDistance=6;ctl.maxDistance=55;ctl.minAzimuthAngle=-1.2;ctl.maxAzimuthAngle=1.2;
scene.add(new THREE.HemisphereLight('#ffffff','#8fae84',.75));
const sun=new THREE.DirectionalLight('#fff1dc',.85);sun.position.set(10,20,14);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0005;
Object.assign(sun.shadow.camera,{left:-24,right:24,top:16,bottom:-16});scene.add(sun);
const MC={};const M=(c,o)=>{const k=c+(o?JSON.stringify(o):'');return MC[k]||(MC[k]=new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85,metalness:0},o||{})))};
const TM=(cv,rep,o)=>{const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1])}return new THREE.MeshStandardMaterial(Object.assign({map:t,roughness:.8},o||{}))};
function box(w,h,d,m,x,y,z,par,noShadow){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof m==='string'?M(m):m);o.position.set(x,y,z);o.castShadow=!noShadow;o.receiveShadow=true;(par||scene).add(o);return o}
function cyl(rt,rb,h,m,x,y,z,par,seg){const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||14),typeof m==='string'?M(m):m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;(par||scene).add(o);return o}
function ball(r,m,x,y,z,par,sx,sy,sz){const o=new THREE.Mesh(new THREE.SphereGeometry(r,18,14),typeof m==='string'?M(m):m);o.position.set(x,y,z);o.scale.set(sx||1,sy||1,sz||1);o.castShadow=true;(par||scene).add(o);return o}
const roomX=i=>(i-(ROOMS-1)/2)*(RW+GAP);
const W=ROOMS*(RW+GAP);
// outside
const g0=new THREE.Mesh(new THREE.PlaneGeometry(140,90),TM(PIC.grass,[30,20]));g0.rotation.x=-Math.PI/2;g0.position.y=-.25;g0.receiveShadow=true;scene.add(g0);
box(W+3,.3,RD+5.2,'#e8e2d6',0,-.15,1.4,null,true);                           // building slab
box(W+1,.06,2.6,TM(PIC.tiles,[16,1.3]),0,.02,RD/2+1.3,null,true);            // corridor
for(const[x,z,s]of[[-W/2-4,-3,1.2],[-W/2-6,3,1],[W/2+4,-2,1.3],[W/2+6.5,3.5,1],[-W/2-3,RD/2+6,1.1],[W/2+3,RD/2+6.5,1.2],[-8,-RD/2-6,1.3],[8,-RD/2-6.5,1.2],[-W/2-2,-RD/2-3,1],[W/2+2,-RD/2-3.5,1.1]]){
  cyl(.18*s,.25*s,1.4*s,'#8b5a2b',x,.45*s,z);ball(1.1*s,'#4caf50',x,1.9*s,z);ball(.8*s,'#66bb6a',x+.5*s,2.5*s,z+.2*s);ball(.7*s,'#43a047',x-.5*s,2.3*s,z-.3*s)}
for(const x of[-W/2+1,-W/2+6,W/2-6,W/2-1]){ball(.45,'#5cb85c',x,.15,RD/2+3.4,null,1.3,.8,1)}
// entrance sign
{const p=new THREE.Mesh(new THREE.PlaneGeometry(4.2,1.64),new THREE.MeshBasicMaterial({map:(()=>{const t=new THREE.CanvasTexture(PIC.logo);t.encoding=THREE.sRGBEncoding;return t})(),transparent:true}));
 p.position.set(0,WH+3.1,-RD/2-.3);p.scale.setScalar(1.3);scene.add(p)}
const FG=[],signs=[],screens=TM(PIC.screen,null,{emissive:'#5fb0ff',emissiveIntensity:.35,emissiveMap:null});
screens.emissiveMap=screens.map;
for(let i=0;i<ROOMS;i++){
  const x=roomX(i),g=new THREE.Group();g.position.x=x;scene.add(g);
  const fl=new THREE.Mesh(new THREE.BoxGeometry(RW,.1,RD),i===LAB?TM(PIC.tiles,[4,3.5]):TM(PIC.planks,[2,2]));fl.position.y=.0;fl.receiveShadow=true;g.add(fl);
  box(RW+.2,WH,.2,WALLS[i],0,WH/2,-RD/2,g);
  box(RW+.2,.16,.24,'#ffffff',0,.08,-RD/2+.05,g);                           // baseboard
  box(.2,WH,RD,WALLS[i],-RW/2,WH/2,0,g);
  if(i===ROOMS-1)box(.2,WH,RD,WALLS[i],RW/2,WH/2,0,g);
  box(RW+.2,.3,.26,'#1b2a6b',0,WH+.05,-RD/2,g);
  // window with frame and sky
  box(2.4,1.2,.05,M('#bfe6ff',{emissive:'#bfe6ff',emissiveIntensity:.35}),-2.4,1.55,-RD/2+.12,g,true);
  box(2.6,.1,.12,'#ffffff',-2.4,.95,-RD/2+.16,g);box(2.6,.1,.12,'#ffffff',-2.4,2.15,-RD/2+.16,g);box(.1,1.3,.12,'#ffffff',-2.4,1.55,-RD/2+.16,g);
  // whiteboard
  const wb=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.2),TM(PIC.board));wb.position.set(1.3,1.5,-RD/2+.12);g.add(wb);
  box(2.5,.07,.14,'#9aa6bf',1.3,.88,-RD/2+.17,g);
  // poster + clock
  const pst=new THREE.Mesh(new THREE.PlaneGeometry(.7,.93),TM(i%2?PIC.poster2:PIC.poster1));pst.position.set(3.35,1.6,-RD/2+.12);g.add(pst);
  cyl(.22,.22,.05,'#ffffff',-.55,2.2,-RD/2+.13,g,20).rotation.x=Math.PI/2;
  const fg=new THREE.Group();g.add(fg);FG.push(fg);
  // plant + shelf
  cyl(.22,.17,.4,'#c56a3c',-RW/2+.45,.2,-RD/2+.45,fg);ball(.38,'#4caf50',-RW/2+.45,.75,-RD/2+.45,fg);ball(.28,'#66bb6a',-RW/2+.6,1.0,-RD/2+.4,fg);
  box(.4,1.4,1.4,'#b07a4a',-RW/2+.32,.7,1.2,fg);
  for(let b=0;b<6;b++)box(.28,.3,.12,SHIRTS[(b+i)%8],-RW/2+.3,.95+(b>2?.42:0)-.2,.75+(b%3)*.35,fg);
  // teacher desk
  box(1.6,.75,.7,'#2f7bf5',1.3,.38,-RD/2+1.2,fg);box(1.7,.06,.8,'#ffffff',1.3,.78,-RD/2+1.2,fg);
  // 12 desks
  for(const[dx,dz]of DESKS){
    box(1.35,.07,.7,'#f4d7a8',dx,.62,dz,fg);for(const ox of[-.6,.6])for(const oz of[-.28,.28])box(.06,.6,.06,'#8d99b0',dx+ox,.3,dz+oz,fg,true);
    box(.6,.38,.05,'#1b2a6b',dx,.9,dz-.2,fg);const sc=new THREE.Mesh(new THREE.PlaneGeometry(.52,.31),screens);sc.position.set(dx,.9,dz-.172);fg.add(sc);box(.08,.12,.08,'#1b2a6b',dx,.7,dz-.2,fg,true);
    box(.42,.02,.14,'#e8edf6',dx,.67,dz+.08,fg,true);
    if(i===LAB){box(.24,.14,.24,'#ff7043',dx+.45,.73,dz+.05,g);ball(.05,'#ffd23f',dx+.45,.84,dz+.05,g)}
    box(.48,.06,.44,'#ffb020',dx,.42,dz+.62,fg);box(.48,.42,.06,'#ffb020',dx,.66,dz+.85,fg);cyl(.04,.04,.4,'#8d99b0',dx,.2,dz+.62,fg,8);
  }
  const cv=document.createElement('canvas');cv.width=512;cv.height=160;const tx=new THREE.CanvasTexture(cv);tx.encoding=THREE.sRGBEncoding;
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,depthTest:false}));sp.scale.set(5.2,1.62,1);sp.position.set(x,WH+1.25,-RD/2);sp.renderOrder=5;scene.add(sp);signs.push({cv,tx});
}
function drawSign(i,title,sub,on){
  const{cv,tx}=signs[i],x=cv.getContext('2d');x.clearRect(0,0,512,160);
  x.fillStyle=on?'#1b2a6b':'rgba(255,255,255,.9)';x.beginPath();x.roundRect?x.roundRect(8,8,496,144,36):x.rect(8,8,496,144);x.fill();
  x.fillStyle=on?'#fff':'#5a6a90';x.textAlign='center';x.font='900 50px Nunito,sans-serif';x.fillText(title,256,70,470);
  x.font='800 34px Nunito,sans-serif';x.fillStyle=on?'#9cc8ff':'#8ea0c4';x.fillText(sub,256,122,470);tx.needsUpdate=true;
}
const kidG=new THREE.Group();scene.add(kidG);
const G={body:new THREE.CylinderGeometry(.2,.25,.48,14),head:new THREE.SphereGeometry(.22,20,16),hair:new THREE.SphereGeometry(.235,20,10,0,Math.PI*2,0,Math.PI/2),arm:new THREE.CylinderGeometry(.06,.06,.4,8),leg:new THREE.BoxGeometry(.12,.12,.42),tail:new THREE.SphereGeometry(.09,10,8)};
function person(shirt,skin,hair,girl,adult,seed){
  if(MOD.ready)return personM(girl,adult,seed??(shirt+skin+hair).length);
  const g=new THREE.Group();
  const b=new THREE.Mesh(G.body,M(shirt));b.position.y=adult?1.05:.68;b.castShadow=true;g.add(b);
  const hd=new THREE.Mesh(G.head,M(skin));hd.position.y=adult?1.5:1.12;hd.castShadow=true;g.add(hd);
  const hr=new THREE.Mesh(G.hair,M(hair));hr.position.y=hd.position.y+.03;g.add(hr);
  if(girl){for(const s of[-1,1]){const t=new THREE.Mesh(G.tail,M(hair));t.position.set(.22*s,hd.position.y-.02,.05);g.add(t)}}
  for(const s of[-1,1]){const a=new THREE.Mesh(G.arm,M(shirt));a.position.set(.24*s,b.position.y+.02,adult?0:-.16);a.rotation.x=adult?0:-1.1;g.add(a);
    if(adult){const l=new THREE.Mesh(G.leg,M('#34405e'));l.scale.set(1,1,.3);l.position.set(.1*s,.4,0);l.scale.y=6.5;g.add(l)}
    else{const l=new THREE.Mesh(G.leg,M('#34405e'));l.position.set(.09*s,.42,-.18);g.add(l)}}
  if(adult)g.scale.setScalar(1.05);
  return g;
}
build3D=function(){
  while(kidG.children.length)kidG.remove(kidG.children[0]);
  for(let r=0;r<ROOMS;r++){
    const g=viewGroup(r);
    drawSign(r,roomN(r+1),g?cN(g.course)+' · '+g.kids.length+'/'+MAX+' · '+tName(g.t):tr('free'),!!g);
    if(!g)continue;
    g.kids.forEach((k,i)=>{const m=person(k.shirt,SKIN[k.id%4],HAIR[k.id%4],k.girl,false,k.id);const sc=.78+(k.age-6)*.035;m.scale.setScalar(sc);if(m.userData.inner)m.userData.inner.position.y=.46/sc-.03;
      m.position.set(roomX(r)+DESKS[i][0],0,DESKS[i][1]+.62);m.rotation.y=m.userData.model?Math.PI:0;m.userData.ph=k.id;kidG.add(m)});
    const t=person(TCH[g.t][4],SKIN[(g.t+1)%4],HAIR[g.t%4],[0,1,2].includes(g.t),true,g.t+3);t.position.set(roomX(r)-.2,0,-RD/2+1.1);t.rotation.y=0;t.userData.teach=1;t.userData.ph=g.t;kidG.add(t);
  }
};
// Erjel Pishik (simple shapes until the real 3D cat)
const cat=new THREE.Group();scene.add(cat);
const white=M('#ffffff'),blue=M('#5aa8ff'),navy=M('#1b2a6b'),pink=M('#ff9fb3');
function sph(r,mat,x,y,z,sx,sy,sz,par){return ball(r,mat,x,y,z,par||cat,sx,sy,sz)}
sph(.42,navy,0,.62,0,1,1.05,.9);
{const p=new THREE.Mesh(new THREE.PlaneGeometry(.42,.21),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(tex(128,64,(x)=>{x.fillStyle='#fff';x.font='900 46px Nunito,monospace';x.textAlign='center';x.fillText('</>',64,48)})),transparent:true}));p.position.set(0,.62,.385);cat.add(p)}
box(.5,.5,.25,navy,0,.75,-.42,cat);
sph(.13,white,-.2,.2,.12,1,.7,1.2);sph(.13,white,.2,.2,.12,1,.7,1.2);
sph(.12,navy,-.4,.7,.05,1,1.4,1);sph(.12,navy,.4,.7,.05,1,1.4,1);sph(.1,white,-.43,.5,.1);sph(.1,white,.43,.5,.1);
const head=new THREE.Group();head.position.y=1.32;cat.add(head);
sph(.5,white,0,0,0,1.1,.95,1,head);sph(.22,blue,0,.32,-.05,1.4,.6,1,head);sph(.16,white,0,-.12,.38,1.3,.8,.8,head);sph(.045,pink,0,-.04,.5,1,.8,1,head);
for(const s of[-1,1]){
  sph(.13,white,.2*s,.06,.4,.9,1.1,.6,head);sph(.1,M('#2f6fe0'),.2*s,.05,.46,.9,1.1,.5,head);sph(.05,M('#0b1a40'),.2*s,.05,.5,1,1,.5,head);sph(.025,M('#ffffff',{emissive:'#ffffff',emissiveIntensity:.6}),.22*s,.1,.53,1,1,1,head);
  const ear=new THREE.Mesh(new THREE.ConeGeometry(.17,.36,16),blue);ear.position.set(.3*s,.42,0);ear.rotation.z=-.35*s;ear.castShadow=true;head.add(ear);
  const ie=new THREE.Mesh(new THREE.ConeGeometry(.1,.24,16),pink);ie.position.set(.3*s,.4,.06);ie.rotation.z=-.35*s;head.add(ie);
}
const tail=new THREE.Group();tail.position.set(0,.4,-.35);cat.add(tail);
for(let i=0;i<5;i++)sph(.12+i*.015,i>2?blue:white,0,i*.12,-i*.06,1,1,1,tail);
cat.scale.setScalar(1.5);
const path=[[-W/2+2,RD/2+1.3],[-5,RD/2+1.4],[4,RD/2+1.2],[W/2-2,RD/2+1.3]];
let catT=.15,catDir=1,catPause=0;
const ray=new THREE.Raycaster(),pt=new THREE.Vector2();
canvas.addEventListener('pointerdown',e=>downAt=[e.clientX,e.clientY]);
canvas.addEventListener('pointerup',e=>{
  if(!downAt||Math.hypot(e.clientX-downAt[0],e.clientY-downAt[1])>8)return;
  pt.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(pt,cam);
  if(ray.intersectObject(cat,true).length){catJump=1;say(pick(TX.tips[LI[lang]]))}
});
/*MODELS*/
/*WALK*/
function resize(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;
  const far=w<h?34:28;if(!walkOn)cam.position.set(0,far*.62,far*.8);cam.fov=w<h?62:45;cam.updateProjectionMatrix()}
const v3=new THREE.Vector3();let last=performance.now();
function frame(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;
  let walking;
  if(walkOn)walking=walkStep(dt,now);else{
  if(catPause>0)catPause-=dt;else{catT+=dt*.05*catDir;if(catT>1||catT<0){catDir*=-1;catT=Math.max(0,Math.min(1,catT));catPause=2}}
  const seg=catT*(path.length-1),i=Math.min(path.length-2,Math.floor(seg)),f=seg-i;
  cat.position.x=path[i][0]+(path[i+1][0]-path[i][0])*f;cat.position.z=path[i][1]+(path[i+1][1]-path[i][1])*f;
  walking=catPause<=0;const tr0=walking?(catDir>0?Math.PI/2:-Math.PI/2):0;cat.rotation.y+=(tr0-cat.rotation.y)*.1;}
  let y=walking?Math.abs(Math.sin(now/160))*.08:0;if(catJump>0){catJump-=dt*1.6;y+=Math.sin(Math.max(0,catJump)*Math.PI)*.9}
  cat.position.y=y+(walkOn?walkY:0);head.rotation.z=Math.sin(now/500)*.08;tail.rotation.x=Math.sin(now/300)*.3;tail.rotation.z=Math.sin(now/420)*.3;
  for(const k of kidG.children){if(k.userData.mixer){k.userData.mixer.update(dt);if(k.userData.teach)k.position.x+=Math.sin(now/1700+(k.userData.ph||0))*.002;continue}const ph=k.userData.ph||0;k.children[1].position.y=(k.userData.teach?1.5:1.12)+Math.sin(now/400+ph)*.02;
    k.rotation.y=k.userData.teach?Math.sin(now/1300+ph)*.5:Math.sin(now/900+ph)*.12;if(k.userData.teach)k.position.x+=Math.sin(now/1700+ph)*.002}
  if(walkOn)walkCam(dt,now);else ctl.update();R.render(scene,cam);
  if(bub.classList.contains('on')){v3.set(cat.position.x,cat.position.y+2.6,cat.position.z).project(cam);
    bub.style.left=Math.max(150,Math.min(innerWidth-150,(v3.x*.5+.5)*innerWidth))+'px';bub.style.top=Math.max(130,(-v3.y*.5+.5)*innerHeight)+'px';if(now>bubT)bub.classList.remove('on')}
  requestAnimationFrame(frame);
}
addEventListener('resize',resize);resize();requestAnimationFrame(frame);
if(document.fonts)document.fonts.ready.then(()=>build3D());
mode3D=true;
}catch(e){console.warn('3D failed, using 2D view',e)}}

/* ---------------- 2D picture (Claude app viewer without WebGL) ---------------- */
if(!mode3D){
  const old=canvas;canvas=old.cloneNode(false);old.replaceWith(canvas);
  const ctx=canvas.getContext('2d');const K=.55;
  let Wd=0,H=0,dpr=1,lay=null,catX=.1,catDir=1,catPause=0,catHit=null;
  const pat={};
  function resize(){dpr=Math.min(devicePixelRatio||1,2);Wd=innerWidth;H=innerHeight;canvas.width=Wd*dpr;canvas.height=H*dpr;layout()}
  function layout(){
    const top=($('hud').getBoundingClientRect().bottom||80)+44,bot=H-($('bar').getBoundingClientRect().height||80)-70;
    const cols=Wd<H*0.9?2:4,rows=Math.ceil(ROOMS/cols),gap=12;
    const rh=s=>(WH+RD*K+1.6)*s;
    let s=(Wd-28-(cols-1)*gap)/cols/(RW*1.15+.6);
    s=Math.min(s,(bot-top-(rows-1)*gap-60)/rows/(WH+RD*K+1.6));
    const rw=(RW*1.15+.6)*s,tw=cols*rw+(cols-1)*gap,th=rows*rh(s)+(rows-1)*gap;
    const x0=(Wd-tw)/2,y0=top+Math.max(0,(bot-top-th-60)/2);
    lay={s,rooms:[...Array(ROOMS)].map((_,i)=>({x:x0+(i%cols)*(rw+gap),y:y0+Math.floor(i/cols)*(rh(s)+gap),w:rw})),corY:y0+th+28,x0,tw,y0,th};
  }
  const rr=(x,y,w,h,r)=>{ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()};
  const poly=(pts,fill,stroke)=>{ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke()}};
  const img=(cv,pts)=>{ // draw a picture on a flat quad (front-facing, so a plain rectangle)
    const[a,,c]=[pts[0],pts[1],pts[2]];ctx.drawImage(cv,Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.abs(c[0]-a[0]),Math.abs(c[1]-a[1]))};
  function drawRoom(i,now){
    const R0=lay.rooms[i],s=lay.s,cx=R0.x+R0.w/2,by=R0.y+1.4*s+WH*s;
    const P=(x,z,y)=>{const f=1+.15*(z+RD/2)/RD;return[cx+x*s*f,by+(z+RD/2)*s*K-y*s]};
    const g=viewGroup(i);
    // floor with planks
    const fp=[P(-RW/2,-RD/2,0),P(RW/2,-RD/2,0),P(RW/2,RD/2,0),P(-RW/2,RD/2,0)];
    poly(fp,i===LAB?'#d3dde2':'#e2bb86');
    ctx.save();ctx.beginPath();fp.forEach((p,k)=>k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.clip();
    ctx.strokeStyle=i===LAB?'rgba(120,140,150,.35)':'rgba(120,80,40,.22)';ctx.lineWidth=1;
    for(let z=-RD/2;z<=RD/2;z+=i===LAB?.9:.5){const a=P(-RW/2,z,0),b=P(RW/2,z,0);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()}
    if(i===LAB)for(let x=-RW/2;x<=RW/2;x+=.9){const a=P(x,-RD/2,0),b=P(x,RD/2,0);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()}
    ctx.restore();
    // back wall
    poly([P(-RW/2,-RD/2,0),P(RW/2,-RD/2,0),P(RW/2,-RD/2,WH),P(-RW/2,-RD/2,WH)],WALLS[i],'#d7deea');
    poly([P(-RW/2,-RD/2,0),P(RW/2,-RD/2,0),P(RW/2,-RD/2,.15),P(-RW/2,-RD/2,.15)],'#ffffff');
    poly([P(-RW/2,-RD/2,WH),P(RW/2,-RD/2,WH),P(RW/2,-RD/2,WH+.3),P(-RW/2,-RD/2,WH+.3)],'#1b2a6b');
    poly([P(-3.6,-RD/2,.95),P(-1.2,-RD/2,.95),P(-1.2,-RD/2,2.15),P(-3.6,-RD/2,2.15)],'#bfe6ff','#ffffff');
    {const a=P(-2.4,-RD/2,.95),b=P(-2.4,-RD/2,2.15);ctx.strokeStyle='#fff';ctx.lineWidth=Math.max(1,s*.08);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()}
    img(PIC.board,[P(.1,-RD/2,2.1),0,P(2.5,-RD/2,.9)]);
    img(i%2?PIC.poster2:PIC.poster1,[P(3,-RD/2,2.05),0,P(3.7,-RD/2,1.12)]);
    {const c=P(-.55,-RD/2,2.2);ctx.fillStyle='#fff';ctx.strokeStyle='#1b2a6b';ctx.lineWidth=Math.max(1,s*.04);ctx.beginPath();ctx.arc(c[0],c[1],.22*s,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(c[0],c[1]);ctx.lineTo(c[0],c[1]-.15*s);ctx.moveTo(c[0],c[1]);ctx.lineTo(c[0]+.1*s,c[1]);ctx.stroke()}
    for(const sx of[-1,1])poly([P(sx*RW/2,-RD/2,0),P(sx*RW/2,-RD/2,WH),P(sx*RW/2,RD/2,WH*.25),P(sx*RW/2,RD/2,0)],'rgba(236,241,250,.92)','#cfd9ec');
    const items=[];
    const box=(x,z,w,d,h,y0,top,front)=>{poly([P(x-w/2,z-d/2,y0+h),P(x+w/2,z-d/2,y0+h),P(x+w/2,z+d/2,y0+h),P(x-w/2,z+d/2,y0+h)],top);poly([P(x-w/2,z+d/2,y0),P(x+w/2,z+d/2,y0),P(x+w/2,z+d/2,y0+h),P(x-w/2,z+d/2,y0+h)],front)};
    const shadow=(x,z,w,d)=>{const c=P(x,z,0);ctx.fillStyle='rgba(60,40,20,.13)';ctx.beginPath();ctx.ellipse(c[0],c[1],w*s*.55,d*s*K*.6,0,0,7);ctx.fill()};
    const human=(x,z,shirt,sk,hr,girl,sc,adult,bob)=>{
      const b=P(x,z,adult?.9:.45),hd=P(x,z,(adult?1.55:1.12)*sc+bob);
      if(adult){ctx.fillStyle='#34405e';ctx.fillRect(b[0]-.16*s,b[1],.13*s,.85*s);ctx.fillRect(b[0]+.03*s,b[1],.13*s,.85*s)}
      ctx.fillStyle=shirt;ctx.beginPath();ctx.ellipse(b[0],b[1]-.25*s*sc,.27*s*sc,.34*s*sc,0,0,7);ctx.fill();
      ctx.strokeStyle=shirt;ctx.lineWidth=.12*s*sc;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(b[0]-.24*s*sc,b[1]-.38*s*sc);ctx.lineTo(b[0]-.3*s*sc,b[1]-(adult?.05:.5)*s*sc);ctx.moveTo(b[0]+.24*s*sc,b[1]-.38*s*sc);ctx.lineTo(b[0]+.3*s*sc,b[1]-(adult?.05:.5)*s*sc);ctx.stroke();
      ctx.fillStyle=sk;ctx.beginPath();ctx.arc(hd[0],hd[1],.22*s*sc,0,7);ctx.fill();
      ctx.fillStyle=hr;ctx.beginPath();ctx.arc(hd[0],hd[1],.235*s*sc,Math.PI,0);ctx.fill();
      if(adult){ctx.fillStyle='#14203f';ctx.beginPath();ctx.arc(hd[0]-.07*s,hd[1]+.02*s,.025*s,0,7);ctx.arc(hd[0]+.07*s,hd[1]+.02*s,.025*s,0,7);ctx.fill();ctx.strokeStyle='#14203f';ctx.lineWidth=Math.max(1,.02*s);ctx.beginPath();ctx.arc(hd[0],hd[1]+.07*s,.06*s,.2,Math.PI-.2);ctx.stroke()}
      else{ctx.beginPath();ctx.arc(hd[0],hd[1]+.02*s,.2*s*sc,0,Math.PI);ctx.fill()}
      if(girl){ctx.beginPath();ctx.arc(hd[0]-.24*s*sc,hd[1],.09*s*sc,0,7);ctx.arc(hd[0]+.24*s*sc,hd[1],.09*s*sc,0,7);ctx.fill()}
    };
    items.push([-RD/2+.4,()=>{const p=P(-RW/2+.5,-RD/2+.5,0);ctx.fillStyle='#c56a3c';ctx.fillRect(p[0]-.2*s,p[1]-.4*s,.4*s,.4*s);ctx.fillStyle='#4caf50';ctx.beginPath();ctx.arc(p[0],p[1]-.75*s,.38*s,0,7);ctx.fill();ctx.fillStyle='#66bb6a';ctx.beginPath();ctx.arc(p[0]+.18*s,p[1]-1*s,.26*s,0,7);ctx.fill()}]);
    items.push([-RD/2+1.2,()=>{shadow(1.3,-RD/2+1.2,1.7,.8);box(1.3,-RD/2+1.2,1.7,.8,.78,0,'#ffffff','#2f7bf5')}]);
    if(g){const t=g.t;items.push([-RD/2+1.0,()=>human(-.2+Math.sin(now/1700+t)*.4,-RD/2+1.0,TCH[t][4],SKIN[(t+1)%4],HAIR[t%4],[0,1,2].includes(t),1,true,Math.sin(now/500+t)*.02)])}
    const kids=g?g.kids:[];
    DESKS.forEach(([dx,dz],k)=>{const kid=kids[k];
      items.push([dz,()=>{shadow(dx,dz,1.35,.7);
        box(dx,dz,1.35,.7,.07,.6,'#f4d7a8','#d6b27c');
        poly([P(dx-.3,dz-.2,.72),P(dx+.3,dz-.2,.72),P(dx+.3,dz-.2,1.1),P(dx-.3,dz-.2,1.1)],'#1b2a6b');
        img(PIC.screen,[P(dx-.25,dz-.19,1.06),0,P(dx+.25,dz-.19,.76)]);
        if(i===LAB)box(dx+.45,dz+.05,.24,.24,.14,.67,'#ff8a5c','#e85a2a');}]);
      items.push([dz+.62,()=>{
        box(dx,dz+.62,.48,.44,.06,.4,'#ffc94d','#e0a21a');
        if(kid){const sc=.8+(kid.age-6)*.035;human(dx,dz+.62,kid.shirt,SKIN[kid.id%4],HAIR[kid.id%4],kid.girl,sc,false,Math.sin(now/400+kid.id)*.03)}
        box(dx,dz+.85,.48,.06,.42,.45,'#ffc94d','#f0b030');}]);
    });
    items.sort((a,b)=>a[0]-b[0]).forEach(it=>it[1]());
    const sw=R0.w*.8,sh=1.1*s,sx=cx-sw/2,sy=R0.y;
    rr(sx,sy,sw,sh,sh*.3);ctx.fillStyle=g?'#1b2a6b':'rgba(255,255,255,.94)';ctx.fill();
    ctx.textAlign='center';ctx.fillStyle=g?'#fff':'#5a6a90';ctx.font='900 '+Math.round(sh*.38)+'px Nunito,sans-serif';ctx.fillText(roomN(i+1),cx,sy+sh*.45,sw-10);
    ctx.fillStyle=g?'#9cc8ff':'#8ea0c4';ctx.font='800 '+Math.round(sh*.26)+'px Nunito,sans-serif';ctx.fillText(g?cN(g.course)+' · '+g.kids.length+'/'+MAX+' · '+tName(g.t):tr('free'),cx,sy+sh*.82,sw-10);
  }
  function drawCat(x,y,s,now){
    const j=catJump>0?Math.sin(Math.max(0,catJump)*Math.PI)*.9*s:0,bob=catPause<=0?Math.abs(Math.sin(now/160))*.08*s:0;y-=j+bob;
    const c=(cx,cy,r,col,sx,sy)=>{ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x+cx*s,y-cy*s,r*s*(sx||1),r*s*(sy||1),0,0,7);ctx.fill()};
    ctx.fillStyle='rgba(0,0,0,.14)';ctx.beginPath();ctx.ellipse(x,y+j+bob,.55*s,.15*s,0,0,7);ctx.fill();
    const tw=Math.sin(now/300)*.15;for(let i=0;i<5;i++)c(-.35-i*.06-tw*i*.2,.3+i*.13,.12+i*.015,i>2?'#5aa8ff':'#ffffff');
    c(-.2,.1,.14,'#fff',1,.7);c(.2,.1,.14,'#fff',1,.7);c(0,.62,.42,'#1b2a6b',1,1.05);
    ctx.fillStyle='#fff';ctx.font='900 '+Math.round(.28*s)+'px Nunito,monospace';ctx.textAlign='center';ctx.fillText('</>',x,y-.55*s);
    c(-.43,.5,.1,'#fff');c(.43,.5,.1,'#fff');
    const hy=1.32+Math.sin(now/500)*.02;
    for(const sx of[-1,1]){ctx.fillStyle='#5aa8ff';ctx.beginPath();ctx.moveTo(x+.12*sx*s,y-(hy+.3)*s);ctx.lineTo(x+.5*sx*s,y-(hy+.75)*s);ctx.lineTo(x+.48*sx*s,y-(hy+.15)*s);ctx.fill();
      ctx.fillStyle='#ff9fb3';ctx.beginPath();ctx.moveTo(x+.2*sx*s,y-(hy+.3)*s);ctx.lineTo(x+.45*sx*s,y-(hy+.62)*s);ctx.lineTo(x+.43*sx*s,y-(hy+.25)*s);ctx.fill()}
    c(0,hy,.5,'#ffffff',1.1,.95);c(0,hy+.32,.2,'#5aa8ff',1.4,.6);c(0,hy-.14,.16,'#ffffff',1.3,.8);
    for(const sx of[-1,1]){c(.2*sx,hy+.05,.13,'#fff',.9,1.1);c(.2*sx,hy+.04,.1,'#2f6fe0',.9,1.1);c(.2*sx,hy+.04,.05,'#0b1a40');c(.23*sx,hy+.09,.025,'#fff')}
    c(0,hy-.05,.045,'#ff9fb3',1,.8);
    ctx.strokeStyle='#c9d3e6';ctx.lineWidth=Math.max(1,.03*s);ctx.beginPath();ctx.ellipse(x,y-hy*s,.55*s,.48*s,0,0,7);ctx.stroke();
    catHit={x,y:y-.9*s,r:1.1*s,top:y-(hy+.8)*s};
  }
  const trees=[...Array(10)].map((_,i)=>({x:Math.random(),y:Math.random(),r:.5+Math.random()*.6,side:i%2}));
  let last=performance.now();
  function frame(now){
    const dt=Math.min(.05,(now-last)/1000);last=now;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#5fb3ff');sky.addColorStop(.55,'#cdeeff');sky.addColorStop(.56,'#8fd16a');sky.addColorStop(1,'#7cc25a');
    ctx.fillStyle=sky;ctx.fillRect(0,0,Wd,H);
    const s=lay.s;
    for(const t of trees){const x=t.side?lay.x0+lay.tw+20+t.x*Math.max(0,Wd-lay.x0-lay.tw-40):20+t.x*Math.max(0,lay.x0-40),y=H*.58+t.y*H*.3;if(x<0||x>Wd)continue;
      ctx.fillStyle='#8b5a2b';ctx.fillRect(x-.15*s,y-1*s*t.r,.3*s,1*s*t.r);ctx.fillStyle='#4caf50';ctx.beginPath();ctx.arc(x,y-1.6*s*t.r,.9*s*t.r,0,7);ctx.fill();ctx.fillStyle='#66bb6a';ctx.beginPath();ctx.arc(x+.4*s*t.r,y-2*s*t.r,.6*s*t.r,0,7);ctx.fill()}
    ctx.fillStyle='rgba(0,0,0,.1)';rr(lay.x0-10,lay.y0+s*1.4,lay.tw+20,lay.th+lay.s*2.4,16);ctx.fill();
    ctx.fillStyle='#e8e2d6';rr(lay.x0-14,lay.y0+s*1.2,lay.tw+28,lay.th+lay.s*2.2,16);ctx.fill();
    ctx.fillStyle='#d9e2e6';ctx.fillRect(lay.x0-4,lay.corY-s*.7,lay.tw+8,s*1.3);
    ctx.strokeStyle='#c3ced3';ctx.lineWidth=1;for(let x=lay.x0;x<lay.x0+lay.tw;x+=s*1.2){ctx.beginPath();ctx.moveTo(x,lay.corY-s*.7);ctx.lineTo(x,lay.corY+s*.6);ctx.stroke()}
    for(let i=0;i<ROOMS;i++)drawRoom(i,now);
    if(catPause>0)catPause-=dt;else{catX+=dt*.05*catDir;if(catX>.95||catX<.05){catDir*=-1;catX=Math.max(.05,Math.min(.95,catX));catPause=2}}
    if(catJump>0)catJump-=dt*1.6;
    drawCat(lay.x0+catX*lay.tw,lay.corY+Math.max(s*1.1,26)*.3,Math.max(s*1.1,26),now);
    if(bub.classList.contains('on')&&catHit){bub.style.left=Math.max(150,Math.min(Wd-150,catHit.x))+'px';bub.style.top=Math.max(130,catHit.top-6)+'px';if(now>bubT)bub.classList.remove('on')}
    requestAnimationFrame(frame);
  }
  canvas.addEventListener('pointerup',e=>{if(catHit&&Math.hypot(e.clientX-catHit.x,e.clientY-catHit.y)<catHit.r){catJump=1;say(pick(TX.tips[LI[lang]]))}});
  $('bWalk').onclick=()=>{catJump=1;say(tr('walk2d'),7000)};
  addEventListener('resize',resize);resize();
  if(document.fonts)document.fonts.ready.then(layout);
  setTimeout(layout,300);
  requestAnimationFrame(frame);
}
S=load()||fresh();
render();
$('load').remove();
setTimeout(()=>showIntro(0),300);
window.__game={get S(){return S},render,nextWeek};
