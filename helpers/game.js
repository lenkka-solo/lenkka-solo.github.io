/* Brain Trainers: the Shape Memory exercise, playable. Three steps from the mockups: look, find, check. */
const GSH = {
 circle: '<circle cx="24" cy="24" r="15" fill="#1F6BFF"/>', star: '<path d="M24 8l4.9 10 11 1.6-8 7.8 1.9 11L24 33.2 14.2 38.4l1.9-11-8-7.8 11-1.6z" fill="#9DBBFF"/>',
 square: '<rect x="10" y="10" width="28" height="28" rx="6" fill="#0E1A3A"/>', tri: '<path d="M24 10l15 26H9z" fill="#3F7BFF" stroke="#3F7BFF" stroke-width="3" stroke-linejoin="round"/>',
 ring: '<circle cx="24" cy="24" r="12" fill="none" stroke="#A9C4FF" stroke-width="7"/>', hex: '<path d="M24 8l14 8v16l-14 8-14-8V16z" fill="#1F6BFF"/>',
 plus: '<path d="M19 9h10v10h10v10H29v10H19V29H9V19h10z" fill="#3F7BFF"/>', diamond: '<rect x="12" y="12" width="24" height="24" rx="4" fill="#0E1A3A" transform="rotate(45 24 24)"/>',
 pill: '<rect x="8" y="17" width="32" height="14" rx="7" fill="#1F6BFF"/>', penta: '<path d="M24 9l15 11-6 18H15L9 20z" fill="#3F7BFF" stroke="#3F7BFF" stroke-width="2" stroke-linejoin="round"/>',
 half: '<path d="M9 31a15 15 0 0 1 30 0z" fill="#A9C4FF"/>', oval: '<ellipse cx="24" cy="24" rx="10" ry="14" fill="#0E1A3A"/>'};
const GNAME = {ru: {circle: 'Круг', star: 'Звезда', square: 'Квадрат', tri: 'Треугольник', ring: 'Кольцо', hex: 'Шестиугольник', plus: 'Крест', diamond: 'Ромб', pill: 'Капсула', penta: 'Пятиугольник', half: 'Полукруг', oval: 'Овал'},
 en: {circle: 'Circle', star: 'Star', square: 'Square', tri: 'Triangle', ring: 'Ring', hex: 'Hexagon', plus: 'Cross', diamond: 'Diamond', pill: 'Pill', penta: 'Pentagon', half: 'Half circle', oval: 'Oval'}};
const gsv = k => `<svg viewBox="0 0 48 48" aria-hidden="true">${GSH[k]}</svg>`;
function trainerGame(el){
  const L = lang === 'ru' ? {t: 'Запомни фигуры', sub: 'Диагностика · тест 1 из 8', s1: 'Запомни эти фигуры', s1h: 'Шаг 1 из 2 · смотри и запоминай', s2: 'Найди три фигуры, которые ты запомнил', s2h: 'Нажимай на фигуры, порядок не важен. Выбор можно менять.',
    picked: n => `Выбрано ${n} из 3`, more: n => n ? `Выбери ещё ${n === 1 ? 'одну' : n === 2 ? 'две' : 'три'}` : 'Можно проверять', done: 'Готово', r: 'Разбор ответа', ok: 'Совпало', miss: 'Пропущено', extra: 'Лишняя', again: 'Сыграть ещё раз', score: (a) => `${a} из 3`, start: 'Начать', intro: 'Три фигуры появятся на 5 секунд. Потом найди их среди двенадцати.'}
    : {t: 'Shape Memory', sub: 'Assessment · test 1 of 8', s1: 'Remember these shapes', s1h: 'Step 1 of 2 · look and remember', s2: 'Find the three shapes you remember', s2h: 'Tap the shapes in any order. You can change your pick.',
    picked: n => `Picked ${n} of 3`, more: n => n ? `Pick ${n} more` : 'Ready to check', done: 'Done', r: 'Answer review', ok: 'Matched', miss: 'Missed', extra: 'Extra', again: 'Play again', score: (a) => `${a} of 3`, start: 'Start', intro: 'Three shapes will show for 5 seconds. Then find them among twelve.'};
  const all = Object.keys(GSH); let st = {step: 0, target: [], pick: [], left: 5}, timer = 0;
  const host = $('.tg', el);
  const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const head = (label, right) => `<div class="tg-hd"><span class="tg-x" aria-hidden="true">×</span><div><b>${L.t}</b><small>${L.sub}</small></div><span class="tg-step">${label}</span>${right}</div>`;
  const draw = () => {
    const n = st.pick.length;
    if(st.step === 0) host.innerHTML = `${head('', '')}<div class="tg-mid tg-in"><h4>${L.t}</h4><p>${L.intro}</p><button type="button" class="tg-btn" data-g="start">${L.start}</button></div>`;
    if(st.step === 1) host.innerHTML = `${head(L.s1h, `<span class="tg-time">00:0${st.left}</span>`)}<div class="tg-mid tg-in"><h4>${L.s1}</h4><div class="tg-show">${st.target.map(k => `<span>${gsv(k)}</span>`).join('')}</div><div class="tg-bar"><i style="animation-duration:5s"></i></div></div>`;
    if(st.step === 2) host.innerHTML = `${head(lang === 'ru' ? 'Шаг 2 из 2' : 'Step 2 of 2', '')}<div class="tg-mid"><h4>${L.s2}</h4><p>${L.s2h}</p><div class="tg-grid">${st.grid.map(k => `<button type="button" data-g="pick" data-k="${k}" aria-pressed="${st.pick.includes(k)}" aria-label="${GNAME[lang][k]}">${gsv(k)}<i>✓</i></button>`).join('')}</div></div>
      <div class="tg-ft"><div class="tg-dots">${[0, 1, 2].map(i => `<i${i < n ? ' class="on"' : ''}></i>`).join('')}</div><div><b>${L.picked(n)}</b><small>${L.more(3 - n)}</small></div><button type="button" class="tg-btn" data-g="check"${n === 3 ? '' : ' disabled'}>${L.done} ✓</button></div>`;
    if(st.step === 3){ const hit = st.target.filter(k => st.pick.includes(k)), extra = st.pick.filter(k => !st.target.includes(k));
      host.innerHTML = `${head(L.r, `<span class="tg-score${hit.length === 3 ? ' ok' : ''}">${L.score(hit.length)}</span>`)}<div class="tg-mid tg-in tg-rev">${st.target.map(k => `<div class="${st.pick.includes(k) ? 'ok' : 'miss'}"><span>${gsv(k)}</span><b>${GNAME[lang][k]}</b><em>${st.pick.includes(k) ? L.ok : L.miss}</em></div>`).join('')}${extra.map(k => `<div class="ex"><span>${gsv(k)}</span><b>${GNAME[lang][k]}</b><em>${L.extra}</em></div>`).join('')}<button type="button" class="tg-btn g" data-g="start">${L.again}</button></div>`; }
  };
  const run = () => { clearInterval(timer); st = {step: 1, target: shuffle(all).slice(0, 3), pick: [], left: 5}; st.grid = shuffle(all); draw();
    timer = setInterval(() => { if(!el.isConnected){ clearInterval(timer); return; } st.left--; const t = $('.tg-time', host); if(t) t.textContent = '00:0' + Math.max(0, st.left); if(st.left <= 0){ clearInterval(timer); st.step = 2; draw(); } }, 1000); };
  host.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if(!b) return; const g = b.dataset.g;
    if(g === 'start') run();
    if(g === 'pick'){ const k = b.dataset.k; st.pick = st.pick.includes(k) ? st.pick.filter(x => x !== k) : st.pick.length < 3 ? st.pick.concat(k) : st.pick; draw(); }
    if(g === 'check'){ st.step = 3; draw(); } });
  draw(); el.classList.add('on');
}
/* a real prototype in a browser window: loads when it comes near the screen */
function frameProto(el){
  const vp = el, src = vp.dataset.src, w = +vp.dataset.w || 0, h = +vp.dataset.h || 0;
  const fit = () => { const f = $('iframe', vp); if(f && w) f.style.transform = `scale(${(vp.clientWidth / w).toFixed(4)})`; };
  const load = () => {
    if($('iframe', vp)) return;
    if(vp.dataset.ls) try { localStorage.setItem(vp.dataset.ls, lang); } catch(e){}
    const f = document.createElement('iframe'); f.src = src; f.title = vp.dataset.title || ''; f.setAttribute('loading', 'lazy');
    if(w){ f.style.width = w + 'px'; f.style.height = h + 'px'; f.className = 'scaled'; }
    f.addEventListener('load', () => { vp.classList.add('on'); try { const cw = f.contentWindow; if(cw.setLang) cw.setLang(lang); } catch(e){} });
    vp.appendChild(f); fit();
  };
  if(vp.dataset.mob && vp.clientWidth < 560){ vp.classList.add('mob'); return; }
  const io2 = new IntersectionObserver(es => { if(es.some(e => e.isIntersecting)){ io2.disconnect(); load(); } }, {rootMargin: '400px 0px'});
  io2.observe(vp); if(window.ResizeObserver) new ResizeObserver(fit).observe(vp);
}
