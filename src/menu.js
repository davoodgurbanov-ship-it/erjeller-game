/* ================= MENU, SAVE SLOTS, SAVE CODE, INTRO ================= */
const MT={
menu:['Меню','Menýu','Menu'],cont:['Продолжить','Dowam et','Continue'],howto:['Как играть','Nädip oýnamaly','How to play'],
slots:['Сохранения','Ýatda saklananlar','Saves'],slot:['Ячейка {0}','Öýjük {0}','Slot {0}'],empty:['пусто','boş','empty'],
saveHere:['Сохранить','Ýatda sakla','Save'],loadIt:['Загрузить','Ýükle','Load'],saved:['Сохранено!','Ýatda saklandy!','Saved!'],loaded:['Загружено!','Ýüklendi!','Loaded!'],
auto:['Игра сохраняется сама после каждой недели на этом устройстве.','Oýun her hepdeden soň bu enjamda özi ýatda saklanýar.','The game saves itself after every week on this device.'],
code:['Код сохранения','Ýatda saklama kody','Save code'],codeHint:['Чтобы играть на другом устройстве: скопируйте код здесь и вставьте его там.','Başga enjamda oýnamak üçin: kody şu ýerde göçüriň we ol ýerde goýuň.','To play on another device: copy the code here and paste it there.'],
copy:['Копировать код','Kody göçür','Copy code'],copied:['Код скопирован!','Kod göçürildi!','Code copied!'],paste:['Вставьте код сюда','Kody şu ýere goýuň','Paste a code here'],useCode:['Загрузить код','Kody ýükle','Load code'],badCode:['Код не подходит.','Kod dogry däl.','That code doesn\'t work.'],
lang:['Язык','Dil','Language'],sure:['Начать заново? Текущая игра будет удалена (сохранения останутся).','Täzeden başlamalymy? Häzirki oýun pozular (ýatda saklananlar galar).','Start again? The current game is deleted (your saves stay).'],
skip:['Пропустить','Geç','Skip'],next:['Дальше','Indiki','Next'],back:['Назад','Yza','Back'],play:['Играть!','Oýna!','Play!'],
intro:[
 ['Здравствуйте! Я Эрджел Пишик, ваш помощник. Вы директор Erjeller IT Centre.','Salam! Men Erjel Pişik, siziň kömekçiňiz. Siz Erjeller IT Centre-iň direktory.','Hi! I\'m Erjel Pishik, your assistant. You are the director of Erjeller IT Centre.'],
 ['«Группы»: запишите детей в группы от 6 до 12 человек. Выберите кабинет, время и учителя.','«Toparlar»: çagalary 6-dan 12-ä çenli toparlara ýazyň. Otag, wagt we mugallym saýlaň.','"Groups": put kids into groups of 6 to 12. Pick a room, a time and a teacher.'],
 ['«Мероприятия»: привлекайте учеников, радуйте родителей и учите лучше. Это стоит денег.','«Çäreler»: okuwçy çekiň, ene-atalary begendiriň we has gowy okadyň. Bu pul talap edýär.','"Activities": attract students, please parents and teach better. They cost money.'],
 ['Нажмите «Следующая неделя». Я покажу итоги, а иногда случится событие: выберите, что делать.','«Indiki hepde» basyň. Men netijeleri görkezerin, käte waka bolar: näme etmelidigini saýlaň.','Press "Next week". I\'ll show the results, and sometimes an event happens: choose what to do.'],
 ['Цель: дети учатся хорошо, родители довольны, вы побеждаете на соревнованиях. Деньги лишь помогают. Удачи!','Maksat: çagalar gowy okaýar, ene-atalar razy, siz ýaryşlarda ýeňýärsiňiz. Pul diňe kömek edýär. Üstünlik!','Goal: kids learn well, parents are happy and you win competitions. Money only helps. Good luck!']]
};
const mt=(k,...a)=>{const v=MT[k][LI[lang]];return typeof v==='string'?v.replace(/\{(\d)\}/g,(_,i)=>a[i]):v};
const CAT_SVG='<svg viewBox="0 0 120 140" class="catsvg"><ellipse cx="60" cy="134" rx="34" ry="6" fill="rgba(0,0,0,.12)"/><ellipse cx="36" cy="118" rx="12" ry="8" fill="#fff"/><ellipse cx="84" cy="118" rx="12" ry="8" fill="#fff"/><path d="M98 104c14-4 18-24 8-30" stroke="#5aa8ff" stroke-width="12" fill="none" stroke-linecap="round"/><ellipse cx="60" cy="96" rx="34" ry="28" fill="#1b2a6b"/><text x="60" y="104" font-size="18" font-weight="900" text-anchor="middle" fill="#fff" font-family="monospace">&lt;/&gt;</text><circle cx="28" cy="96" r="8" fill="#fff"/><circle cx="92" cy="96" r="8" fill="#fff"/><path d="M26 30 L22 2 L48 22Z" fill="#5aa8ff"/><path d="M94 30 L98 2 L72 22Z" fill="#5aa8ff"/><path d="M30 26 L27 10 L42 21Z" fill="#ff9fb3"/><path d="M90 26 L93 10 L78 21Z" fill="#ff9fb3"/><ellipse cx="60" cy="44" rx="40" ry="34" fill="#fff"/><ellipse cx="60" cy="16" rx="16" ry="8" fill="#5aa8ff"/><ellipse cx="44" cy="44" rx="11" ry="13" fill="#2f6fe0"/><ellipse cx="76" cy="44" rx="11" ry="13" fill="#2f6fe0"/><circle cx="44" cy="45" r="6" fill="#0b1a40"/><circle cx="76" cy="45" r="6" fill="#0b1a40"/><circle cx="47" cy="40" r="3" fill="#fff"/><circle cx="79" cy="40" r="3" fill="#fff"/><ellipse cx="60" cy="58" rx="4" ry="3" fill="#ff9fb3"/><path d="M52 64q8 8 16 0" stroke="#e85d75" stroke-width="3" fill="none" stroke-linecap="round"/></svg>';
function modal(html){$('mbox').innerHTML=html;$('modal').classList.add('on')}
function closeModal(){$('modal').classList.remove('on')}
/* --- intro --- */
function showIntro(i){
  i=i||0;const n=MT.intro.length;
  modal('<div class="intro">'+CAT_SVG+'<p>'+esc(MT.intro[i][LI[lang]])+'</p><div class="dots">'+[...Array(n)].map((_,k)=>'<i class="'+(k===i?'on':'')+'"></i>').join('')+'</div>'+
    '<div class="row" style="justify-content:center">'+(i>0?'<button class="btn alt" id="iB">'+esc(mt('back'))+'</button>':'<button class="btn alt" id="iS">'+esc(mt('skip'))+'</button>')+
    '<button class="btn" id="iN">'+esc(i<n-1?mt('next'):mt('play'))+'</button></div>'+
    '<div class="row lg" style="justify-content:center">'+['ru','tk','en'].map(l=>'<button class="btn alt'+(l===lang?' on':'')+'" data-lg="'+l+'">'+{ru:'RU',tk:'TM',en:'EN'}[l]+'</button>').join('')+'</div></div>');
  $('iN').onclick=()=>i<n-1?showIntro(i+1):afterIntro();
  if($('iB'))$('iB').onclick=()=>showIntro(i-1);
  if($('iS'))$('iS').onclick=afterIntro;
  $('mbox').querySelectorAll('[data-lg]').forEach(b=>b.onclick=()=>{lang=b.dataset.lg;save();render();showIntro(i)});
  $('iN').focus();
}
function afterIntro(){closeModal();if(S.event){const st=S.groups.reduce((a,g)=>a+(g.started?g.kids.length:0),0);showReport({big:[],lines:[],old:{money:S.money,learn:S.learn,par:S.par},fam:0,inc:0,cost:0,done:[],stud:st,oldStud:st},'ev')}else say(tr('hello'),9000)}
/* --- save slots (this device) --- */
const SLOT_KEY=n=>'erjeller-slot-'+n;
function slotInfo(n){try{const s=JSON.parse(localStorage.getItem(SLOT_KEY(n)));if(s&&s.st)return s}catch(e){}return null}
function summary(st){return seasonN(st.season)+' · '+tr('yearN',st.year)+' · '+Math.round(st.money).toLocaleString('ru-RU')+' TMT'}
/* --- save code: the game state, packed and turned into text --- */
async function packState(){
  const txt=JSON.stringify(S);
  try{const cs=new Blob([txt]).stream().pipeThrough(new CompressionStream('deflate-raw'));const buf=new Uint8Array(await new Response(cs).arrayBuffer());
    let b='';for(const c of buf)b+=String.fromCharCode(c);return'E1'+btoa(b).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
  catch(e){return'E0'+btoa(unescape(encodeURIComponent(txt)))}
}
async function unpackState(code){
  code=code.replace(/\s+/g,'');const kind=code.slice(0,2),body=code.slice(2);
  if(kind==='E0')return JSON.parse(decodeURIComponent(escape(atob(body))));
  if(kind!=='E1')throw new Error('bad');
  const bin=atob(body.replace(/-/g,'+').replace(/_/g,'/'));const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
  const ds=new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'));return JSON.parse(await new Response(ds).text());
}
function useState(st){if(!st||st.v!==3||!Array.isArray(st.groups))throw new Error('bad');S=st;uid=st.uid||9999;save();render()}
async function showMenu(msg){
  let h='<h3>'+esc(mt('menu'))+'</h3>'+(msg?'<div class="big ok">'+esc(msg)+'</div>':'')+
  '<div class="mgrid"><button class="btn" id="mCont">'+esc(mt('cont'))+'</button><button class="btn alt" id="mHow">'+esc(mt('howto'))+'</button><button class="btn red" id="mNew">'+esc(tr('newGame'))+'</button></div>'+
  '<h4>'+esc(mt('slots'))+'</h4><p class="hint">'+esc(mt('auto'))+'</p>';
  for(let n=1;n<=3;n++){const si=slotInfo(n);
    h+='<div class="card slot"><div><b>'+esc(mt('slot',n))+'</b><br><span class="gs">'+(si?esc(summary(si.st))+' · '+esc(new Date(si.at).toLocaleDateString())+'':esc(mt('empty')))+'</span></div><div class="row"><button class="btn alt" data-sv="'+n+'">'+esc(mt('saveHere'))+'</button>'+(si?'<button class="btn" data-ld="'+n+'">'+esc(mt('loadIt'))+'</button>':'')+'</div></div>'}
  h+='<div id="cloudBox"></div>';
  h+='<h4>'+esc(mt('code'))+'</h4><p class="hint">'+esc(mt('codeHint'))+'</p><button class="btn" id="mCopy" style="width:100%">'+esc(mt('copy'))+'</button><textarea id="mCode" readonly class="code"></textarea>'+
  '<textarea id="mPaste" class="code" placeholder="'+esc(mt('paste'))+'"></textarea><button class="btn alt" id="mUse" style="width:100%">'+esc(mt('useCode'))+'</button><div id="mErr" class="err"></div>'+
  '<h4>'+esc(mt('lang'))+'</h4><div class="row">'+['ru','tk','en'].map(l=>'<button class="btn alt'+(l===lang?' on':'')+'" data-lg="'+l+'">'+{ru:'Русский',tk:'Türkmençe',en:'English'}[l]+'</button>').join('')+'</div>';
  modal(h);
  $('mCode').value=await packState();
  $('mCont').onclick=closeModal;$('mHow').onclick=()=>showIntro(0);
  $('mNew').onclick=()=>{modal('<h3>'+esc(tr('newGame'))+'</h3><p>'+esc(mt('sure'))+'</p><div class="row"><button class="btn red" id="rY">'+esc(tr('yes'))+'</button><button class="btn alt" id="rN">'+esc(tr('cancel'))+'</button></div>');
    $('rN').onclick=()=>showMenu();$('rY').onclick=()=>{S=fresh();save();render();showIntro(0)}};
  $('mbox').querySelectorAll('[data-sv]').forEach(b=>b.onclick=()=>{try{localStorage.setItem(SLOT_KEY(b.dataset.sv),JSON.stringify({at:Date.now(),st:S}));showMenu(mt('saved'))}catch(e){$('mErr').textContent=String(e.message||e)}});
  $('mbox').querySelectorAll('[data-ld]').forEach(b=>b.onclick=()=>{const si=slotInfo(b.dataset.ld);try{useState(si.st);showMenu(mt('loaded'))}catch(e){}});
  $('mbox').querySelectorAll('[data-lg]').forEach(b=>b.onclick=()=>{lang=b.dataset.lg;save();render();showMenu()});
  $('mCopy').onclick=async()=>{const c=$('mCode');c.select();try{await navigator.clipboard.writeText(c.value);$('mCopy').textContent=mt('copied')}catch(e){try{document.execCommand('copy');$('mCopy').textContent=mt('copied')}catch(_){}}};
  $('mUse').onclick=async()=>{try{useState(await unpackState($('mPaste').value));showMenu(mt('loaded'))}catch(e){$('mErr').textContent=mt('badCode')}};
  if(typeof cloudUI==='function')cloudUI();
}
$('bMenu').addEventListener('click',()=>showMenu());
