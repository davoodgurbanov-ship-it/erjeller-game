/* ================= STORY EVENTS (quest-style choices) =================
   Each event: when (optional test), art (picture key), title/text [ru,tk,en], choices.
   Effects: m = money (TMT), p = parents, l = learning, f = new families. A number or [min,max].
   A choice with luck: chance of the good result, else the bad one. {t} = a teacher's name. */
const EV=[
{id:'pc',art:'pc',t:['Сломались компьютеры','Kompýuterler döwüldi','Computers broke down'],d:['Три компьютера в кабинете не включаются.','Otagda üç kompýuter açylanok.','Three computers in a classroom won\'t turn on.'],
 ch:[{l:['Починить сейчас','Häzir bejert','Fix them now'],e:{m:-600}},{l:['Подождать до каникул','Dynç alyşa çenli garaş','Wait for the break'],e:{l:-4,p:-2}},{l:['Попросить Нургулы агу помочь','Nurguly agadan kömek sora','Ask Nurguly aga for help'],luck:.5,good:{m:-150},bad:{m:-150,l:-3}}]},
{id:'sick',art:'sick',when:()=>S.phase==='season',t:['Учитель заболел','Mugallym syrkawlady','A teacher is ill'],d:['{t} заболел(а) на эту неделю.','{t} bu hepde syrkawlady.','{t} is ill this week.'],
 ch:[{l:['Давут проведёт уроки','Sapaklary Dawut geçer','Davut covers the lessons'],e:{l:-1}},{l:['Урок онлайн','Onlaýn sapak','Online lesson'],e:{l:-2,p:-1}},{l:['Отменить занятия','Sapaklary ýatyr','Cancel the lessons'],e:{l:-3,p:-4}}]},
{id:'hw',art:'parent',t:['Жалоба родителей','Ene-atalaryň arzy','Parents complain'],d:['Мама говорит, что домашнее задание слишком сложное.','Ejesi öý işiniň gaty kyndygyny aýdýar.','A mum says the homework is too hard.'],
 ch:[{l:['Встретиться с ней','Onuň bilen duşuş','Meet her'],e:{p:4}},{l:['Отправить отчёт об успехах','Üstünlik hasabatyny iber','Send a progress report'],e:{p:2,l:1}},{l:['Не обращать внимания','Üns berme','Ignore it'],e:{p:-5}}]},
{id:'power',art:'power',when:()=>S.phase==='season',t:['Отключили свет','Tok öçdi','Power cut'],d:['Во время урока отключили электричество.','Sapak wagtynda tok öçdi.','The power went out during a lesson.'],
 ch:[{l:['Перенести на воскресенье','Ýekşenbä geçir','Move it to Sunday'],e:{m:-150,p:1}},{l:['Урок без компьютеров','Kompýutersiz sapak','Lesson without computers'],e:{l:-1}},{l:['Отменить','Ýatyr','Cancel'],e:{l:-3,p:-2}}]},
{id:'viral',art:'phone',t:['Видео стало популярным!','Wideo meşhur boldy!','A video went viral!'],d:['Видео с роботом ученика набрало 50 000 просмотров в TikTok.','Okuwçynyň roboty bilen wideo TikTok-da 50 000 gezek görüldi.','A student\'s robot video got 50,000 views on TikTok.'],
 ch:[{l:['Снять ещё видео','Ýene wideo surat','Film more videos'],e:{m:-100,f:[3,5],p:2}},{l:['Поблагодарить ученика','Okuwça sag bol aýt','Thank the student'],e:{f:1,p:1}}]},
{id:'schoolinv',art:'school',t:['Приглашение в школу','Mekdebe çakylyk','School invitation'],d:['Директор школы зовёт рассказать о курсах на родительском собрании.','Mekdep müdiri ene-atalar ýygnagynda kurslar barada gürrüň bermäge çagyrýar.','A head teacher invites you to talk about your courses at a parents\' meeting.'],
 ch:[{l:['Пойти с роботами','Robotlar bilen bar','Go with robots'],e:{m:-100,f:[3,5]}},{l:['Отправить листовки','Broşýura iber','Send leaflets'],e:{m:-50,f:[1,2]}},{l:['Отказаться','Ret et','Say no'],e:{}}]},
{id:'net',art:'wifi',t:['Медленный интернет','Haýal internet','Slow internet'],d:['Scratch и видео еле грузятся.','Scratch we wideolar zordan açylýar.','Scratch and videos barely load.'],
 ch:[{l:['Купить тариф получше','Gowy tarif al','Buy a better plan'],e:{m:-400,l:2}},{l:['Работать офлайн','Oflaýn işle','Work offline'],e:{l:-1}},{l:['Ничего не делать','Hiç zat etme','Do nothing'],e:{l:-3,p:-1}}]},
{id:'sponsor',art:'gift',t:['Родитель-спонсор','Hemaýatkär ene-ata','A sponsor parent'],d:['Папа ученика хочет подарить центру наборы LEGO.','Okuwçynyň kakasy merkeze LEGO toplumlaryny sowgat etmek isleýär.','A student\'s dad wants to gift LEGO kits to the centre.'],
 ch:[{l:['Принять с благодарностью','Minnetdarlyk bilen kabul et','Accept with thanks'],e:{l:3,p:2}},{l:['Вежливо отказаться','Mylaýym ret et','Politely refuse'],e:{p:1}}]},
{id:'fight',art:'fight',when:()=>S.phase==='season',t:['Ссора на уроке','Sapakda dawa','A fight in class'],d:['Два ученика поссорились из-за робота.','Iki okuwçy robot üçin dawa etdi.','Two students argued over a robot.'],
 ch:[{l:['Поговорить с родителями','Ene-atalar bilen gürleş','Talk to parents'],e:{p:-1,l:1}},{l:['Дать им работать в команде','Topar bolup işletmek','Make them a team'],luck:.6,good:{l:3,p:2},bad:{p:-2}},{l:['Не замечать','Üns berme','Ignore it'],e:{p:-4}}]},
{id:'expo',art:'cup',t:['Приглашение на соревнование','Ýaryşa çakylyk','Competition invitation'],d:['Мини Kids Expo в субботу. Отправите команду?','Şenbe güni kiçi Kids Expo. Topar iberjekmi?','A mini Kids Expo on Saturday. Send a team?'],
 ch:[{l:['Отправить команду','Topar iber','Send a team'],luck:.5,good:{m:200,p:6,l:3},bad:{m:-300,p:2,l:2}},{l:['Пропустить','Geç','Skip it'],e:{}}]},
{id:'tax',art:'docs',t:['Налоговая проверка','Salgyt barlagy','Tax inspection'],d:['Инспектор хочет проверить документы.','Inspektor resminamalary barlamak isleýär.','An inspector wants to check your papers.'],
 ch:[{l:['Позвать бухгалтера','Buhgalteri çagyr','Call an accountant'],e:{m:-300}},{l:['Сделать самому','Özüň et','Do it yourself'],luck:.5,good:{},bad:{m:-900}}]},
{id:'heat',art:'heat',t:['Сломалось отопление','Ýyladyş döwüldi','The heating broke'],d:['В кабинетах холодно, дети сидят в куртках.','Otaglar sowuk, çagalar penjekli otyr.','The rooms are cold; kids sit in coats.'],
 ch:[{l:['Срочный ремонт','Gyssagly bejeriş','Urgent repair'],e:{m:-500}},{l:['Купить обогреватели','Ýylyteş al','Buy heaters'],e:{m:-150,l:-1}},{l:['Ничего','Hiç zat','Nothing'],e:{l:-3,p:-3}}]},
{id:'rival',art:'shop',t:['Рядом открылся конкурент','Golaýda bäsdeş açyldy','A rival opened nearby'],d:['Новый центр предлагает курсы на 30% дешевле.','Täze merkez kurslary 30% arzan hödürleýär.','A new centre offers courses 30% cheaper.'],
 ch:[{l:['Скидка 10% новым','Täzelere 10% arzanladyş','10% off for new families'],e:{m:-400,f:[2,3],p:1}},{l:['Учить ещё лучше','Has gowy okat','Teach even better'],e:{m:-300,l:3}},{l:['Ничего не делать','Hiç zat etme','Do nothing'],e:{f:-2,p:-2}}]},
{id:'olywin',art:'medal',t:['Ученик победил!','Okuwçy ýeňdi!','A student won!'],d:['Ученица заняла 1 место на олимпиаде по информатике.','Okuwçy gyz informatika olimpiadasynda 1-nji orny aldy.','A student took 1st place in an IT olympiad.'],
 ch:[{l:['Пост и праздник','Post we baýramçylyk','Post and celebrate'],e:{m:-100,p:6,f:[2,3]}},{l:['Тихо поздравить','Ýuwaşja gutla','Congratulate quietly'],e:{p:2}}]},
{id:'raise',art:'money',t:['Просьба о прибавке','Aýlyk artdyrmak haýyşy','A pay rise request'],d:['{t} просит повысить зарплату.','{t} aýlygy artdyrmagy haýyş edýär.','{t} asks for a pay rise.'],
 ch:[{l:['Повысить','Artdyr','Give it'],e:{m:-500,l:3}},{l:['Обещать позже','Soňra wada ber','Promise later'],e:{l:-1}},{l:['Отказать','Ret et','Refuse'],e:{l:-4}}]},
{id:'bday',art:'cake',when:()=>S.phase==='season',t:['День рождения','Doglan gün','A birthday'],d:['Мама принесла торт на день рождения сына прямо на урок.','Ejesi ogly üçin tort getirdi, edil sapak wagtynda.','A mum brought a birthday cake right into the lesson.'],
 ch:[{l:['Устроить праздник','Baýram et','Have a party'],e:{p:3,l:-1}},{l:['После урока','Sapakdan soň','After the lesson'],e:{p:1}}]},
{id:'laptop',art:'laptop',t:['Скидка на ноутбуки','Noutbuklara arzanladyş','Laptop sale'],d:['Магазин продаёт 6 ноутбуков со скидкой 40%.','Dükan 6 noutbugy 40% arzan satýar.','A shop sells 6 laptops at 40% off.'],
 ch:[{l:['Купить','Satyn al','Buy them'],e:{m:-1500,l:5}},{l:['Купить два','Ikisini al','Buy two'],e:{m:-500,l:2}},{l:['Не сейчас','Häzir däl','Not now'],e:{}}]},
{id:'visit',art:'docs',t:['Проверка от Министерства','Ministrlikden barlag','Ministry visit'],d:['Завтра придут из отдела образования.','Ertir bilim bölüminden gelerler.','The education office visits tomorrow.'],
 ch:[{l:['Хорошо подготовиться','Gowy taýýarlan','Prepare well'],e:{m:-200,p:3,l:1}},{l:['Обычный день','Adaty gün','A normal day'],luck:.6,good:{p:2},bad:{p:-3}}]},
{id:'kit',art:'robot',when:()=>S.phase==='season',t:['Не хватает деталей','Bölekler ýetenok','Missing parts'],d:['В наборах робототехники потерялись моторы.','Robot toplumlarynda motorlar ýitipdir.','Motors went missing from the robotics kits.'],
 ch:[{l:['Заказать новые','Täzesini sargyt et','Order new ones'],e:{m:-400}},{l:['Сделать из картона','Kartondan ýasa','Build from cardboard'],e:{l:1,p:1}},{l:['Работать как есть','Bolşy ýaly işle','Carry on'],e:{l:-2}}]},
{id:'leak',art:'water',t:['Протекает крыша','Üçek akýar','The roof leaks'],d:['После дождя капает прямо в робо-лабораторию.','Ýagyşdan soň robot laboratoriýasyna damýar.','After the rain, water drips into the robotics lab.'],
 ch:[{l:['Починить','Bejert','Fix it'],e:{m:-700}},{l:['Поставить ведро','Bedre goý','Put a bucket'],e:{l:-2,p:-1}}]},
{id:'tv',art:'tv',t:['Телевидение','Telewideniýe','Television'],d:['Канал «Ýaşlyk» хочет снять сюжет о центре.','«Ýaşlyk» kanaly merkez barada gepleşik surata düşürmek isleýär.','The "Ýaşlyk" TV channel wants to film the centre.'],
 ch:[{l:['Согласиться','Razylaş','Agree'],e:{f:[4,6],p:3}},{l:['Отказаться','Ret et','Say no'],e:{}}]},
{id:'late',art:'money',when:()=>studying()>0,t:['Оплата задерживается','Töleg gijikýär','Late payment'],d:['Пять семей ещё не заплатили за месяц.','Bäş maşgala aýlyk tölegini entek tölemedi.','Five families haven\'t paid for the month yet.'],
 ch:[{l:['Вежливо напомнить','Mylaýym ýatlat','Remind politely'],luck:.7,good:{m:300},bad:{p:-2}},{l:['Дать отсрочку','Möhlet ber','Give more time'],e:{m:-300,p:3}}]},
{id:'grades',art:'exam',when:()=>S.phase==='season',t:['Плохие результаты','Erbet netijeler','Poor results'],d:['Группа плохо написала контрольную.','Topar barlag işini erbet ýazdy.','A group did badly on a test.'],
 ch:[{l:['Дополнительные уроки','Goşmaça sapaklar','Extra lessons'],e:{m:-200,l:4}},{l:['Поговорить с учителем','Mugallym bilen gürleş','Talk to the teacher'],e:{l:2}},{l:['Ничего','Hiç zat','Nothing'],e:{p:-3}}]},
{id:'open',art:'cat',t:['Идея Эрджел Пишика','Erjel Pişigiň pikiri','Erjel Pishik\'s idea'],d:['Мяу! Давайте устроим день открытых дверей!','Mýaw! Açyk gapylar gününi gurnalyň!','Meow! Let\'s hold an open day!'],
 ch:[{l:['Отличная идея!','Ajaýyp pikir!','Great idea!'],e:{m:-300,f:[3,5],p:2}},{l:['Может, позже','Belki, soňra','Maybe later'],e:{}}]},
{id:'volunteer',art:'student',t:['Помощник-студент','Talyp kömekçi','A student helper'],d:['Бывший ученик хочет помогать на уроках бесплатно.','Öňki okuwçy sapaklarda mugt kömek etmek isleýär.','A former student wants to help in lessons for free.'],
 ch:[{l:['Принять','Kabul et','Accept'],e:{l:2,p:1}},{l:['Нет, спасибо','Ýok, sag bol','No, thanks'],e:{}}]},
{id:'nurguly',art:'boss',t:['Пришёл Нургулы ага','Nurguly aga geldi','Nurguly aga came'],d:['Владелец Erjeller хочет помочь центру.','Erjelleriň eýesi merkeze kömek etmek isleýär.','The owner of Erjeller wants to help the centre.'],
 ch:[{l:['Поговорить с родителями','Ene-atalar bilen gürleşsin','Talk to parents'],e:{p:4}},{l:['Помочь с деньгами','Pul bilen kömek','Help with money'],e:{m:600}},{l:['Провести урок','Sapak geçsin','Teach a lesson'],e:{l:3}}]},
{id:'flu',art:'sick',when:()=>S.phase==='season',t:['Грипп в городе','Şäherde dümew','Flu in the city'],d:['Половина группы заболела гриппом.','Toparyň ýarysy dümewledi.','Half a group has the flu.'],
 ch:[{l:['Записать уроки на видео','Sapaklary wideo ýaz','Record the lessons'],e:{m:-100,l:1,p:2}},{l:['Повторить тему потом','Temany soň gaýtala','Repeat the topic later'],e:{l:-2}}]},
{id:'review',art:'star',t:['Отзыв в Instagram','Instagram-da syn','Instagram review'],d:['Мама написала длинный отзыв о центре.','Ejesi merkez barada uzyn syn ýazdy.','A mum wrote a long review of the centre.'],
 ch:[{l:['Поделиться отзывом','Syny paýlaş','Share the review'],luck:.75,good:{f:[2,3],p:2},bad:{p:-2}},{l:['Ответить спасибо','Sag bol diý','Reply thank you'],e:{p:1}}]},
{id:'mall',art:'shop',t:['Место в торговом центре','Söwda merkezinde ýer','A spot at the mall'],d:['Торговый центр предлагает бесплатный стенд на выходные.','Söwda merkezi dynç günleri üçin mugt stend hödürleýär.','The mall offers a free stand for the weekend.'],
 ch:[{l:['Пойти с учениками','Okuwçylar bilen bar','Go with students'],e:{m:-150,f:[2,4],p:1}},{l:['Нет сотрудников','Işgär ýok','No staff free'],e:{}}]},
{id:'scratch',art:'pc',when:()=>S.phase==='season',t:['Обновление программ','Programmalary täzelemek','Software update'],d:['Scratch и Office нужно обновить на всех компьютерах.','Ähli kompýuterlerde Scratch we Office täzelenmeli.','Scratch and Office need updating on all computers.'],
 ch:[{l:['Обновить в выходные','Dynç günleri täzele','Update at the weekend'],e:{m:-100,l:1}},{l:['Обновить на уроке','Sapakda täzele','Update during class'],e:{l:-2}}]},
{id:'cheap',art:'parent',t:['Просьба о скидке','Arzanladyş haýyşy','A discount request'],d:['Многодетная семья просит скидку для третьего ребёнка.','Köp çagaly maşgala üçünji çaga üçin arzanladyş soraýar.','A big family asks for a discount for their third child.'],
 ch:[{l:['Дать скидку 50%','50% arzanladyş ber','Give 50% off'],e:{m:-200,p:5,f:1}},{l:['Дать 20%','20% ber','Give 20%'],e:{m:-80,p:2}},{l:['Отказать','Ret et','Refuse'],e:{p:-3}}]}
];
const ART={pc:['#2f7bf5','PC'],sick:['#e85d75','+'],parent:['#9b5de5','P'],power:['#ffb020','⚡'],phone:['#ff4d6d','▶'],school:['#3a86ff','S'],wifi:['#00a6a6','≈'],gift:['#2fbf71','G'],fight:['#f25f1c','!'],cup:['#ffb020','★'],docs:['#6b7a99','≡'],heat:['#ff7043','°'],shop:['#e85d75','%'],medal:['#ffb020','1'],money:['#1f9d5c','₼'],cake:['#ff7ac6','◎'],laptop:['#1b2a6b','▭'],robot:['#ff8c42','R'],water:['#3a86ff','~'],tv:['#6a4c93','TV'],exam:['#1b2a6b','A'],cat:['#5aa8ff','</>'],student:['#00b8c4','S'],boss:['#1b2a6b','N'],star:['#ffb020','★']};
function evText(a,ctx){return a[LI[lang]].replace('{t}',ctx.t)}
function rollEffect(e){const o={};for(const k in e){const v=e[k];o[k]=Array.isArray(v)?ri(v[0],v[1]):v}return o}
function pickEvent(){
  if(Math.random()<.25)return null;
  const pool=EV.filter(e=>(!e.when||e.when())&&!(S.seen||[]).slice(-8).includes(e.id));
  if(!pool.length)return null;
  const e=pick(pool);S.seen=[...(S.seen||[]),e.id].slice(-12);
  const t=S.groups.length?tName(pick(S.groups).t):tName(ri(0,TEACHERS-1));
  return{id:e.id,t:TCH.findIndex((x,i)=>tName(i)===t)};
}
function applyChoice(ev,ci){
  const e=EV.find(x=>x.id===ev.id),c=e.ch[ci];let eff,lucky=null;
  if(c.luck!==undefined){lucky=Math.random()<c.luck;eff=rollEffect(lucky?c.good:c.bad)}else eff=rollEffect(c.e);
  if(eff.m)S.money+=eff.m;if(eff.p)S.par=clamp(S.par+eff.p);if(eff.l)S.learn=clamp(S.learn+eff.l);
  if(eff.f>0){for(let i=0;i<eff.f;i++)(signupOpen()?S.waiting:S.next).push(kid(randCourse()))}
  if(eff.f<0){const L=signupOpen()?S.waiting:S.next;L.splice(0,Math.min(L.length,-eff.f))}
  ev.done={ci,eff,lucky};S.event=null;save();
  return ev.done;
}
