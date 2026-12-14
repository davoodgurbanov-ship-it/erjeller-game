// ---------- Real 3D models (Kenney Mini Characters + Furniture Kit, CC0) ----------
// The .glb files are built into the page as text (GLB), so the game still works as one file.
const MOD={ready:false,fem:[],male:[],clips:{},f:{},h:1};
function personM(girl,adult,seed){
  const list=girl?MOD.fem:MOD.male,src=list[Math.abs(seed|0)%list.length];
  const m=THREE.SkeletonUtils.clone(src);
  m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false}});
  const wrap=new THREE.Group(),inner=new THREE.Group();inner.add(m);wrap.add(inner);
  inner.scale.setScalar((adult?1.3:1.0)/MOD.h);
  const mx=new THREE.AnimationMixer(m),clip=MOD.clips[adult?'idle':'sit']||MOD.clips.idle;
  if(clip){const a=mx.clipAction(clip);a.play();a.time=Math.random()*clip.duration}
  wrap.userData.mixer=mx;wrap.userData.model=true;wrap.userData.inner=inner;
  if(!adult)inner.position.y=MOD.sitY;   // seat height for the sitting pose
  return wrap;
}
// place a furniture model: centred on x/z, standing on y=0, turned by rot, scaled to width w (or w,h,d)
function fit(name,rot,w,h,d){
  const src=MOD.f[name];if(!src)return new THREE.Group();
  const inner=src.clone(true);inner.rotation.y=rot||0;
  const t=new THREE.Group();t.add(inner);
  const b=new THREE.Box3().setFromObject(t),sz=b.getSize(new THREE.Vector3()),c=b.getCenter(new THREE.Vector3());
  inner.position.set(-c.x,-b.min.y,-c.z);
  const k=w/sz.x,sc=new THREE.Vector3(k,h?h/sz.y:k,d?d/sz.z:k);
  const out=new THREE.Group();t.scale.copy(sc);out.add(t);
  out.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
  return out;
}
function put(par,obj,x,y,z,ry){obj.position.set(x,y,z);if(ry)obj.rotation.y=ry;par.add(obj);return obj}
const MG=[];
function furnish(){
  for(let i=0;i<ROOMS;i++){
    FG[i].visible=false;
    const g=new THREE.Group();g.position.x=roomX(i);scene.add(g);MG.push(g);
    // shelves with books, plants, bin
    for(const z of[.6,1.6]){put(g,fit('bookcaseOpen',Math.PI/2,.45,1.5,1),-RW/2+.32,0,z);
      for(let b=0;b<2;b++)put(g,fit('books',Math.PI/2,.18),-RW/2+.32,.55+b*.5,z-.15+b*.2)}
    put(g,fit('pottedPlant',0,.55),-RW/2+.45,0,-RD/2+.45);
    put(g,fit('pottedPlant',.7,.5),RW/2-.45,0,-RD/2+.45);
    put(g,fit('trashcan',0,.32),RW/2-.35,0,-RD/2+2.3);
    // teacher desk + laptop
    put(g,fit('desk',0,1.7,.76,.8),1.3,0,-RD/2+1.2);
    put(g,fit('laptop',Math.PI,.45),1.0,.76,-RD/2+1.2);
    put(g,fit('plantSmall1',0,.18),1.9,.76,-RD/2+1.05);
    // 12 student desks: desk, monitor with our colourful screen, keyboard, chair
    for(const[dx,dz]of DESKS){
      put(g,fit('desk',0,1.35,.66,.7),dx,0,dz);
      put(g,fit('computerScreen',Math.PI,.62),dx,.66,dz-.2);
      const sc=new THREE.Mesh(new THREE.PlaneGeometry(.5,.3),screens);sc.position.set(dx,.66+.26,dz-.2+.045);g.add(sc);
      put(g,fit('computerKeyboard',Math.PI,.42),dx,.66,dz+.1);
      put(g,fit('chairDesk',0,.5,.9),dx,0,dz+.66);
    }
  }
}
function b64buf(s){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer}
if(typeof GLB!=='undefined'&&THREE.GLTFLoader&&THREE.SkeletonUtils){
  const gl=new THREE.GLTFLoader();
  const names=Object.keys(GLB);
  Promise.all(names.map(n=>new Promise((res,rej)=>gl.parse(b64buf(GLB[n]),'',res,rej)))).then(out=>{
    names.forEach((n,i)=>{const g=out[i];
      if(n.startsWith('c-')){(n.includes('female')?MOD.fem:MOD.male).push(g.scene);for(const a of g.animations)MOD.clips[a.name]=a}
      else MOD.f[n.slice(2)]=g.scene});
    MOD.h=new THREE.Box3().setFromObject(MOD.male[0]).getSize(new THREE.Vector3()).y||1;
    MOD.sitY=window.__sitY??0;
    window.__MOD=MOD;window.__kidG=kidG;window.__parG=parG;
    furnish();MOD.ready=true;build3D();if(walkOn)walkItems();
  }).catch(e=>console.warn('models failed, keeping simple shapes',e));
}
