/* Unite: four screens coded from the mockups, 390 × 844 like the real phone */
const UN = {
 en: {tabsOut: ['Tasks', 'Mood', 'Goals', 'Budget'], tasks: 'Tasks', search: 'Search', seg: ['Shared', 'Mine', 'Partner’s'], today: 'Today', tomorrow: 'Tomorrow', next: 'Next week',
  nav: ['Home', 'Tasks', 'Moments', 'Profile'], task: 'Task', forL: 'For', both: 'Both of us', me: 'Me', lena: 'Lena', subs: 'Subtasks', noSubs: 'No subtasks yet', comments: 'Comments', reply: 'Reply…',
  history: 'History', h1: 'Created by you · June 8', h2: 'Lena added a subtask · June 9', add: 'New task', addPh: 'What needs doing?', addBtn: 'Add task', cancel: 'Cancel', newT: 'Plan a picnic',
  emptyT: 'Nothing planned', emptyI: 'together', emptyS: 'Add your first shared task: even “pick a movie” counts.', planTog: 'Plan together',
  howA: 'How are you ', howB: 'feeling', moods: ['Happy', 'Loved', 'Calm', 'Grateful', 'Tired', 'Upset'], because: 'Because of…', reasons: ['Work', 'Stress', 'Sleep', 'Health', 'Us', 'Other'],
  know: 'I want you to know…', knowV: 'Big deadline shipped today', share: 'Share with Lena', shared: 'Lena will see it tonight',
  goalsA: 'Our ', goalsB: 'goals', gf: ['All', 'Finance', 'Home', 'Health', 'Fun'], budA: 'Our ', budB: 'budget', month: 'June, together', bal: 'shared balance', part: 'Participation this month', cats: 'Categories'},
 ru: {tabsOut: ['Задачи', 'Настроение', 'Цели', 'Бюджет'], tasks: 'Задачи', search: 'Поиск', seg: ['Общие', 'Мои', 'Партнёра'], today: 'Сегодня', tomorrow: 'Завтра', next: 'На следующей неделе',
  nav: ['Главная', 'Задачи', 'Моменты', 'Профиль'], task: 'Задача', forL: 'Для кого', both: 'Для нас', me: 'Мне', lena: 'Лене', subs: 'Подзадачи', noSubs: 'Подзадач пока нет', comments: 'Комментарии', reply: 'Ответить…',
  history: 'История', h1: 'Создала ты · 8 июня', h2: 'Лена добавила подзадачу · 9 июня', add: 'Новая задача', addPh: 'Что нужно сделать?', addBtn: 'Добавить', cancel: 'Отмена', newT: 'Собрать пикник',
  emptyT: 'Пока ничего', emptyI: 'вместе', emptyS: 'Добавьте первую общую задачу: даже «выбрать фильм» считается.', planTog: 'Планируйте вместе',
  howA: 'Как ты себя ', howB: 'чувствуешь', moods: ['Радостно', 'Любимо', 'Спокойно', 'Благодарно', 'Устало', 'Грустно'], because: 'Потому что…', reasons: ['Работа', 'Стресс', 'Сон', 'Здоровье', 'Мы', 'Другое'],
  know: 'Хочу, чтобы ты знал…', knowV: 'Сдала большой дедлайн', share: 'Поделиться с Леной', shared: 'Лена увидит вечером',
  goalsA: 'Наши ', goalsB: 'цели', gf: ['Все', 'Финансы', 'Дом', 'Здоровье', 'Отдых'], budA: 'Наш ', budB: 'бюджет', month: 'Июнь, вместе', bal: 'общий баланс', part: 'Участие в этом месяце', cats: 'Категории'}
};
const UN_TASKS = () => [
 {id: 1, t: {en: ['Buy groceries for ', 'dinner'], ru: ['Купить продукты к ', 'ужину']}, time: '18:00', tag: ['pin', {en: 'Near store', ru: 'У магазина'}, 'b'], who: 'AL', day: 0, done: false, bar: '#3E63DD',
  subs: [[{en: 'Vegetables for salad', ru: 'Овощи для салата'}, true], [{en: 'Salmon fillet', ru: 'Филе лосося'}, false], [{en: 'Something sweet for Lena', ru: 'Что-нибудь сладкое для Лены'}, false]]},
 {id: 2, t: {en: ['Book flight tickets', ''], ru: ['Купить билеты на самолёт', '']}, time: {en: 'Anytime', ru: 'Когда удобно'}, tag: ['goal', {en: 'Trip to Japan', ru: 'Поездка в Японию'}, 'y'], who: 'AL', day: 0, done: false, bar: '#3E63DD'},
 {id: 3, t: {en: ['Call the landlord', ''], ru: ['Позвонить арендодателю', '']}, time: '12:30', who: 'A', day: 0, done: true, bar: '#E5484D'},
 {id: 4, t: {en: ['Water the plants', ''], ru: ['Полить цветы', '']}, time: '09:00', red: 1, tag: ['rep', {en: 'Weekly', ru: 'Каждую неделю'}, 'g'], who: 'L', day: 1, done: false, bar: '#D6409F'},
 {id: 5, t: {en: ['Pick a gift for Mia’s party', ''], ru: ['Выбрать подарок Мие', '']}, time: {en: 'Evening', ru: 'Вечером'}, who: 'AL', day: 1, done: false, bar: '#3E63DD'},
 {id: 6, t: {en: ['Choose paint for the bedroom', ''], ru: ['Выбрать краску для спальни', '']}, time: {en: 'Saturday', ru: 'В субботу'}, who: 'L', day: 2, done: false, bar: '#D6409F'}];
const UN_GOALS = [['globe', {en: 'Trip to Japan', ru: 'Поездка в Японию'}, [4], {en: 'Fun · due Oct 2026', ru: 'Отдых · до октября 2026'}, 62, '#E8F0FE', '#3E63DD'],
 ['home', {en: 'Saving for a new home', ru: 'Копим на новый дом'}, [1, 2], {en: 'Finance · due 2027', ru: 'Финансы · до 2027'}, 31, '#E6F6EE', '#2F9E6A'],
 ['heart', {en: 'Wedding', ru: 'Свадьба'}, [], {en: 'Relationship · due Sep 2027', ru: 'Отношения · до сентября 2027'}, 12, '#FDECEF', '#E5484D'],
 ['pulse', {en: 'Run a half-marathon', ru: 'Пробежать полумарафон'}, [3], {en: 'Health · due May 2027', ru: 'Здоровье · до мая 2027'}, 45, '#FFF6E0', '#D9A300'],
 ['spark', {en: 'Date night fund', ru: 'Фонд свиданий'}, [1, 4], {en: 'Fun · due monthly', ru: 'Отдых · каждый месяц'}, 80, '#F1ECFD', '#7C5CE0']];
const UN_CATS = [['cart', {en: 'Groceries', ru: 'Продукты'}, {en: 'Mostly weekly', ru: 'В основном раз в неделю'}, '$ 640', '#E6F6EE', '#2F9E6A'],
 ['home', {en: 'Home & rent', ru: 'Дом и аренда'}, {en: 'split 50/50', ru: 'пополам'}, '$ 980', '#E8F0FE', '#3E63DD'],
 ['heart', {en: 'Dates & fun', ru: 'Свидания'}, {en: 'worth it', ru: 'оно того стоит'}, '$ 310', '#FDECEF', '#E5484D'],
 ['bag', {en: 'Travel fund', ru: 'На поездки'}, {en: 'auto-saving', ru: 'копится само'}, '$ 190', '#FFF6E0', '#D9A300']];
const UNI = {
 pin: '<path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>', goal: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
 rep: '<path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>', cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', back: '<path d="M15 18l-6-6 6-6"/>', more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>', plus: '<path d="M12 5v14M5 12h14"/>',
 home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>', check: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 12l2.5 2.5 4.5-5"/>', img: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>', heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', pulse: '<path d="M3 12h4l2-5 4 10 2-5h6"/>', spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
 cart: '<path d="M3 4h2l2.4 11h11L21 7H6.2"/><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/>', bag: '<rect x="4" y="7" width="16" height="13" rx="3"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>', up: '<path d="M12 19V5M6 11l6-6 6 6"/>', down: '<path d="M12 5v14M6 13l6 6 6-6"/>', arr: '<path d="M5 12h14M13 6l6 6-6 6"/>'
};
const uic = (k, sw) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${UNI[k]}</svg>`;
const UNF = [['#FFE6B8', '#F7B267', '#F28C4C'], ['#FFD9E3', '#F4A3B8', '#E9789A'], ['#E3E5FF', '#BFC3F6', '#9EA4EE'], ['#D9F5E3', '#A6E1BC', '#7DCB9C'], ['#DCEBFF', '#AFCBF5', '#86AEEB'], ['#FFD6D2', '#F59A93', '#EC6E66']];
const unFace = (i, big) => { const [a, b, c] = UNF[i]; return `<span class="un-fc${big ? ' big' : ''}" style="--a:${a};--b:${b};--c:${c}"><i></i><i></i><em></em></span>`; };
function unite(el){
  const L = UN[lang], T2 = o => o && typeof o === 'object' ? o[lang] : o;
  const st = {scr: 0, seg: 0, tasks: UN_TASKS(), open: null, sheet: false, draft: '', who: 'AL', mood: 0, why: [0], sent: false, gf: 0, flash: ''};
  const host = $('.pt-host', el), ph = el;
  const av = w => `<span class="un-av">${w.split('').map(c => `<b class="${c === 'A' ? 'a' : 'l'}">${c === 'A' ? (lang === 'ru' ? 'А' : 'A') : (lang === 'ru' ? 'Л' : 'L')}</b>`).join('')}</span>`;
  const tagH = tg => tg ? `<span class="un-tg ${tg[2]}">${uic(tg[0], 2)}${esc(T2(tg[1]))}</span>` : '';
  const title = t => { const [a, b] = t[lang]; return `${esc(a)}${b ? `<i>${esc(b)}</i>` : ''}`; };
  const row = x => `<div class="un-row${x.done ? ' done' : ''}${x.fresh ? ' fresh' : ''}" style="--bar:${x.bar}"><button type="button" class="un-cb" data-u="tog" data-id="${x.id}" aria-label="${x.done ? 'Undo' : 'Done'}">${x.done ? uic('check', 2.4) : ''}</button>
    <button type="button" class="un-rt" data-u="open" data-id="${x.id}"><b>${esc(T2(x.t)[0] + T2(x.t)[1])}</b><span><em${x.red ? ' class="r"' : ''}>${esc(T2(x.time))}</em>${tagH(x.tag)}</span></button>${av(x.who)}</div>`;
  const statusBar = dk => `<div class="un-sb${dk ? ' dk' : ''}"><b>9:41</b><span><i></i><i></i><i></i></span></div>`;
  const tasksScr = () => {
    const list = st.tasks.filter(x => st.seg === 0 || (st.seg === 1 ? x.who.includes('A') : x.who.includes('L')));
    const days = [L.today, L.tomorrow, L.next].map((d, i) => [d, list.filter(x => x.day === i)]).filter(d => d[1].length);
    return `${statusBar()}<div class="un-hd"><h2 class="un-h1">${L.tasks}</h2><span class="un-ib">${uic('cal')}</span></div>
     <div class="un-srch">${uic('search')}<span>${L.search}</span></div>
     <div class="un-seg">${L.seg.map((s, i) => `<button type="button" data-u="seg" data-i="${i}"${st.seg === i ? ' class="on"' : ''}>${s}</button>`).join('')}</div>
     <div class="un-scroll">${days.map(([d, xs]) => `<div class="un-day">${d}</div>${xs.map(row).join('')}`).join('')}</div>
     <nav class="un-nav"><span>${uic('home')}${L.nav[0]}</span><span class="on">${uic('check')}${L.nav[1]}</span><button type="button" class="un-fab" data-u="add" aria-label="${L.add}">${uic('plus', 2.4)}</button><span>${uic('img')}${L.nav[2]}</span><span>${uic('user')}${L.nav[3]}</span></nav>
     ${st.sheet ? `<div class="un-scrim" data-u="close"></div><div class="un-sheet"><i class="un-hdl"></i><b class="un-sh">${L.add}</b>
       <label class="un-in"><input type="text" data-u="draft" placeholder="${esc(L.addPh)}" value="${esc(st.draft)}"></label>
       <div class="un-chips">${[['AL', L.both], ['A', L.me], ['L', L.lena]].map(([k, l]) => `<button type="button" data-u="who" data-k="${k}"${st.who === k ? ' class="on"' : ''}>${k === 'AL' ? av('AL') : ''}${l}</button>`).join('')}</div>
       <div class="un-act"><button type="button" class="un-btn g" data-u="close">${L.cancel}</button><button type="button" class="un-btn" data-u="save">${L.addBtn}</button></div></div>` : ''}`;
  };
  const detailScr = () => {
    const x = st.tasks.find(y => y.id === st.open), subs = x.subs || [];
    const done = subs.filter(s => s[1]).length;
    return `${statusBar()}<div class="un-top"><button type="button" class="un-ib" data-u="back" aria-label="Back">${uic('back', 2)}</button><b>${L.task}</b><span class="un-ib">${uic('more', 2.4)}</span></div>
     <div class="un-scroll un-det">
      <div class="un-dt"><button type="button" class="un-cb${x.done ? ' on' : ''}" data-u="tog" data-id="${x.id}" aria-label="Done">${x.done ? uic('check', 2.4) : ''}</button><h3>${title(x.t)}</h3></div>
      <div class="un-tags"><span class="un-tg">${uic('cal', 2)}${lang === 'ru' ? 'Сегодня' : 'Today'}, ${esc(T2(x.time))}</span>${x.tag ? tagH(x.tag) : ''}</div>
      <div class="un-lb">${L.forL}</div>
      <div class="un-chips">${[['AL', L.both], ['A', L.me], ['L', L.lena]].map(([k, l]) => `<button type="button" data-u="for" data-k="${k}"${x.who === k ? ' class="on"' : ''}>${k === 'AL' ? av('AL') : ''}${l}</button>`).join('')}</div>
      <h4 class="un-h4">${L.subs}${subs.length ? ` · ${done}/${subs.length}` : ''}</h4>
      ${subs.length ? subs.map((s, i) => `<button type="button" class="un-sub${s[1] ? ' done' : ''}" data-u="sub" data-i="${i}"><span class="un-cb">${s[1] ? uic('check', 2.4) : ''}</span>${esc(T2(s[0]))}</button>`).join('') : `<p class="un-mut">${L.noSubs}</p>`}
      <h4 class="un-h4">${L.comments}</h4>
      <div class="un-cm"><span class="un-av"><b class="l">${lang === 'ru' ? 'Л' : 'L'}</b></span><div><small>${lang === 'ru' ? 'Лена' : 'Lena'} · 14:02</small>${lang === 'ru' ? 'Возьми хорошие помидоры в этот раз' : 'Get the good tomatoes this time'}</div></div>
      <div class="un-rp">${L.reply}</div>
      <div class="un-hist"><small>${L.history}</small>${L.h1}<br>${L.h2}</div></div>`;
  };
  const moodScr = () => `${statusBar()}<div class="un-top"><span class="un-ib">${uic('back', 2)}</span></div>
    <h2 class="un-h1 un-q">${L.howA}<i>${L.howB}</i>?</h2>
    <div class="un-big">${unFace(st.mood, 1)}<b>${L.moods[st.mood]}</b></div>
    <div class="un-faces">${L.moods.map((m, i) => `<button type="button" data-u="mood" data-i="${i}" aria-label="${esc(m)}"${st.mood === i ? ' class="on"' : ''}>${unFace(i)}</button>`).join('')}</div>
    <div class="un-lb">${L.because}</div>
    <div class="un-chips">${L.reasons.map((r, i) => `<button type="button" data-u="why" data-i="${i}"${st.why.includes(i) ? ' class="on dk"' : ''}>${r}</button>`).join('')}</div>
    <div class="un-know"><small>${L.know}</small>${L.knowV}</div>
    <button type="button" class="un-cta${st.sent ? ' sent' : ''}" data-u="send">${st.sent ? uic('check', 2.2) + L.shared : L.share}</button>`;
  const goalsScr = () => { const gs = UN_GOALS.filter(g => !st.gf || g[2].includes(st.gf));
    return `${statusBar()}<div class="un-top"><span class="un-ib">${uic('back', 2)}</span><b class="un-st">${L.goalsA}<i>${L.goalsB}</i></b><span class="un-ib">${uic('plus', 2)}</span></div>
     <div class="un-chips un-gf">${L.gf.map((g, i) => `<button type="button" data-u="gf" data-i="${i}"${st.gf === i ? ' class="on dk"' : ''}>${g}</button>`).join('')}</div>
     <div class="un-scroll">${gs.map(([ic, n, , m, p, bg, fg]) => `<div class="un-goal"><span class="un-gi" style="background:${bg};color:${fg}">${uic(ic)}</span><div><b>${esc(T2(n))}</b><small>${esc(T2(m))}</small></div>${av('AL')}<div class="un-pb"><i style="--p:${p}%"></i></div><em>${p}%</em></div>`).join('')}</div>`; };
  const budgetScr = () => `${statusBar()}<div class="un-top"><span class="un-ib">${uic('back', 2)}</span><b class="un-st">${L.budA}<i>${L.budB}</i></b><span class="un-ib">${uic('plus', 2)}</span></div>
    <div class="un-scroll"><div class="un-bal"><span>${L.month}</span><b>$ 4,280</b><small>${L.bal}</small><div><em>${uic('up', 2)}+ $ 6,400</em><em class="r">${uic('down', 2)}− $ 2,120</em></div></div>
    <div class="un-part"><small>${L.part}</small><div>${av('AL')}<div class="un-pb"><i style="--p:75%"></i></div><b>60 / 40</b></div></div>
    <h4 class="un-h4 un-sr">${L.cats}</h4>
    ${UN_CATS.map(([ic, n, s2, v, bg, fg]) => `<div class="un-cat"><span class="un-gi" style="background:${bg};color:${fg}">${uic(ic)}</span><div><b>${esc(T2(n))}</b><small>${esc(T2(s2))}</small></div><em>${v}</em></div>`).join('')}</div>`;
  const draw = (anim) => {
    const scr = st.open ? detailScr() : [tasksScr, moodScr, goalsScr, budgetScr][st.scr]();
    host.innerHTML = `<div class="un${anim ? ' in' : ''}">${scr}</div>`;
    $$('.un-out button', ph.parentNode).forEach((b, i) => b.setAttribute('aria-pressed', String(i === st.scr)));
  };
  ph.parentNode.querySelector('.un-out').addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return; st.scr = +b.dataset.i; st.open = null; st.sheet = false; draw(1); });
  host.addEventListener('input', e => { if(e.target.dataset.u === 'draft') st.draft = e.target.value; });
  host.addEventListener('keydown', e => { if(e.key === 'Enter' && e.target.dataset.u === 'draft') host.querySelector('[data-u="save"]').click(); });
  host.addEventListener('click', e => {
    const b = e.target.closest('[data-u]'); if(!b) return; const u = b.dataset.u, id = +b.dataset.id, i = +b.dataset.i;
    const x = st.tasks.find(y => y.id === id);
    if(u === 'tog'){ x.done = !x.done; draw(); return; }
    if(u === 'open'){ st.open = id; draw(1); return; }
    if(u === 'back'){ st.open = null; draw(1); return; }
    if(u === 'seg'){ st.seg = i; draw(); return; }
    if(u === 'add'){ st.sheet = true; st.draft = ''; draw(); const inp = host.querySelector('input'); if(inp && matchMedia('(hover:hover)').matches) inp.focus(); return; }
    if(u === 'close'){ st.sheet = false; draw(); return; }
    if(u === 'who'){ st.who = b.dataset.k; draw(); return; }
    if(u === 'save'){ const v = st.draft.trim() || L.newT; st.tasks.forEach(y => y.fresh = false); st.tasks.unshift({id: Date.now(), t: {en: [v, ''], ru: [v, '']}, time: lang === 'ru' ? 'Сегодня' : 'Today', who: st.who, day: 0, done: false, bar: st.who === 'L' ? '#D6409F' : '#3E63DD', fresh: true}); st.sheet = false; st.seg = 0; draw(); return; }
    if(u === 'for'){ const t = st.tasks.find(y => y.id === st.open); t.who = b.dataset.k; draw(); return; }
    if(u === 'sub'){ const t = st.tasks.find(y => y.id === st.open); t.subs[i][1] = !t.subs[i][1]; draw(); return; }
    if(u === 'mood'){ st.mood = i; st.sent = false; draw(); return; }
    if(u === 'why'){ st.why = st.why.includes(i) ? st.why.filter(k => k !== i) : st.why.concat(i); st.sent = false; draw(); return; }
    if(u === 'send'){ st.sent = true; draw(); return; }
    if(u === 'gf'){ st.gf = i; draw(); return; }
  });
  draw(1); wtFit(el.parentNode); if(window.ResizeObserver) new ResizeObserver(() => el.isConnected && wtFit(el.parentNode)).observe(el);
  el.classList.add('on');
}
