/* ================= TEXT: [Russian, Turkmen, English] ================= */
const TX={
note:['Тест 6 · временные цифры','Synag 6 · wagtlaýyn sanlar','Test 6 · placeholder numbers'],
money:['Деньги','Pul','Money'],stud:['Ученики','Okuwçylar','Students'],learn:['Обучение','Okuw','Learning'],par:['Родители','Ene-atalar','Parents'],
seasons:[['Зима','Весна','Лето','Осень'],['Gyş','Ýaz','Tomus','Güýz'],['Winter','Spring','Summer','Autumn']],
brk:['Каникулы','Dynç alyş','Break week'],openTag:['запись открыта','ýazylyş açyk','sign-up open'],
cont:['Продолжит','Dowam eder','Continues'],starts:['Начнёт в новом сезоне','Täze möwsümde başlar','Starts next season'],
lLate:['На этой неделе ещё можно записать детей в группы. Потом запись закроется.','Bu hepde çagalary entek toparlara ýazyp bolýar. Soň ýazylyş ýapylar.','This week you can still add kids to groups. After that sign-up closes.'],
lClosed:['Запись закрыта. Новые семьи будут ждать следующий сезон.','Ýazylyş ýapyldy. Täze maşgalalar indiki möwsüme garaşar.','Sign-up is closed. New families will wait for next season.'],
lBreak:['Неделя каникул: занятий нет, запись продолжается.','Dynç alyş hepdesi: sapak ýok, ýazylyş dowam edýär.','Break week: no lessons, sign-up continues.'],
joinLater:['Сейчас в эту группу нельзя: она скоро перейдёт на новый уровень. Создайте новую группу.','Häzir bu topara bolmaýar: ol ýakynda täze derejä geçer. Täze topar dörediň.','You can\'t join this group now: it moves up a level soon. Make a new group.'],seasonWk:['Неделя {0}/{1}','Hepde {0}/{1}','Week {0}/{1}'],
yearN:['Год {0}','{0}-nji ýyl','Year {0}'],
next:['Следующая неделя ▶','Indiki hepde ▶','Next week ▶'],groupsBtn:['Группы','Toparlar','Groups'],actBtn:['Мероприятия','Çäreler','Activities'],
panel:['Центр','Merkez','Centre'],wait:['Ожидают','Garaşýanlar','Waiting'],groups:['Группы','Toparlar','Groups'],tt:['Расписание','Tertip','Timetable'],act:['Мероприятия','Çäreler','Activities'],
newGroup:['+ Новая группа','+ Täze topar','+ New group'],course:['Курс','Kurs','Course'],days:['Дни','Günler','Days'],time:['Время','Wagt','Time'],room:['Кабинет','Otag','Room'],teacher:['Учитель','Mugallym','Teacher'],
create:['Создать','Döret','Create'],cancel:['Отмена','Goýbolsun','Cancel'],ok:['Понятно','Bolýar','OK'],yes:['Да','Hawa','Yes'],
newKid:['новый','täze','new'],pickFor:['Группа для: {0}','{0} üçin topar','Group for {0}'],noMatch:['Нет группы этого курса со свободными местами.','Bu kurs üçin boş orunly topar ýok.','No group for this course with free seats.'],
newFor:['+ Новая группа для этого курса','+ Bu kurs üçin täze topar','+ New group for this course'],closeG:['Закрыть группу','Topary ýap','Close group'],
back:['Дети вернулись в список ожидания.','Çagalar garaşýanlaryň sanawyna gaýtdy.','The kids went back to the waiting list.'],
full:['Заполнена','Doly','Full'],few:['Меньше 6: не начнёт','6-dan az: başlamaz','Under 6: won\'t start'],good:['Готова','Taýýar','Ready'],studying:['Учится','Okaýar','Studying'],
busy:['Этот кабинет в это время уже занят.','Bu wagt otag eýýäm meşgul.','This room is already busy at that time.'],
tBusy:['Этот учитель в это время уже ведёт другую группу.','Bu mugallym şol wagt başga toparda sapak berýär.','This teacher already has another group at that time.'],
noT:['Для этого курса пока нет учителя.','Bu kurs üçin entek mugallym ýok.','There is no teacher for this course yet.'],
labOnly:['Робототехника проходит в робо-лаборатории, а лаборатория только для робототехники.','Robototehnika robot laboratoriýasynda geçýär, laboratoriýa diňe robototehnika üçin.','Robotics meets in the robotics lab, and the lab is only for robotics.'],
empty:['+ группа','+ topar','+ group'],free:['Свободно','Boş','Free'],showing:['Время:','Wagt:','Time:'],
noWait:['Никто не ждёт. Проведите мероприятие, чтобы пришли новые семьи.','Garaşýan ýok. Täze maşgalalar gelmegi üçin çäre geçiriň.','Nobody is waiting. Run an activity to bring in new families.'],
waitHint:['Идёт запись! Нажмите на ребёнка, чтобы записать его в группу. Новые группы начнут занятия в новом сезоне, если в них будет хотя бы 6 детей.','Ýazylyş dowam edýär! Çagany topara ýazmak üçin üstüne basyň. Täze toparlarda azyndan 6 çaga bolsa, täze möwsümde okap başlar.','Sign-up is open! Tap a child to put them in a group. New groups start in the new season if they have at least 6 kids.'],
nextHint:['Запись закрыта. Новые семьи терпеливо ждут следующий сезон. Запись откроется через {0} нед.','Ýazylyş ýapyk. Täze maşgalalar indiki möwsüme sabyr bilen garaşýar. Ýazylyş {0} hepdeden açylar.','Sign-up is closed. New families wait patiently for next season. Sign-up opens in {0} weeks.'],
nextList:['Записались на следующий сезон: {0}','Indiki möwsüme ýazylanlar: {0}','Signed up for next season: {0}'],
ttHint:['Нажмите на время слева, чтобы увидеть его в центре. Нажмите на пустую клетку, чтобы создать группу.','Merkezde görmek üçin çepdäki wagta basyň. Topar döretmek üçin boş öýjüge basyň.','Tap a time on the left to see it in the centre. Tap an empty cell to make a group there.'],
noGroups:['Групп пока нет.','Entek topar ýok.','No groups yet.'],ages:['{0}–{1} лет','{0}–{1} ýaş','ages {0}–{1}'],
cat:['Эрджел Пишик','Erjel Pişik','Erjel Pishik'],
rep:['Итоги недели','Hepdäniň netijeleri','Week report'],rStats:['Итоги','Netijeler','Results'],rEvent:['Событие','Waka','Event'],more:['Подробнее','Jikme-jik','Details'],lucky:['Повезло!','Bagtyňa çykdy!','Lucky!'],unlucky:['Не повезло…','Şowsuz boldy…','Bad luck…'],
lLessons:['Занятия прошли в {0} группах, учились {1} детей.','{0} toparda sapak geçildi, {1} çaga okady.','{0} groups had lessons, {1} kids studied.'],
lMoney:['Доход {0} TMT, расходы {1} TMT.','Girdeji {0} TMT, çykdajy {1} TMT.','Income {0} TMT, costs {1} TMT.'],
lNew:['Записались новые семьи: {0}.','Täze ýazylan maşgalalar: {0}.','New families signed up: {0}.'],
lNewNext:['Записались на следующий сезон: {0}.','Indiki möwsüme ýazyldy: {0}.','Signed up for next season: {0}.'],
lWait:['Ждут группу: {0}.','Topar garaşýanlar: {0}.','Waiting for a group: {0}.'],

lAct:['{0}: {1}','{0}: {1}','{0}: {1}'],
lNur:['Нургулы ага, владелец Erjeller, заглянул в центр и поговорил с родителями. Родители довольны!','Erjelleriň eýesi Nurguly aga merkeze gelip, ene-atalar bilen gürleşdi. Ene-atalar razy!','Nurguly aga, the owner of Erjeller, visited and talked with parents. Parents are pleased!'],
seasonStart:['Сезон «{0}» начался!','«{0}» möwsümi başlandy!','The {0} season has started!'],
lStarted:['Начали занятия групп: {0}.','Sapaga başlan toparlar: {0}.','Groups that started: {0}.'],
lCancelled:['Группа «{0}» не набрала 6 детей и не открылась. Дети ждут следующий сезон.','«{0}» topar 6 çaga ýygnap bilmedi we açylmady. Çagalar indiki möwsüme garaşýar.','Group "{0}" did not reach 6 kids and did not open. The kids wait for next season.'],
lMovedNext:['Не попали в группу и ждут следующий сезон: {0}.','Topara düşmedi we indiki möwsüme garaşýar: {0}.','Not placed in a group, waiting for next season: {0}.'],
seasonEnd:['Сезон «{0}» закончился!','«{0}» möwsümi tamamlandy!','The {0} season is over!'],
lGrad:['Закончили курс: {0} детей.','Kursy tamamlady: {0} çaga.','Kids who finished their course: {0}.'],
lLevelUp:['Группы перешли на следующий уровень: {0}.','Indiki derejä geçen toparlar: {0}.','Groups that moved up a level: {0}.'],
lSignupOpen:['Открыта запись на новый сезон! Проводите мероприятия, чтобы привлечь учеников.','Täze möwsüme ýazylyş açyk! Okuwçy çekmek üçin çäre geçiriň.','Sign-up for the new season is open! Run activities to attract students.'],
hello:['Здравствуйте, директор! Я <b>Эрджел Пишик</b>. Осень заканчивается, и открыта запись на зиму. Проводите мероприятия, чтобы пришли новые семьи, и создавайте для них новые группы.','Salam, direktor! Men <b>Erjel Pişik</b>. Güýz gutarýar we gyşa ýazylyş açyk. Täze maşgalalar gelmegi üçin çäre geçiriň we olar üçin täze toparlar dörediň.','Hello, director! I\'m <b>Erjel Pishik</b>. Autumn is ending and sign-up for winter is open. Run activities to bring in new families and make new groups for them.'],
walkBtn:['🐾 Играть за Пишика','🐾 Pişik bolup oýna','🐾 Play as Pishik'],
walkExit:['✕ Выйти','✕ Çyk','✕ Exit'],
walkHelp:['Двигайся джойстиком или клавишами WASD / стрелками. Подойди к значку и нажми кнопку действия.','Joýstik ýa-da WASD / ok düwmeleri bilen hereket et. Bellige ýakyn baryp, hereket düwmesine bas.','Move with the joystick or WASD / arrow keys. Walk up to a marker and press the action button.'],
walk2d:['Режим прогулки работает только в 3D. В приложении Claude 3D выключено: откройте игру на сайте или в Chrome.','Gezim tertibi diňe 3D-de işleýär. Claude programmasynda 3D öçürilen: oýny saýtda ýa-da Chrome-da açyň.','Walk mode needs 3D. The Claude app has 3D turned off: open the game on the website or in Chrome.'],
aClass:['📚 Посетить урок','📚 Sapaga gatnaş','📚 Attend lesson'],
aTeach:['💬 Поговорить с учителем','💬 Mugallym bilen gürleş','💬 Talk to teacher'],
aFix:['🔧 Починить компьютер','🔧 Kompýuteri bejer','🔧 Fix computer'],
aParent:['💬 Поговорить с родителем','💬 Ene-ata bilen gürleş','💬 Talk to parent'],
rClass:['Отличный урок! Обучение +1','Ajaýyp sapak! Okuw +1','Great lesson! Learning +1'],
rNoClass:['Сейчас здесь нет урока.','Häzir bu ýerde sapak ýok.','No lesson here right now.'],
rTeach:['{0}: «Спасибо, директор! Попробую новое задание.» Обучение +1','{0}: «Sag boluň, direktor! Täze ýumuşy synap görerin.» Okuw +1','{0}: "Thanks, director! I\'ll try a new task." Learning +1'],
rFix:['Компьютер снова работает! Обучение +1','Kompýuter ýene işleýär! Okuw +1','The computer works again! Learning +1'],
rParent:[['«Моему сыну очень нравится робототехника!» Родители +2','«Ogluma robototehnika gaty ýaraýar!» Ene-atalar +2','"My son loves robotics!" Parents +2'],['«Когда следующая выставка?» Родители +2','«Indiki sergi haçan?» Ene-atalar +2','"When is the next exhibition?" Parents +2'],['«Спасибо за заботу о детях!» Родители +2','«Çagalara edýän aladaňyz üçin sag boluň!» Ene-atalar +2','"Thank you for caring about the kids!" Parents +2'],['«Можно привести младшую дочь?» Родители +2','«Kiçi gyzymy getirip bolarmy?» Ene-atalar +2','"Can I bring my younger daughter?" Parents +2']],
rDone:['Уже сделано на этой неделе.','Bu hepde eýýäm edildi.','Already done this week.'],
fixing:['Чиню…','Bejerýärin…','Fixing…'],
lBroken:['Не починены компьютеры: {0}. Обучение −{0}','Bejerilmedik kompýuterler: {0}. Okuw −{0}','Computers left broken: {0}. Learning −{0}'],
lNewBroken:['Сломались компьютеры: {0}. Почините их, играя за Пишика!','Döwülen kompýuterler: {0}. Pişik bolup olary bejeriň!','Computers broke: {0}. Fix them by playing as Pishik!'],
tips:[['Робототехника проходит в робо-лаборатории.','Группа открывается, если в ней хотя бы 6 детей.','Учитель не может вести две группы одновременно.','Выставка дорогая, но приводит много семей.','Довольные родители приводят друзей.','Семинар для учителей поднимает качество обучения.'],
['Robototehnika robot laboratoriýasynda geçýär.','Toparda azyndan 6 çaga bolsa açylýar.','Mugallym bir wagtda iki topara sapak berip bilmez.','Sergi gymmat, ýöne köp maşgala getirýär.','Razy ene-atalar dostlaryny getirýär.','Mugallymlar üçin seminar okuwyň hilini ýokarlandyrýar.'],
['Robotics groups meet in the robotics lab.','A group opens only with at least 6 kids.','A teacher can\'t teach two groups at once.','An exhibition is expensive but brings many families.','Happy parents bring their friends.','A teacher seminar improves teaching quality.']],
newGame:['Новая игра','Täze oýun','New game'],restart:['Начать заново? Прогресс будет удалён.','Täzeden başlamalymy? Ähli netijeler pozular.','Start again? Your progress will be deleted.'],
d:[['Пн/Ср/Пт','Вт/Чт/Сб'],['Duş/Çar/Ann','Siş/Pen/Şen'],['Mon/Wed/Fri','Tue/Thu/Sat']],
room1:['Кабинет {0}','Otag {0}','Room {0}'],lab:['Робо-лаборатория','Robot laboratoriýasy','Robotics lab'],
mCat:['Привлечь учеников','Okuwçy çekmek','Attract students'],pCat:['Для родителей','Ene-atalar üçin','For parents'],tCat:['Учить лучше','Has gowy okatmak','Teach better'],
actHint:['Выбирайте сколько угодно мероприятий, пока хватает денег. Чем дороже мероприятие, тем больше пользы. Оплата при нажатии «Следующая неделя».','Pul ýetýänçä islendik çäräni saýlaň. Çäre näçe gymmat bolsa, şonça peýdaly. Töleg «Indiki hepde» basylanda.','Pick as many activities as your money allows. The more an activity costs, the more it brings. You pay when you press "Next week".'],
onlySignup:['Только когда открыта запись','Diňe ýazylyş açyk wagty','Only while sign-up is open'],free0:['Бесплатно','Mugt','Free'],onlySeason:['Только во время сезона','Diňe möwsüm wagtynda','Only during the season'],
plan:['Выбрать','Saýla','Pick'],planned:['Выбрано ✓','Saýlandy ✓','Picked ✓'],noMoney:['Не хватает денег','Pul ýetenok','Not enough money'],
eFam:['+{0}–{1} семей','+{0}–{1} maşgala','+{0}–{1} families'],ePar:['Родители +{0}','Ene-atalar +{0}','Parents +{0}'],eLearn:['Обучение +{0}','Okuw +{0}','Learning +{0}'],
plannedN:['выбрано: {0}','saýlandy: {0}','picked: {0}'],
c:{s1:['STEAM Kids 1','STEAM Kids 1','STEAM Kids 1'],s2:['STEAM Kids 2','STEAM Kids 2','STEAM Kids 2'],s3:['STEAM Kids 3','STEAM Kids 3','STEAM Kids 3'],s4:['STEAM Kids 4','STEAM Kids 4','STEAM Kids 4'],
cl:['Компьютерная грамотность','Kompýuter sowatlylygy','Computer literacy'],p1:['Программирование 1','Programmirleme 1','Programming 1'],p2:['Программирование 2','Programmirleme 2','Programming 2'],p3:['Программирование 3','Programmirleme 3','Programming 3'],p4:['Программирование 4','Programmirleme 4','Programming 4'],
d2:['2D-дизайн','2D dizaýn','2D Design'],d3:['3D-дизайн','3D dizaýn','3D Design'],rb:['Робототехника','Robototehnika','Robotics']},
a:{demo:['Бесплатный пробный урок','Mugt synag sapagy','Free demo lesson'],school:['Визит в школу','Mekdebe baryp tanyşdyrmak','School visit'],market:['Выставка в торговом центре','Söwda merkezinde sergi','Exhibition at a market'],olymp:['Олимпиада для школьников','Okuwçylar üçin olimpiada','Olympiad for school kids'],
park:['Прогулка в парке','Seýilgähde gezelenç','Day at the park'],eat:['Обед вместе в кафе','Kafede bilelikde nahar','Eating out together'],cinema:['Поход в кино','Kinoteatra gitmek','Cinema trip'],
exam:['Экзамены','Synaglar','Exams'],indiv:['Индивидуальные занятия','Aýratyn sapaklar','Individual sessions'],seminar:['Семинар для учителей','Mugallymlar üçin seminar','Teacher seminar'],comp:['Соревнование в центре','Merkezde ýaryş','In-centre competition']}
};
const LI={ru:0,tk:1,en:2};
function tr(k,...a){let v=TX[k];v=Array.isArray(v)?v[LI[lang]]:v;if(typeof v!=='string')return v;return v.replace(/\{(\d)\}/g,(_,i)=>a[i])}
const cN=c=>TX.c[c][LI[lang]], aN=a=>TX.a[a][LI[lang]], dN=d=>TX.d[LI[lang]][d], seasonN=s=>TX.seasons[LI[lang]][s];
const roomN=n=>n===LAB+1?tr('lab'):tr('room1',n);

/* ================= RULES (placeholders, easy to change) ================= */
const MAX=12, MIN=6, FEE=60, GROUP_COST=300, ROOMS=4, LAB=3, SEASON_WEEKS=11;
const SLOTS=['9:00–10:40','14:30–16:10','16:30–18:10','18:30–20:10'];
const TCH=[['Феруза','Feruza','Feruza',['rb'],'#e85d75'],['Айнур','Aýnur','Aynur',['s1','s2','s3','s4'],'#9b5de5'],['Узук','Uzuk','Uzuk',['s1','s2','s3','s4'],'#00a6a6'],['Пиргулы','Pirguly','Pirguly',['rb'],'#3a86ff'],['Какаджан','Kakajan','Kakajan',['rb'],'#ff8c42'],['Хаджымырат','Hajymyrat','Hajymyrat',['cl','d3'],'#2a9d8f'],['Давут','Dawut','Davut',['cl','p1','p2','p3','p4','d2'],'#1b2a6b'],['Даянч','Daýanç','Dayanch',['p1','p2','p3','p4'],'#6a4c93']];
const TEACHERS=TCH.length;const tName=i=>TCH[i][LI[lang]];const canTeach=(i,c)=>TCH[i][3].includes(c);
const COURSES={s1:[6,8],s2:[7,10],s3:[8,11],s4:[9,12],cl:[12,14],p1:[12,14],p2:[13,15],p3:[14,16],p4:[15,17],d2:[12,16],d3:[12,16],rb:[12,15]};
const LEVEL_UP={s1:'s2',s2:'s3',s3:'s4',p1:'p2',p2:'p3',p3:'p4'};
const CK=Object.keys(COURSES);
const ACTS=[
 {id:'school',cat:'m',cost:200,fam:[1,3],ic:'#3a86ff',sym:'S'},
 {id:'demo',cat:'m',cost:400,fam:[3,5],ic:'#ff8c42',sym:'D'},
 {id:'market',cat:'m',cost:1200,fam:[9,13],ic:'#e85d75',sym:'E'},
 {id:'olymp',cat:'m',cost:1500,fam:[11,15],par:2,ic:'#ffb020',sym:'O'},
 {id:'park',cat:'p',cost:300,par:4,ic:'#2fbf71',sym:'P'},
 {id:'eat',cat:'p',cost:500,par:6,ic:'#f25f1c',sym:'K'},
 {id:'cinema',cat:'p',cost:600,par:7,ic:'#9b5de5',sym:'C'},
 {id:'exam',cat:'t',cost:0,learn:3,par:1,ic:'#1b2a6b',sym:'A'},
 {id:'indiv',cat:'t',cost:300,learn:5,ic:'#00a6a6',sym:'1:1'},
 {id:'comp',cat:'t',cost:400,learn:4,par:3,ic:'#e85d75',sym:'★'},
 {id:'seminar',cat:'t',cost:800,learn:8,ic:'#6a4c93',sym:'T'}];
const NAMES=['Aýlar','Merdan','Maýsa','Döwlet','Jeren','Kerim','Ogulgerek','Batyr','Leýli','Arslan','Selbi','Myrat','Aýna','Serdar','Gülşat','Ýusup','Mähri','Nury','Bägül','Rahman','Aýgözel','Dowran','Enejan','Täçmyrat','Läle','Begenç','Sona','Atamyrat','Ogulbibi','Kakajan','Zuhra','Bahar','Meret','Gözel','Resul','Nazik'];
const SHIRTS=['#ff6b6b','#ffb020','#2fbf71','#2f7bf5','#9b5de5','#00b8c4','#ff7ac6','#f25f1c'];
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=v=>Math.max(0,Math.min(100,Math.round(v)));

let S, lang='ru', tab='wait', view=1, selKid=null, form=null, uid=1;
function kid(course){const[a,b]=COURSES[course];return{id:uid++,name:pick(NAMES),age:ri(a,b),course,shirt:pick(SHIRTS),girl:Math.random()<.5}}
function randCourse(){return pick(['s1','s1','s1','s2','s2','s3','s4','cl','cl','p1','p1','p2','p3','p4','d2','d3','rb','rb'])}
function fresh(){
  uid=1;
  const mk=(course,d,s,room,t,n,started)=>{const g={id:uid++,course,d,s,room,t,kids:[],started};for(let i=0;i<n;i++)g.kids.push(kid(course));return g};
  const groups=[mk('s1',0,1,0,1,9,true),mk('s3',1,1,0,2,8,true),mk('p1',1,2,1,7,7,true),mk('cl',0,3,2,5,8,true),mk('rb',0,2,LAB,0,7,true),mk('rb',1,3,LAB,3,6,true)];
  const waiting=['s1','s1','s2','cl','cl','rb','p1'].map(kid);
  // the game starts in autumn, lesson week 10: the last two lesson weeks are sign-up time for winter
  return{v:3,year:1,season:3,phase:'season',pw:10,week:1,money:5000,learn:60,par:70,groups,waiting,next:[],plan:[],last:{},uid};
}
const SAVE_KEY='erjeller-test2';
function save(){S.savedAt=Date.now();if(typeof cloudSave==='function')cloudSave();try{S.uid=uid;localStorage.setItem(SAVE_KEY,JSON.stringify(S));localStorage.setItem('erjeller-lang',lang)}catch(e){}}
function load(){try{const s=JSON.parse(localStorage.getItem(SAVE_KEY));if(s&&s.v===3){uid=s.uid||999;return s}}catch(e){}return null}
try{const l=localStorage.getItem('erjeller-lang');if(LI[l]!==undefined)lang=l}catch(e){}

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const gName=g=>cN(g.course)+' · '+dN(g.d)+' '+SLOTS[g.s].split('–')[0];
const ageRange=g=>{if(!g.kids.length)return null;const a=g.kids.map(k=>k.age);return[Math.min(...a),Math.max(...a)]};
const slotIndex=i=>({d:Math.floor(i/SLOTS.length),s:i%SLOTS.length});
const groupAt=(d,s,room)=>S.groups.find(g=>g.d===d&&g.s===s&&g.room===room);
const teacherBusy=(d,s,t,room)=>S.groups.find(g=>g.d===d&&g.s===s&&g.t===t&&g.room!==room);
// sign-up is open in the last 2 lesson weeks, the break week and the first lesson week
const signupOpen=()=>S.phase==='break'||S.pw>=SEASON_WEEKS-1||S.pw===1;
// kids may join a group that already studies only in the break and first week (in weeks 10-11 it is about to move up a level)
const canJoin=g=>!g.started||S.phase==='break'||S.pw===1;
const running=g=>S.phase==='season'&&g.started;
const studying=()=>S.groups.reduce((a,g)=>a+(running(g)?g.kids.length:0),0);
function status(g){
  const n=g.kids.length,out=[];
  if(n>=MAX)out.push(['ok',tr('full')]);
  if(g.started)out.push(['ok',S.phase==='season'?tr('studying'):tr('cont')]);
  else if(n<MIN)out.push(['bad',tr('few')]);
  else out.push(['warn',tr('starts')]);
  return out;
}
const actOK=a=>a.cat==='m'?signupOpen():a.cat==='t'?(S.phase==='season'||a.id==='seminar'):true;
const planCost=()=>S.plan.reduce((a,id)=>a+ACTS.find(x=>x.id===id).cost,0);

/* ================= WEEK SIMULATION ================= */
function nextWeek(){
  const lines=[],big=[];const old={money:S.money,learn:S.learn,par:S.par};
  let inc=0,cost=0,fam=0,parD=0,learnD=0;const done=[];
  const open=signupOpen();
  for(const id of S.plan){const a=ACTS.find(x=>x.id===id);
    if(!a||!actOK(a)||S.money-cost<a.cost)continue;
    cost+=a.cost;const eff=[];
    const rep=S.last[a.id]===S.week-1?.5:1;   // the same thing two weeks in a row works half as well
    if(a.fam){const n=Math.max(1,Math.round(ri(a.fam[0],a.fam[1])*(.7+S.par/200)));fam+=n;eff.push('+'+n)}
    if(a.par){parD+=a.par*rep;eff.push(tr('ePar',Math.round(a.par*rep)))}
    if(a.learn){learnD+=a.learn*rep;eff.push(tr('eLearn',Math.round(a.learn*rep)))}
    S.last[a.id]=S.week;done.push(a.id);
    lines.push(tr('lAct',aN(a.id),eff.join(', ')+(a.cost?' (−'+a.cost+' TMT)':'')));
  }
  S.plan=[];
  // word of mouth: happy parents bring friends every week
  fam+=ri(0,1)+Math.round(S.par/45);
  for(let i=0;i<fam;i++)(open?S.waiting:S.next).push(kid(randCourse()));
  if(fam)lines.push(open?tr('lNew',fam):tr('lNewNext',fam));
  if(S.phase==='season'){
    const act=S.groups.filter(running);
    for(const g of act){inc+=g.kids.length*FEE;cost+=GROUP_COST}
    lines.unshift(tr('lLessons',act.length,studying()));
    parD+=(55-S.par)*.06+Math.min(3,act.length*.3);learnD+=(55-S.learn)*.06+Math.min(3,act.length*.3);
  }else{parD+=(60-S.par)*.04;learnD+=(60-S.learn)*.04}
  if(inc||cost)lines.push(tr('lMoney',inc,cost));
  S.money+=inc-cost;S.par=clamp(S.par+parD);S.learn=clamp(S.learn+learnD);
  S.week++;
  // move time on
  if(S.phase==='break'){
    S.season=(S.season+1)%4;if(S.season===3)S.year++;
    S.phase='season';S.pw=1;big.push(tr('seasonStart',seasonN(S.season)));
    for(const g of S.groups)if(!g.started&&g.kids.length>=MIN)g.started=true;
    lines.push(tr('lStarted',S.groups.filter(g=>g.started).length));lines.push(tr('lLate'));
  }else if(S.pw===1){
    S.pw++;
    for(const g of S.groups.filter(g=>!g.started)){
      if(g.kids.length>=MIN){g.started=true;lines.push(tr('lStarted',1))}
      else{lines.push(tr('lCancelled',gName(g)));S.next.push(...g.kids);S.groups=S.groups.filter(x=>x!==g)}
    }
    if(S.waiting.length){lines.push(tr('lMovedNext',S.waiting.length));S.next.push(...S.waiting);S.waiting=[]}
    big.push(tr('lClosed'));
  }else if(S.pw>=SEASON_WEEKS){
    big.push(tr('seasonEnd',seasonN(S.season)));
    let grad=0,up=0;
    S.groups=S.groups.filter(g=>{if(!g.started)return true;const nx=LEVEL_UP[g.course];
      if(nx){g.course=nx;up++;g.kids.forEach(k=>k.course=nx);if(!canTeach(g.t,nx))g.t=TCH.findIndex((x,i)=>canTeach(i,nx));return true}
      grad+=g.kids.length;return false});
    if(grad)lines.push(tr('lGrad',grad));if(up)lines.push(tr('lLevelUp',up));
    S.phase='break';S.pw=0;big.push(tr('lBreak'));
  }else{
    S.pw++;
    if(S.pw===SEASON_WEEKS-1){S.waiting.push(...S.next);S.next=[];big.push(tr('lSignupOpen'))}
  }
  if(signupOpen()&&S.waiting.length)lines.push(tr('lWait',S.waiting.length));
  const stud=S.groups.reduce((a,g)=>a+(g.started?g.kids.length:0),0);
  S.hist=[...(S.hist||[]),{w:S.week,money:S.money,stud,learn:S.learn,par:S.par}].slice(-16);
  // walk mode: broken computers become real tasks
  S.broken=S.broken||[];
  if(S.broken.length){S.learn=clamp(S.learn-S.broken.length);lines.push(tr('lBroken',S.broken.length))}
  if(S.phase==='season'){const nb=Math.floor(Math.random()*3);let made=0;
    for(let i=0;i<nb&&S.broken.length<4;i++){const b={r:Math.floor(Math.random()*ROOMS),d:Math.floor(Math.random()*12)};if(!S.broken.some(x=>x.r===b.r&&x.d===b.d)){S.broken.push(b);made++}}
    if(made)lines.push(tr('lNewBroken',made))}
  S.walk={w:S.week,done:[],parents:Math.floor(Math.random()*3)};
  S.event=pickEvent();
  save();
  return{lines,big,old,fam,inc,cost,done,stud,oldStud:(S.hist[S.hist.length-2]||{}).stud??stud,lessons:S.groups.filter(running).length};
}
