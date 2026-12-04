var SUPABASE_URL = 'https://xsynpczgrrwmwusijlax.supabase.co';
var SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhzeW5wY3pncnJ3bXd1c2lqbGF4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE0NTAxODUsImV4cCI6MjA4NzAyNjE4NX0.RJS164xDC6wKDzUvFe8Q3tsE-qs7U33RV8pZXHUGM10';
var sb;
(function initSb(){
  if(typeof supabase!=='undefined'&&supabase.createClient){
    sb=supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
  } else {
    var s=document.createElement('script');
    s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
    s.onload=function(){sb=supabase.createClient(SUPABASE_URL,SUPABASE_KEY);};
    document.head.appendChild(s);
  }
})();
var TARIFF_INFO = {
'start': {mx:8, mn:false, tx:'Добро пожаловать! Модули 1–8 открыты.', end:'2026-10-01'},
'profi': {mx:10, mn:false, tx:'10 модулей открыты. Учись в своём темпе.', end:'2026-12-15'},
'max': {mx:15, mn:true, tx:'Все 15 модулей открыты. Плюс минусовки!', end:'2027-07-13'},
'vip': {mx:15, mn:true, tx:'VIP-доступ активен. Все материалы доступны!', end:'2027-07-13'}
};

var MOD_DATES=[
  new Date('2026-02-01T09:00:00Z'),new Date('2026-04-13T09:00:00Z'),new Date('2026-04-20T09:00:00Z'),
  new Date('2026-04-27T09:00:00Z'),new Date('2026-05-04T09:00:00Z'),new Date('2026-05-11T09:00:00Z'),
  new Date('2026-05-18T09:00:00Z'),new Date('2026-05-25T09:00:00Z'),new Date('2026-06-01T09:00:00Z'),
  new Date('2026-06-08T09:00:00Z'),new Date('2026-06-15T09:00:00Z'),new Date('2026-06-22T09:00:00Z'),
  new Date('2026-06-29T09:00:00Z'),new Date('2026-07-06T09:00:00Z'),new Date('2026-07-13T09:00:00Z')
];
function nppModReleaseDate(n){
if(cfg&&cfg.individual_start_date&&Number(cfg.individual_interval_days)>0){var start=new Date(cfg.individual_start_date+'T09:00:00Z');return new Date(start.getTime()+(n-1)*Number(cfg.individual_interval_days)*86400000);}
return MOD_DATES[n-1];
}
function nppIsModOpen(n){if(cfg&&cfg.modules_unlocked!=null&&n<=cfg.modules_unlocked)return true;return new Date()>=nppModReleaseDate(n);}
function nppModDate(n){var d=nppModReleaseDate(n),ms=['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'];return d.getUTCDate()+' '+ms[d.getUTCMonth()];}
function nppCheckAccess(tariff){return ['start','profi','max','vip'].indexOf(tariff)>=0;}
function nppGetAccessEnd(tariff){return null;}
function nppShowExpired(label,date){document.getElementById('AP').style.display='none';document.getElementById('AUTH').style.display='flex';var e=document.getElementById('authErr');e.textContent='Доступ по тарифу «'+label+'» завершён. Обратитесь в поддержку.';e.style.display='block';}

var MODS=[
{n:1,t:'Вокальное дыхание',p:'https://static.tildacdn.com/tild3232-3033-4332-b963-396565383839/146ffdfae1c15d9f67d9.png',d:'Техника певческого дыхания, управление опорой звука.',ls:[
{t:'Приветствие',k:'dV2CKntBimsgsahaGJ1kfR'},{t:'Вокальные методики',k:'2tyzusd7AvHiRbzpnmeM4n'},
{t:'Анкеровка или опора',k:'32Prii9ijyZHKN2GNRpqyE'},{t:'Дыхание — актив или пассив',k:'2g9CBSn79zPu1KpE7B4zxs'},{t:'Вдох',k:'rDiL5cDSCc4tKHuYfg5MDV'},{t:'Контроль выдоха',k:'wwAwiUfbpebRTTh35aicpF'}]},
{n:2,t:'Инструменты модификации звука',p:'https://static.tildacdn.com/tild6166-3537-4566-a662-393036623962/c01e5f4e7b10c907ad4a.png',d:'Механизмы формирования тембра.',ls:[
{t:'Связки. Типы смыкания',k:'fwRrHyqHHZZuAxwCMmRGMK'},{t:'Гортань',k:'qtqp5D5fQaA1YLq76QU4K6'},
{t:'Язык',k:'tsiFbyRCcEbocACkesLKPi'},{t:'Мягкое нёбо',k:'niTpjfVqikLQijzSvxV8zZ'}]},
{n:3,t:'Вокальная база',p:'https://static.tildacdn.com/tild3564-3937-4231-a632-663964626630/62cb9b4cfcf847660e8f.png',d:'Регистры, переходные ноты, смешанный голос.',ls:[
{t:'Диапазон',k:'vB1cLLUUucjxBkNGK1Ev8p'},{t:'Интонирование',k:'ajXwLHtfZKEN5SpA4zmS12'},
{t:'Примарная зона',k:'831hz8gyEv4d3ZzumUVUiJ'},{t:'Атака. Типы: твёрдая, мягкая, придыхательная',k:'wHcCHndX256Ez9F34BR6Ja'},
{t:'Дикция и артикуляция',k:'fKfycSpQpjrnokcYQdPci8'},{t:'Ритм',k:'oYcsmCpaXCEqMAYVy6HB3H'}]},
{n:4,t:'Вокальные приёмы',p:'https://static.tildacdn.com/tild6563-3365-4130-b164-626261663866/2ae68385b8a8206437ff.png',d:'Twang, Cry, Ring, Vibrato, Belt, Микст и другие техники.',ls:[
{t:'Twang',k:'txDVFV5VB6gPR9XUVfMnYh'},{t:'Cry',k:'kZtGShUmBShqaFhgCncTrr'},
{t:'Ring',k:'k9oLz5o8DzUFxEPq5GGCUL'},{t:'Vibrato',k:'vcffDdKtLU9Fqs1eMqELPZ'},
{t:'Belt',k:'2Sc7nTFAxQ6Fqt6EXzJyxg'},{t:'Микст',k:'8QZ9cnkSjNoisEMpvJ6vbS'},
{t:'Glissando',k:'bMVX6UmEUt3421Tqd3kuV5'},{t:'Vocal break',k:'rPBqXW27qPWBpQ8GpzUPvX',a:'https://www.dropbox.com/scl/fi/1rc2eotpc5d4q4gdf6yjx/4.mp3?rlkey=umtj3cdwakeiu2l7f5yfzr43g&st=lhbk7jll&raw=1'},
{t:'Мелизмы',k:'sgYYcKGYsUD8GvajTuTGvU',a:'https://www.dropbox.com/scl/fi/2bgnk1s04ys7m0fq4educ/4.mp3?rlkey=adctf1mvi777wtg2l92vcqtj8&st=2p41mmwr&raw=1'}]},
{n:5,t:'Аранжировка и сонграйтинг',p:'https://static.tildacdn.com/tild3732-6262-4239-a362-623666373938/668ea4fe07c0b7993e74.png',d:'Основы сонграйтинга, DAW, аккорды и формула хита.',ls:[
{t:'Простота — залог успеха',k:'sT1oCboFD3fKmaxSpo2JtH'},{t:'Что нам нужно',k:'vzRnBzzCNrY6wmUxem7rAN'},
{t:'Где черпать вдохновение',k:'brMrRduTCgcPxT4cWDhXsC'},{t:'Форма. Структура. Стиль',k:'fLwcTND2UfiVqDnd6keMCz'},
{t:'DAW — что это?',k:'oYRsuSSnvTk9erSk6KsniY'},{t:'Библиотеки семплов',k:'uT2YWzhBBQgPMCNZTWdToZ'},
{t:'VST',k:'brogAD8Wp7Z1gU9u7GVsZY'},{t:'Аккорды и аккордовые прогрессии',k:'76Wm9b77epMeCHvPqGGL1a'},
{t:'Формула хита',k:'gd3TbfxakSKLNx2Yw3SKgM'},{t:'Урок №1 с Домиником',k:'6GrVjsgHfoKdb5qUxTMffA'},
{t:'Урок №2 с Домиником',k:'ohweViuQXeazMtBEu3mig4'},{t:'Урок №3 с Домиником',k:'nuUhqkKeNWHBphQqgAem7x'}]},
{n:6,t:'Знакомство с экстрим вокалом',p:'https://static.tildacdn.com/tild6537-6266-4365-b336-343135383238/a829481ea6bab91c4408.png',d:'Виды расщеплений, Fry, скрим, фолскорд и образ рок-артиста.',ls:[
{t:'Приветствие',k:'qptYuXnMiYFYdTRKDJqEK2'},{t:'Расщепления. История',k:'fvPsBMKp6GaS7LDFyKj8TW'},
{t:'Виды расщеплений, ОБЖ',k:'heAbQf6JHJCMUruoUEZFfu'},{t:'Fry',k:'sjMP7Zg3TbdEMr1cxhkkio'},
{t:'Фраевый расщеп',k:'bEQ15i6BhX8yycfvkGtGcv'},{t:'Скрим',k:'k4FeCi7rAZkrdxjx9LxdzQ'},
{t:'Фолскорд',k:'oULoebgzHtdsby7TRnEoCk'},{t:'Амплуа рок-артиста',k:'fdazRqM3NixKtMjcsUi7We'}]},
{n:7,t:'Развитие гармонического слуха',p:'https://static.tildacdn.com/tild3832-3138-4535-a335-333937336265/d1a0eb11182d1a4047d1.png',d:'Гармония, двухголосие, трёхголосие и четырёхголосие.',ls:[
{t:'Гармонический слух',k:'g4pxzHLFxPwVEz1PJponvp'},{t:'Вертикаль и горизонталь',k:'mrtMps8D42PfucTrssZVRE'},
{t:'Двухголосие',k:'ouwFpVDfYzLNRAxFdMxdt6'},{t:'Трёхголосие',k:'eUS24WH93mB5QNDJF91BRv'},
{t:'Четырёхголосие',k:'kbnLgsQYZPSfsFQVbGg8N5'}]},
{n:8,t:'Вокальный английский',p:'https://static.tildacdn.com/tild3737-6436-4033-a565-663164343464/299a977dd166a7817cd6.png',d:'Произношение, согласные, гласные и ассимиляция.',ls:[
{t:'Приветствие',k:'kYb3maJjN7wjmpHHCHZviX'},{t:'Согласные звуки',k:'hthfCL46U7SYYw5RQ3mwPH'},
{t:'Гласные звуки',k:'7okAsetZSrh6Ev95wx48Kx'},{t:'Ассимиляция согласных',k:'93nKkd7yqAnYSpeppPWWA2'}]},
{n:9,t:'Вокальные стили',p:'https://static.tildacdn.com/tild3134-3538-4062-b236-646232376666/_9__.png',d:'Джаз, блюз, рок, поп.',ls:[{t:'Джаз. Введение',k:'dKYLaM2KKHWfQUNQpr1d1Q'},{t:'Свинг',k:'2efjf3DDZP9NroaD7SB4u4'},{t:'Особенности исполнения джазовых стандартов',k:'5sCLLDcXNfVHeqgxuyd4Ww'},{t:'Блюз',k:'0xQGKUKom4R56iPeXbUx5f'},{t:'Рок',k:'mGWHLb7gkamA5q64TSrKj2'},{t:'Поп-музыка. Введение',k:'iCPquMfNG2PnQ2xYDYpsa1'},{t:'Особенности исполнения поп-музыки',k:'m4r3iyXR3usHfUFFipaN9G'}]},
{n:10,t:'Анатомия голоса',p:'https://static.tildacdn.com/tild3431-3861-4239-b939-613430666166/af1b31fe1c4759160143.png',d:'Строение голосового аппарата, гортань, мышцы и складки.',ls:[
{t:'Структура вокального тракта',k:'tE5fEy5pPuw3swthygJRWT'},{t:'Как рождается звук',k:'pijNV9QMg8Ldq2oE8rEHvP'},
{t:'Гортань. Хрящи и связки',k:'gobnTmdJ3G9zmjRQrxBeuW'},{t:'Мышцы гортани',k:'nCYfLfYBDepfDzkJoCWpgE'},
{t:'Голосовые складки и складки преддверия',k:'sBeDcnNhNzVpAzmmB8BD2T'},{t:'Экзаменационный тест по теме «Вокальная анатомия»',k:'ncTDnrdSp186ZwKN4bWbbB'}]},
{n:11,t:'Здоровье голоса',p:'https://static.tildacdn.com/tild6238-3637-4462-a561-646665333263/c1933fd9e3f781f5482d.png',d:'Узлы, дисфония, нейрогенные проблемы, мутация.',ls:[{t:'Узлы г/с',k:'uVzUoFen9LyQcCv5TSNigV'},{t:'Дисфония',k:'d1X9ncTtJe83TEnNj87mV3'},{t:'Нейрогенные проблемы',k:'oC82V6p3gCqSEaBbwKyT1r'},{t:'Мутация',k:'ttJTeiZwrwNrtCdTSmovFG'},{t:'Реабилитация',k:''}]},
{n:12,t:'Estill Voice',p:'https://static.tildacdn.com/tild3138-3735-4533-a161-343731633266/d09a223618a8b4554aa4.png',d:'Спич/фальцет, соб/край/опера, твенг/белт.',ls:[{t:'Спич/фальцет',k:''},{t:'Соб/край/опера',k:''},{t:'Твенг',k:''},{t:'Белт',k:''}]},
{n:13,t:'Личный бренд',p:'https://static.tildacdn.com/tild6264-3363-4366-b934-343765643562/d560363b1802431494d5.png',d:'Мышление, бренд, клиент, цена, продажи и сайт.',ls:[
{t:'Введение в тему',k:'2SU5aLjquRosqabpLtvpf2'},{t:'Мышление и останавливающие убеждения',k:'9j5iDMaoY8nzszPHKAcFhJ'},
{t:'Личный бренд и авторитетность',k:'rPvC7SW7tXJrm4GEtshDHt'},{t:'Кто мой идеальный клиент?',k:'b4yD4p4kzSntK9gTeQNuFH'},
{t:'Цена и ценность',k:'5rdwXLzb8gvkti8sibBYFF'},{t:'Пробное занятие — продажа или отказ?',k:'9bp8dJfqnPABcKHreAiA6a'},
{t:'Сайт для школы/персональный',k:'4M4WZo6b7hMYcqJwsFiA9a'}]},
{n:14,t:'Упаковка блога',p:'https://static.tildacdn.com/tild3263-3064-4562-a238-643738373765/977bde5b89bd1e001755.png',d:'Блог, лид-магнит, курсы, продвижение и алгоритмы.',ls:[
{t:'Ваш блог и его упаковка',k:'2uCJcd5M8LZzJ4qB3MQxGZ'},{t:'Лид-магнит и трипваер',k:'rzHZetRms6LPYvZ98z3b3r'},
{t:'Марафоны/интенсивы/курсы',k:'3SkQv2iWhfjBapohXAoZSp'},{t:'Методы продвижения',k:'t5JEjy1C42dwoVRdjaFidR'},
{t:'Алгоритмы',k:'kuLdGQDcxofuuQcDFCUfLj'},{t:'Сценарии',k:'ty2VMGEYTEftyyWubGvVQS'}]},
{n:15,t:'ИИ в работе',p:'https://static.tildacdn.com/tild3137-3539-4265-b235-646664316238/05c73af566f79616eb32.png',d:'ИИ-инструменты для вокалиста и педагога.',ls:[
{t:'Нейросети для создания креативов — Nano Banana и Claude. Часть 1',k:'7vBxqe4W99N7SbjnTLHXaS'},
{t:'Нейросети для создания креативов — Nano Banana и Claude. Часть 2',k:'qFpCeo2wYNBKBoY9c68Gjw'},
{t:'Воронка: от незнакомца до ученика',k:''},{t:'Аналитика без страха',k:''}]}
];

/* ===== TESTS ===== */
var TESTS=[
  {id:'t10_larynx',  t:'Гортань. Хрящи и связки',                          sub:'Тест · урок 3', lessonIdx:2, madId:'3SXk7SaB'},
  {id:'t10_muscles', t:'Мышцы гортани',                                     sub:'Тест · урок 4', lessonIdx:3, madId:'GjoFs2gX'},
  {id:'t10_exam',    t:'Экзаменационный тест по теме «Вокальная анатомия»', sub:'Итоговый тест · урок 6', lessonIdx:5, madId:'z0zqYbco'}
];

function nppBTests(){
if(!cfg)return;
var mod10Open=10<=cfg.mx&&nppIsModOpen(10);
var mod10InTariff=10<=cfg.mx;
var arr=document.getElementById('TEST_GRID');if(!arr)return;
var lkIco='<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>';
var checkIco='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
if(!mod10InTariff){
arr.innerHTML='<div style="display:flex;flex-direction:column;align-items:center;gap:14px;padding:52px 24px;text-align:center;">'
+'<div style="width:60px;height:60px;border-radius:18px;background:var(--bg3);display:flex;align-items:center;justify-content:center;opacity:.5;">'+lkIco+'</div>'
+'<div style="font-size:13px;color:var(--muted);font-weight:300;line-height:1.6;">Тестирование доступно<br>в тарифах Профи, Максимум и VIP</div>'
+'</div>';
return;
}
var mod10Progress=mod10Open?DONE[9]:0;
var mod10OpenDate=nppModDate(10);
var headerHtml='<div style="background:linear-gradient(135deg,rgba(200,180,240,.1),rgba(247,197,213,.08));border:1px solid rgba(200,180,240,.22);border-radius:18px;padding:18px 22px;margin-bottom:20px;">'
+'<div style="font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--muted);margin-bottom:10px;">Модуль 10 — Анатомия голоса</div>'
+(mod10Open
?('<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">'
+'<span style="font-size:12px;font-weight:500;color:var(--text);">Прогресс по урокам</span>'
+'<span style="font-size:11px;font-weight:600;color:var(--text2);">'+Math.min(mod10Progress,MODS[9].ls.length)+' / '+MODS[9].ls.length+'</span>'
+'</div>'
+'<div style="width:100%;height:4px;background:var(--bg3);border-radius:100px;overflow:hidden;">'
+'<div style="width:'+Math.round(Math.min(mod10Progress,MODS[9].ls.length)/MODS[9].ls.length*100)+'%;height:100%;background:linear-gradient(90deg,#c8b4e8,#e8a870);border-radius:100px;transition:width .5s;"></div>'
+'</div>')
:('<div style="font-size:12px;color:var(--muted);font-weight:300;">Модуль откроется <b style="color:var(--text2);font-weight:600;">'+mod10OpenDate+'</b> — тогда станут доступны тесты</div>')
)+'</div>';
arr.innerHTML=headerHtml+TESTS.map(function(test,i){
var lessonDone=mod10Open&&mod10Progress>test.lessonIdx;
var isDone=false;try{isDone=!!localStorage.getItem('test_done_'+test.id);}catch(e){}
var isLocked=!lessonDone;
var isDateLock=!mod10Open;
var accentColor=isDone?'linear-gradient(180deg,#a0d8b8,#80c8a0)':isLocked?'var(--bg3)':'linear-gradient(180deg,#c8b4e8,#e8a870)';
var leftBar='<div style="position:absolute;left:0;top:0;bottom:0;width:3px;border-radius:16px 0 0 16px;background:'+accentColor+'"></div>';
var lessonLabel='<span style="font-size:9px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;color:var(--muted);">'+test.sub+'</span>';
var statusHtml;
if(isDateLock){
statusHtml='<div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex-shrink:0;"><span class="test-status lock-tag" style="white-space:nowrap;">'+lkIco+' с '+mod10OpenDate+'</span><span style="font-size:9px;color:var(--muted);">модуль ещё не открыт</span></div>';
}else if(isLocked){
statusHtml='<div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex-shrink:0;"><span class="test-status lock-tag" style="white-space:nowrap;">'+lkIco+' Урок '+(test.lessonIdx+1)+'</span><span style="font-size:9px;color:var(--muted);">сначала просмотри урок</span></div>';
}else if(isDone){
statusHtml='<span class="test-status done-tag" style="flex-shrink:0;">'+checkIco+' Пройден</span>';
}else{
statusHtml='<span class="test-status ts" style="flex-shrink:0;">Пройти тест</span>';
}
return '<div class="test-card '+(isLocked?'locked':isDone?'done':'unlocked')+'" style="position:relative;overflow:hidden;padding-left:22px;"'
+(isLocked?'':' onclick="nppOpenTest('+i+')"')+'>'
+leftBar
+'<div class="test-num" style="font-size:14px;">'+(i+1)+'</div>'
+'<div class="test-info" style="min-width:0;">'
+lessonLabel
+'<span class="test-title" style="margin-top:4px;display:block;">'+test.t+'</span>'
+'<span class="test-meta">Тест на платформе madtest.ru'+(isDone?' · пройден':'')+'</span>'
+'</div>'
+statusHtml
+'</div>';
}).join('');
}

var _curTestIdx=null;

function nppOpenTest(i){
_curTestIdx=i;
var test=TESTS[i];
var html='<div class="test-modal-overlay" id="testModal" onclick="nppCloseTestIfOvl(event)">'
+'<div class="test-modal" style="max-width:720px;padding:0;border-radius:24px;overflow:hidden;background:#fff;">'
+'<div style="padding:20px 24px 0;position:relative;">'
+'<button class="test-modal-close" onclick="nppCloseTest()" style="top:14px;right:14px;">✕</button>'
+'<div style="font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;background:var(--g-text);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin-bottom:6px;">'+test.sub+'</div>'
+'<div class="test-modal-title" style="font-size:14px;padding-right:36px;">'+test.t+'</div>'
+'</div>'
+'<div style="padding:20px 24px;">'
+'<div class="madtest" data-id="'+test.madId+'" id="madtest-embed-'+test.madId+'"></div>'
+'</div>'
+'<div style="padding:0 24px 24px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">'
+'<span style="font-size:11px;color:var(--muted);font-weight:300;line-height:1.5;">Прошла тест? Отметь результат — <br>это разблокирует сертификат.</span>'
+'<button class="cert-btn" onclick="nppMarkTestDone('+i+')" style="flex-shrink:0;">Тест пройден ✓</button>'
+'</div>'
+'</div></div>';
var old=document.getElementById('testModal');if(old)old.remove();
var el=document.createElement('div');el.innerHTML=html;document.body.appendChild(el.firstChild);
(function(d,o){
if(d.getElementById(o.id))return;
var s=d.createElement('script');
s.id=o.id;s.async=true;s.type='text/javascript';
s.src='https://madte.st/sdk-v2.js';
s.onload=function(){new Madtest(o);};
d.head.appendChild(s);
})(document,{testId:test.madId,id:'madtest-sdk-'+test.madId});
}

function nppMarkTestDone(i){
var test=TESTS[i];
try{localStorage.setItem('test_done_'+test.id,'1');}catch(e){}
nppCloseTest();
nppToast('Тест «'+test.t.substring(0,28)+'...» отмечен как пройденный ✓');
}

function nppCloseTest(){
var m=document.getElementById('testModal');if(m)m.remove();
nppBTests();nppBCerts();
}
function nppCloseTestIfOvl(e){if(e.target.id==='testModal')nppCloseTest();}

/* ===== CERTIFICATE ===== */
function nppBCerts(){
if(!cfg)return;
var el=document.getElementById('CERT_GRID');if(!el)return;
var maxMod=cfg.mx;
var accessibleMods=MODS.filter(function(m){return m.n<=maxMod;});
var doneMods=accessibleMods.filter(function(m){return DONE[m.n-1]>=m.ls.length&&nppIsModOpen(m.n);});
var allModsDone=doneMods.length===accessibleMods.length;
var mod10accessible=10<=maxMod&&nppIsModOpen(10);
var doneTestsCount=TESTS.filter(function(t){try{return !!localStorage.getItem('test_done_'+t.id);}catch(e){return false;}}).length;
var allTestsDone=doneTestsCount===TESTS.length;
var unlocked=true;
var modPct=Math.round(doneMods.length/accessibleMods.length*100);
var lkIco='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>';
var lockMsg=!allModsDone?'Пройди все модули курса':(mod10accessible&&!allTestsDone?'Пройди все тесты в разделе Тестирование':'');
el.innerHTML='<div class="cert-card cert-single '+(unlocked?'unlocked':'locked')+'">'
+'<div style="display:flex;align-items:flex-start;gap:20px;">'
+'<div style="width:72px;height:72px;border-radius:22px;background:linear-gradient(135deg,#d4c4f0,#e4aad4,#f5c08a);display:flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 8px 24px rgba(200,100,160,.22);">'
+'<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>'
+'</div>'
+'<div style="flex:1;">'
+'<div style="font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--muted);margin-bottom:8px;">Итоговый документ</div>'
+'<div class="cert-title" style="font-size:15px;line-height:1.35;">Сертификат об окончании курса «Не просто петь 4.0»</div>'
+'<div class="cert-desc" style="margin-top:10px;">Выдаётся после прохождения всех модулей курса и успешного тестирования по Анатомии голоса. Подтверждает комплексное освоение вокальных техник.</div>'
+'</div></div>'
+'<div style="margin-top:28px;display:flex;flex-direction:column;gap:14px;">'
+'<div>'
+'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;">'
+'<span style="font-size:9px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--muted);">Модули курса</span>'
+'<span style="font-size:11px;font-weight:600;color:var(--text2);">'+doneMods.length+' / '+accessibleMods.length+'</span>'
+'</div>'
+'<div class="cert-prog-bar" style="height:5px;"><div class="cert-prog-fill" style="width:'+modPct+'%"></div></div>'
+'</div>'
+(mod10accessible?(
'<div>'
+'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;">'
+'<span style="font-size:9px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--muted);">Тесты (модуль 10)</span>'
+'<span style="font-size:11px;font-weight:600;color:var(--text2);">'+doneTestsCount+' / '+TESTS.length+'</span>'
+'</div>'
+'<div class="cert-prog-bar" style="height:5px;"><div class="cert-prog-fill" style="width:'+Math.round(doneTestsCount/TESTS.length*100)+'%"></div></div>'
+'</div>'
):'')
+'</div>'
+(unlocked
?'<div style="margin-top:24px;" id="cert-dl-wrap">'
+'<div id="cert-dl-status" style="font-size:11px;color:var(--muted);margin-bottom:10px;display:none;"></div>'
+'<a class="cert-btn" id="cert-dl-btn" href="#" onclick="return false;" style="font-size:13px;padding:13px 28px;opacity:.5;pointer-events:none;display:inline-flex;align-items:center;gap:8px;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg> Скачать сертификат</a>'
+'</div>'
:'<div class="cert-locked-label" style="margin-top:22px;">'+lkIco+' <span>'+lockMsg+'</span></div>')
+'</div>';
nppLoadCertFile();
}

async function nppLoadCertFile(){
var btn=document.getElementById('cert-dl-btn');
var status=document.getElementById('cert-dl-status');
if(!btn)return;
try{
var ud=await sb.auth.getUser();
if(!ud.data||!ud.data.user)return;
var authUser=ud.data.user;
var studentDbId=null;
try{
  var dbRes=await sb.from('allowed_students').select('id').eq('email',authUser.email).maybeSingle();
  if(dbRes.data&&dbRes.data.id) studentDbId=dbRes.data.id;
}catch(de){}
var idsToTry=[];
if(studentDbId) idsToTry.push(studentDbId);
if(authUser.id&&authUser.id!==studentDbId) idsToTry.push(authUser.id);
var exts=['pdf','png','jpg','jpeg'];
var foundPath=null;
outerLoop:
for(var ii=0;ii<idsToTry.length;ii++){
  var sid=idsToTry[ii];
  for(var ei=0;ei<exts.length;ei++){
    var candidate=sb.storage.from('certificates').getPublicUrl(sid+'.'+exts[ei]);
    var url=candidate.data&&candidate.data.publicUrl;
    if(!url)continue;
    try{
      var r=await fetch(url+'?t='+Date.now(),{method:'GET',headers:{Range:'bytes=0-0'}});
      if(r.status===206||r.status===200||r.status===416){
        foundPath=sid+'.'+exts[ei];
        break outerLoop;
      }
    }catch(fe){}
  }
}
if(foundPath){
  btn.style.opacity='1';btn.style.pointerEvents='';
  btn.style.display='inline-flex';btn.style.alignItems='center';btn.style.gap='8px';
  btn.innerHTML='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> Скачать сертификат';
  if(status)status.style.display='none';
  btn.onclick=async function(e){
    e.preventDefault();
    var checkUrl=sb.storage.from('certificates').getPublicUrl(foundPath).data.publicUrl;
    try{
      var rc=await fetch(checkUrl+'?t='+Date.now(),{method:'GET',headers:{Range:'bytes=0-0'}});
      if(rc.status===404||rc.status===400){nppShowCertPending(btn,status);btn.onclick=null;return false;}
    }catch(ce){}
    window.open(checkUrl,'_blank');return false;
  };
}else{
  nppShowCertPending(btn,status);
}
}catch(e){console.error('[CERT]',e);nppShowCertPending(btn,status);}
}

function nppShowCertPending(btn,status){
btn.innerHTML='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg> Скачать сертификат';
btn.style.display='inline-flex';btn.style.alignItems='center';btn.style.gap='8px';
btn.style.opacity='.35';btn.style.pointerEvents='none';
if(status){
status.innerHTML='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;margin-right:5px"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>Сертификат появится здесь после проверки педагогом';
status.style.display='block';
}
}

/* ===== KPK DOCUMENTS SECTION ===== */
function nppBKpk(){
if(!cfg)return;
var el=document.getElementById('KPK_CONTENT');if(!el)return;
var hasAccess=cfg.mx>=10;
var lkIco='<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>';
if(!hasAccess){
el.innerHTML='<div class="kpk-locked">'
+'<div style="width:64px;height:64px;border-radius:20px;background:var(--bg3);display:flex;align-items:center;justify-content:center;margin:0 auto 16px;">'+lkIco+'</div>'
+'<div style="font-family:\'Unbounded\',sans-serif;font-size:13px;font-weight:700;color:var(--text2);margin-bottom:8px;">Доступно с тарифа Профи</div>'
+'<div style="font-size:13px;color:var(--muted);font-weight:300;line-height:1.6;max-width:360px;margin:0 auto;">Функция отправки документов для получения удостоверения КПК доступна в тарифах Профи, Максимум и VIP.</div>'
+'</div>';
return;
}
var savedLink=cfg.kpk_link||'';
var chkIco='<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
function kpkItem(ico,txt){return '<div class="kpk-check-item"><div class="kpk-check-ico">'+ico+'</div><span>'+txt+'</span></div>';}
var step1Items=kpkItem(chkIco,'Диплом о среднем или высшем профильном образовании (или наличие смежных дисциплин)')+kpkItem(chkIco,'СНИЛС')+kpkItem(chkIco,'Анкета учащегося (находится в личном кабинете)');
var step3Items=kpkItem(chkIco,'Загрузите все видео в папку «Фамилия_тариф_КПК» и назовите её «Видео_дз»')+kpkItem(chkIco,'Каждое видео должно быть подписано таким образом «Модуль (номер)_урок (номер)»');
el.innerHTML='<div class="kpk-card">'
+'<div style="font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--muted);margin-bottom:12px;">Шаг 1 — Создайте папку и подготовьте документы</div>'
+'<div style="font-size:12px;color:var(--text2);font-weight:400;line-height:1.6;margin-bottom:12px;">Создайте папку на <a href="https://disk.yandex.ru" target="_blank" style="color:var(--rose);font-weight:600;">disk.yandex.ru</a> с названием <b>«Фамилия_тариф_КПК»</b> и предоставьте к ней доступ по ссылке.</div>'
+'<div class="kpk-checklist" style="margin-bottom:0;">'+step1Items+'</div>'
+'<div style="margin:20px 0 8px;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--muted);">Шаг 2 — Выполните все задания</div>'
+'<div style="font-size:12px;color:var(--muted);font-weight:300;line-height:1.6;margin-bottom:20px;">Выполните все задания модулей для получения удостоверения КПК.</div>'
+'<div style="margin-bottom:8px;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--muted);">Шаг 3 — Загрузите видео с домашними заданиями</div>'
+'<div class="kpk-checklist" style="margin-bottom:20px;">'+step3Items+'</div>'
+'<div style="margin-bottom:12px;font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--muted);">Шаг 4 — Отправьте ссылку на папку</div>'
+'<div id="kpk-form-wrap">'
+(savedLink
?('<div class="kpk-success"><div style="width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#a0d8b8,#80c8a0);display:flex;align-items:center;justify-content:center;flex-shrink:0;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div><div><div style="font-size:13px;font-weight:600;color:var(--text);margin-bottom:4px;">Ссылка отправлена!</div><div style="font-size:11px;color:var(--muted);word-break:break-all;margin-bottom:6px;">'+savedLink+'</div><button onclick="nppKpkReset()" style="font-size:11px;color:var(--rose);background:none;border:none;cursor:pointer;font-family:\'Montserrat\',sans-serif;padding:0;">Изменить ссылку</button></div></div>')
:('<div class="kpk-input-wrap"><input class="kpk-input" id="kpk-link-input" type="url" placeholder="https://disk.yandex.ru/d/ваша-ссылка"></div>'
+'<div style="display:flex;flex-direction:column;gap:10px;margin:14px 0 16px;padding:14px 16px;background:var(--bg3);border-radius:14px;border:1px solid var(--border);">'
+'<label style="display:flex;align-items:flex-start;gap:10px;cursor:pointer;font-size:12px;color:var(--text2);font-weight:400;line-height:1.5;">'
+'<input type="checkbox" id="kpk-chk1" onchange="nppKpkChk()" style="margin-top:2px;accent-color:#9b7ed4;width:15px;height:15px;flex-shrink:0;cursor:pointer;">'
+'<span>Согласен с <a href="https://disk.yandex.ru/i/FuYxIggo86AKJw" target="_blank" style="color:var(--rose);font-weight:500;text-decoration:underline;">политикой конфиденциальности</a></span>'
+'</label>'
+'<label style="display:flex;align-items:flex-start;gap:10px;cursor:pointer;font-size:12px;color:var(--text2);font-weight:400;line-height:1.5;">'
+'<input type="checkbox" id="kpk-chk2" onchange="nppKpkChk()" style="margin-top:2px;accent-color:#9b7ed4;width:15px;height:15px;flex-shrink:0;cursor:pointer;">'
+'<span>Согласен на <a href="https://disk.yandex.ru/i/PntwmcF3jDQiuQ" target="_blank" style="color:var(--rose);font-weight:500;text-decoration:underline;">обработку персональных данных</a></span>'
+'</label>'
+'</div>'
+'<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">'
+'<button class="kpk-btn" id="kpk-submit-btn" onclick="nppSubmitKpk()" disabled style="opacity:.45;cursor:not-allowed;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>Отправить</button>'
+'<span style="font-size:11px;color:var(--muted);font-weight:300;">Куратор проверит в течение 3 рабочих дней</span>'
+'</div>'))
+'</div></div>';
}

function nppKpkChk(){
var c1=document.getElementById('kpk-chk1'),c2=document.getElementById('kpk-chk2'),btn=document.getElementById('kpk-submit-btn');
if(!c1||!c2||!btn)return;
var ok=c1.checked&&c2.checked;
btn.disabled=!ok;btn.style.opacity=ok?'1':'.45';btn.style.cursor=ok?'pointer':'not-allowed';
}

function nppSubmitKpk(){
var inp=document.getElementById('kpk-link-input');if(!inp)return;
var link=inp.value.trim();
if(!link){nppToast('Введи ссылку на папку Яндекс Диска');return;}
if(!link.startsWith('http')){nppToast('Ссылка должна начинаться с https://');return;}
var c1=document.getElementById('kpk-chk1'),c2=document.getElementById('kpk-chk2');
if(!c1||!c2||!c1.checked||!c2.checked){nppToast('Необходимо дать согласие перед отправкой');return;}
var btn=document.getElementById('kpk-submit-btn');
if(btn){btn.disabled=true;btn.textContent='Отправляем...';}
sb.auth.getUser().then(function(u){
if(u.data&&u.data.user){
sb.from('profiles').update({
kpk_link:link,
kpk_submitted_at:new Date().toISOString(),
kpk_consent_privacy:true,
kpk_consent_personal_data:true,
kpk_consent_at:new Date().toISOString()
}).eq('id',u.data.user.id).then(function(){
if(cfg)cfg.kpk_link=link;
nppToast('Документы отправлены! Куратор проверит в течение 3 рабочих дней ✓');
nppBKpk();
});
}else{
if(cfg)cfg.kpk_link=link;
nppToast('Документы отправлены ✓');nppBKpk();
}
});
}

function nppKpkReset(){
sb.auth.getUser().then(function(u){
if(u.data&&u.data.user){
sb.from('profiles').update({kpk_link:null,kpk_submitted_at:null,kpk_consent_privacy:false,kpk_consent_personal_data:false,kpk_consent_at:null}).eq('id',u.data.user.id).then(function(){
if(cfg)cfg.kpk_link='';nppBKpk();
});
}else{if(cfg)cfg.kpk_link='';nppBKpk();}
});
}

window.nppBTests=nppBTests;window.nppOpenTest=nppOpenTest;window.nppMarkTestDone=nppMarkTestDone;
window.nppCloseTest=nppCloseTest;window.nppCloseTestIfOvl=nppCloseTestIfOvl;
window.nppBCerts=nppBCerts;
window.nppBKpk=nppBKpk;window.nppSubmitKpk=nppSubmitKpk;window.nppKpkReset=nppKpkReset;window.nppKpkChk=nppKpkChk;

var EVS=[
{d:12,m:3,y:2026,t:'Вводный вебинар — знакомство',sp:'Таня Егорова',tm:'19:00',s:'past'},
{d:17,m:4,y:2026,t:'Экстрим вокал — разбор',sp:'Владимир Рязанов',tm:'19:00',s:'past'},
{d:14,m:5,y:2026,t:'Estill Voice — практика',sp:'Серафима Микута',tm:'12:00',s:'soon'},
{d:15,m:5,y:2026,t:'Финальный вебинар',sp:'Таня Егорова',tm:'19:00',s:'soon'},
{d:5,m:6,y:2026,t:'Разбор личного бренда',sp:'Таня Егорова',tm:'19:00',s:'soon'}
];
var TRKS=[
{n:'Упражнение #1 Смыкания "еи"',d:'Мод 2 — Модификация звука',mod:2,mt:'Инструменты модификации звука',src:'https://www.dl.dropboxusercontent.com/scl/fi/2mx3bb01vkjzjyepqutg4/.mp3?rlkey=ppi6kj6n0511p8ispmwbuyzt1&st=tsmbp19g&dl=0'},
{n:'Упражнение #2 Смыкания "To fall in love"',d:'Мод 2 — Модификация звука',mod:2,mt:'Инструменты модификации звука',src:'https://www.dl.dropboxusercontent.com/scl/fi/d3anlsz1g1ax383rveeh7/_1.mp3?rlkey=f1drshm0iq7hx9wdp9ri6aict&dl=0'},
{n:'Упражнение #3 Положения гортани',d:'Мод 2 — Модификация звука',mod:2,mt:'Инструменты модификации звука',src:'https://www.dl.dropboxusercontent.com/scl/fi/jbp15wq7h6yqnfxsuzk76/2.mp3?rlkey=fa0oj9hmy130w93dsttcvm8k7&st=6pz5am8u&dl=0'},
{n:'Упражнение #4 Положения мягкого неба',d:'Мод 2 — Модификация звука',mod:2,mt:'Инструменты модификации звука',src:'https://www.dl.dropboxusercontent.com/scl/fi/w3u9xhzzd97bpfgh88z45/.mp3?rlkey=t1vncbsfa8bxxe7uozgy1mo9t&dl=0'},
{n:'Упражнение #5 Положения языка',d:'Мод 2 — Модификация звука',mod:2,mt:'Инструменты модификации звука',src:'https://www.dl.dropboxusercontent.com/scl/fi/231595d6xfe86gj8ky86h/2.mp3?rlkey=08o0v5pezk2xl43c3gzbm3v2t&st=e1k3pybx&dl=0'},
{n:'Упражнение #1 Интонирование — полутоны',d:'Мод 3 — Вокальная база',mod:3,mt:'Вокальная база',src:'https://www.dl.dropboxusercontent.com/scl/fi/h6p0tq1gytnzg087i2sw6/3.mp3?rlkey=qn2jm1s0vjiaejhtp02ww9myb&st=qrdif717&dl=0'},
{n:'Упражнение #2 Атаки "Everything you say"',d:'Мод 3 — Вокальная база',mod:3,mt:'Вокальная база',src:'https://www.dl.dropboxusercontent.com/scl/fi/ce2whxv3fngnlmjpn5qi7/3-everything-you-say.mp3?rlkey=r2uz3mva2j054sgc0xk90rdt9&st=de3cwyh9&dl=0'},
{n:'Упражнение #3 Пакет из-под попкорна',d:'Мод 3 — Вокальная база',mod:3,mt:'Вокальная база',src:'https://www.dl.dropboxusercontent.com/scl/fi/14clxd3s0keb0342vdc3c/3.mp3?rlkey=upcm5srdee0qwwowbnc51hkls&st=8nzwx87w&dl=0'},
{n:'Упражнение #4 На мели мы налима...',d:'Мод 3 — Вокальная база',mod:3,mt:'Вокальная база',src:'https://www.dl.dropboxusercontent.com/scl/fi/hi6volnwwoyyoei9ypm7j/3.mp3?rlkey=vlc9zc11ffsjtieqii4esyvz7&st=922ou5qr&dl=0'},
{n:'Упражнение #5 Акценты — 7 долей',d:'Мод 3 — Вокальная база',mod:3,mt:'Вокальная база',src:'https://www.dl.dropboxusercontent.com/scl/fi/ozpbqzrxmih5wdks/3-7.mp3?rlkey=h7f1y28m1623d1csvz89a770a&st=jiuew8wh&dl=0'},
{n:'Упражнение #5 Акценты — 8 долей',d:'Мод 3 — Вокальная база',mod:3,mt:'Вокальная база',src:'https://www.dl.dropboxusercontent.com/scl/fi/7uz1vc2d3wlp8zach9d7p/3-8.mp3?rlkey=g2nmqmhrcaqtuzw2flgpw50fo&st=92fj7qkq&dl=0'},
{n:'Упражнение #1 Lost in disier',d:'Мод 4 — Вокальные приёмы',mod:4,mt:'Вокальные приёмы',src:'https://www.dl.dropboxusercontent.com/scl/fi/tgs5z52dj1vq1a89xadxw/4.mp3?rlkey=nujrc64twqqzvip0msjemzhay&st=bm3ifn4c&dl=0'},
{n:"Упражнение #2 I don't cry",d:'Мод 4 — Вокальные приёмы',mod:4,mt:'Вокальные приёмы',src:'https://www.dl.dropboxusercontent.com/scl/fi/3zvxotzraftrjtgav0vgq/4-Cry-I-don-t-cry.mp3?rlkey=ogaeovxyqkx9kwittn3dqpucy&st=3zd06xcx&dl=0'},
{n:'Упражнение #3 I hope now',d:'Мод 4 — Вокальные приёмы',mod:4,mt:'Вокальные приёмы',src:'https://www.dl.dropboxusercontent.com/scl/fi/gda80bd4a76p9acn1wvrq/4-y-Cry-I-hope-now.mp3?rlkey=d299bsqxnv0xekmfrz00p1qiy&st=xol73zdh&dl=0'},
{n:'Упражнение #4 Пульсация вибрато',d:'Мод 4 — Вокальные приёмы',mod:4,mt:'Вокальные приёмы',src:'https://www.dl.dropboxusercontent.com/scl/fi/qc8pledzydf9cz68by9us/4.mp3?rlkey=5se24a5jgya8wmch3dkq1ak8n&st=x8ecv2sz&dl=0'},
{n:'Упражнение #5 Take me up',d:'Мод 4 — Вокальные приёмы',mod:4,mt:'Вокальные приёмы',src:'https://www.dl.dropboxusercontent.com/scl/fi/txhxb1p13ql15ldhz55cs/4.mp3?rlkey=0ysrbljdx1scnxfrxei8gojxv&st=qr8a72nr&dl=0'},
{n:'Упражнение #6 Слайды',d:'Мод 4 — Вокальные приёмы',mod:4,mt:'Вокальные приёмы',src:'https://www.dl.dropboxusercontent.com/scl/fi/dlohvczb5zyz6306zzdi4/4.mp3?rlkey=cziy9dtr1udqaimclxyj9lwe0&st=sh86ed1k&dl=0'},
{n:'Упражнение #7 Are you ready?',d:'Мод 4 — Вокальные приёмы',mod:4,mt:'Вокальные приёмы',src:'https://www.dl.dropboxusercontent.com/scl/fi/1rc2eotpc5d4q4gdf6yjx/4.mp3?rlkey=umtj3cdwakeiu2l7f5yfzr43g&st=bf75nfsd&dl=0'},
{n:'Упражнение #8 Telling me',d:'Мод 4 — Вокальные приёмы',mod:4,mt:'Вокальные приёмы',src:'https://www.dl.dropboxusercontent.com/scl/fi/iyzzp9g2nvtw2fyzuln4e/4.wav?rlkey=ofdyf7ddo20w3sh8ecwzzopj8&st=35or1gr3&dl=0'},
{n:'Упражнение #9 Мелизмы',d:'Мод 4 — Вокальные приёмы',mod:4,mt:'Вокальные приёмы',src:'https://www.dl.dropboxusercontent.com/scl/fi/2bgnk1s04ys7m0fq4educ/4.mp3?rlkey=adctf1mvi777wtg2l92vcqtj8&st=jveop262&dl=0'}
];
var NTS=[
{n:'Модуль 2 — Инструменты модификации звука',href:'https://disk.yandex.ru/d/etmRJOd4YmJDow'},
{n:'Модуль 3 — Вокальная база',href:'https://disk.yandex.ru/d/Kfjv1YMLzpg4Mg'},
{n:'Модуль 4 — Вокальные приёмы',href:'https://disk.yandex.ru/d/NI5Es19-rRu59w'},
{n:'Модуль 7 — Многоголосия',href:'https://disk.yandex.ru/d/SxP8QKEHnjR0Xg'}
];
var FLDR=[
{n:'Анкета участника курса',d:'1. Скачать файл  2. Заполнить (от руки или печатно)  3. Отсканировать или сфотографировать  4. Загрузить в папку «Фамилия_тариф_КПК»',href:'https://disk.yandex.ru/i/NU_8AkLZQgiIiA',mn:false,g:'linear-gradient(135deg,#c8e0f0,#a8c8e8)'},
{n:'Рабочая тетрадь',d:'PDF-тетрадь со всеми заданиями',href:'https://disk.yandex.ru/d/Z1FDhfFjAHC16w',mn:false,g:'linear-gradient(135deg,#f7c5d5,#e8b4d0)'},
{n:'Ноты',d:'Все ноты и нотные записи курса',href:'https://disk.yandex.ru/d/i5X73rCcwkTHnA',mn:false,g:'linear-gradient(135deg,#c8dcd0,#b8c8e8)'},
{n:'Минусовки',d:'Папка с минусовками для практики',href:'https://disk.yandex.ru/d/ANVp4jjvn3wC1w',mn:true,g:'linear-gradient(135deg,#d0c0e8,#c8b8e8)'}
];
var MGR_G=['linear-gradient(135deg,#f7c5d5,#e8b4d0)','linear-gradient(135deg,#fad4b8,#f7c5d5)','linear-gradient(135deg,#c8dcd0,#b8c8e8)','linear-gradient(135deg,#d0c0e8,#c8b8e8)','linear-gradient(135deg,#f7c5d5,#fad4b8)','linear-gradient(135deg,#b8c8e8,#c8dcd0)','linear-gradient(135deg,#e8b4d0,#d0c0e8)','linear-gradient(135deg,#fad4b8,#f8e8c0)','linear-gradient(135deg,#f7c5d5,#e8b4d0)','linear-gradient(135deg,#c8dcd0,#b8c8e8)','linear-gradient(135deg,#d0c0e8,#c8b8e8)','linear-gradient(135deg,#fad4b8,#f7c5d5)','linear-gradient(135deg,#f7c5d5,#e8b4d0)','linear-gradient(135deg,#b8c8e8,#d0c0e8)','linear-gradient(135deg,#b8e0d8,#a8d0e8)'];
var cfg=null,miI=-1,liI=-1,tkI=-1,ply=false,cDt=new Date(2026,1,1);
var aud=null;
function $r(id){return document.getElementById(id);}
function setLoading(btnId,spinId,txtId,loading,text){$r(btnId).disabled=loading;$r(spinId).style.display=loading?'block':'none';$r(txtId).textContent=text;}
function showErr(msg){$r('authErr').textContent=msg;$r('authErr').style.display='block';$r('authOk').style.display='none';}
function showOk(msg){$r('authOk').textContent=msg;$r('authOk').style.display='block';$r('authErr').style.display='none';}
function clearMsg(){$r('authErr').style.display='none';$r('authOk').style.display='none';}
function nppTab(t){
clearMsg();
if(t==='login'){$r('formLogin').style.display='';$r('formReg').style.display='none';$r('tabLogin').classList.add('on');$r('tabReg').classList.remove('on');$r('authTitle').textContent='Личный кабинет';$r('authSub').textContent='Войдите в свой аккаунт';}
else{$r('formLogin').style.display='none';$r('formReg').style.display='';$r('tabReg').classList.add('on');$r('tabLogin').classList.remove('on');$r('authTitle').textContent='Создать доступ';$r('authSub').textContent='Только для оплативших студентов';}
}
function nppRegister(){
var name=$r('rName').value.trim(),email=$r('rEmail').value.trim().toLowerCase(),pass=$r('rPass').value;
if(!name||!email||!pass){showErr('Заполните все поля.');return;}
if(pass.length<6){showErr('Пароль — минимум 6 символов.');return;}
clearMsg();setLoading('regBtn','regSpin','regTxt',true,'Проверяем оплату...');
sb.from('allowed_students').select('*').eq('email',email).limit(1)
.then(function(res){
if(res.error||!res.data||res.data.length===0){setLoading('regBtn','regSpin','regTxt',false,'Создать доступ');showErr('Email не найден. Обратитесь в поддержку.');return;}
res.data=res.data[0];setLoading('regBtn','regSpin','regTxt',true,'Создаём аккаунт...');
sb.from('allowed_students').update({name:name}).eq('email',email).then(function(){});
return sb.auth.signUp({email:email,password:pass,options:{data:{name:name}}});
})
.then(function(res){
if(!res)return;
if(res.error){setLoading('regBtn','regSpin','regTxt',false,'Создать доступ');var msg=res.error.message||'';if(msg.includes('already registered'))showErr('Этот email уже зарегистрирован. Войдите через вкладку «Войти».');else showErr('Ошибка: '+msg);return;}
setLoading('regBtn','regSpin','regTxt',false,'Создать доступ');showOk('Готово! Теперь перейдите во вкладку «Войти».');
})
.catch(function(e){setLoading('regBtn','regSpin','regTxt',false,'Создать доступ');showErr('Ошибка соединения: '+e.message);});
}
function nppLogin(){
var email=$r('lEmail').value.trim().toLowerCase(),pass=$r('lPass').value;
if(!email||!pass){showErr('Введите email и пароль.');return;}
clearMsg();setLoading('loginBtn','loginSpin','loginTxt',true,'Входим...');
sb.auth.signInWithPassword({email:email,password:pass})
.then(function(res){
if(res.error){setLoading('loginBtn','loginSpin','loginTxt',false,'Войти в кабинет');var msg=res.error.message||'';if(msg.includes('Invalid login'))showErr('Неверный email или пароль.');else if(msg.includes('Email not confirmed'))showErr('Подтвердите email — проверьте почту.');else showErr(msg);return;}
return sb.from('profiles').select('*').eq('id',res.data.user.id).single();
})
.then(function(res){
if(!res)return;
if(res.error||!res.data){setLoading('loginBtn','loginSpin','loginTxt',false,'Войти в кабинет');showErr('Профиль не найден. Обратитесь в поддержку.');return;}
var profile=res.data,ti=TARIFF_INFO[profile.tariff]||TARIFF_INFO['start'];
sb.auth.getUser().then(function(u){if(u.data&&u.data.user)sb.from('login_logs').insert({user_id:u.data.user.id,email:profile.email,name:profile.name}).then(function(){});});
nppEnter(profile,ti);
})
.catch(function(){setLoading('loginBtn','loginSpin','loginTxt',false,'Войти в кабинет');showErr('Ошибка соединения.');});
}
function nppForgot(){
var email=$r('lEmail').value.trim().toLowerCase();
if(!email){showErr('Введите email в поле выше.');return;}
clearMsg();
sb.auth.resetPasswordForEmail(email,{redirectTo:window.location.href}).then(function(res){if(res.error)showErr(res.error.message);else showOk('Письмо для сброса пароля отправлено на '+email);});
}
function nppEnter(profile,ti){
if(!aud)aud=document.getElementById('npp-aud');
var hasIndividualPlan=!!(profile.individual_start_date&&Number(profile.individual_interval_days)>0);cfg={mx:hasIndividualPlan?MODS.length:ti.mx,mn:ti.mn,lb:profile.tariff_label||profile.tariff,tx:hasIndividualPlan?'Модули открываются по одному в неделю.':ti.tx,end:profile.individual_access_end||ti.end||null,kpk_link:profile.kpk_link||'',preweek:!!profile.preweek,modules_unlocked:profile.modules_unlocked??null,individual_start_date:profile.individual_start_date||null,individual_interval_days:profile.individual_interval_days||null};
var pwNavBtn=document.querySelector('.ni-preweek');
if(pwNavBtn&&pwNavBtn.parentElement){pwNavBtn.parentElement.style.display=cfg.preweek?'':'none';}
if(profile.progress){try{var pp=JSON.parse(profile.progress);if(Array.isArray(pp)&&pp.length===DONE.length){for(var _i=0;_i<pp.length;_i++){if(pp[_i]>DONE[_i])DONE[_i]=pp[_i];}}}catch(e){}}
$r('AUTH').style.display='none';$r('AP').style.display='block';
setLoading('loginBtn','loginSpin','loginTxt',false,'Войти в кабинет');
var nm=profile.name||profile.email.split('@')[0];
var ini=nm.trim().split(' ').map(function(p){return p[0];}).join('').toUpperCase().slice(0,2)||'СТ';
$r('sav').textContent=ini;$r('snm').textContent=nm;$r('str').textContent=cfg.lb;
$r('dnm').textContent=nm.split(' ')[0]+'!';$r('dtx').textContent=cfg.tx;
$r('dpill').textContent=cfg.lb+' · доступ активен';$r('smods').textContent=cfg.mx;
var endBanner=$r('access-end-banner');
if(endBanner){
  var endVal=cfg.end||null;
  if(endVal){
    var ed=new Date(endVal),ms=['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'];
    var dStr=ed.getDate()+' '+ms[ed.getMonth()]+' '+ed.getFullYear();
    var now=new Date(),daysLeft=Math.ceil((ed-now)/86400000);
    var cls=daysLeft<=14?'access-banner access-banner--warn':'access-banner access-banner--ok';
    var ico=daysLeft<=14?'<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>':'<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>';
    endBanner.className=cls;endBanner.style.display='';
    endBanner.innerHTML='<span class="access-banner-ico">'+ico+'</span>доступ до <b>'+dStr+'</b>';
  }else{
    endBanner.className='access-banner access-banner--ok';endBanner.style.display='';
    endBanner.innerHTML='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:5px;flex-shrink:0"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>доступ <b>активен</b>';
  }
}
$r('csub').textContent=cfg.lb+' · все материалы';
if(profile.created_at){
var days=Math.floor((Date.now()-new Date(profile.created_at))/86400000)+1;
$r('daysIn').textContent=days;
(function(){var phrases=['✓ Голос разбужен','Голос уже не тот, что вчера','Из тех, что потом вспоминают','Ещё не Уитни, но уже в процессе','Голосовые связки в деле','И обратного пути нет — факт','Голос предупреждён','Ты уже здесь — это главное','Соседи уже немного в курсе','Голос начинает тебя уважать','Уже не новичок — уже певица','Каждая нота становится своей','Голос говорит спасибо','Зеркало слышит разницу','Связки в тонусе, характер закалён','Это уже серьёзная заявка','Голос растёт быстрее, чем ты думаешь','Таня покоряет верхние ноты','Дело пошло','Сдаться — не вариант','Голос — дело привычки. И ты привыкаешь.','Звучишь иначе. Лучше.','Прогресс виден даже без зеркала','Голос отвечает взаимностью','Маленький шаг, большой звук','Голос не возражает','Таня не останавливается — и правильно','Верхние ноты уже не так пугают','Всё идёт по плану','Финал уже не выглядит далёким'];var el=document.getElementById('npp-rotating-phrase');if(el){el.textContent=phrases[(days-1)%phrases.length];}})();
}
var fc=FLDR.filter(function(f){return !f.mn||(f.mn&&cfg.mn);}).length;
$r('sfol').textContent=fc;
nppBMods();nppBCal();nppBTrks();nppBNts();nppBFld();nppUpdProg();nppBTests();nppBCerts();nppBKpk();nppBNextEv();nppBHomework();
}
function nppLogout(){cfg=null;if(aud)aud.pause();sb.auth.signOut().then(function(){$r('AP').style.display='none';$r('AUTH').style.display='flex';clearMsg();nppTab('login');});}
function nppBNextEv(){
var now=new Date();
var upcoming=EVS.filter(function(e){return new Date(e.y,e.m,e.d,23,59)>=now;}).sort(function(a,b){return new Date(a.y,a.m,a.d)-new Date(b.y,b.m,b.d);});
if(!upcoming.length)return;var ev=upcoming[0];
var dayEl=document.getElementById('nxt-day'),monEl=document.getElementById('nxt-mon'),titEl=document.getElementById('nxt-title'),spEl=document.getElementById('nxt-speaker'),tmEl=document.getElementById('nxt-time');
if(dayEl)dayEl.textContent=ev.d;if(monEl)monEl.textContent=MS[ev.m].toUpperCase();if(titEl)titEl.textContent=ev.t;if(spEl)spEl.textContent=ev.sp;if(tmEl)tmEl.innerHTML=ev.tm+'<span>МСК</span>';
}
window.nppBNextEv=nppBNextEv;

var PW_TRACKS=[
{n:'Упражнение 12 в 1',src:'https://www.dl.dropboxusercontent.com/scl/fi/dwzkfle75de5bp9x5m8zx/.wav?rlkey=lb1mgudar3r9et7urxd12n92z&st=rbhor2op&dl=0'},
{n:'Упражнение — Gospel',src:'https://www.dl.dropboxusercontent.com/scl/fi/73w3y4j7k6xil1m8jdnwn/.wav?rlkey=0bhzupbmu22yfmi4aiuw123rj&st=k3gygfco&dl=0'},
{n:'Упражнение — положения мягкого неба',src:'https://www.dl.dropboxusercontent.com/scl/fi/7xm32r4wdod0wrj01ufhs/.wav?rlkey=mbml8ug5129ae1gwn63c8xfi7&st=8hrm7f5r&dl=0'},
{n:'Упражнение — Make you feel good',src:'https://www.dl.dropboxusercontent.com/scl/fi/2pn63uikieepwg0jrej9s/I-know-how-to-make-you-feel-good.wav?rlkey=grmp1bjscig0zlbbayyzwlk9e&st=0bzs5kis&dl=0'}
];
var pwCurIdx=-1;var pwPlaying=false;var pwAudInitialized=false;
function nppBPreweek(){
var el=document.getElementById('pw-tracks');if(!el)return;
var aud=document.getElementById('pw-aud');
pwCurIdx=-1;pwPlaying=false;
var existingMp=document.getElementById('pw-mini-player');if(existingMp)existingMp.style.display='none';
el.innerHTML=PW_TRACKS.map(function(t,i){
var pi='<svg width="12" height="12" viewBox="0 0 24 24" fill="#fff" stroke="none"><polygon points="5 3 19 12 5 21 5 3"/></svg>';
return '<div class="pw-track" id="pw-tr-'+i+'" onclick="nppPwPlay('+i+')" style="user-select:none;-webkit-tap-highlight-color:transparent;"><div class="pw-play" id="pw-pl-'+i+'">'+pi+'</div><div class="pw-track-name">'+t.n+'</div></div>';
}).join('')+'<div id="pw-mini-player" style="display:none;margin-top:14px;padding:14px 16px;background:linear-gradient(135deg,rgba(212,196,240,.25),rgba(228,170,212,.2));border:1px solid rgba(200,180,240,.35);border-radius:14px;">'
+'<div id="pw-mini-name" style="font-size:12px;font-weight:600;color:var(--text);margin-bottom:10px;"></div>'
+'<div id="pw-mini-bar" onclick="nppPwSeek(event)" style="width:100%;height:4px;background:var(--bg3);border-radius:100px;cursor:pointer;margin-bottom:8px;overflow:hidden;"><div id="pw-mini-fill" style="height:100%;width:0%;border-radius:100px;background:linear-gradient(90deg,#c8b4e8,#e8a870);transition:width .3s;"></div></div>'
+'<div style="display:flex;justify-content:space-between;font-size:10px;color:var(--muted);margin-bottom:10px;"><span id="pw-mini-cur">0:00</span><span id="pw-mini-tot">0:00</span></div>'
+'<div style="display:flex;align-items:center;justify-content:center;gap:16px;">'
+'<button onclick="nppPwPrev()" style="background:none;border:none;cursor:pointer;color:var(--muted);display:flex;padding:4px;"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 20L9 12l10-8v16zm-14 0V4H3v16h2z"/></svg></button>'
+'<button id="pw-mini-playbtn" onclick="nppPwTogglePlay()" style="width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#b898e0,#d080b8,#e8985c);border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(200,100,160,.3);"><svg id="pw-mini-ico" width="16" height="16" viewBox="0 0 24 24" fill="#fff"><polygon points="5 3 19 12 5 21 5 3"/></svg></button>'
+'<button onclick="nppPwNext()" style="background:none;border:none;cursor:pointer;color:var(--muted);display:flex;padding:4px;"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M5 4l10 8-10 8V4zm14 16V4h-2v16h2z"/></svg></button>'
+'</div></div>';
if(aud){var newAud=aud.cloneNode(false);aud.parentNode.replaceChild(newAud,aud);aud=newAud;pwAudInitialized=false;}
if(!pwAudInitialized&&aud){
pwAudInitialized=true;
aud.addEventListener('ended',function(){nppPwStop();});
aud.addEventListener('timeupdate',function(){
var fill=document.getElementById('pw-mini-fill'),cur=document.getElementById('pw-mini-cur'),tot=document.getElementById('pw-mini-tot');
if(!aud.duration)return;var pct=aud.currentTime/aud.duration*100;
if(fill)fill.style.width=pct+'%';if(cur)cur.textContent=nppPwFmt(aud.currentTime);if(tot)tot.textContent=nppPwFmt(aud.duration);
});}
}
function nppPwFmt(s){var m=Math.floor(s/60),x=Math.floor(s%60);return m+':'+(x<10?'0':'')+x;}
function nppPwSeek(e){var aud=document.getElementById('pw-aud');if(!aud||!aud.duration)return;var r=e.currentTarget.getBoundingClientRect();if(aud)aud.currentTime=(e.clientX-r.left)/r.width*aud.duration;}
function nppPwPrev(){if(pwCurIdx>0)nppPwPlay(pwCurIdx-1);}
function nppPwNext(){if(pwCurIdx<PW_TRACKS.length-1)nppPwPlay(pwCurIdx+1);}
function nppPwTogglePlay(){var aud=document.getElementById('pw-aud');if(!aud||pwCurIdx<0)return;if(aud.paused){if(aud)aud.play();pwPlaying=true;nppPwSetPlayingUI(true);}else{if(aud)aud.pause();pwPlaying=false;nppPwSetPlayingUI(false);}}
function nppPwSetPlayingUI(playing){var ico=document.getElementById('pw-mini-ico');if(ico)ico.innerHTML=playing?'<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>':'<polygon points="5 3 19 12 5 21 5 3"/>';}
function nppPwPlay(i){
var aud=document.getElementById('pw-aud');if(!aud)return;
var tr=document.getElementById('pw-tr-'+i);if(tr){tr.style.opacity='.6';setTimeout(function(){if(tr)tr.style.opacity='';},180);}
if(pwCurIdx===i&&!aud.paused){if(aud)aud.pause();pwPlaying=false;var pl=document.getElementById('pw-pl-'+i);if(pl){pl.classList.remove('playing');pl.innerHTML='<svg width="12" height="12" viewBox="0 0 24 24" fill="#fff" stroke="none"><polygon points="5 3 19 12 5 21 5 3"/></svg>';}nppPwSetPlayingUI(false);return;}
PW_TRACKS.forEach(function(_,j){var pl=document.getElementById('pw-pl-'+j);if(pl){pl.classList.remove('playing');pl.innerHTML='<svg width="12" height="12" viewBox="0 0 24 24" fill="#fff" stroke="none"><polygon points="5 3 19 12 5 21 5 3"/></svg>';}});
pwCurIdx=i;
var mp=document.getElementById('pw-mini-player'),mn=document.getElementById('pw-mini-name');
if(mp)mp.style.display='block';if(mn)mn.textContent=PW_TRACKS[i].n;
var fill=document.getElementById('pw-mini-fill'),cur=document.getElementById('pw-mini-cur');
if(fill)fill.style.width='0%';if(cur)cur.textContent='0:00';
if(aud)aud.src=PW_TRACKS[i].src;if(aud)aud.play();pwPlaying=true;nppPwSetPlayingUI(true);
var pl=document.getElementById('pw-pl-'+i);
if(pl){pl.classList.add('playing');pl.innerHTML='<svg width="12" height="12" viewBox="0 0 24 24" fill="#fff" stroke="none"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';}
if(mp)mp.scrollIntoView({behavior:'smooth',block:'nearest'});
}
function nppPwStop(){
PW_TRACKS.forEach(function(_,i){var pl=document.getElementById('pw-pl-'+i);if(pl){pl.classList.remove('playing');pl.innerHTML='<svg width="12" height="12" viewBox="0 0 24 24" fill="#fff" stroke="none"><polygon points="5 3 19 12 5 21 5 3"/></svg>';}});
var mp=document.getElementById('pw-mini-player');if(mp)mp.style.display='none';
var fill=document.getElementById('pw-mini-fill');if(fill)fill.style.width='0%';
pwCurIdx=-1;pwPlaying=false;nppPwSetPlayingUI(false);
}
window.nppBPreweek=nppBPreweek;window.nppPwPlay=nppPwPlay;window.nppPwTogglePlay=nppPwTogglePlay;window.nppPwPrev=nppPwPrev;window.nppPwNext=nppPwNext;window.nppPwSeek=nppPwSeek;
function nppPwToggle(vi){
var exp=document.getElementById('pw-expand-'+vi),thumb=document.getElementById('pw-thumb-'+vi),card=document.getElementById('pw-card-'+vi);
if(!exp)return;var isOpen=exp.style.display!=='none';
[0,1,2].forEach(function(i){var e=document.getElementById('pw-expand-'+i),t=document.getElementById('pw-thumb-'+i),c=document.getElementById('pw-card-'+i);if(e)e.style.display='none';if(t)t.style.display='';if(c)c.classList.remove('pw-card-open');});
if(!isOpen){exp.style.display='';if(thumb)thumb.style.display='none';if(card)card.classList.add('pw-card-open');}
}
window.nppPwToggle=nppPwToggle;
var pwRatings={0:0,1:0,2:0};
function nppPwRate(vi,r){pwRatings[vi]=r;for(var i=1;i<=5;i++){var s=document.querySelector('.pw-star[data-v="'+vi+'"][data-r="'+i+'"]');if(s)s.classList.toggle('on',i<=r);}}
function nppPwSubmit(vi){
var btn=document.querySelector('#pw-fb-'+vi+' .pw-fb-btn'),txt=document.getElementById('pw-fb-btntxt-'+vi),comm=document.getElementById('pw-comm-'+vi),rating=pwRatings[vi];
if(!rating){nppToast('Выберите оценку сложности');return;}if(btn){btn.disabled=true;}if(txt){txt.textContent='Сохраняем...';}
sb.auth.getUser().then(function(u){if(!u.data||!u.data.user){nppToast('Ошибка авторизации');return;}
sb.from('preweek_feedback').upsert({user_id:u.data.user.id,video_index:vi,rating:rating,comment:comm?comm.value.trim():'',created_at:new Date().toISOString()},{onConflict:'user_id,video_index'}).then(function(res){
if(res.error){nppToast('Ошибка сохранения: '+res.error.message);if(btn){btn.disabled=false;}if(txt){txt.textContent='Отправить';}return;}
nppPwShowSaved(vi,rating,comm?comm.value.trim():'');nppToast('Оценка сохранена ✓');});});
}
function nppPwShowSaved(vi,rating,comment){
var fb=document.getElementById('pw-fb-'+vi);if(!fb)return;
var stars='★'.repeat(rating)+'☆'.repeat(5-rating);
var saved=document.getElementById('pw-fb-saved-'+vi);
if(saved){saved.style.display='flex';saved.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#408060" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg><span>Сложность: <b style="-webkit-text-fill-color:inherit;">'+stars+'</b>'+(comment?' · «'+comment+'»':'')+'</span><button onclick="nppPwEditFb('+vi+')" style="margin-left:auto;font-size:10px;color:var(--rose);background:none;border:none;cursor:pointer;font-family:Montserrat,sans-serif;padding:0;-webkit-text-fill-color:var(--rose);">Изменить</button>';}
var btn=document.querySelector('#pw-fb-'+vi+' .pw-fb-btn');if(btn)btn.style.display='none';
var comm=document.getElementById('pw-comm-'+vi);if(comm)comm.style.display='none';
var starsEl=document.getElementById('pw-stars-'+vi);if(starsEl)starsEl.style.pointerEvents='none';
}
function nppPwEditFb(vi){var saved=document.getElementById('pw-fb-saved-'+vi);if(saved)saved.style.display='none';var btn=document.querySelector('#pw-fb-'+vi+' .pw-fb-btn');if(btn){btn.style.display='';btn.disabled=false;}var txt=document.getElementById('pw-fb-btntxt-'+vi);if(txt)txt.textContent='Отправить';var comm=document.getElementById('pw-comm-'+vi);if(comm)comm.style.display='';var starsEl=document.getElementById('pw-stars-'+vi);if(starsEl)starsEl.style.pointerEvents='';}
function nppPwLoadFeedback(){sb.auth.getUser().then(function(u){if(!u.data||!u.data.user)return;sb.from('preweek_feedback').select('*').eq('user_id',u.data.user.id).then(function(res){if(!res.data)return;res.data.forEach(function(fb){pwRatings[fb.video_index]=fb.rating;nppPwRate(fb.video_index,fb.rating);var comm=document.getElementById('pw-comm-'+fb.video_index);if(comm)comm.value=fb.comment||'';nppPwShowSaved(fb.video_index,fb.rating,fb.comment||'');});});});}
window.nppPwRate=nppPwRate;window.nppPwSubmit=nppPwSubmit;window.nppPwEditFb=nppPwEditFb;

sb.auth.onAuthStateChange(function(event,session){if(event==='PASSWORD_RECOVERY'){nppShowRecoveryForm();}});
function nppShowRecoveryForm(){
$r('AUTH').style.display='flex';$r('AP').style.display='none';
$r('authTitle').textContent='Новый пароль';$r('authSub').textContent='Придумайте новый пароль для входа';
$r('formLogin').style.display='none';$r('formReg').style.display='none';$r('authErr').style.display='none';$r('authOk').style.display='none';
var tabs=$r('AUTH').querySelector('.auth-tabs');if(tabs)tabs.style.display='none';
var existing=$r('formRecover');
if(!existing){var div=document.createElement('div');div.id='formRecover';div.innerHTML='<label class="fl">Новый пароль</label><input class="fi" type="password" id="recPass" placeholder="Минимум 6 символов"><label class="fl">Повторите пароль</label><input class="fi" type="password" id="recPass2" placeholder="Повторите пароль"><button class="auth-btn" id="recBtn" onclick="nppSetNewPass()"><div class="spin" id="recSpin"></div><span id="recTxt">Сохранить пароль</span></button>';var lc=$r('AUTH').querySelector('.lc');lc.appendChild(div);}
}
function nppSetNewPass(){
var p1=$r('recPass').value,p2=$r('recPass2').value;
if(!p1||p1.length<6){showErr('Пароль — минимум 6 символов.');return;}
if(p1!==p2){showErr('Пароли не совпадают.');return;}
clearMsg();setLoading('recBtn','recSpin','recTxt',true,'Сохраняем...');
sb.auth.updateUser({password:p1}).then(function(res){setLoading('recBtn','recSpin','recTxt',false,'Сохранить пароль');if(res.error){showErr(res.error.message);return;}showOk('Пароль успешно изменён! Войдите с новым паролем.');var tabs=$r('AUTH').querySelector('.auth-tabs');if(tabs)tabs.style.display='';var fr=$r('formRecover');if(fr)fr.remove();nppTab('login');sb.auth.signOut();});
}
window.nppSetNewPass=nppSetNewPass;

sb.auth.getSession().then(function(res){if(res.data&&res.data.session){sb.from('profiles').select('*').eq('id',res.data.session.user.id).single().then(function(p){if(p.data){var ti=TARIFF_INFO[p.data.tariff]||TARIFF_INFO['start'];if(nppCheckAccess(p.data.tariff)){nppEnter(p.data,ti);}else{var endDate=nppGetAccessEnd(p.data.tariff);nppShowExpired(p.data.tariff_label||p.data.tariff,endDate);}}});}});

var TI={preweek:'Неделя предобучения',dashboard:'Главная',courses:'Модули',calendar:'Встречи',trenazh:'Тренажерка',homework:'Домашка',materials:'Материалы курса',support:'Поддержка',tests:'Тестирование',certs:'Сертификаты',kpk:'Документы КПК'};
function nppGS(s,b){
if(s==='preweek'){setTimeout(function(){nppBPreweek();nppPwLoadFeedback();},50);}
if(s==='homework'){setTimeout(function(){nppBHomework();},50);}
document.querySelectorAll('#npp-root .sec').forEach(function(x){x.classList.remove('on');});
document.querySelectorAll('#npp-root .ni').forEach(function(x){x.classList.remove('on');});
$r('sec-'+s).classList.add('on');if(b)b.classList.add('on');
$r('tbti').textContent=TI[s]||'';
if(s==='courses'){$r('CGR').style.display='';$r('MD').style.display='none';$r('LV').style.display='none';}
nppCSb();window.scrollTo(0,0);
}
function nppOSb(){document.getElementById('SB').classList.add('op');document.getElementById('npp-ovl').classList.add('on');}
function nppCSb(){document.getElementById('SB').classList.remove('op');document.getElementById('npp-ovl').classList.remove('on');}
var DONE=[3,2,4,3,2,2,1,1,0,0,0,0,0,0,0];
function nppBMods(){
$r('MGR').innerHTML=MODS.filter(function(m){return m.n<=cfg.mx;}).map(function(m,i){var lkTariff=m.n>cfg.mx,lkDate=!nppIsModOpen(m.n),lk=lkTariff||lkDate,d=lk?0:DONE[i],pct=m.ls.length?Math.round(d/m.ls.length*100):0,g=MGR_G[i];
var ph=m.p?'<img src="'+m.p+'" alt="'+m.t+'">'
:'<div class="mpp"><div style="width:56px;height:56px;border-radius:18px;background:'+g+';display:flex;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(200,100,160,.18);"><span style="font-family:\'Unbounded\',sans-serif;font-size:20px;font-weight:700;color:#fff;">'+m.n+'</span></div></div>';
var lkSvg='<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#7a52c0" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>';
var lkico=lkDate?'<span style="display:flex;align-items:center;gap:4px;font-size:9px;font-weight:700;color:#6a48a8;white-space:nowrap;">'+lkSvg+' с '+nppModDate(m.n)+'</span>':lkSvg;
return '<div class="mc'+(lkTariff?' lk':(lkDate?' date-lk':''))+'" onclick="nppOpMod('+i+')">'
+'<div class="mph" style="background:'+g+'22;"><div class="mnt">МОД '+m.n+'</div>'+(m.n===5?'<div style="position:absolute;top:10px;right:10px;z-index:4;display:inline-flex;align-items:center;gap:3px;background:linear-gradient(135deg,#f5c540,#f0a020);color:#fff;-webkit-text-fill-color:#fff;font-size:7px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;padding:3px 8px;border-radius:50px;">&#9733; Звёздный спикер</div>':'')+(lk?'<div class="mlt" style="background:rgba(255,255,255,.88);border-radius:8px;padding:4px 8px;">'+lkico+'</div>':'')+ph
+'<div style="position:absolute;bottom:0;left:0;right:0;height:3px;background:'+g+';opacity:'+(lk?0:.7)+';"></div></div>'
+'<div class="mb"><div class="mti">'+m.t+'</div><div class="mme">'+m.ls.length+' уроков</div>'
+(lk?'':'<div class="pw"><div class="pf" style="width:'+pct+'%;background:'+g+'"></div></div><div class="pp">'+d+' из '+m.ls.length+' · '+pct+'%</div>')
+'</div></div>';
}).join('');
}
function nppOpMod(i){
miI=i;var m=MODS[i],g=MGR_G[i];
$r('CGR').style.display='none';$r('LV').style.display='none';$r('MD').style.display='block';
$r('dnum').textContent='МОДУЛЬ '+m.n;$r('dttl').textContent=m.t;$r('ddsc').textContent=m.d;
var isModDateLk=!nppIsModOpen(m.n),isModTarLk=m.n>cfg.mx;
$r('dchp').textContent=isModTarLk?'Недоступен в вашем тарифе':isModDateLk?'Открывается '+nppModDate(m.n)+' в 12:00 МСК':m.ls.length+' уроков';
var cov=$r('dcov');
cov.innerHTML=m.p?'<img src="'+m.p+'" style="width:100%;height:100%;object-fit:cover;display:block;">'
:'<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:'+g+'22;"><div style="width:72px;height:72px;border-radius:22px;background:'+g+';display:flex;align-items:center;justify-content:center;"><span style="font-family:\'Unbounded\',sans-serif;font-size:26px;font-weight:700;color:#fff;">'+m.n+'</span></div></div>';
var pico='<svg width="11" height="11" viewBox="0 0 24 24" fill="rgba(200,100,160,.5)"><polygon points="5 3 19 12 5 21 5 3"/></svg>';
var modDateLk=!nppIsModOpen(m.n),modTarLk=m.n>cfg.mx,modLk=modDateLk||modTarLk;
var lkico2='<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#c4b0c0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>';
$r('LL').innerHTML=m.ls.map(function(l,j){
if(modLk)return '<div class="li" style="opacity:.72;pointer-events:none;"><div class="lnu">'+(j+1)+'</div><div style="flex:1"><div class="lti">'+l.t+'</div>'+(modDateLk?'<div class="ldu">с '+nppModDate(m.n)+'</div>':'')+'</div><div class="lpl">'+lkico2+'</div></div>';
var seqLk=!modLk&&j>DONE[i];
var seqIco='<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#c4b0c0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>';
if(seqLk)return '<div class="li" style="opacity:.55;pointer-events:none;"><div class="lnu">'+(j+1)+'</div><div style="flex:1"><div class="lti">'+l.t+'</div><div class="ldu">Сначала посмотри предыдущий урок</div></div><div class="lpl">'+seqIco+'</div></div>';
return '<div class="li" onclick="nppOpLes('+i+','+j+')"><div class="lnu">'+(j+1)+'</div><div style="flex:1"><div class="lti">'+l.t+'</div>'+(l.dur?'<div class="ldu">'+l.dur+'</div>':'')+'</div><div class="lpl">'+pico+'</div></div>';
}).join('');
$r('tbti').textContent=m.t;window.scrollTo(0,0);
}
function nppBkMods(){$r('CGR').style.display='';$r('MD').style.display='none';$r('LV').style.display='none';$r('tbti').textContent='Модули';window.scrollTo(0,0);}
function nppOpLes(mi,li){
if(!MODS[mi])return;if(li>DONE[mi])return;
miI=mi;liI=li;var m=MODS[mi],l=m.ls[li];
if(li+1>DONE[mi]){DONE[mi]=li+1;sb.auth.getUser().then(function(u){if(u.data&&u.data.user)sb.from('profiles').update({progress:JSON.stringify(DONE)}).eq('id',u.data.user.id).then(function(){});});nppUpdProg();nppBTests();nppBCerts();}
$r('MD').style.display='none';$r('LV').style.display='block';$r('lttl').textContent=l.t;
var nico='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>';
$r('bkmod').innerHTML=nico+' '+m.t;$r('kf').src=l.k?'https://kinescope.io/embed/'+l.k:'';
var la=$r('les-aud'),ld=$r('les-audio');if(l.a){la.src=l.a;ld.style.display='block';var lbl=$r('les-audio-label');if(lbl)lbl.textContent='Упражнение — '+l.t;}else{la.src='';ld.style.display='none';}
$r('bprev').style.visibility=li>0?'visible':'hidden';
var last=li>=m.ls.length-1,nxi='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>';
$r('bnext').innerHTML=last?'Завершить модуль':'Следующий '+nxi;$r('tbti').textContent='Урок '+(li+1);
nppBLesFeedback(mi,li);window.scrollTo(0,0);
}
function nppBkMod(){$r('kf').src='';$r('LV').style.display='none';nppOpMod(miI);}
function nppPrevL(){if(liI>0)nppOpLes(miI,liI-1);}
function nppNextL(){var m=MODS[miI];if(liI<m.ls.length-1)nppOpLes(miI,liI+1);else{nppBkMod();nppToast('Модуль '+m.n+' завершён!');}}
var MR=['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
var MS=['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'];
var DW=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];
function nppBCal(){nppRCal();nppREvs();}
function nppRCal(){
var y=cDt.getFullYear(),m=cDt.getMonth();$r('cttl').textContent=MR[m]+' '+y;
var td=new Date(),st=(new Date(y,m,1).getDay()+6)%7,ld=new Date(y,m+1,0).getDate();
var ed={};EVS.forEach(function(e){if(e.m===m&&e.y===y)ed[e.d]=true;});
var h=DW.map(function(d){return '<div class="cdow">'+d+'</div>';}).join('');
for(var k=0;k<st;k++)h+='<div class="cce ot"></div>';
for(var d=1;d<=ld;d++){
var iT=(d===td.getDate()&&m===td.getMonth()&&y===td.getFullYear()),hE=!!ed[d];
h+='<div class="cce'+(iT?' td':'')+(hE?' he':'')+'">'+d+(hE?'<div class="cdot"></div>':'')+'</div>';
}
$r('CGD').innerHTML=h;
}
function nppREvs(){
var up=EVS.filter(function(e){return e.s!=='past';}),pa=EVS.filter(function(e){return e.s==='past';});
function eh(e){var tc={soon:'ts',open:'to',past:'tp'}[e.s],tl={soon:'Скоро',open:'Открыт',past:'Запись'}[e.s];return '<div class="evc" style="'+(e.s==='past'?'opacity:.45;':'')+'">'+'<div class="ed"><div class="edy">'+e.d+'</div><div class="emo">'+MS[e.m]+'</div></div>'+'<div class="edv"></div><div class="ei" style="display:flex;flex-direction:column;align-items:flex-start;gap:0;"><div class="ett" style="margin-bottom:1px;">'+e.t+'</div><div class="esp" style="margin-bottom:3px;">'+e.sp+'</div><span class="etag '+tc+'">'+tl+'</span></div>'+'<div class="etm">'+e.tm+'<span>МСК</span></div></div>';}
$r('EUP').innerHTML=up.map(eh).join('')||'<p style="color:var(--muted);font-size:13px;">Нет предстоящих встреч</p>';
$r('EPA').innerHTML=pa.map(eh).join('');
}
function nppCPr(){cDt.setMonth(cDt.getMonth()-1);nppRCal();}
function nppCNx(){cDt.setMonth(cDt.getMonth()+1);nppRCal();}
var curSpd=1;
function nppBTrks(){
var pi='<svg width="10" height="10" viewBox="0 0 24 24" fill="rgba(200,100,160,.5)"><polygon points="5 3 19 12 5 21 5 3"/></svg>';
var groups={};
TRKS.forEach(function(t,i){var key=t.mod+'::'+(t.mt||'Общие упражнения');if(!groups[key])groups[key]={mod:t.mod,mt:t.mt||'Общие упражнения',items:[]};groups[key].items.push({t:t,i:i});});
var sorted=Object.values(groups).sort(function(a,b){return a.mod-b.mod;});
var html='';
sorted.forEach(function(g){
var label=g.mod===0?'Общие упражнения':'МОД '+g.mod+' · '+g.mt;html+='<div class="trmod">'+label+'</div>';
g.items.forEach(function(item){
var t=item.t,i=item.i;
var trkLocked=t.mod&&(!nppIsModOpen(t.mod)||(cfg&&t.mod>cfg.mx));var trkTarLk=t.mod&&cfg&&t.mod>cfg.mx;
html+='<div class="tri"'+(trkLocked?'':' onclick="nppSelTr('+i+')"')+' style="'+(trkLocked?'opacity:.75;pointer-events:none;cursor:default;':'')+'">'
+'<div class="trb" id="tb'+i+'">'+pi+'</div>'
+'<div class="trin"><div class="trn">'+t.n+'</div><div class="trd">'+t.d+'</div></div>'
+(trkLocked?(trkTarLk?'<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#c4b0c0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>':'<span style="font-size:9px;color:#7a5ab8;font-weight:600;padding:3px 8px;border-radius:6px;background:rgba(184,152,208,.28);border:1px solid rgba(184,152,208,.4);">с '+nppModDate(t.mod)+'</span>'):(t.src?'':'<span style="font-size:9px;color:var(--muted);padding:2px 6px;border-radius:6px;background:var(--bg3);">скоро</span>'))
+'</div>';
});});
$r('TRL').innerHTML=html;
}
function nppSpd(s){curSpd=s;if(aud)aud.playbackRate=s;document.querySelectorAll('#npp-root .psb').forEach(function(b){if(b.textContent===s+'×')b.classList.add('on');else if(['0.5×','0.75×','1×','1.25×','1.5×'].includes(b.textContent))b.classList.remove('on');});}
function nppSelTr(i){
var pi='<svg width="10" height="10" viewBox="0 0 24 24" fill="rgba(200,100,160,.5)"><polygon points="5 3 19 12 5 21 5 3"/></svg>';
var pau='<svg width="9" height="9" viewBox="0 0 24 24" fill="#fff"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
var pla='<svg width="9" height="9" viewBox="0 0 24 24" fill="#fff"><polygon points="5 3 19 12 5 21 5 3"/></svg>';
if(tkI===i){var ico=document.getElementById('plico'),tb=document.getElementById('tb'+i);if(ply){if(aud)aud.pause();ply=false;if(ico)ico.innerHTML='<polygon points="5 3 19 12 5 21 5 3"/>';if(tb)tb.innerHTML=pla;}else{if(aud)aud.play();ply=true;if(ico)ico.innerHTML='<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>';if(tb)tb.innerHTML=pau;}return;}
if(tkI>=0){var ob=document.getElementById('tb'+tkI);if(ob){ob.classList.remove('on');ob.innerHTML=pi;}var old=document.getElementById('npp-inline-player');if(old)old.parentNode.removeChild(old);}
tkI=i;var t=TRKS[i];
document.getElementById('tb'+i).classList.add('on');document.getElementById('tb'+i).innerHTML=pau;
var pu=document.createElement('div');pu.id='npp-inline-player';pu.className='pui';
pu.innerHTML='<div class="pnow" id="pnow">'+t.n+'</div>'+'<div class="pbar" id="pbar" onclick="nppSeek(event)"><div class="pbf" id="pbf" style="width:0%"></div></div>'+'<div class="pts"><span id="pcur">0:00</span><span id="ptot">0:00</span></div>'+'<div class="pbt">'+'<button class="pb" onclick="nppPrvTr()"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 20L9 12l10-8v16zm-14 0V4H3v16h2z"/></svg></button>'+'<button class="pb main" id="plbtn" onclick="nppTogPlay()"><svg id="plico" width="20" height="20" viewBox="0 0 24 24" fill="#fff"><polygon points="5 3 19 12 5 21 5 3"/></svg></button>'+'<button class="pb" onclick="nppNxtTr()"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M5 4l10 8-10 8V4zm14 16V4h-2v16h2z"/></svg></button>'+'</div>'+'<div class="pctl"><span class="pctl-label">Скорость:</span><div class="pspd">'+'<button class="psb" onclick="nppSpd(0.5)">0.5×</button>'+'<button class="psb" onclick="nppSpd(0.75)">0.75×</button>'+'<button class="psb'+(curSpd===1?' on':'')+'" onclick="nppSpd(1)">1×</button>'+'<button class="psb'+(curSpd===1.25?' on':'')+'" onclick="nppSpd(1.25)">1.25×</button>'+'<button class="psb'+(curSpd===1.5?' on':'')+'" onclick="nppSpd(1.5)">1.5×</button>'+'</div></div>';
var tri=document.getElementById('tb'+i).closest('.tri');tri.parentNode.insertBefore(pu,tri.nextSibling);pu.scrollIntoView({behavior:'smooth',block:'nearest'});
if(t.src){if(aud)aud.src=t.src;if(aud)aud.playbackRate=curSpd;if(aud)aud.play();ply=true;document.getElementById('plico').innerHTML='<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>';document.getElementById('tb'+i).innerHTML=pau;}
else{nppToast('Трек пока недоступен — скоро добавим');}
}
function nppTogPlay(){if(tkI<0){var fi=TRKS.findIndex(function(t){return t.src;});if(fi>=0)nppSelTr(fi);return;}if(!TRKS[tkI].src){nppToast('Трек пока недоступен — скоро добавим');return;}var pl='<polygon points="5 3 19 12 5 21 5 3"/>',pa='<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>';var ico=document.getElementById('plico');if(ply){if(aud)aud.pause();ply=false;if(ico)ico.innerHTML=pl;}else{if(aud)aud.play();ply=true;if(ico)ico.innerHTML=pa;}}
function nppPrvTr(){if(tkI>0)nppSelTr(tkI-1);}
function nppNxtTr(){if(tkI<TRKS.length-1)nppSelTr(tkI+1);}
function nppSeek(e){if(!aud.duration)return;var r=e.currentTarget.getBoundingClientRect();if(aud)aud.currentTime=(e.clientX-r.left)/r.width*aud.duration;}
aud.addEventListener('ended',function(){ply=false;var ico=document.getElementById('plico');if(ico)ico.innerHTML='<polygon points="5 3 19 12 5 21 5 3"/>';nppNxtTr();});
function nppFmt(s){var m=Math.floor(s/60),x=Math.floor(s%60);return m+':'+(x<10?'0':'')+x;}
function nppBNts(){
var frico='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d888b0" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>';
var ext='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>';
var NTS_MODS=[2,3,4,7];
$r('NTL').innerHTML=NTS.map(function(n,ni){var nm=NTS_MODS[ni]||0,ntTarLk=nm&&cfg&&nm>cfg.mx,ntLocked=nm&&(!nppIsModOpen(nm)||ntTarLk);var lkN='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c4b0c0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>';if(ntLocked)return '<div class="nts-card" style="opacity:.4;pointer-events:none;"><div class="nts-ico">'+frico+'</div><div class="nts-name">'+n.n+'</div><div class="nts-link" style="color:var(--muted);gap:5px;">'+lkN+(ntTarLk?'Недоступно в вашем тарифе':'Откроется с '+nppModDate(nm))+'</div></div>';return '<a href="'+n.href+'" target="_blank" class="nts-card"><div class="nts-ico">'+frico+'</div><div class="nts-name">'+n.n+'</div><div class="nts-link">Открыть на Яндекс.Диске '+ext+'</div></a>';}).join('');
}
function nppBFld(){
var lico='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c4b0c0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>';
var ficos=['<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="13" y2="16"/></svg>','<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>','<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>','<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 010 7.07"/><path d="M19.07 4.93a10 10 0 010 14.14"/></svg>'];
$r('FGR').innerHTML=FLDR.map(function(f,i){var ok=!f.mn||(f.mn&&cfg.mn);if(ok)return '<a href="'+f.href+'" target="_blank" class="fc"><div class="fico" style="background:'+f.g+';box-shadow:0 6px 18px rgba(200,100,160,.18);">'+ficos[i]+'</div><div class="fn">'+f.n+'</div><div class="fd">'+f.d+'</div><div class="fop">Открыть на Яндекс.Диске →</div></a>';return '<div class="fc lk"><div class="fico" style="background:var(--bg3);">'+ficos[i].replace('stroke="#fff"','stroke="var(--muted)"')+'</div><div class="fn">'+f.n+'</div><div class="fd">'+f.d+'</div><div class="flk">'+lico+' Доступно в тарифе Максимум и VIP</div></div>';}).join('');
}
var _tt;
function nppToast(msg){var t=document.getElementById('npp-TST');t.textContent=msg;t.classList.add('on');clearTimeout(_tt);_tt=setTimeout(function(){t.classList.remove('on');},3200);}
function nppUpdProg(){
if(!cfg)return;var totalLessons=0,doneLessons=0;
MODS.forEach(function(m,i){if(m.n<=cfg.mx){totalLessons+=m.ls.length;}if(m.n<=cfg.mx&&nppIsModOpen(m.n)){doneLessons+=Math.min(DONE[i],m.ls.length);}});
var pct=totalLessons>0?Math.round(doneLessons/totalLessons*100):0;
var fill=document.getElementById('courseProgFill'),pctEl=document.getElementById('courseProgPct'),subEl=document.getElementById('courseProgSub');
if(fill)fill.style.width=pct+'%';if(pctEl)pctEl.textContent=pct+'%';if(subEl)subEl.textContent=doneLessons+' из '+totalLessons+' уроков пройдено';
}

/* ===== LESSON FEEDBACK ===== */
var lesRatings={};
function nppBLesFeedback(mi,li){
var el=document.getElementById('les-feedback');if(!el)return;
var key=mi+'_'+li;var curR=lesRatings[key]||0;
var stars=[1,2,3,4,5].map(function(r){return '<button class="pw-star'+(curR>=r?' on':'')+'" onclick="nppLesRate('+mi+','+li+','+r+')" title="'+r+'">★</button>';}).join('');
el.innerHTML='<div style="background:#fff;border:1px solid rgba(200,190,220,.2);border-radius:16px;padding:20px 22px;box-shadow:0 2px 12px rgba(130,100,180,.05);">'
+'<div style="font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--muted);margin-bottom:12px;">Оцените сложность урока</div>'
+'<div class="pw-stars" id="les-stars-'+key+'" style="margin-bottom:14px;">'+stars+'</div>'
+'<textarea class="pw-comment" id="les-comm-'+key+'" placeholder="Комментарий к уроку (необязательно)..." rows="2" style="width:100%;"></textarea>'
+'<div style="display:flex;align-items:center;gap:12px;margin-top:10px;">'
+'<button class="pw-fb-btn" id="les-fb-btn-'+key+'" onclick="nppLesSubmit('+mi+','+li+')"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg><span id="les-fb-txt-'+key+'">Отправить</span></button>'
+'<div id="les-fb-saved-'+key+'" style="display:none;flex:1;"></div>'
+'</div></div>';
nppLesLoadFb(mi,li);
}
function nppLesRate(mi,li,r){var key=mi+'_'+li;lesRatings[key]=r;[1,2,3,4,5].forEach(function(i){var s=document.querySelector('#les-stars-'+key+' .pw-star:nth-child('+i+')');if(s)s.classList.toggle('on',i<=r);});}
function nppLesSubmit(mi,li){
var key=mi+'_'+li;var r=lesRatings[key]||0;
if(!r){nppToast('Выберите оценку сложности');return;}
var btn=document.getElementById('les-fb-btn-'+key),txt=document.getElementById('les-fb-txt-'+key),comm=document.getElementById('les-comm-'+key);
if(btn)btn.disabled=true;if(txt)txt.textContent='Сохраняем...';
sb.auth.getUser().then(function(u){
if(!u.data||!u.data.user){nppToast('Ошибка авторизации');return;}
sb.from('lesson_feedback').upsert({user_id:u.data.user.id,module_index:mi,lesson_index:li,rating:r,comment:comm?comm.value.trim():'',created_at:new Date().toISOString()},{onConflict:'user_id,module_index,lesson_index'}).then(function(res){
if(res.error){nppToast('Ошибка: '+res.error.message);if(btn){btn.disabled=false;}if(txt){txt.textContent='Отправить';}return;}
nppLesShowSaved(mi,li,r,comm?comm.value.trim():'');nppToast('Оценка сохранена ✓');
});
});
}
function nppLesShowSaved(mi,li,r,comment){
var key=mi+'_'+li;var stars='★'.repeat(r)+'☆'.repeat(5-r);
var saved=document.getElementById('les-fb-saved-'+key);
if(saved){saved.style.display='flex';saved.style.alignItems='center';saved.style.gap='8px';saved.style.padding='8px 12px';saved.style.background='linear-gradient(135deg,rgba(160,216,184,.15),rgba(128,200,160,.1))';saved.style.borderRadius='10px';saved.style.fontSize='12px';saved.style.color='#408060';saved.style.fontWeight='500';
saved.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#408060" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg><span>'+stars+(comment?' · «'+comment+'»':'')+'</span><button onclick="nppLesEditFb('+mi+','+li+')" style="margin-left:auto;font-size:10px;color:var(--rose);background:none;border:none;cursor:pointer;font-family:Montserrat,sans-serif;padding:0;-webkit-text-fill-color:var(--rose);">Изменить</button>';}
var btn=document.getElementById('les-fb-btn-'+key);if(btn)btn.style.display='none';
var comm=document.getElementById('les-comm-'+key);if(comm)comm.style.display='none';
var starsEl=document.getElementById('les-stars-'+key);if(starsEl)starsEl.style.pointerEvents='none';
}
function nppLesEditFb(mi,li){
var key=mi+'_'+li;var saved=document.getElementById('les-fb-saved-'+key);if(saved)saved.style.display='none';
var btn=document.getElementById('les-fb-btn-'+key);if(btn){btn.style.display='';btn.disabled=false;}
var txt=document.getElementById('les-fb-txt-'+key);if(txt)txt.textContent='Отправить';
var comm=document.getElementById('les-comm-'+key);if(comm)comm.style.display='';
var starsEl=document.getElementById('les-stars-'+key);if(starsEl)starsEl.style.pointerEvents='';
}
function nppLesLoadFb(mi,li){
var key=mi+'_'+li;
sb.auth.getUser().then(function(u){
if(!u.data||!u.data.user)return;
sb.from('lesson_feedback').select('*').eq('user_id',u.data.user.id).eq('module_index',mi).eq('lesson_index',li).single().then(function(res){
if(!res.data)return;
lesRatings[key]=res.data.rating;nppLesRate(mi,li,res.data.rating);
var comm=document.getElementById('les-comm-'+key);if(comm)comm.value=res.data.comment||'';
nppLesShowSaved(mi,li,res.data.rating,res.data.comment||'');
});
});
}
window.nppLesRate=nppLesRate;window.nppLesSubmit=nppLesSubmit;window.nppLesEditFb=nppLesEditFb;

window.nppGS=nppGS;window.nppOSb=nppOSb;window.nppCSb=nppCSb;
window.nppTab=nppTab;window.nppLogin=nppLogin;window.nppRegister=nppRegister;window.nppForgot=nppForgot;window.nppLogout=nppLogout;
window.nppBkMods=nppBkMods;window.nppOpMod=nppOpMod;window.nppOpLes=nppOpLes;window.nppBkMod=nppBkMod;window.nppPrevL=nppPrevL;window.nppNextL=nppNextL;
window.nppToast=nppToast;window.nppSelTr=nppSelTr;window.nppPrvTr=nppPrvTr;window.nppNxtTr=nppNxtTr;window.nppTogPlay=nppTogPlay;window.nppSeek=nppSeek;
window.nppCPr=nppCPr;window.nppCNx=nppCNx;window.nppSpd=nppSpd;

/* ===== HOMEWORK ===== */
var HW_DATA_KPK=[
  {mod:2,title:'Инструменты модификации звука',lessons:[
    {n:1,tasks:['Упражнение «е-и» — запись видео и отправка куратору','Упражнение «I don\'t want to fall in love» — запись видео и отправка куратору']},
    {n:2,tasks:['Отработай упражнение как показано в уроке, затем запиши видео под минусовку. Упражнение с минусовкой — объединение двух упражнений из урока']},
    {n:3,tasks:['Отработай упражнение как показано в уроке, затем запиши видео под минусовку']},
    {n:4,tasks:['Отработай упражнение под минусовку. Проследи за положением мягкого нёба, используй лайфхаки для быстрого нахождения правильного положения']}
  ]},
  {mod:3,title:'Вокальная база',lessons:[
    {n:1,tasks:['Упражнение «сирена»: возьми удобный низкий звучный тон, сформируй тонкое смыкание, сфокусируй работу на мышцах лица. Пой сирену так высоко, как комфортно']},
    {n:2,tasks:['Упражнение «тоны и полутоны» — запись видео и отправка куратору','Упражнение «нисходящий хроматизм» — запись видео и отправка куратору']},
    {n:3,tasks:['Продемонстрируй, как нашла свою примарную зону через приложение Voice Pitch Monitor (запись экрана или видео с десктопной версии)']},
    {n:4,tasks:['Выполни упражнение «Everything you say», использовав все виды атаки']},
    {n:5,tasks:['Отработай и запиши под минусовку: «Пакет из-под попкорна»','Отработай и запиши под минусовку: «На мели мы налима…»']},
    {n:6,tasks:['Отработай упражнения на акцентуацию долей (7 и 8) как показано в уроке, затем запиши видео под минусовку. Выделяй громкостью доли, изображённые на слайде или в рабочей тетради']}
  ]},
  {mod:4,title:'Вокальные приёмы',lessons:[
    {n:1,tasks:['Выполни упражнение под минусовку «Lost in desire»']},
    {n:3,tasks:['Выполни упражнения «I don\'t cry» и «I hope now»']},
    {n:4,tasks:['Выполни упражнение №3 (пульсация вибрато)']},
    {n:5,tasks:['Сдай прочтение стихотворения И. Бродского','Упражнения на одной и трёх нотах — «Эй»','Продвинутый уровень: упражнение «Take me up»']},
    {n:6,tasks:['Выполни упражнение под минусовку «Telling me»']},
    {n:7,tasks:['Выполни упражнение — слайды']},
    {n:8,tasks:['Выполни упражнение «Are you ready?»']},
    {n:9,tasks:['Упражнение «нисходящие трихорды»','Упражнение «обращения пентатоники»','Упражнение под минусовку (мелизмы)']}
  ]},
  {mod:7,title:'Развитие гармонического слуха',lessons:[
    {n:4,tasks:['Проработай и запиши каждую партию на видео, смонтируй все 3 голоса']},
    {n:5,tasks:['Проработай и запиши каждую партию на видео, смонтируй все 4 голоса']}
  ]},
  {mod:10,title:'Анатомия голоса',lessons:[
    {n:3,tasks:['Тестирование по материалам урока — 3 попытки, засчитывается максимальный балл']},
    {n:4,tasks:['Тестирование по материалам урока — 3 попытки, засчитывается максимальный балл']},
    {n:5,tasks:['Тест в Telegram-канале']},
    {n:6,tasks:['Итоговый экзаменационный тест']}
  ]},
  {mod:13,title:'Личный бренд',lessons:[
    {n:3,tasks:['Заполни таблицу «роли и образы в личном бренде». Выбери 1 главную роль (суть бизнеса) + 3–4 поддерживающих, раскрывающих твою уникальность']},
    {n:4,tasks:['Составь идеальный портрет клиента по таблице из урока. Можно два портрета, если развиваешь блог в разных нишах']},
    {n:7,tasks:['Продумай набросок сайта по блокам, пропиши механику (какая кнопка — куда ведёт)','По желанию: создай тестовый сайт на tilda.ru и пришли ссылку куратору','Всё в интернете должно иметь единый фирменный стиль']}
  ]},
  {mod:14,title:'Упаковка блога',lessons:[
    {n:1,tasks:['Продумай фирменный стиль: шрифты заголовков/подстрочника, цветовая гамма блога (2–3 цвета)','Оформи информацию в блоге согласно рекомендациям — всё ли отвечает запросу идеального клиента?','Оформи один пост согласно новому фирменному стилю']},
    {n:2,tasks:['Продумай лид-магнит: пропиши структуру, придумай вовлекающий заголовок','Логично выведи из лид-магнита в трипваер: расскажи, что это за продукт и в чём его ценность']}
  ]},
  {mod:0,title:'Дипломный проект',diploma:true,lessons:[{n:0,tasks:['Возьми любую из предложенных тем и выполни от и до. На защите: презентуй проект, расскажи о процессе, сложностях, ценности задумки и планах на развитие.','Тема 1: Создание полноценного лид-магнита в формате PDF','Тема 2: Создание продуктовой линейки (лид-магнит → трипваер → основной продукт) с подробным документом-описанием логики','Тема 3: Создание креатива + текст поста для соцсетей','Тема 4: Создание сайта','Тема 5: Разработка фирменного стиля для соцсетей']}]}
];
var HW_DATA_BASE=[
  {mod:2,title:'Инструменты модификации звука',lessons:[
    {n:1,tasks:['Упражнение «е-и» — запись видео и отправка куратору']},
    {n:2,tasks:['Отработай упражнение как показано в уроке, затем запиши видео под минусовку. Упражнение с минусовкой — объединение двух упражнений из урока']},
    {n:4,tasks:['Отработай упражнение под минусовку. Проследи за положением мягкого нёба, используй лайфхаки для быстрого нахождения правильного положения']}
  ]},
  {mod:3,title:'Вокальная база',lessons:[
    {n:1,tasks:['Упражнение «сирена»: возьми удобный низкий звучный тон, сформируй тонкое смыкание, сфокусируй работу на мышцах лица. Пой сирену так высоко, как комфортно']},
    {n:2,tasks:['Упражнение «тоны и полутоны» — запись видео и отправка куратору','Упражнение «нисходящий хроматизм» — запись видео и отправка куратору']},
    {n:4,tasks:['Выполни упражнение «Everything you say», использовав все виды атаки']}
  ]},
  {mod:4,title:'Вокальные приёмы',lessons:[
    {n:1,tasks:['Выполни упражнение под минусовку «Lost in desire»']},
    {n:3,tasks:['Выполни одно из двух упражнений на выбор: «I don\'t cry» или «I hope now»'],optional:true},
    {n:4,tasks:['Выполни упражнение №3 (пульсация вибрато)']},
    {n:5,tasks:['Упражнения на одной и трёх нотах — «Эй»']},
    {n:6,tasks:['Выполни упражнение под минусовку «Telling me»']},
    {n:7,tasks:['Выполни упражнение — слайды']},
    {n:9,tasks:['Упражнение под минусовку (мелизмы)']}
  ]},
  {mod:7,title:'Развитие гармонического слуха',lessons:[
    {n:2,tasks:['Сыграй аккорды (если есть навык) и пропой каждую партию по горизонтали — мелодию','Пропой последовательно вертикаль — аккорды (в любой комбинации)','Подыгрывание: поёшь одну партию, вторую играешь или поёшь под свой голос с диктофона. Пропой таким образом все партии партитуры']},
    {n:3,tasks:['Пропой каждую партию двухголосия отдельно, затем спой все комбинации: 1 голос и основная мелодия, партии усложнения с мелодией — итого 3 варианта','Пропой 1 и 2 голос в ленточной фактуре (по терциям)']}
  ]},
  {mod:10,title:'Анатомия голоса',lessons:[
    {n:3,tasks:['Тестирование по материалам урока — 3 попытки, засчитывается максимальный балл']},
    {n:4,tasks:['Тестирование по материалам урока — 3 попытки, засчитывается максимальный балл']},
    {n:5,tasks:['Тест в Telegram-канале']},
    {n:6,tasks:['Итоговый экзаменационный тест']}
  ]},
  {mod:13,title:'Личный бренд',lessons:[
    {n:3,tasks:['Заполни таблицу «роли и образы в личном бренде». Выбери 1 главную роль (суть бизнеса) + 3–4 поддерживающих, раскрывающих твою уникальность']},
    {n:4,tasks:['Составь идеальный портрет клиента по таблице из урока. Можно два портрета, если развиваешь блог в разных нишах']},
    {n:7,tasks:['Продумай набросок сайта по блокам, пропиши механику (какая кнопка — куда ведёт)','По желанию: создай тестовый сайт на tilda.ru и пришли ссылку куратору','Всё в интернете должно иметь единый фирменный стиль']}
  ]},
  {mod:14,title:'Упаковка блога',lessons:[
    {n:1,tasks:['Продумай фирменный стиль: шрифты заголовков/подстрочника, цветовая гамма блога (2–3 цвета)','Оформи информацию в блоге согласно рекомендациям — всё ли отвечает запросу идеального клиента?','Оформи один пост согласно новому фирменному стилю']},
    {n:2,tasks:['Продумай лид-магнит: пропиши структуру, придумай вовлекающий заголовок','Логично выведи из лид-магнита в трипваер: расскажи, что это за продукт и в чём его ценность']}
  ]},
  {mod:0,title:'Дипломный проект',diploma:true,lessons:[{n:0,tasks:['Возьми любую из предложенных тем и выполни от и до. На защите: презентуй проект, расскажи о процессе, сложностях, ценности задумки и планах на развитие.','Тема 1: Создание полноценного лид-магнита в формате PDF','Тема 2: Создание продуктовой линейки (лид-магнит → трипваер → основной продукт) с подробным документом-описанием логики','Тема 3: Создание креатива + текст поста для соцсетей','Тема 4: Создание сайта','Тема 5: Разработка фирменного стиля для соцсетей']}]}
];
var HW_SECTIONS=[
  {label:'Вокальные модули', mods:[2,3,4,7]},
  {label:'Теория и тесты',   mods:[10]},
  {label:'Бизнес и бренд',   mods:[13,14]},
  {label:'Дипломный проект', mods:[0]}
];
function nppHwModVisible(modData){if(modData.diploma)return cfg.mx>=15;return modData.mod<=cfg.mx;}
var _hwMode=(function(){try{return sessionStorage.getItem('npp_hw_mode')||'base';}catch(e){return 'base';}})();
function nppHwSetMode(mode){_hwMode=mode;try{sessionStorage.setItem('npp_hw_mode',mode);}catch(e){}nppBHomework();}
window.nppHwSetMode=nppHwSetMode;

function nppBHomework(){
  if(!cfg)return;
  var el=document.getElementById('HW_CONTENT');if(!el)return;
  var isKpk=_hwMode==='kpk';
  var HW_DATA=isKpk?HW_DATA_KPK:HW_DATA_BASE;
  var chk='<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#c879a8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
  var chkOpt='<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#a8a0c0" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
  var lkIco='<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#c4b0c0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>';
  var html='<div style="display:flex;align-items:center;gap:8px;margin-bottom:20px;padding:14px 16px;background:var(--bg2);border:1px solid var(--border);border-radius:16px;flex-wrap:wrap;">'
    +'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>'
    +'<span style="font-size:12px;color:var(--text2);font-weight:400;flex:1;min-width:160px;">Планирую получить удостоверение КПК</span>'
    +'<div style="display:flex;gap:6px;flex-shrink:0;">'
    +'<button onclick="nppHwSetMode(\'kpk\')" style="font-size:11px;font-weight:600;padding:6px 14px;border-radius:20px;border:1.5px solid '+(isKpk?'#9b7ed4':'rgba(180,160,220,.35)')+';background:'+(isKpk?'linear-gradient(135deg,#d4c4f0,#e4aad4)':'transparent')+';color:'+(isKpk?'#5a3aa0':'var(--muted)')+';cursor:pointer;font-family:Montserrat,sans-serif;">Да, иду на КПК</button>'
    +'<button onclick="nppHwSetMode(\'base\')" style="font-size:11px;font-weight:600;padding:6px 14px;border-radius:20px;border:1.5px solid '+(!isKpk?'#9b7ed4':'rgba(180,160,220,.35)')+';background:'+(!isKpk?'linear-gradient(135deg,#d4c4f0,#e4aad4)':'transparent')+';color:'+(!isKpk?'#5a3aa0':'var(--muted)')+';cursor:pointer;font-family:Montserrat,sans-serif;">Нет, только курс</button>'
    +'</div></div>';
  var tariffBanners={8:{label:'Старт',note:'Доступны задания модулей 1–8.',color:'linear-gradient(135deg,#f7c5d5,#e8b4d0)'},10:{label:'Профи',note:'Доступны задания модулей 1–10.',color:'linear-gradient(135deg,#c8dcd0,#b8c8e8)'},15:{label:'Максимум / VIP',note:'Все задания доступны — включая бизнес-модули и дипломный проект.',color:'linear-gradient(135deg,#d4c4f0,#e4aad4,#f5c08a)'}};
  var tb=tariffBanners[cfg.mx]||tariffBanners[8];
  html+='<div style="background:'+tb.color+';border-radius:16px;padding:14px 18px;margin-bottom:20px;display:flex;align-items:flex-start;gap:12px;">'
    +'<div style="width:34px;height:34px;border-radius:10px;background:rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center;flex-shrink:0;"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>'
    +'<div><div style="font-size:11px;font-weight:700;color:#fff;margin-bottom:3px;">Тариф '+tb.label+' · '+(isKpk?'режим КПК':'базовый режим')+'</div>'
    +'<div style="font-size:12px;color:rgba(255,255,255,.85);line-height:1.5;font-weight:300;">'+tb.note+'</div></div></div>';
  HW_SECTIONS.forEach(function(sec){
    var visibleData=sec.mods.map(function(modNum){for(var di=0;di<HW_DATA.length;di++){if(HW_DATA[di].mod===modNum)return HW_DATA[di];}return null;}).filter(function(m){return m&&nppHwModVisible(m);});
    if(visibleData.length===0)return;
    html+='<div style="display:flex;align-items:center;gap:10px;margin:24px 0 16px;"><span style="font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--muted);white-space:nowrap;">'+sec.label+'</span><div style="flex:1;height:1px;background:var(--border);"></div></div>';
    visibleData.forEach(function(modData){
      var isDiploma=!!modData.diploma,modNum=modData.mod,dateLocked=!isDiploma&&!nppIsModOpen(modNum);
      var g=MGR_G[modNum>0?modNum-1:14]||MGR_G[0];
      html+='<div style="margin-bottom:22px;">';
      html+='<div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">';
      if(isDiploma){html+='<div style="width:38px;height:38px;border-radius:12px;background:linear-gradient(135deg,#d4c4f0,#e4aad4,#f5c08a);display:flex;align-items:center;justify-content:center;flex-shrink:0;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg></div>';}
      else{html+='<div style="width:38px;height:38px;border-radius:12px;background:'+g+';display:flex;align-items:center;justify-content:center;flex-shrink:0;"><span style="font-family:\'Unbounded\',sans-serif;font-size:13px;font-weight:700;color:#fff;">'+modNum+'</span></div>';}
      html+='<div style="flex:1;"><div style="font-size:9px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;color:var(--muted);">'+(isDiploma?'Финальное задание':'Модуль '+modNum)+'</div><div style="font-size:13px;font-weight:600;color:var(--text);line-height:1.3;">'+modData.title+'</div></div>';
      if(dateLocked){html+='<div style="margin-left:auto;display:flex;align-items:center;gap:5px;font-size:9px;font-weight:600;color:#7a52c0;padding:4px 10px;border-radius:8px;background:rgba(184,152,208,.2);border:1px solid rgba(184,152,208,.3);white-space:nowrap;">'+lkIco+' с '+nppModDate(modNum)+'</div>';}
      html+='</div>';
      modData.lessons.forEach(function(lesson){
        var dimmed=dateLocked?'opacity:.45;':'',isOpt=!!lesson.optional;
        var bg=isDiploma?'background:rgba(212,196,240,.08);border:1px solid rgba(200,150,220,.25);':isOpt?'background:rgba(184,172,216,.07);border:1px dashed rgba(180,160,220,.35);':'background:var(--bg2);border:1px solid var(--border);';
        html+='<div style="'+bg+'border-radius:16px;padding:15px 17px;margin-bottom:8px;'+dimmed+'">';
        if(!isDiploma){var lesLabel=isOpt?'<div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;"><div style="font-size:9px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;background:var(--g-text);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">Урок '+lesson.n+'</div><span style="font-size:9px;font-weight:600;color:#7a52c0;background:rgba(184,152,208,.18);border:1px solid rgba(184,152,208,.3);border-radius:20px;padding:2px 8px;">на выбор</span></div>':'<div style="font-size:9px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;background:var(--g-text);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin-bottom:10px;">Урок '+lesson.n+'</div>';html+=lesLabel;}
        else{html+='<div style="font-size:9px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;color:var(--muted);margin-bottom:10px;">Задание</div>';}
        html+='<div style="display:flex;flex-direction:column;gap:8px;">';
        lesson.tasks.forEach(function(task){var ico=isOpt?chkOpt:chk;html+='<div style="display:flex;align-items:flex-start;gap:10px;"><div style="width:20px;height:20px;border-radius:6px;background:'+(isOpt?'rgba(180,160,220,.1)':'rgba(200,140,180,.12)')+';border:1px solid '+(isOpt?'rgba(180,160,220,.28)':'rgba(200,140,180,.28)')+';display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px;">'+ico+'</div><span style="font-size:12px;color:var(--text2);line-height:1.6;font-weight:300;">'+task+'</span></div>';});
        html+='</div>';
        if(isDiploma){var topics=['PDF лид-магнит','Продуктовая линейка','Креатив + пост','Создание сайта','Фирменный стиль'];html+='<div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:6px;">';topics.forEach(function(t){html+='<span style="font-size:11px;font-weight:500;color:#7a52c0;background:rgba(184,152,208,.18);border:1px solid rgba(184,152,208,.3);border-radius:20px;padding:4px 12px;">'+t+'</span>';});html+='</div>';}
        html+='</div>';
      });
      html+='</div>';
    });
  });
  el.innerHTML=html;
}
window.nppBHomework=nppBHomework;
