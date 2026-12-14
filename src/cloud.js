/* ================= CLOUD SAVE (Claude account, works in the Claude link only) ================= */
const CT={on:['Игра сохраняется в ваш аккаунт Claude. Откройте эту же ссылку на телефоне или ноутбуке, и игра продолжится.','Oýun Claude hasabyňyza ýatda saklanýar. Şol bir salgyny telefonda ýa-da noutbukda açyň, oýun dowam eder.','The game saves to your Claude account. Open this same link on your phone or laptop and the game continues.'],
off:['Облачное сохранение работает только по ссылке в Claude. Здесь используйте код сохранения.','Bulut ýatda saklama diňe Claude salgysynda işleýär. Bu ýerde ýatda saklama koduny ulanyň.','Cloud saving only works in the Claude link. Here, use the save code.'],
last:['Последнее сохранение: {0}','Soňky ýatda saklama: {0}','Last saved: {0}'],
got:['Загружена игра из вашего аккаунта Claude.','Claude hasabyňyzdan oýun ýüklendi.','Loaded your game from your Claude account.'],
title:['Облако','Bulut','Cloud']};
const ct=(k,...a)=>CT[k][LI[lang]].replace(/\{(\d)\}/g,(_,i)=>a[i]);
let cloud=null,cloudAt=0,cloudTimer=null;
async function cloudInit(){
  try{
    if(!window.claude||typeof window.claude.use!=='function')return;
    const[db,user]=await Promise.all([window.claude.use('db'),window.claude.use('user')]);
    if(!db||!user)return;
    const id=await user.id();if(!id)return;
    const ref=db.doc('data/users/'+id+'/auto');
    cloud={ref};
    const snap=await ref.get();
    if(snap.exists){const d=snap.data();cloudAt=d.at||0;
      if(d.code&&(d.at||0)>(S.savedAt||0)+1000){try{const st=await unpackState(d.code);if(st&&st.v===3){S=st;uid=st.uid||9999;try{localStorage.setItem(SAVE_KEY,JSON.stringify(S))}catch(e){}render();say(ct('got'),5000)}}catch(e){}}}
  }catch(e){console.warn('cloud',e);cloud=null}
}
function cloudSave(){
  if(!cloud)return;clearTimeout(cloudTimer);
  cloudTimer=setTimeout(async()=>{try{const code=await packState();const at=S.savedAt||Date.now();await cloud.ref.set({code,at});cloudAt=at}catch(e){console.warn('cloud save',e)}},800);
}
function cloudUI(){
  const box=$('cloudBox');if(!box)return;
  box.innerHTML='<h4>'+esc(ct('title'))+'</h4><div class="card"><p class="hint" style="margin:0">'+esc(cloud?ct('on'):ct('off'))+'</p>'+(cloud&&cloudAt?'<p class="gs" style="margin:6px 0 0">'+esc(ct('last',new Date(cloudAt).toLocaleString()))+'</p>':'')+'</div>';
}
setTimeout(cloudInit,50);
