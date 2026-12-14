// ---------- "Play as Erjel Pishik": walk around, attend lessons, fix computers, talk to people ----------
let walkOn=false,walkY=0,busy=0,busyItem=null,items=[],nearItem=null,itemsWeek=-1,wHelpT=0;
const keys=new Set(),joyV={x:0,y:0},RAD=.2,SPEED=3.2;
const mkG=new THREE.Group(),parG=new THREE.Group();scene.add(mkG);scene.add(parG);
function markTex(kind){
  const c=tex(128,128,(x,w,h)=>{
    const col={class:'#2f7bf5',teach:'#2fbf71',fix:'#e8443a',parent:'#ff8a3d'}[kind];
    x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.arc(66,60,44,0,7);x.fill();
    x.fillStyle=col;x.beginPath();x.arc(64,56,44,0,7);x.fill();
    x.beginPath();x.moveTo(52,92);x.lineTo(64,124);x.lineTo(76,92);x.fill();
    x.strokeStyle='#fff';x.lineWidth=6;x.beginPath();x.arc(64,56,40,0,7);x.stroke();
    x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';
    if(kind==='class'){x.fillRect(38,38,24,34);x.fillRect(66,38,24,34);x.fillStyle=col;x.fillRect(62,36,4,38)}
    else if(kind==='fix'){x.font='900 64px Nunito,sans-serif';x.fillText('!',64,60)}
    else{x.beginPath();x.ellipse(64,52,28,20,0,0,7);x.fill();x.beginPath();x.moveTo(48,64);x.lineTo(42,80);x.lineTo(60,68);x.fill();
      x.fillStyle=col;for(const dx of[-12,0,12]){x.beginPath();x.arc(64+dx,52,4,0,7);x.fill()}}
  });
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return new THREE.SpriteMaterial({map:t,depthTest:false});
}
const MK={class:markTex('class'),teach:markTex('teach'),fix:markTex('fix'),parent:markTex('parent')};
const PARENT_SPOTS=[[-W/2+3.2,RD/2+2.1],[W/2-3.4,RD/2+2.1],[-1.2,RD/2+2.2]];
function ensureWalk(){
  if(!S.walk||S.walk.w!==S.week)S.walk={w:S.week,done:[],parents:1};
  if(!S.broken)S.broken=[{r:1,d:5}];
}
function walkItems(){
  ensureWalk();items=[];itemsWeek=S.week;
  while(mkG.children.length)mkG.remove(mkG.children[0]);
  while(parG.children.length)parG.remove(parG.children[0]);
  const done=S.walk.done;
  for(let r=0;r<ROOMS;r++){const g=viewGroup(r);if(!g)continue;
    if(!done.includes('c'+r))items.push({k:'c'+r,type:'class',r,g,x:roomX(r),z:RD/2+.35,rad:1.1,my:2.3});
    if(!done.includes('t'+r))items.push({k:'t'+r,type:'teach',r,g,x:roomX(r)-.2,z:-RD/2+1.1,rad:1.6,my:2.4})}
  for(const b of S.broken)items.push({k:'b'+b.r+'_'+b.d,type:'fix',b,x:roomX(b.r)+DESKS[b.d][0],z:DESKS[b.d][1],rad:1.25,my:1.7});
  for(let i=0;i<Math.min(S.walk.parents,PARENT_SPOTS.length);i++){
    const[x,z]=PARENT_SPOTS[i],p=person(SHIRTS[(S.week+i*3)%8],SKIN[(S.week+i)%4],HAIR[(i+S.week)%4],(S.week+i)%2===0,true,S.week*3+i+7);
    p.position.set(x,0,z);p.rotation.y=p.userData.model?0:Math.PI;p.userData.ph=i*7;parG.add(p);
    if(!done.includes('p'+i))items.push({k:'p'+i,type:'parent',x,z,rad:1.3,my:2.5});
  }
  for(const it of items){const sp=new THREE.Sprite(MK[it.type]);sp.scale.set(.75,.75,1);sp.position.set(it.x,it.my,it.z);sp.renderOrder=6;sp.userData.it=it;it.sp=sp;mkG.add(sp)}
  mkG.visible=parG.visible=walkOn;
}
// solid boxes the cat can't walk through: [x0,z0,x1,z1]
const SOLID=[];
for(let r=0;r<ROOMS;r++){const x=roomX(r);
  SOLID.push([x-RW/2-.1,-RD/2-.2,x+RW/2+.1,-RD/2+.12],[x-RW/2-.12,-RD/2,x-RW/2+.12,RD/2]);
  if(r===ROOMS-1)SOLID.push([x+RW/2-.12,-RD/2,x+RW/2+.12,RD/2]);
  SOLID.push([x-RW/2,-RD/2,x-RW/2+.9,-RD/2+.9],[x-RW/2,.5,x-RW/2+.55,1.9],[x+.5,-RD/2+.85,x+2.1,-RD/2+1.55]);
  for(const[dx,dz]of DESKS)SOLID.push([x+dx-.675,dz-.35,x+dx+.675,dz+.35],[x+dx-.24,dz+.4,x+dx+.24,dz+.88]);
}
function collide(p){
  for(let n=0;n<2;n++)for(const[a,b,c,d]of SOLID){
    const qx=Math.max(a,Math.min(c,p.x)),qz=Math.max(b,Math.min(d,p.z)),dx=p.x-qx,dz=p.z-qz,dd=dx*dx+dz*dz;
    if(dd<RAD*RAD){if(dd>1e-6){const l=Math.sqrt(dd);p.x=qx+dx/l*RAD;p.z=qz+dz/l*RAD}
      else{const o=[p.x-a,c-p.x,p.z-b,d-p.z],m=Math.min(...o);if(m===o[0])p.x=a-RAD;else if(m===o[1])p.x=c+RAD;else if(m===o[2])p.z=b-RAD;else p.z=d+RAD}}
  }
  p.x=Math.max(-W/2+.4,Math.min(W/2-.4,p.x));p.z=Math.max(-RD/2+.3,Math.min(RD/2+2.5,p.z));
}
function walkStep(dt,now){
  if(itemsWeek!==S.week)walkItems();
  let mx=joyV.x,mz=joyV.y;
  if(keys.has('a')||keys.has('arrowleft'))mx-=1;if(keys.has('d')||keys.has('arrowright'))mx+=1;
  if(keys.has('w')||keys.has('arrowup'))mz-=1;if(keys.has('s')||keys.has('arrowdown'))mz+=1;
  const l=Math.hypot(mx,mz);if(l>1){mx/=l;mz/=l}
  const moving=!busy&&l>.08;
  if(moving){const p={x:cat.position.x+mx*SPEED*dt,z:cat.position.z+mz*SPEED*dt};collide(p);cat.position.x=p.x;cat.position.z=p.z;
    let a=Math.atan2(mx,mz)-cat.rotation.y;while(a>Math.PI)a-=Math.PI*2;while(a<-Math.PI)a+=Math.PI*2;cat.rotation.y+=a*Math.min(1,dt*12)}
  // fixing animation
  if(busy){busy-=dt;cat.rotation.y+=dt*9;walkY=Math.abs(Math.sin(now/90))*.12;if(busy<=0){busy=0;walkY=0;finish(busyItem)}}
  // nearest marker
  let best=null,bd=1e9;
  for(const it of items){const d=Math.hypot(it.x-cat.position.x,it.z-cat.position.z);if(d<it.rad&&d<bd){bd=d;best=it}
    it.sp.position.y=it.my+Math.sin(now/300+it.x)*.08;it.sp.scale.setScalar(it===nearItem?.95:.75)}
  if(best!==nearItem){nearItem=best;const b=$('wAct');b.classList.toggle('on',!!best);
    if(best)b.textContent=tr({class:'aClass',teach:'aTeach',fix:'aFix',parent:'aParent'}[best.type])}
  for(const p of parG.children){if(p.userData.mixer){p.userData.mixer.update(dt);continue}p.children[1].position.y=1.5+Math.sin(now/450+p.userData.ph)*.02;p.rotation.y=Math.PI+Math.sin(now/1500+p.userData.ph)*.4}
  if(wHelpT&&now>wHelpT){$('wHelp').style.opacity=0;wHelpT=0}
  return moving;
}
const camT=new THREE.Vector3(),camL=new THREE.Vector3();
function walkCam(dt){
  const port=innerWidth<innerHeight;
  camT.set(cat.position.x,port?7.5:5.6,cat.position.z+(port?7.2:6.4));
  cam.position.lerp(camT,Math.min(1,dt*4));
  camL.set(cat.position.x,.6,cat.position.z-1);cam.lookAt(camL);
}
function act(){
  const it=nearItem;if(!it||busy)return;
  if(it.type==='fix'){busy=1.2;busyItem=it;$('wAct').textContent=tr('fixing');return}
  finish(it);
}
function finish(it){
  ensureWalk();let msg;
  if(it.type==='fix'){S.broken=S.broken.filter(b=>b!==it.b);S.learn=clamp(S.learn+1);msg=tr('rFix')}
  else if(it.type==='class'){if(!running(it.g)){say(tr('rNoClass'));return}S.learn=clamp(S.learn+1);msg=tr('rClass')}
  else if(it.type==='teach'){S.learn=clamp(S.learn+1);msg=tr('rTeach',tName(it.g.t))}
  else{S.par=clamp(S.par+2);msg=pick(TX.rParent)[LI[lang]]}
  if(it.type!=='fix')S.walk.done.push(it.k);
  catJump=1;say(msg,4500);hud();save();walkItems();nearItem=null;$('wAct').classList.remove('on');
}
function startWalk(){
  // show the time slot with the most lessons, so there are classes to visit
  {let best=view,bn=-1;for(let v=0;v<2*SLOTS.length;v++){const n=S.groups.filter(g=>g.d*SLOTS.length+g.s===v).length;if(n>bn){bn=n;best=v}}if(best!==view){view=best;render()}}
  walkOn=true;document.body.classList.add('walk');$('panel').classList.remove('on');
  ctl.enabled=false;cat.scale.setScalar(.85);cat.position.set(0,0,RD/2+1.3);cat.rotation.y=Math.PI;
  walkItems();$('wHelp').style.opacity=1;wHelpT=performance.now()+6000;
}
function stopWalk(){
  walkOn=false;document.body.classList.remove('walk');ctl.enabled=true;cat.scale.setScalar(1.5);walkY=0;busy=0;
  mkG.visible=parG.visible=false;keys.clear();joyV.x=joyV.y=0;nearItem=null;$('wAct').classList.remove('on');resize();ctl.target.set(0,0.8,0.8);ctl.update();
}
window.__walkTp=(x,z)=>{cat.position.x=x;cat.position.z=z};window.__walkDbg=()=>({x:cat.position.x,z:cat.position.z,near:nearItem&&nearItem.k,items:items.map(i=>({k:i.k,type:i.type,x:i.x,z:i.z}))});
$('bWalk').onclick=startWalk;$('wExit').onclick=stopWalk;$('wAct').onclick=act;
addEventListener('keydown',e=>{if(!walkOn)return;const k=e.key.toLowerCase();
  if(['e',' ','enter'].includes(k)){act();e.preventDefault();return}if(k==='escape'){stopWalk();return}
  keys.add(k);if(k.startsWith('arrow'))e.preventDefault()});
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
addEventListener('blur',()=>keys.clear());
{const joy=$('joy'),knob=$('knob');let id=null;
  const mv=e=>{const r=joy.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=e.clientX-cx,dy=e.clientY-cy;const l=Math.hypot(dx,dy),m=r.width*.38;
    if(l>m){dx*=m/l;dy*=m/l}knob.style.transform=`translate(${dx}px,${dy}px)`;joyV.x=dx/m;joyV.y=dy/m};
  joy.addEventListener('pointerdown',e=>{id=e.pointerId;joy.setPointerCapture(id);mv(e)});
  joy.addEventListener('pointermove',e=>{if(e.pointerId===id)mv(e)});
  const up=e=>{if(e.pointerId!==id)return;id=null;knob.style.transform='';joyV.x=joyV.y=0};
  joy.addEventListener('pointerup',up);joy.addEventListener('pointercancel',up);
}
