/* hero ribbon: pieces of real interfaces from the cases, coded so they stay sharp and move */
const DOTS = {'0':'01110100011001110101110011000101110','1':'00100011000010000100001000010001110','2':'01110100010000100010001000100011111','3':'11110000010000101110000010000111110','4':'00010001100101010010111110001000010','5':'11111100001111000001000011000101110','6':'00110010001000011110100011000101110','7':'11111000010001000100010000100001000','8':'01110100011000101110100011000101110','9':'01110100011000101111000010001001100'};
const dotNum = str => { let x = 0, c = ''; for(const ch of str){ if(ch === '.'){ c += `<circle cx="${x + .5}" cy="6.5" r=".42"/>`; x += 1.6; continue; } const m = DOTS[ch]; for(let i = 0; i < 35; i++) if(m[i] === '1') c += `<circle cx="${x + i % 5 + .5}" cy="${Math.floor(i / 5) + .5}" r=".42"/>`; x += 6.2; } return `<svg viewBox="0 0 ${x - 1.2} 7">${c}</svg>`; };
const L2 = (ru, en) => lang === 'ru' ? ru : en;
const CT = () => [
 ['makefolk', 'Makefolk', L2('план дня', 'today'), 'c-mt', `<div class="zcd"><div class="zh"><b>${L2('Сегодня', 'Today')}</b><i>6</i></div>
  <div class="zup"><div class="zr"><span>${L2('ДАЛЬШЕ', 'UP NEXT')}</span><span>Pulse fitness club app</span></div><b>${L2('Онбординг: 3 экрана', 'Onboarding: 3 screens')}</b>
  <div class="zbt"><span class="zs">▶ ${L2('Начать', 'Start')}</span><span>✓ ${L2('Готово', 'Done')}</span><span class="zl">${L2('Позже', 'Later')} →</span></div></div>
  <div class="zrw zok"><i class="zcb"></i><div><b>${L2('Правки после созвона', 'Fixes after the call')}</b><small><em>${L2('Просрочено на 1 день', 'Overdue by 1 day')}</em> · Bean coffee shop app</small></div><span class="zpl">▶</span></div>
  <div class="zrw"><i class="zcb"></i><div><b>${L2('Созвон с Игорем: экран заказа', 'Call with Igor: the order screen')}</b><small>${L2('Сегодня, 15:00', 'Today, 15:00')} · Bean coffee shop app</small></div><span class="zpl">▶</span></div></div>`],
 ['watchtogether', 'WatchTogether', L2('просмотр вместе', 'watching in sync'), 'c-ws', `<div class="zpc"><div class="zr1"><span class="zav za1">${L2('МС', 'MS')}</span><span class="zav za2">${L2('АК', 'AK')}</span><span class="zsy">${L2('Синхронно', 'In sync')}</span><span class="zpz"></span></div>
  <div class="ztk"><i></i></div><div class="ztm"><span>1:24:32</span><span>2:46:00</span></div></div>
  <div class="zrj">${['😂', '😱', '✨', '😢', '🔥'].map(e => `<span>${e}</span>`).join('')}<b>${L2('Текст', 'Say')}</b></div>
  <div class="zrx"><div class="zrc"><span class="zav za1">${L2('МС', 'MS')}</span><div><small>${L2('Маша', 'Masha')} · 1:23:15</small>${L2('Вот это поворот!', 'That was unexpected!')}</div><span class="zem">😱</span></div>
  <div class="zrc"><span class="zav za2">${L2('АК', 'AK')}</span><div><small>${L2('Алёша', 'Alyosha')} · 1:31:40</small>${L2('Какая операторская работа', 'The cinematography!')}</div><span class="zem">✨</span></div></div>`],
 ['klaris', 'Klaris', L2('аналитика смены', 'shift analytics'), 'c-kb', `<div class="zcd"><div class="zh"><b>${L2('Закрыто задач за день', 'Tasks closed per day')}</b><span class="zch">${L2('7 дней', '7 days')}</span></div>
  <div class="zbs">${[46, 70, 38, 58, 96, 24, 34].map((h, i) => `<i${i === 4 ? ' class="zon"' : ''} style="height:${h}%;animation-delay:${i * 60}ms"></i>`).join('')}</div>
  <div class="zds">${(lang === 'ru' ? ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']).map(d => `<span>${d}</span>`).join('')}</div></div>`],
 ['unite', 'Unite', L2('настроение дня', 'daily mood'), 'c-um', `<div class="zq zsr">${L2('Как ты себя <i>чувствуешь?</i>', 'How are you <i>feeling?</i>')}</div>
  <div class="zfc"><span></span><span></span><span></span><b></b><b></b><em></em></div>
  <div class="zlb"><span>${L2('Радостно', 'Happy')}</span><span>${L2('Спокойно', 'Calm')}</span><span>${L2('Устало', 'Tired')}</span></div>
  <div class="zps"><i></i><i></i><i></i><i></i><i></i><i></i></div>`],
 ['aura', 'Aura AI', L2('поиск по инструментам', 'search across tools'), 'c-as', `<div class="zpn"><div class="zsb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span class="zty">What did the team decide about onboarding?</span><span class="zcr"></span><span class="zkb">⌘K</span></div>
  <div class="ztb"><span>All</span><span>Messages</span><span>Docs</span><span>Projects</span></div>
  <div class="zrs"><div class="zr"><i>#</i><div>What did the team decide about onboarding?<small> · # product</small></div><em>Slack</em></div>
  <div class="zr"><i>F</i><div>Show me the latest Figma designs<small> · Mobile App</small></div><em>Figma</em></div>
  <div class="zr"><i>L</i><div>What’s the status of the auth refactor?<small> · ENG-128</small></div><em>Linear</em></div></div></div>`],
 ['racemo', 'Racemo', L2('замер сахара', 'sugar sample'), 'c-rs', `<div class="zcd"><div class="zh">${L2('Замер', 'Sample')}<span>${L2('Сорра, 14 сентября', 'Sorra, 14 September')}</span></div>
  <div class="zdg">${dotNum('21.3')}</div><div class="zun">${L2('°Brix по рефрактометру', '°Brix on the refractometer')}</div>
  <div class="zrl"><div class="ztr2"></div><b></b></div><div class="zbt">${L2('Записать точку 1', 'Record point 1')}</div></div>`],
 ['trainers', L2('Тренажёры', 'Brain Trainers'), L2('прогресс ученика', 'student progress'), 'c-ts', `<div class="zcd"><div class="zsk"><i></i><span>${L2('Память', 'Memory')}</span><em>75%</em></div>
  <div class="zcs2"><span class="zch">${L2('Память', 'Memory')}</span><span class="zch">${L2('Внимание', 'Attention')}</span><span class="zch">${L2('Мышление', 'Thinking')}</span><span class="zch">✓ ${L2('Верно', 'Correct')}</span></div>
  <div class="zst"><div><small>${L2('Занятий на неделе', 'Sessions this week')}</small><b>${L2('3 из 5', '3 of 5')}</b><small>${L2('цель — 5 занятий', 'goal: 5 sessions')}</small></div><div class="zbr"><i style="height:60%"></i><i style="height:100%;animation-delay:80ms"></i><i style="height:78%;animation-delay:160ms"></i><i class="zo"></i><i class="zo"></i></div></div></div>`],
 ['watchtogether', 'WatchTogether', L2('выбор по настроению', 'pick by mood'), 'c-wm', `<span class="zdot"></span><div class="zwh"><div class="zws zsr">${(lang === 'ru' ? ['Смешно', 'Душевно', 'Уютно', 'Остро', 'Жутко'] : ['Funny', 'Emotional', 'Cozy', 'Intense', 'Scary']).map(w => `<span>${w}</span>`).join('')}</div></div><div class="zar"><i></i><i></i></div>`],
 ['makefolk', 'Makefolk', L2('финансы', 'finances'), 'c-mf', `<div class="zcd"><div class="zh"><b>${L2('Финансы', 'Finances')}</b><span class="zch">${L2('Все', 'All')} ↗</span></div>
  <div class="zlm"><small>${L2('Получено за месяц', 'Received this month')}</small><b>$1,362</b><div class="zbar"><i></i></div><small style="margin-top:.35em">${L2('68% от цели', '68% of goal')}</small></div>
  <div class="ztwo"><div><small>${L2('Ожидается', 'Awaiting')}</small>$1,008</div><div><small>${L2('Просрочено', 'Overdue')}</small>${L2('1 платёж', '1 payment')}</div></div></div>`],
 ['klaris', 'Klaris', L2('оборудование по зонам', 'assets by zone'), 'c-kd', `<div class="zcd"><div class="zh"><b>${L2('Оборудование', 'Assets by zone')}</b><span class="zch">${L2('214 ед.', '214 units')}</span></div>
  <div class="zdn"><svg viewBox="0 0 40 40">${[['#36B2CF', 42, 0], ['#B6DD4B', 31, -45], ['#97D6E6', 19, -79]].map(([c, d, o]) => `<circle cx="20" cy="20" r="16" pathLength="100" stroke="${c}" style="--d:${d};stroke-dashoffset:${o}"/>`).join('')}</svg><div><b>214</b><small>${L2('единиц', 'units')}</small></div></div>
  <div class="zlg"><span style="--c:#36B2CF">A/B 96</span><span style="--c:#B6DD4B">C 72</span><span style="--c:#97D6E6">D 46</span></div></div>`],
];
const ctStrip = hide => CT().map(([id, name, what, cls, inner]) => `<div class="ctw"${hide ? ' aria-hidden="true"' : ''}><a class="ct ${cls}"${LOCK ? '' : ` href="#${id}"`} tabindex="-1" aria-label="${esc(name + ': ' + what)}">${inner}</a><span class="ctl"><b>${esc(name)}</b>${esc(what)}</span></div>`).join('');
