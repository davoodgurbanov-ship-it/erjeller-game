/* ================= UI ================= */
const $=id=>document.getElementById(id);
function hud(){
  $('tNote').textContent=tr('note');
  $('lPhase').textContent=seasonN(S.season)+' · '+tr('yearN',S.year);
  $('vPhase').textContent=phaseText();
  $('sPhase').classList.toggle('season',!signupOpen());
  $('lMoney').textContent=tr('money');$('lStud').textContent=tr('stud');
  $('lLearn').textContent=tr('learn')+' '+S.learn+'%';$('lPar').textContent=tr('par')+' '+S.par+'%';
  $('vMoney').textContent=S.money.toLocaleString('ru-RU')+' TMT';
  $('vStud').textContent=S.groups.reduce((a,g)=>a+(g.started?g.kids.length:0),0);
  for(const[id,v]of[['mLearn',S.learn],['mPar',S.par]]){$(id).style.width=v+'%';$(id).style.background=v<40?'var(--bad)':v<65?'var(--warn)':'var(--ok)'}
  $('bNext').textContent=tr('next');$('bWalk').textContent=tr('walkBtn');$('wExit').textContent=tr('walkExit');$('wHelp').textContent=tr('walkHelp');
  $('bGroups').innerHTML=esc(tr('groupsBtn'))+(signupOpen()&&S.waiting.length?'<span class="badge">'+S.waiting.length+'</span>':'');
  const np=S.plan.length;
  $('bAct').innerHTML=esc(tr('actBtn'))+(np?'<span class="badge" style="background:var(--ok)">'+np+'</span>':'');
  const v=slotIndex(view);$('vLbl').textContent=tr('showing')+' '+dN(v.d)+' '+SLOTS[v.s];
  document.querySelectorAll('#langs button').forEach(b=>b.classList.toggle('on',b.dataset.l===lang));
  document.documentElement.lang=lang;
}
function phaseText(){return(S.phase==='break'?tr('brk'):tr('seasonWk',S.pw,SEASON_WEEKS))+(signupOpen()?' · '+tr('openTag'):'')}
function seats(n){let s='';for(let i=0;i<MAX;i++)s+='<i class="'+(i<n?'f':'')+'"></i>';return'<div class="seats">'+s+'</div>'}
function kidBtn(k,extra,ro){
  return'<button class="kid'+(ro?' ro':'')+'"'+(ro?' disabled style="opacity:1"':' data-kid="'+k.id+'"')+'><span class="av" style="background:'+k.shirt+'">'+esc(k.name[0])+'</span><span><span class="nm">'+esc(k.name)+'</span><br><span class="sub">'+esc(cN(k.course))+' · '+k.age+'</span></span>'+(ro?'':'<span class="wt">'+esc(tr('newKid'))+'</span>')+'</button>'+(extra||'');
}
function render(){
  hud();
  $('pTitle').textContent=tr('panel');
  document.querySelectorAll('#tabs button').forEach(b=>{const t=b.dataset.t;b.classList.toggle('on',t===tab);
    b.textContent=tr(t)+(t==='wait'&&S.waiting.length?' ('+S.waiting.length+')':t==='groups'?' ('+S.groups.length+')':'')});
  let h='';
  if(form)h=formHtml();
  else if(tab==='wait')h=waitHtml();
  else if(tab==='groups')h=groupsHtml();
  else if(tab==='tt')h=ttHtml();
  else h=actHtml();
  $('pb').innerHTML=h;
  build3D();
}
function waitHtml(){
  let h='';
  if(!signupOpen()){
    h+='<p class="hint">'+esc(tr('nextHint',SEASON_WEEKS-1-S.pw))+'</p><h4>'+esc(tr('nextList',S.next.length))+'</h4>';
    h+=S.next.slice(-30).reverse().map(k=>kidBtn(k,'',true)).join('');
    return h;
  }
  if(!S.waiting.length)return'<p class="hint">'+esc(tr('noWait'))+'</p>';
  h='<p class="hint">'+esc(tr('waitHint'))+'</p>';
  for(const k of S.waiting){
    let ex='';
    if(selKid===k.id){
      const ok=S.groups.filter(g=>g.course===k.course&&g.kids.length<MAX&&canJoin(g));
      ex='<div class="card sel"><div class="gt">'+esc(tr('pickFor',k.name))+'</div>';
      if(!ok.length)ex+='<p class="hint">'+esc(tr('noMatch'))+'</p>';
      for(const g of ok){const r=ageRange(g);ex+='<button class="kid" data-put="'+g.id+'"><span><span class="nm">'+esc(gName(g))+'</span><br><span class="sub">'+esc(roomN(g.room+1))+' · '+esc(tName(g.t))+' · '+g.kids.length+'/'+MAX+(r?' · '+esc(tr('ages',r[0],r[1])):'')+'</span></span></button>'}
      ex+='<button class="btn alt" data-newfor="'+k.course+'" style="width:100%">'+esc(tr('newFor'))+'</button></div>';
    }
    h+=kidBtn(k,ex);
  }
  return h;
}
function groupsHtml(){
  let h=signupOpen()?'<button class="btn" data-new="1" style="width:100%;margin-bottom:12px">'+esc(tr('newGroup'))+'</button>':'';
  if(!S.groups.length)h+='<p class="hint">'+esc(tr('noGroups'))+'</p>';
  for(const g of S.groups){const r=ageRange(g);
    h+='<div class="card"><div class="gt">'+esc(cN(g.course))+'</div><div class="gs">'+esc(dN(g.d))+' '+SLOTS[g.s]+' · '+esc(roomN(g.room+1))+' · '+esc(tName(g.t))+(r?' · '+esc(tr('ages',r[0],r[1])):'')+'</div>'+seats(g.kids.length)+
    '<div class="row">'+status(g).map(s=>'<span class="tag '+s[0]+'">'+esc(s[1])+'</span>').join('')+'<span class="gs" style="margin-left:auto">'+g.kids.length+'/'+MAX+'</span></div>'+
    '<div class="chips">'+g.kids.map(k=>'<span class="chip">'+esc(k.name)+' · '+k.age+(!g.started?'<button data-out="'+g.id+':'+k.id+'" aria-label="remove">×</button>':'')+'</span>').join('')+'</div>'+
    '<div class="row" style="margin-top:10px"><button class="btn alt" data-show="'+(g.d*SLOTS.length+g.s)+'">👁</button>'+(!g.started?'<button class="btn red" data-del="'+g.id+'">'+esc(tr('closeG'))+'</button>':'')+'</div></div>'}
  return h;
}
function ttHtml(){
  let h='<p class="hint">'+esc(tr('ttHint'))+'</p><table class="tt"><colgroup><col class="h"></colgroup><thead><tr><th></th>';
  for(let r=0;r<ROOMS;r++)h+='<th>'+esc(roomN(r+1))+'</th>';
  h+='</tr></thead><tbody>';
  for(let d=0;d<2;d++)for(let s=0;s<SLOTS.length;s++){
    const i=d*SLOTS.length+s;
    h+='<tr><th class="rh'+(i===view?' cur':'')+'"><button data-show="'+i+'">'+esc(dN(d))+'<br>'+SLOTS[s]+'</button></th>';
    for(let r=0;r<ROOMS;r++){const g=groupAt(d,s,r);
      h+=g?'<td class="has"><button data-gotog="'+g.id+'">'+esc(cN(g.course))+'<br>'+esc(tName(g.t))+'<span class="n">'+g.kids.length+'/'+MAX+'</span></button></td>':
        '<td class="emp"><button '+(signupOpen()?'data-cell="'+d+':'+s+':'+r+'"':'disabled')+'>'+(signupOpen()?esc(tr('empty')):'')+'</button></td>'}
    h+='</tr>'}
  return h+'</tbody></table>';
}
function actHtml(){
  let h='<p class="hint">'+esc(tr('actHint'))+'</p>';
  const spent=planCost();
  for(const[cat,key]of[['m','mCat'],['p','pCat'],['t','tCat']]){
    h+='<h4>'+esc(tr(key))+'</h4>';
    for(const a of ACTS.filter(x=>x.cat===cat)){
      const on=S.plan.includes(a.id),ok=actOK(a),afford=S.money-spent+(on?a.cost:0)>=a.cost;
      const eff=[a.fam?tr('eFam',a.fam[0],a.fam[1]):'',a.par?tr('ePar',a.par):'',a.learn?tr('eLearn',a.learn):''].filter(Boolean).join(' · ');
      const why=!ok?(cat==='m'?tr('onlySignup'):tr('onlySeason')):!afford?tr('noMoney'):'';
      h+='<div class="card act"><span class="ic" style="background:'+a.ic+'">'+esc(a.sym)+'</span><span class="tx"><span class="gt" style="font-size:15px">'+esc(aN(a.id))+'</span><br><span class="gs">'+esc(eff)+'</span>'+(why?'<br><span class="tag warn">'+esc(why)+'</span>':'')+'</span>'+
        '<span style="text-align:right"><span class="cost">'+(a.cost?a.cost+' TMT':esc(tr('free0')))+'</span><br><button class="btn'+(on?' on':'')+'" data-plan="'+a.id+'"'+(!ok||(!afford&&!on)?' disabled':'')+'>'+esc(on?tr('planned'):tr('plan'))+'</button></span></div>';
    }
  }
  return h;
}
function formHtml(){
  const f=form;
  const opt=(arr,val)=>arr.map(([v,l])=>'<option value="'+v+'"'+(String(v)===String(val)?' selected':'')+'>'+esc(l)+'</option>').join('');
  const tl=TCH.map((x,i)=>i).filter(i=>canTeach(i,f.course));if(!tl.includes(+f.t)&&tl.length)f.t=tl.find(i=>!teacherBusy(+f.d,+f.s,i,+f.room))??tl[0];
  const busy=groupAt(+f.d,+f.s,+f.room),tb=tl.length&&teacherBusy(+f.d,+f.s,+f.t,+f.room),labBad=(f.course==='rb')!==(+f.room===LAB),bad=busy||tb||!tl.length||labBad;
  return'<div class="card form"><div class="gt">'+esc(tr('newGroup').replace('+ ',''))+'</div>'+
  '<label for="fC">'+esc(tr('course'))+'</label><select id="fC">'+opt(CK.map(c=>[c,cN(c)+' ('+COURSES[c][0]+'–'+COURSES[c][1]+')']),f.course)+'</select>'+
  '<label for="fD">'+esc(tr('days'))+'</label><select id="fD">'+opt([0,1].map(i=>[i,dN(i)]),f.d)+'</select>'+
  '<label for="fS">'+esc(tr('time'))+'</label><select id="fS">'+opt(SLOTS.map((x,i)=>[i,x]),f.s)+'</select>'+
  '<label for="fR">'+esc(tr('room'))+'</label><select id="fR">'+opt([0,1,2,3].map(i=>[i,roomN(i+1)]),f.room)+'</select>'+
  '<label for="fT">'+esc(tr('teacher'))+'</label><select id="fT">'+opt(tl.map(i=>[i,tName(i)]),f.t)+'</select>'+
  (tl.length?'':'<div class="err">'+esc(tr('noT'))+'</div>')+(labBad?'<div class="err">'+esc(tr('labOnly'))+'</div>':'')+
  (busy?'<div class="err">'+esc(tr('busy'))+'</div>':'')+(tb?'<div class="err">'+esc(tr('tBusy'))+'</div>':'')+
  '<div class="row" style="margin-top:14px"><button class="btn" data-fcreate="1"'+(bad?' disabled':'')+'>'+esc(tr('create'))+'</button><button class="btn alt" data-fcancel="1">'+esc(tr('cancel'))+'</button></div></div>';
}
function freeT(d,s,r,c){for(let t=0;t<TEACHERS;t++)if((!c||canTeach(t,c))&&!teacherBusy(d,s,t,r))return t;return 0}
function firstFree(c){for(let d=0;d<2;d++)for(let s=0;s<SLOTS.length;s++)for(let r=0;r<ROOMS;r++)if(!groupAt(d,s,r)&&(r===LAB)===(c==='rb')&&TCH.some((x,i)=>canTeach(i,c)&&!teacherBusy(d,s,i,r)))return{d,s,room:r,t:freeT(d,s,r,c)};return{d:0,s:0,room:c==='rb'?LAB:0,t:0}}
function openPanel(on,t){if(t){tab=t;form=null;selKid=null}$('panel').classList.toggle('on',on);$('panel').setAttribute('aria-hidden',!on);render()}

$('pb').addEventListener('change',e=>{if(!form)return;const m={fC:'course',fD:'d',fS:'s',fR:'room',fT:'t'}[e.target.id];if(m){form[m]=e.target.value;if(m==='course'){if(form.course==='rb')form.room=LAB;else if(+form.room===LAB)form.room=0}render()}});
$('pb').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;const ds=b.dataset;
  if(ds.kid){selKid=selKid===+ds.kid?null:+ds.kid;render();return}
  if(ds.put){const g=S.groups.find(x=>x.id===+ds.put),k=S.waiting.find(x=>x.id===selKid);if(g&&k&&g.kids.length<MAX&&canJoin(g)){S.waiting=S.waiting.filter(x=>x!==k);g.kids.push(k);view=g.d*SLOTS.length+g.s;selKid=null;save();render()}return}
  if(ds.newfor){form={...firstFree(ds.newfor),course:ds.newfor,forKid:selKid};render();return}
  if(ds.new){form={...firstFree('s1'),course:'s1'};render();return}
  if(ds.cell){const[d,s,r]=ds.cell.split(':').map(Number);const c0=r===LAB?'rb':'s1';form={d,s,room:r,t:freeT(d,s,r,c0),course:c0};render();return}
  if(ds.fcancel){form=null;render();return}
  if(ds.fcreate){const f=form,g={id:uid++,course:f.course,d:+f.d,s:+f.s,room:+f.room,t:+f.t,kids:[]};
    if(groupAt(g.d,g.s,g.room)||teacherBusy(g.d,g.s,g.t,g.room)||!canTeach(g.t,g.course)||(g.course==='rb')!==(g.room===LAB))return;
    S.groups.push(g);
    if(f.forKid){const k=S.waiting.find(x=>x.id===f.forKid);if(k&&k.course===g.course){S.waiting=S.waiting.filter(x=>x!==k);g.kids.push(k)}}
    view=g.d*SLOTS.length+g.s;form=null;selKid=null;tab=f.forKid?'wait':'groups';save();render();return}
  if(ds.out){const[gi,ki]=ds.out.split(':').map(Number);const g=S.groups.find(x=>x.id===gi);const k=g&&g.kids.find(x=>x.id===ki);if(k){g.kids=g.kids.filter(x=>x!==k);S.waiting.push(k);save();render()}return}
  if(ds.del){const g=S.groups.find(x=>x.id===+ds.del);if(g){S.waiting.push(...g.kids);S.groups=S.groups.filter(x=>x!==g);save();render();say(tr('back'))}return}
  if(ds.plan){const id=ds.plan;S.plan=S.plan.includes(id)?S.plan.filter(x=>x!==id):[...S.plan,id];save();render();return}
  if(ds.show){view=+ds.show;render();if(innerWidth<=700)openPanel(false);return}
  if(ds.gotog){tab='groups';render();return}
});
document.querySelectorAll('#tabs button').forEach(b=>b.addEventListener('click',()=>{tab=b.dataset.t;form=null;selKid=null;render()}));
document.querySelectorAll('#langs button').forEach(b=>b.addEventListener('click',()=>{lang=b.dataset.l;save();render();say(tr('hello'),6000)}));
$('bGroups').addEventListener('click',()=>{const open=$('panel').classList.contains('on')&&(tab==='wait'||tab==='groups'||tab==='tt');openPanel(!open,open?null:(signupOpen()&&S.waiting.length?'wait':'groups'))});
$('bAct').addEventListener('click',()=>{const open=$('panel').classList.contains('on')&&tab==='act';openPanel(!open,open?null:'act')});
$('pClose').addEventListener('click',()=>openPanel(false));
$('vPrev').addEventListener('click',()=>{view=(view+2*SLOTS.length-1)%(2*SLOTS.length);render()});
$('vNext').addEventListener('click',()=>{view=(view+1)%(2*SLOTS.length);render()});
let busyNext=false;
$('bNext').addEventListener('click',()=>{
  if(busyNext)return;busyNext=true;openPanel(false);
  const res=nextWeek();
  $('fade').textContent=res.big[0]||(seasonN(S.season)+' · '+phaseText());
  $('fade').classList.add('on');catJump=1;
  setTimeout(()=>{$('fade').classList.remove('on');render();showReport(res);busyNext=false},res.big.length?1500:800);
});
const ICON={
 money:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#ffb020"/><circle cx="12" cy="12" r="7" fill="#ffc94d"/><text x="12" y="16.5" font-size="11" font-weight="900" text-anchor="middle" fill="#8a4f00">m</text></svg>',
 kid:'<svg viewBox="0 0 24 24"><circle cx="12" cy="7" r="4.5" fill="#f1c7a0"/><path d="M12 2.5a4.6 4.6 0 0 0-4.6 4.2h9.2A4.6 4.6 0 0 0 12 2.5z" fill="#4a2f1f"/><path d="M4 22c0-5 3.6-8.5 8-8.5s8 3.5 8 8.5z" fill="#2f7bf5"/></svg>',
 book:'<svg viewBox="0 0 24 24"><path d="M3 5c3-1.5 6-1.5 9 0v15c-3-1.5-6-1.5-9 0z" fill="#2fbf71"/><path d="M21 5c-3-1.5-6-1.5-9 0v15c3-1.5 6-1.5 9 0z" fill="#1f9d5c"/></svg>',
 heart:'<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" fill="#ff4d6d"/></svg>'};
const fmt=n=>Math.round(n).toLocaleString('ru-RU');
function chip(v,u){if(!v)return'<span class="tag">0'+(u||'')+'</span>';return'<span class="tag '+(v>0?'ok':'bad')+'">'+(v>0?'▲ +':'▼ ')+fmt(v)+(u||'')+'</span>'}
function spark(key,col){
  const h=(S.hist||[]).slice(-12);if(h.length<2)return'';
  const v=h.map(x=>x[key]),mn=Math.min(...v),mx=Math.max(...v),W=140,H=40,sp=(mx-mn)||1;
  const pts=v.map((y,i)=>[(i/(v.length-1))*W,H-4-((y-mn)/sp)*(H-8)]);
  return'<svg class="spark" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none"><path d="M'+pts.map(p=>p.map(n=>n.toFixed(1)).join(' ')).join(' L')+' L'+W+' '+H+' L0 '+H+'Z" fill="'+col+'22"/><path d="M'+pts.map(p=>p.map(n=>n.toFixed(1)).join(' ')).join(' L')+'" fill="none" stroke="'+col+'" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="'+pts[pts.length-1][0]+'" cy="'+pts[pts.length-1][1]+'" r="3.5" fill="'+col+'"/></svg>';
}
function ring(v,col){const r=20,c=2*Math.PI*r;return'<svg viewBox="0 0 48 48" class="ring"><circle cx="24" cy="24" r="'+r+'" fill="none" stroke="#e3e9f5" stroke-width="6"/><circle cx="24" cy="24" r="'+r+'" fill="none" stroke="'+col+'" stroke-width="6" stroke-linecap="round" stroke-dasharray="'+(c*v/100).toFixed(1)+' '+c.toFixed(1)+'" transform="rotate(-90 24 24)"/><text x="24" y="29" text-anchor="middle" font-size="13" font-weight="900" fill="#14203f">'+v+'</text></svg>'}
let lastRes=null;
function showReport(res,startTab){
  lastRes=res;
  const ev=S.event,tabT=startTab||'stats';
  const head='<div class="rtabs"><button data-rt="stats" class="'+(tabT==='stats'?'on':'')+'">'+esc(tr('rStats'))+'</button>'+(ev||res.evDone?'<button data-rt="ev" class="'+(tabT==='ev'?'on':'')+'">'+esc(tr('rEvent'))+(ev?' <span class="badge" style="background:var(--bad)">!</span>':'')+'</button>':'')+'</div>';
  let body='';
  if(tabT==='stats'){
    const mcol=S.money-res.old.money>=0?'#1f9d5c':'#d64545';
    body=res.big.map(b=>'<div class="big">'+esc(b)+'</div>').join('')+
    '<div class="tiles">'+
     '<div class="tile">'+ICON.money+'<div><b>'+fmt(S.money)+'</b><small>TMT</small>'+chip(S.money-res.old.money)+'</div>'+spark('money',mcol)+'</div>'+
     '<div class="tile">'+ICON.kid+'<div><b>'+res.stud+'</b><small>'+esc(tr('stud'))+'</small>'+chip(res.stud-res.oldStud)+'</div>'+spark('stud','#2f7bf5')+'</div>'+
     '<div class="tile">'+ring(S.learn,'#2fbf71')+'<div><small>'+esc(tr('learn'))+'</small>'+chip(S.learn-res.old.learn,'%')+'</div>'+spark('learn','#2fbf71')+'</div>'+
     '<div class="tile">'+ring(S.par,'#ff4d6d')+'<div><small>'+esc(tr('par'))+'</small>'+chip(S.par-res.old.par,'%')+'</div>'+spark('par','#ff4d6d')+'</div>'+
    '</div>';
    const mx=Math.max(res.inc,res.cost,1);
    body+='<div class="flow"><div><span class="lbl">+ '+fmt(res.inc)+'</span><i style="width:'+(res.inc/mx*100)+'%;background:#2fbf71"></i></div><div><span class="lbl">− '+fmt(res.cost)+'</span><i style="width:'+(res.cost/mx*100)+'%;background:#ff6b6b"></i></div></div>';
    body+='<div class="fam">'+ICON.kid+'<b>+'+res.fam+'</b><span>'+[...Array(Math.min(res.fam,24))].map((_,i)=>'<i style="background:'+SHIRTS[i%8]+'"></i>').join('')+'</span></div>';
    if(res.done.length)body+='<div class="dn">'+res.done.map(id=>{const a=ACTS.find(x=>x.id===id);return'<span title="'+esc(aN(id))+'"><i style="background:'+a.ic+'">'+esc(a.sym)+'</i>'+esc(aN(id))+'</span>'}).join('')+'</div>';
    body+='<details><summary>'+esc(tr('more'))+'</summary><ul>'+res.lines.map(l=>'<li>'+esc(l)+'</li>').join('')+'</ul></details>';
    body+='<div class="row" style="margin-top:12px">'+(ev?'<button class="btn" id="mEv">'+esc(tr('rEvent'))+' →</button>':'<button class="btn" id="mOk">'+esc(tr('ok'))+'</button><button class="btn alt" id="mAct">'+esc(tr('actBtn'))+'</button>')+'</div>';
  }else{
    const show=ev||res.evDone,e=EV.find(x=>x.id===show.id),ctx={t:tName(show.t>=0?show.t:0)},art=ART[e.art]||['#2f7bf5','?'];
    body='<div class="evc"><div class="art" style="background:'+art[0]+'">'+esc(art[1])+'</div><h3>'+esc(evText(e.t,ctx))+'</h3><p>'+esc(evText(e.d,ctx))+'</p></div>';
    if(ev){body+='<div class="chs">'+e.ch.map((c,i)=>'<button class="btn alt" data-ch="'+i+'">'+esc(evText(c.l,ctx))+'</button>').join('')+'</div>'}
    else{const dn=res.evDone,eff=dn.eff;
      body+='<div class="chs"><button class="btn on" disabled style="opacity:1">'+esc(evText(e.ch[dn.ci].l,ctx))+'</button></div>'+
      (dn.lucky===true?'<div class="big ok">'+esc(tr('lucky'))+'</div>':dn.lucky===false?'<div class="big bad">'+esc(tr('unlucky'))+'</div>':'')+
      '<div class="res">'+[eff.m?'<span>'+ICON.money+chip(eff.m,' TMT')+'</span>':'',eff.p?'<span>'+ICON.heart+chip(eff.p,'%')+'</span>':'',eff.l?'<span>'+ICON.book+chip(eff.l,'%')+'</span>':'',eff.f?'<span>'+ICON.kid+chip(eff.f)+'</span>':''].join('')+(Object.keys(eff).length?'':'<span class="tag">—</span>')+'</div>'+
      '<div class="row" style="margin-top:12px"><button class="btn" id="mOk">'+esc(tr('ok'))+'</button><button class="btn alt" id="mAct">'+esc(tr('actBtn'))+'</button></div>';}
  }
  $('mbox').innerHTML='<div class="who">'+esc(tr('cat'))+' · '+esc(seasonN(S.season))+' · '+esc(phaseText())+'</div>'+head+body;
  $('modal').classList.add('on');
  $('mbox').querySelectorAll('[data-rt]').forEach(b=>b.onclick=()=>showReport(res,b.dataset.rt));
  $('mbox').querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{res.evDone={...S.event};res.evDone.ci=+b.dataset.ch;const d=applyChoice(res.evDone,+b.dataset.ch);Object.assign(res.evDone,d);hud();showReport(res,'ev')});
  if($('mEv'))$('mEv').onclick=()=>showReport(res,'ev');
  if($('mOk'))$('mOk').onclick=()=>{$('modal').classList.remove('on');render()};
  if($('mAct'))$('mAct').onclick=()=>{$('modal').classList.remove('on');openPanel(true,'act')};
  ($('mOk')||$('mEv')||$('mbox').querySelector('[data-ch]')||{focus(){}}).focus();
}
$('brand').addEventListener('dblclick',()=>{
  $('mbox').innerHTML='<h3>'+esc(tr('newGame'))+'</h3><p>'+esc(tr('restart'))+'</p><div class="row"><button class="btn red" id="rY">'+esc(tr('yes'))+'</button><button class="btn alt" id="rN">'+esc(tr('cancel'))+'</button></div>';
  $('modal').classList.add('on');$('rN').onclick=()=>$('modal').classList.remove('on');
  $('rY').onclick=()=>{$('modal').classList.remove('on');S=fresh();save();render();say(tr('hello'),9000)};
});
