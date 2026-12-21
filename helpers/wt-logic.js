
var B = WTB;
var IMG = {
  dune: B + 'wt-dune.webp', opp: B + 'wt-opp.webp', eeaao: B + 'wt-eeaao.webp', spirited: B + 'wt-spirited.webp',
  past: B + 'wt-past.webp', totoro: B + 'wt-totoro.webp', sicario: B + 'wt-sicario.webp', padd: B + 'wt-padd.webp',
  budapest: B + 'wt-budapest.webp', aftersun: B + 'wt-aftersun.webp', coco: B + 'wt-coco.webp', amelie: B + 'wt-amelie.webp',
  couch: B + 'wt-couch.webp', friday: B + 'wt-friday.webp', horror: B + 'wt-horror.webp', club: B + 'wt-club.webp'
};
var COVERS = ['club', 'friday', 'couch', 'horror'];
var FILMS = {
  eeaao: { t: ['Everything Everywhere All at Once', 'Всё везде и сразу'], y: 2022, g: ['Sci-fi', 'Фантастика'], dm: 139, glow: '#C23BD4' },
  opp: { t: ['Oppenheimer', 'Оппенгеймер'], y: 2023, g: ['Biography', 'Биография'], dm: 180, glow: '#E8632B' },
  spirited: { t: ['Spirited Away', 'Унесённые призраками'], y: 2001, g: ['Anime', 'Аниме'], dm: 125, glow: '#E0442E' },
  past: { t: ['Past Lives', 'Прошлые жизни'], y: 2023, g: ['Drama', 'Драма'], dm: 105, glow: '#3E5F9C' },
  dune: { t: ['Dune: Part Two', 'Дюна: Часть вторая'], y: 2024, g: ['Sci-fi', 'Фантастика'], dm: 166, glow: '#E08A3C' },
  totoro: { t: ['My Neighbor Totoro', 'Мой сосед Тоторо'], y: 1988, g: ['Anime', 'Аниме'], dm: 86, glow: '#5E8F3A' },
  amelie: { t: ['Amélie', 'Амели'], y: 2001, g: ['Romance', 'Мелодрама'], dm: 122, glow: '#B0322E' },
  sicario: { t: ['Sicario', 'Убийца'], y: 2015, g: ['Thriller', 'Триллер'], dm: 121, glow: '#E0662B' },
  padd: { t: ['Paddington 2', 'Паддингтон 2'], y: 2017, g: ['Family', 'Семейный'], dm: 103, glow: '#D08A3A' },
  budapest: { t: ['The Grand Budapest Hotel', 'Отель «Гранд Будапешт»'], y: 2014, g: ['Comedy', 'Комедия'], dm: 99, glow: '#D97BA0' },
  aftersun: { t: ['Aftersun', 'Солнце моё'], y: 2022, g: ['Drama', 'Драма'], dm: 102, glow: '#2E9BB0' },
  coco: { t: ['Coco', 'Тайна Коко'], y: 2017, g: ['Animation', 'Мультфильм'], dm: 105, glow: '#E0802E' }
};
var QUEUE = ['eeaao', 'opp', 'spirited', 'past', 'sicario', 'budapest'];
var MOODS = [
  { n: [['Cozy', 'quiet evening'], ['Уютно', 'тихий вечер']], glow: '#E0442E', films: ['spirited', 'totoro', 'amelie'] },
  { n: [['Intense', 'keeps you on edge'], ['Остро', 'держит в напряжении']], glow: '#E8632B', films: ['dune', 'opp', 'sicario'] },
  { n: [['Fun', 'light evening'], ['Весело', 'лёгкий вечер']], glow: '#C23BD4', films: ['eeaao', 'padd', 'budapest'] },
  { n: [['Emotional', 'heartfelt'], ['Душевно', 'до мурашек']], glow: '#3E5F9C', films: ['past', 'aftersun', 'coco'] }
];
var STATS = {
  month: { tiles: [['12', 0, ['films together', 'фильмов вместе'], ['+3 vs October', '+3 к октябрю'], 1], ['8.4', 0, ['avg rating', 'средняя оценка'], ['generous month', 'щедрый месяц'], 0], ['24', 1, ['hours watched', 'часов вместе'], ['6 sessions', '6 сеансов'], 0], ['71%', 0, ['taste match', 'совпадение вкусов'], ['+3% vs October', '+3% к октябрю'], 1]], genres: [[['Drama', 'Драма'], 70], [['Sci-fi', 'Фантастика'], 55], [['Comedy', 'Комедия'], 35], [['Anime', 'Аниме'], 20]] },
  quarter: { tiles: [['29', 0, ['films together', 'фильмов вместе'], ['+8 vs last', '+8 к прошлому'], 1], ['8.2', 0, ['avg rating', 'средняя оценка'], ['steady taste', 'стабильный вкус'], 0], ['58', 1, ['hours watched', 'часов вместе'], ['14 sessions', '14 сеансов'], 0], ['68%', 0, ['taste match', 'совпадение вкусов'], ['+4% this quarter', '+4% за квартал'], 1]], genres: [[['Drama', 'Драма'], 78], [['Sci-fi', 'Фантастика'], 60], [['Thriller', 'Триллер'], 42], [['Anime', 'Аниме'], 28]] },
  year: { tiles: [['47', 0, ['films together', 'фильмов вместе'], ['+12 this month', '+12 за месяц'], 1], ['8.1', 0, ['avg rating', 'средняя оценка'], ['you two are picky', 'вы придирчивы'], 0], ['96', 1, ['hours watched', 'часов вместе'], ['about 4 full days', 'почти 4 полных дня'], 0], ['68%', 0, ['taste match', 'совпадение вкусов'], ['+4% this quarter', '+4% за квартал'], 1]], genres: [[['Drama', 'Драма'], 80], [['Sci-fi', 'Фантастика'], 65], [['Thriller', 'Триллер'], 40], [['Anime', 'Аниме'], 30]] }
};
var TH = {
  dark: { card: 'rgba(255,255,255,0.05)', line: 'rgba(255,255,255,0.07)', ink: '#F3F2EF', ink2: '#C9CACE', mute: '#A3A4A9', track: 'rgba(255,255,255,0.1)', fill: '#D7F26B', tag: 'rgba(215,242,107,0.14)', tagInk: '#D7F26B', sec: 'rgba(255,255,255,0.08)', secInk: '#C9CACE', pri: '#F3F2EF', priInk: '#121316', ring: '#17181B', box: 'rgba(255,255,255,0.06)', panel: 'transparent', panelPad: '6px 20px 130px 20px', spark: '#D7F26B', up: '#D7F26B', barA: '#D7F26B', g: ['#D7F26B', '#D7F26B', 'rgba(215,242,107,0.6)', 'rgba(215,242,107,0.4)'], rowSolid: '#1A1B1F', swipeArch: 'rgba(255,255,255,0.1)', swipeArchInk: '#F3F2EF', liveCard: 'rgba(255,255,255,0.06)', row: 'rgba(255,255,255,0.05)', knob: '#F3F2EF', halo: 'rgba(215,242,107,0.25)', dot: '#D7F26B', fadeOpacity: '1',
    sheet: '#17181C', sheetRow: 'rgba(255,255,255,0.05)', handle: 'rgba(255,255,255,0.2)', ghost: '#C9CACE', outline: 'rgba(255,255,255,0.16)', tagBg: 'rgba(215,242,107,0.12)', disabled: 'rgba(255,255,255,0.1)', disabledInk: '#8E8F94', chev: '#8E8F94', lime: 'rgba(215,242,107,0.14)', limeInk: '#D7F26B', dRow: 'rgba(255,122,107,0.08)', dBox: 'rgba(255,122,107,0.16)', dInk: '#FF8F82', dSoft: 'rgba(255,122,107,0.14)', warn: 'rgba(255,122,107,0.1)', warnInk: '#E4C6C1', dBtn: '#FF7A6B', dBtnInk: '#121316', info: 'rgba(215,242,107,0.08)', infoIcon: '#D7F26B', infoInk: '#C9CACE', input: 'rgba(255,255,255,0.05)', inputLine: 'rgba(255,255,255,0.12)', inpCls: 'inp-dark', toggleOff: 'rgba(255,255,255,0.16)', divider: 'rgba(255,255,255,0.08)', onBg: 'rgba(215,242,107,0.14)', onInk: '#D7F26B', offLine: 'rgba(255,255,255,0.18)', seg: '#F3F2EF', segInk: '#121316', segOffInk: '#C9CACE' },
  mixed: { card: '#ECECE9', line: 'transparent', ink: '#16171A', ink2: '#2E2F33', mute: '#5C5D62', track: 'rgba(0,0,0,0.1)', fill: '#16171A', tag: '#D7F26B', tagInk: '#16171A', sec: '#DDDDD9', secInk: '#16171A', pri: '#16171A', priInk: '#F3F2EF', ring: '#ECECE9', box: '#DDDDD9', panel: '#ECECE9', panelPad: '22px 20px 130px 20px', spark: '#16171A', up: '#4E6100', barA: '#16171A', g: ['#16171A', '#16171A', 'rgba(22,23,26,0.6)', 'rgba(22,23,26,0.4)'], rowSolid: '#ECECE9', swipeArch: '#3A3B40', swipeArchInk: '#F3F2EF', liveCard: '#ECECE9', row: '#ECECE9', knob: '#16171A', halo: 'rgba(215,242,107,0.9)', dot: '#7C9A00', fadeOpacity: '1',
    sheet: '#F1F1EE', sheetRow: '#FFFFFF', handle: 'rgba(0,0,0,0.18)', ghost: '#3E3F44', outline: 'rgba(0,0,0,0.16)', tagBg: '#D7F26B', disabled: '#DDDDD9', disabledInk: '#6E6F74', chev: '#6E6F74', lime: '#D7F26B', limeInk: '#16171A', dRow: '#FBE9E6', dBox: '#F6D2CC', dInk: '#A8281C', dSoft: '#F6D2CC', warn: '#FBE9E6', warnInk: '#6B1F17', dBtn: '#C0362A', dBtnInk: '#FFFFFF', info: '#FFFFFF', infoIcon: '#4E6100', infoInk: '#2E2F33', input: '#FFFFFF', inputLine: 'rgba(0,0,0,0.1)', inpCls: 'inp-mixed', toggleOff: '#C9CAC6', divider: 'rgba(0,0,0,0.1)', onBg: '#D7F26B', onInk: '#16171A', offLine: 'rgba(0,0,0,0.18)', seg: '#16171A', segInk: '#F3F2EF', segOffInk: '#3E3F44' }
};
var S = {
  en: {
    tabs: { home: 'Home', list: 'List', mood: 'Mood', stats: 'Stats', rooms: 'Profile' }, ms: 'MS', ak: 'AK', h: 'h', min: 'm',
    h1a: 'Good', h1b: 'evening', switchRoom: 'Switch room', notifications: 'Notifications', upnext: 'Up next · {n} of {m}', both: 'both want', watch: 'Watch tonight', tonight: 'Tonight · 21:00 · Join', skip: 'Skip', activity: 'Room activity',
    rooms: { couch: ['Our Couch', 'Masha · Alyosha', '2 online', 'Masha & Alyosha are online'], friday: ['Movie Friday', '4 members', '1 online', '1 of 4 members online'], horror: ['Horror with Bro', 'Alyosha · Dima', 'offline', 'Nobody online right now'], club: ["Film Club '23", '6 members', 'offline', ''] },
    justYou: 'Just you so far', newOnline: 'new', newStatus: 'Only you here — invite someone', noRoom: 'No room', noRoomStatus: 'Create a room to start',
    wlLabel: '{room} · {n} films', search: 'Search', searchPh: 'Search your list', add: 'Find films by mood', h1wa: 'Watch', h1wb: 'list', chips: ['All', 'Want', 'Watching', 'Watched'], want: 'Want', watched: 'Watched', score: 'room score', resume: 'Resume', startNow: 'Watch', empty: 'Nothing here yet — try the Mood tab',
    moodLabel: 'Tonight · {room}', surprise: 'Surprise me', h1ma: "What's the ", h1mb: 'mood', h1msize: '46px', selFs: 60, fitK: 0.46, picked: 'You picked ', thinking: ' · Alyosha is choosing…', prevMood: 'Previous mood', nextMood: 'Next mood', pickMood: 'Pick mood ', match: 'Match found', forBoth: '3 films for you both', addTo: 'Add to watchlist', removeFrom: 'Remove from watchlist',
    periods: [['month', 'Month'], ['quarter', 'Quarter'], ['year', 'Year']], words: { month: 'month', quarter: 'quarter', year: 'year' }, h1sa: 'Our ', drift: 'Taste drift', driftSub: '68% match · +4% this quarter', driftNote: 'You agree on dramas, split on anime.', genres: 'Top genres', capsule: 'TIME CAPSULE', capsuleT: 'Your Dune review unlocks', capsuleS: 'in 8 months · Jul 14, 2027',
    live: 'LIVE', when: 'Evening, today', back: 'Back', liveSub: 'Watching together · {room}', sync: 'In sync', reactions: 'Reactions', reactCount: '{n} in this session', pause: 'Pause for everyone', play: 'Play for everyone', leave: 'Leave', quickAria: 'Quick reactions', you: 'You', masha: 'Masha', alyosha: 'Alyosha',
    quick: [['😂', 'Haha'], ['😱', 'No way!'], ['✨', 'What a shot'], ['😢', 'Not okay'], ['🔥', 'Iconic']], seed: [['ms', 1, 'That was unexpected!', '😱'], ['ak', 0.6, 'The cinematography!', '✨'], ['ms', 0.35, 'Love this scene', '🔥']],
    me: 'Masha S.', settings: 'Settings', create: 'Create', h1ra: 'My ', h1rb: 'rooms', summary: '{a} active · {b} archived', active: 'Active', isNew: 'New', open: 'Open', invite: 'Invite', options: 'Room options', archiveBtn: 'Archive', deleteBtn: 'Delete', swipeHint: 'Swipe a room left for quick actions', archiveH: 'ARCHIVE', restore: 'Restore', noArchive: 'Nothing archived', archivedSub: 'Archived · history kept',
    close: 'Close', vetoA: 'Veto ', vetoB: 'roulette', vetoSub: 'One veto per week. Use it wisely.', vetoFilmSub: 'Up next · both wanted it', useVeto: 'Use my veto', keep: 'Never mind, keep it', vetoLeft: '{n} veto left this week', vetoNone: 'No vetoes left · resets Monday', vetoNoneBtn: 'Veto already used',
    opt: [['rename', 'Rename room', 'Change name or cover'], ['invite', 'Invite member', 'Share an invite link'], ['archive', 'Archive room', 'Hide it, history is kept'], ['delete', 'Delete room', 'Permanently remove']],
    archA: 'Archive ', archC: '?', archText: 'The room leaves your list, but every film, rating and reaction stays safe.', archInfo: 'Restore it anytime from the Archive section.', archCta: 'Archive room', cancel: 'Cancel',
    delA: 'Delete ', delB: 'forever', delText: '{room} will be gone with all its films, ratings, reactions and memories.', delWarn: "This can't be undone. Archive instead to keep your history safe.", delInstead: 'Archive instead', delCta: 'Delete permanently',
    newA: 'New ', newB: 'room', renA: 'Rename ', renB: 'room', newSub: 'A shared space for watching together', nameLabel: 'Room name', namePh: 'e.g. Friday Night Films', cover: 'Cover', priv: 'Private room', privSub: 'Invite only', createCta: 'Create room', saveCta: 'Save changes', coverLabels: ['Cinema hall', 'Popcorn night', 'Cozy couch', 'Dark forest'],
    invA: 'Invite ', invB: 'friends', invTo: 'to {room}', expires: 'Expires in 7 days · up to 8 members', copy: 'Copy', copied: 'Copied', direct: 'Or send directly', inviteBtn: 'Invite', invited: 'Invited', done: 'Done',
    people: [['dima', 'Dima K.', 'DK', '#A9C3FF', 'On WatchTogether'], ['katya', 'Katya L.', 'KL', '#F2C14E', 'Invite via message'], ['anton', 'Anton S.', 'AS', '#C9CACE', 'Invite via message']],
    setA: 'Settings', setNote: 'Prototype preferences', theme: 'Theme', themeOpts: [['dark', 'Dark'], ['mixed', 'Light content']], language: 'Language', reset: 'Reset demo data',
    toast: { booked: 'Session set for 21:00 · Alyosha notified', skipped: 'Skipped {film}', added: '{film} added to your list', removed: '{film} removed', archived: '{room} archived', restored: '{room} restored', deleted: '{room} deleted', created: '{room} is ready', renamed: 'Room updated', invited: 'Invite sent to {name}', copied: 'Invite link copied', bell: "You're all caught up", switched: 'Now in {room}', reset: 'Demo data reset', noVeto: 'No vetoes left this week' },
    tAct: { undo: 'Undo', open: 'Open', invite: 'Invite' },
    act: { addedMs: 'Masha added', addedYou: 'You added', rated: 'Alyosha rated', marathon: 'Nolan marathon', marathon2: '4 of 11 watched', vetoAk: 'Alyosha used', weeklyVeto: 'Weekly veto', skippedYou: 'You skipped', session: 'Session tonight', createdRoom: 'You created', archivedRoom: 'You archived' },
    time: { now: 'Just now', m5: '5 min ago', yday: 'Yesterday', d2: '2 days ago', d3: '3 days ago' }
  },
  ru: {
    tabs: { home: 'Главная', list: 'Список', mood: 'Вайб', stats: 'Статы', rooms: 'Профиль' }, ms: 'МС', ak: 'АК', h: 'ч', min: 'мин',
    h1a: 'Добрый', h1b: 'вечер', switchRoom: 'Сменить комнату', notifications: 'Уведомления', upnext: 'Дальше · {n} из {m}', both: 'оба хотят', watch: 'Смотрим сегодня', tonight: 'Сегодня · 21:00 · Войти', skip: 'Пропуск', activity: 'Активность комнаты',
    rooms: { couch: ['Наш диван', 'Маша · Алёша', '2 онлайн', 'Маша и Алёша онлайн'], friday: ['Кино по пятницам', '4 участника', '1 онлайн', '1 из 4 участников онлайн'], horror: ['Хорроры с братом', 'Алёша · Дима', 'не в сети', 'Сейчас никого нет'], club: ['Киноклуб ’23', '6 участников', 'не в сети', ''] },
    justYou: 'Пока только вы', newOnline: 'новая', newStatus: 'Пока только вы — позовите кого-нибудь', noRoom: 'Нет комнаты', noRoomStatus: 'Создайте комнату, чтобы начать',
    wlLabel: '{room} · {n} фильмов', search: 'Поиск', searchPh: 'Поиск по списку', add: 'Подобрать по настроению', h1wa: 'Наш ', h1wb: 'список', chips: ['Все', 'Хотим', 'Смотрим', 'Просмотрено'], want: 'Хотим', watched: 'Просмотрено', score: 'оценка комнаты', resume: 'Продолжить', startNow: 'Смотреть', empty: 'Пока пусто — загляните во вкладку «Вайб»',
    moodLabel: 'Сегодня · {room}', surprise: 'Удиви меня', h1ma: 'Какое ', h1mb: 'настроение', h1msize: '40px', selFs: 46, fitK: 0.56, picked: 'Вы выбрали: ', thinking: ' · Алёша думает…', prevMood: 'Предыдущее', nextMood: 'Следующее', pickMood: 'Выбрать: ', match: 'Совпадение', forBoth: '3 фильма для вас двоих', addTo: 'Добавить в список', removeFrom: 'Убрать из списка',
    periods: [['month', 'Месяц'], ['quarter', 'Квартал'], ['year', 'Год']], words: { month: 'месяц', quarter: 'квартал', year: 'год' }, h1sa: 'Наш ', drift: 'Дрейф вкусов', driftSub: 'совпадение 68% · +4% за квартал', driftNote: 'Сходитесь в драмах, расходитесь в аниме.', genres: 'Любимые жанры', capsule: 'КАПСУЛА ВРЕМЕНИ', capsuleT: 'Ваш отзыв о «Дюне» откроется', capsuleS: 'через 8 месяцев · 14 июля 2027',
    live: 'ЭФИР', when: 'Сегодня вечером', back: 'Назад', liveSub: 'Смотрим вместе · {room}', sync: 'Синхронно', reactions: 'Реакции', reactCount: '{n} за сеанс', pause: 'Пауза для всех', play: 'Продолжить для всех', leave: 'Выйти', quickAria: 'Быстрые реакции', you: 'Вы', masha: 'Маша', alyosha: 'Алёша',
    quick: [['😂', 'Ахаха'], ['😱', 'Не может быть!'], ['✨', 'Какой кадр'], ['😢', 'Я плачу'], ['🔥', 'Легендарно']], seed: [['ms', 1, 'Вот это поворот!', '😱'], ['ak', 0.6, 'Какая операторская работа!', '✨'], ['ms', 0.35, 'Обожаю эту сцену', '🔥']],
    me: 'Маша С.', settings: 'Настройки', create: 'Создать', h1ra: 'Мои ', h1rb: 'комнаты', summary: 'активных: {a} · в архиве: {b}', active: 'Активна', isNew: 'Новая', open: 'Открыть', invite: 'Позвать', options: 'Настройки комнаты', archiveBtn: 'Архив', deleteBtn: 'Удалить', swipeHint: 'Смахните комнату влево для быстрых действий', archiveH: 'АРХИВ', restore: 'Вернуть', noArchive: 'В архиве пусто', archivedSub: 'В архиве · история сохранена',
    close: 'Закрыть', vetoA: 'Рулетка ', vetoB: 'вето', vetoSub: 'Одно вето в неделю. Используйте с умом.', vetoFilmSub: 'Следующий · оба хотели', useVeto: 'Использовать вето', keep: 'Нет, оставим', vetoLeft: 'Вето на неделю: {n}', vetoNone: 'Вето закончились · обновятся в пн', vetoNoneBtn: 'Вето уже использовано',
    opt: [['rename', 'Переименовать', 'Название или обложка'], ['invite', 'Пригласить участника', 'Поделиться ссылкой'], ['archive', 'В архив', 'Скрыть, история сохранится'], ['delete', 'Удалить комнату', 'Навсегда']],
    archA: 'Убрать ', archC: ' в архив?', archText: 'Комната пропадёт из списка, но все фильмы, оценки и реакции сохранятся.', archInfo: 'Вернуть можно в любой момент из раздела «Архив».', archCta: 'Убрать в архив', cancel: 'Отмена',
    delA: 'Удалить ', delB: 'навсегда', delText: '«{room}» исчезнет вместе с фильмами, оценками, реакциями и воспоминаниями.', delWarn: 'Это нельзя отменить. Лучше уберите в архив — история сохранится.', delInstead: 'Лучше в архив', delCta: 'Удалить навсегда',
    newA: 'Новая ', newB: 'комната', renA: 'Изменить ', renB: 'комнату', newSub: 'Общее место для совместного просмотра', nameLabel: 'Название', namePh: 'Например, Пятничное кино', cover: 'Обложка', priv: 'Приватная', privSub: 'Только по приглашению', createCta: 'Создать комнату', saveCta: 'Сохранить', coverLabels: ['Кинозал', 'Попкорн', 'Диван', 'Лес'],
    invA: 'Позвать ', invB: 'друзей', invTo: 'в «{room}»', expires: 'Действует 7 дней · до 8 участников', copy: 'Копировать', copied: 'Скопировано', direct: 'Или отправьте напрямую', inviteBtn: 'Позвать', invited: 'Отправлено', done: 'Готово',
    people: [['dima', 'Дима К.', 'ДК', '#A9C3FF', 'Уже в WatchTogether'], ['katya', 'Катя Л.', 'КЛ', '#F2C14E', 'Пригласить сообщением'], ['anton', 'Антон С.', 'АС', '#C9CACE', 'Пригласить сообщением']],
    setA: 'Настройки', setNote: 'Параметры прототипа', theme: 'Тема', themeOpts: [['dark', 'Тёмная'], ['mixed', 'Светлый контент']], language: 'Язык', reset: 'Сбросить демо-данные',
    toast: { booked: 'Сеанс на 21:00 · Алёша получил уведомление', skipped: 'Пропустили «{film}»', added: '«{film}» в списке', removed: '«{film}» убран', archived: '«{room}» в архиве', restored: '«{room}» возвращена', deleted: '«{room}» удалена', created: '«{room}» готова', renamed: 'Комната обновлена', invited: 'Приглашение для: {name}', copied: 'Ссылка скопирована', bell: 'Новых уведомлений нет', switched: 'Вы в комнате «{room}»', reset: 'Демо-данные сброшены', noVeto: 'Вето на этой неделе закончились' },
    tAct: { undo: 'Вернуть', open: 'Открыть', invite: 'Позвать' },
    act: { addedMs: 'Маша добавила', addedYou: 'Вы добавили', rated: 'Алёша оценил', marathon: 'Марафон Нолана', marathon2: '4 из 11 фильмов', vetoAk: 'Алёша использовал', weeklyVeto: 'Вето недели', skippedYou: 'Вы пропустили', session: 'Сеанс сегодня', createdRoom: 'Вы создали', archivedRoom: 'Вы убрали в архив' },
    time: { now: 'Только что', m5: '5 мин назад', yday: 'Вчера', d2: '2 дня назад', d3: '3 дня назад' }
  }
};
function fmt(x) { x = Math.max(0, Math.floor(x)); var h = Math.floor(x / 3600), m = Math.floor((x % 3600) / 60), ss = x % 60; return h + ':' + (m < 10 ? '0' : '') + m + ':' + (ss < 10 ? '0' : '') + ss; }
function fill(str, map) { return String(str).replace(/\{(\w+)\}/g, function (_, k) { return map[k] != null ? map[k] : ''; }); }
function initState(theme, lang) {
  return {
    theme: theme, lang: lang, screen: 'home', sheet: null, target: null, toast: null,
    q: 0, booked: false, vetoes: 1,
    watchlist: [
      { id: 'opp', status: 'want', w: ['ms', 'ak'] }, { id: 'dune', status: 'watched', rating: '8.5' }, { id: 'past', status: 'watching', p: 0.6 },
      { id: 'spirited', status: 'want', w: ['ak'] }, { id: 'aftersun', status: 'watched', rating: '9.0' }, { id: 'padd', status: 'watching', p: 0.25 },
      { id: 'coco', status: 'want', w: ['ms'] }, { id: 'totoro', status: 'watched', rating: '8.8' }
    ],
    filter: 'all', searchOpen: false, query: '',
    wp: 20, noAnim: false, period: 'year',
    liveId: 'dune', liveT: 0.51 * 166 * 60, playing: true, mine: [],
    rooms: [
      { id: 'couch', key: 'couch', img: 'couch' }, { id: 'friday', key: 'friday', img: 'friday' }, { id: 'horror', key: 'horror', img: 'horror' },
      { id: 'club', key: 'club', img: 'past', archived: true }
    ],
    current: 'couch', swiped: null,
    form: { name: '', cover: 0, priv: true, mode: 'create' },
    copied: false, invited: { dima: true },
    activity: [{ type: 'add', who: 'ms', film: 'opp', time: 'm5' }, { type: 'rate', who: 'ak', film: 'dune', time: 'yday' }, { type: 'marathon', time: 'd2' }, { type: 'vetoAk', who: 'ak', time: 'd3' }]
  };
}
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = initState(props.theme ?? 'mixed', props.lang ?? 'en');
    this.drag = null;
  }
  componentDidMount() {
    var self = this;
    this.tick = setInterval(function () {
      var st = self.state;
      if (st.screen === 'live' && st.playing) {
        var total = FILMS[st.liveId].dm * 60;
        if (st.liveT < total) self.setState({ liveT: st.liveT + 1 });
      }
    }, 1000);
  }
  componentWillUnmount() { clearInterval(this.tick); clearTimeout(this.toastTimer); }
  showToast(key, args, action) {
    var self = this;
    clearTimeout(this.toastTimer);
    this.setState({ toast: { key: key, args: args || {}, action: action || null, n: Date.now() } });
    this.toastTimer = setTimeout(function () { self.setState({ toast: null }); }, 4000);
  }
  go(screen) { this.setState({ screen: screen, sheet: null, swiped: null }); }
  moveWp(v) {
    var self = this;
    clearTimeout(this.wpTimer);
    this.setState({ wp: v, noAnim: false });
    if (v < 8 || v > 36) {
      this.wpTimer = setTimeout(function () {
        self.setState({ wp: v + (v < 8 ? 16 : -16), noAnim: true });
        setTimeout(function () { self.setState({ noAnim: false }); }, 60);
      }, 780);
    }
  }
  open(sheet, target) { this.setState({ sheet: sheet, target: target == null ? this.state.target : target, swiped: null }); }
  pushAct(e) { this.setState({ activity: [Object.assign({ time: 'now' }, e)].concat(this.state.activity).slice(0, 8) }); }
  roomName(r, s) { if (!r) return s.noRoom; return r.name || s.rooms[r.key][0]; }
  inList(id) { return this.state.watchlist.some(function (w) { return w.id === id; }); }
  startLive(id, frac) { this.setState({ liveId: id, liveT: (frac || 0) * FILMS[id].dm * 60, playing: true, mine: [], screen: 'live', sheet: null }); }
  leaveLive() {
    var st = this.state, id = st.liveId, frac = st.liveT / (FILMS[id].dm * 60);
    var wl = st.watchlist.slice(), i = wl.findIndex(function (w) { return w.id === id; });
    if (frac > 0.97) { if (i >= 0) wl[i] = Object.assign({}, wl[i], { status: 'watched', rating: wl[i].rating || '8.0' }); }
    else if (i >= 0) { if (wl[i].status !== 'watched') wl[i] = Object.assign({}, wl[i], { status: 'watching', p: frac }); }
    else wl.unshift({ id: id, status: 'watching', p: frac });
    this.setState({ watchlist: wl, screen: 'home' });
  }
  renderVals() {
    var self = this, st = this.state;
    var lang = st.lang, li = lang === 'ru' ? 1 : 0, s = S[lang], t = TH[st.theme];
    var R = function (k) { return IMG[k]; };
    function film(id) { var f = FILMS[id]; var hh = Math.floor(f.dm / 60), mm = f.dm % 60; var dur = hh + ' ' + s.h + (mm ? ' ' + (mm < 10 ? '0' : '') + mm + ' ' + s.min : ''); if (lang === 'en') dur = hh + 'h' + (mm ? ' ' + (mm < 10 ? '0' : '') + mm + 'm' : ''); return { id: id, title: f.t[li], img: IMG[id], glow: f.glow, meta: f.y + ' · ' + f.g[li] + ' · ' + dur, short: f.g[li] + ' · ' + dur, dm: f.dm }; }
    var initials = { ms: s.ms, ak: s.ak, you: s.ms }, colors = { ms: '#D7F26B', ak: '#F4A28C', you: '#D7F26B' };
    // rooms
    var active = st.rooms.filter(function (r) { return !r.archived; });
    var archived = st.rooms.filter(function (r) { return r.archived; });
    var cur = st.rooms.find(function (r) { return r.id === st.current && !r.archived; }) || active[0] || null;
    function roomView(r) {
      if (!r) return { name: s.noRoom, status: s.noRoomStatus, members: '', online: '', img: IMG.club, dot: '#5C5D62', tag: '' };
      var seed = r.key ? s.rooms[r.key] : null;
      return {
        id: r.id, name: self.roomName(r, s), quoted: lang === 'ru' ? '«' + self.roomName(r, s) + '»' : self.roomName(r, s),
        members: seed ? seed[1] : s.justYou, online: seed ? seed[2] : s.newOnline, status: seed ? seed[3] : s.newStatus,
        img: IMG[r.img], dot: seed && r.key === 'horror' ? '#5C5D62' : '#D7F26B', isNew: !!r.isNew, tag: r.isNew ? s.isNew : s.active
      };
    }
    var room = roomView(cur);
    var roomNm = room.name;
    // queue
    var n = QUEUE.length, qi = ((st.q % n) + n) % n;
    var curF = film(QUEUE[qi]), b1 = film(QUEUE[(qi + 1) % n]), b2 = film(QUEUE[(qi + 2) % n]);
    // tabs
    var tabKeys = ['home', 'list', 'mood', 'stats', 'rooms'];
    var tabs = {};
    tabKeys.forEach(function (k) { var on = st.screen === k; tabs[k] = { on: on, label: s.tabs[k], bg: on ? '#F3F2EF' : 'transparent', fg: on ? '#121316' : '#C9CACE', pad: on ? '0 18px 0 14px' : '0', go: function () { self.go(k); } }; });
    // activity
    function actView(e) {
      var l1 = '', l2 = '', type = e.type;
      if (type === 'add') { l1 = e.who === 'ms' ? s.act.addedMs : s.act.addedYou; l2 = film(e.film).title; }
      if (type === 'rate') { l1 = s.act.rated; l2 = film(e.film).title.split(':')[0] + ' · 9/10'; }
      if (type === 'marathon') { l1 = s.act.marathon; l2 = s.act.marathon2; }
      if (type === 'vetoAk') { l1 = s.act.vetoAk; l2 = s.act.weeklyVeto; }
      if (type === 'skip') { l1 = s.act.skippedYou; l2 = film(e.film).title; }
      if (type === 'session') { l1 = s.act.session; l2 = '21:00 · ' + film(e.film).title; }
      if (type === 'room') { l1 = s.act.createdRoom; l2 = e.room; }
      if (type === 'archive') { l1 = s.act.archivedRoom; l2 = e.room; }
      var who = e.who || (type === 'skip' || type === 'session' || type === 'room' || type === 'archive' ? 'you' : null);
      return { isAdd: type === 'add', isRate: type === 'rate', isPlay: type === 'marathon' || type === 'session', isVeto: type === 'vetoAk' || type === 'skip', isRoom: type === 'room' || type === 'archive', hasPerson: !!who, initials: who ? initials[who] : '', color: who ? colors[who] : '', line1: l1, line2: l2, time: s.time[e.time] || '' };
    }
    // watchlist
    var counts = { all: st.watchlist.length, want: 0, watching: 0, watched: 0 };
    st.watchlist.forEach(function (w) { counts[w.status]++; });
    var qy = (st.query || '').trim().toLowerCase();
    var films = st.watchlist.filter(function (w) { return (st.filter === 'all' || w.status === st.filter) && (!qy || film(w.id).title.toLowerCase().indexOf(qy) >= 0); }).map(function (w) {
      var f = film(w.id);
      return {
        title: f.title, meta: f.meta, img: f.img, isWant: w.status === 'want', isWatching: w.status === 'watching', isWatched: w.status === 'watched',
        rating: w.rating || '', progress: Math.round((w.p || 0) * 100) + '%',
        wanters: (w.w || ['ms']).map(function (k) { return { initials: initials[k], color: colors[k] }; }),
        play: function () { self.startLive(w.id, w.status === 'watching' ? w.p : 0); }
      };
    });
    var chipKeys = ['all', 'want', 'watching', 'watched'];
    // mood
    var CY = 125, STEP = 17, nm = MOODS.length, wp = st.wp, ms = ((wp % nm) + nm) % nm;
    function fitFs(word) { return Math.min(s.selFs, Math.floor(205 / (word.length * s.fitK))); }
    var wheel = [];
    for (var j = 0; j < nm * 11; j++) {
      var d = j - wp, ad = Math.abs(d), wname = MOODS[j % nm].n[li][0], fz = fitFs(wname);
      wheel.push({
        name: wname, label: s.pickMood + wname, rot: (j * STEP) + 'deg', fs: fz + 'px',
        sc: ad === 0 ? '1' : (ad === 1 ? (28 / fz).toFixed(3) : (24 / fz).toFixed(3)),
        op: ad === 0 ? '1' : (ad === 1 ? '0.5' : (ad === 2 ? '0.26' : '0')),
        pe: ad <= 2 ? 'auto' : 'none', tab: ad <= 1 ? '0' : '-1',
        pick: (function (tg) { return function () { self.moveWp(tg); }; })(j)
      });
    }
    var selFit = fitFs(MOODS[ms].n[li][0]);
    var M = MOODS[ms];
    var matches = M.films.map(function (id) {
      var f = film(id), on = self.inList(id);
      return {
        title: f.title, meta: f.short, img: f.img, added: on, notAdded: !on, pressed: on ? 'true' : 'false', aria: on ? s.removeFrom : s.addTo,
        bg: on ? '#D7F26B' : 'rgba(14,15,18,0.45)', fg: on ? '#121316' : '#F3F2EF', border: on ? 'none' : '1px solid rgba(255,255,255,0.25)',
        toggle: function () {
          if (self.inList(id)) { self.setState({ watchlist: self.state.watchlist.filter(function (w) { return w.id !== id; }) }); self.showToast('removed', { film: f.title }); }
          else { self.setState({ watchlist: [{ id: id, status: 'want', w: ['ms'] }].concat(self.state.watchlist) }); self.pushAct({ type: 'add', who: 'you', film: id }); self.showToast('added', { film: f.title }, 'openList'); }
        }
      };
    });
    // stats
    var D = STATS[st.period];
    // live
    var LF = film(st.liveId), total = LF.dm * 60;
    var seed = s.seed.map(function (r) { return { who: r[0] === 'ms' ? s.masha : s.alyosha, initials: initials[r[0]], color: colors[r[0]], at: fmt(total * 0.51 * r[1] * 0.98), text: r[2], emoji: r[3] }; });
    var mine = st.mine.map(function (m) { return { who: s.you, initials: s.ms, color: '#D7F26B', at: m.at, text: s.quick[m.q][1], emoji: s.quick[m.q][0] }; });
    var reactions = mine.concat(seed);
    // sheets & targets
    var tgt = st.rooms.find(function (r) { return r.id === st.target; }) || cur;
    var target = roomView(tgt);
    var others = active.filter(function (r) { return !cur || r.id !== cur.id; });
    // toast
    var toast = null;
    if (st.toast) {
      var act = st.toast.action;
      toast = {
        text: fill(s.toast[st.toast.key], st.toast.args), hasAction: !!act,
        action: act === 'undoSkip' || act === 'undoArchive' ? s.tAct.undo : (act === 'invite' ? s.tAct.invite : s.tAct.open),
        run: function () {
          var a2 = self.state.toast && self.state.toast.action;
          clearTimeout(self.toastTimer);
          if (a2 === 'undoSkip') self.setState({ q: self.state.q - 1, vetoes: self.state.vetoes + 1, toast: null, activity: self.state.activity.slice(1) });
          else if (a2 === 'undoArchive') { var id0 = self.state.toast.args.id; self.setState({ rooms: self.state.rooms.map(function (r) { return r.id === id0 ? Object.assign({}, r, { archived: false }) : r; }), toast: null }); }
          else if (a2 === 'invite') self.setState({ toast: null, sheet: 'invite', target: self.state.toast.args.id, copied: false });
          else if (a2 === 'openLive') self.setState({ toast: null, screen: 'live' });
          else if (a2 === 'openList') self.setState({ toast: null, screen: 'list', filter: 'all' });
          else self.setState({ toast: null });
        }
      };
    }
    var form = st.form, formReady = form.name.trim().length > 0;
    var sheetName = st.sheet;
    return {
      s: s, t: t, langClass: 'lang-' + lang, isDark: st.theme === 'dark', isMixed: st.theme !== 'dark',
      is: { home: st.screen === 'home', list: st.screen === 'list', mood: st.screen === 'mood', stats: st.screen === 'stats', rooms: st.screen === 'rooms', live: st.screen === 'live' },
      showTabs: st.screen !== 'live',
      tabs: tabs,
      nav: { rooms: function () { self.go('rooms'); }, mood: function () { self.go('mood'); } },
      room: Object.assign({}, room, {
        options: function () { if (cur) self.open('options', cur.id); },
        primary: function () { if (!cur) return; if (cur.isNew) self.setState({ sheet: 'invite', target: cur.id, copied: false }); else self.go('home'); },
        primaryLabel: cur && cur.isNew ? s.invite : s.open
      }),
      hasCurrent: !!cur,
      cur: curF, back1: b1, back2: b2,
      upnext: fill(s.upnext, { n: qi + 1, m: n }),
      booked: st.booked,
      watchBtn: { label: st.booked ? s.tonight : s.watch, darkBg: st.booked ? '#D7F26B' : '#F3F2EF', mixBg: st.booked ? '#D7F26B' : '#16171A', mixInk: st.booked ? '#16171A' : '#F3F2EF' },
      activity: st.activity.map(actView),
      act: {
        bell: function () { self.showToast('bell'); },
        watch: function () {
          if (self.state.booked) { self.startLive(QUEUE[qi], 0); return; }
          self.setState({ booked: true });
          self.pushAct({ type: 'session', film: QUEUE[qi] });
          self.showToast('booked', {}, 'openLive');
        },
        skip: function () { self.open('veto'); },
        useVeto: function () {
          var skippedId = QUEUE[qi];
          self.setState({ q: self.state.q + 1, vetoes: self.state.vetoes - 1, booked: false, sheet: null });
          self.pushAct({ type: 'skip', film: skippedId });
          self.showToast('skipped', { film: film(skippedId).title }, 'undoSkip');
        },
        toggleSearch: function () { self.setState({ searchOpen: !self.state.searchOpen, query: '' }); },
        onQuery: function (e) { self.setState({ query: e.target.value }); },
        surprise: function () { self.moveWp(self.state.wp + 1 + Math.floor(Math.random() * (nm - 1))); },
        prevMood: function () { self.moveWp(self.state.wp - 1); },
        nextMood: function () { self.moveWp(self.state.wp + 1); },
        togglePlay: function () { self.setState({ playing: !self.state.playing }); },
        leaveLive: function () { self.leaveLive(); },
        confirmArchive: function () {
          var id = tgt && tgt.id; if (!id) return;
          var nmR = self.roomName(tgt, s);
          var rooms = self.state.rooms.map(function (r) { return r.id === id ? Object.assign({}, r, { archived: true, isNew: false }) : r; });
          var next = self.state.current === id ? ((rooms.find(function (r) { return !r.archived; }) || {}).id || null) : self.state.current;
          self.setState({ rooms: rooms, current: next, sheet: null });
          self.pushAct({ type: 'archive', room: nmR });
          self.showToast('archived', { room: nmR, id: id }, 'undoArchive');
        },
        confirmDelete: function () {
          var id = tgt && tgt.id; if (!id) return;
          var nmR = self.roomName(tgt, s);
          var rooms = self.state.rooms.filter(function (r) { return r.id !== id; });
          var next = self.state.current === id ? ((rooms.find(function (r) { return !r.archived; }) || {}).id || null) : self.state.current;
          self.setState({ rooms: rooms, current: next, sheet: null });
          self.showToast('deleted', { room: nmR });
        },
        onName: function (e) { self.setState({ form: Object.assign({}, self.state.form, { name: e.target.value }) }); },
        togglePriv: function () { self.setState({ form: Object.assign({}, self.state.form, { priv: !self.state.form.priv }) }); },
        submitRoom: function () {
          var f = self.state.form; var nmR = f.name.trim(); if (!nmR) return;
          if (f.mode === 'rename') {
            var tid = self.state.target;
            self.setState({ rooms: self.state.rooms.map(function (r) { return r.id === tid ? Object.assign({}, r, { name: nmR, img: COVERS[f.cover] }) : r; }), sheet: null });
            self.showToast('renamed');
          } else {
            var id = 'r' + Date.now();
            self.setState({ rooms: [{ id: id, name: nmR, img: COVERS[f.cover], isNew: true, priv: f.priv }].concat(self.state.rooms), current: id, sheet: null, screen: 'rooms' });
            self.pushAct({ type: 'room', room: nmR });
            self.showToast('created', { room: nmR, id: id }, 'invite');
          }
        },
        copy: function () { self.setState({ copied: true }); self.showToast('copied'); },
        reset: function () { clearTimeout(self.toastTimer); var keep = { theme: self.state.theme, lang: self.state.lang }; self.setState(initState(keep.theme, keep.lang)); setTimeout(function () { self.showToast('reset'); }, 50); }
      },
      // watchlist
      wlLabel: fill(s.wlLabel, { room: roomNm, n: counts.all }),
      searchOpen: st.searchOpen, searchPressed: st.searchOpen ? 'true' : 'false', query: st.query,
      chips: chipKeys.map(function (k, i) { var on = st.filter === k; return { label: s.chips[i] + ' · ' + counts[k], sel: on ? 'true' : 'false', bg: on ? '#F3F2EF' : 'rgba(255,255,255,0.06)', fg: on ? '#121316' : '#C9CACE', border: on ? '#F3F2EF' : 'rgba(255,255,255,0.09)', pick: function () { self.setState({ filter: k }); } }; }),
      films: films, wlEmpty: films.length === 0,
      // mood
      moodLabel: fill(s.moodLabel, { room: roomNm }),
      mood: { name: M.n[li][0], desc: M.n[li][1], glow: M.glow, descTop: (CY + selFit * 0.4 + 2).toFixed(0) + 'px' },
      wheel: wheel, matches: matches,
      wheelRot: (-wp * STEP) + 'deg',
      wheelTrans: st.noAnim ? 'none' : 'transform 0.75s cubic-bezier(.22,1,.36,1)',
      // stats
      periodWord: s.words[st.period],
      periods: s.periods.map(function (x) { var on = x[0] === st.period; return { label: x[1], sel: on ? 'true' : 'false', bg: on ? '#F3F2EF' : 'transparent', fg: on ? '#121316' : '#C9CACE', pick: function () { self.setState({ period: x[0] }); } }; }),
      tiles: D.tiles.map(function (x) { return { value: x[0], unit: x[1] ? s.h : '', label: x[2][li], sub: x[3][li], subColor: x[4] ? t.up : t.mute }; }),
      genres: D.genres.map(function (g, i) { return { name: g[0][li], pct: g[1] + '%', color: t.g[i] }; }),
      // live
      liveFilm: LF, liveSub: fill(s.liveSub, { room: roomNm }),
      liveNow: fmt(st.liveT), liveTotal: fmt(total), livePct: Math.min(100, st.liveT / total * 100).toFixed(2) + '%',
      playing: st.playing, paused: !st.playing, playLabel: st.playing ? s.pause : s.play,
      reactions: reactions, reactCount: fill(s.reactCount, { n: reactions.length }),
      quick: s.quick.map(function (q, i) { return { emoji: q[0], label: q[1], send: function () { self.setState({ mine: [{ q: i, at: fmt(self.state.liveT) }].concat(self.state.mine) }); } }; }),
      // rooms
      roomsSummary: fill(s.summary, { a: active.length, b: archived.length }),
      otherRooms: others.map(function (r) {
        var v = roomView(r), shifted = st.swiped === r.id;
        return Object.assign(v, {
          shift: shifted ? '-156px' : '0px',
          down: function (e) { self.drag = { id: r.id, x: e.clientX, moved: false }; },
          up: function (e) {
            var d = self.drag; if (!d || d.id !== r.id) return;
            var dx = e.clientX - d.x;
            if (dx < -30) { self.setState({ swiped: r.id }); self.drag = { id: r.id, moved: true }; }
            else if (dx > 30) { self.setState({ swiped: null }); self.drag = { id: r.id, moved: true }; }
            else self.drag = null;
          },
          open: function () {
            if (self.drag && self.drag.moved) { self.drag = null; return; }
            if (self.state.swiped === r.id) { self.setState({ swiped: null }); return; }
            self.setState({ current: r.id, screen: 'home', swiped: null });
            self.showToast('switched', { room: v.name });
          },
          options: function () { self.open('options', r.id); },
          archive: function () { self.open('archive', r.id); },
          del: function () { self.open('del', r.id); }
        });
      }),
      hasOthers: others.length > 0,
      archivedRooms: archived.map(function (r) {
        var v = roomView(r);
        return { name: v.name, img: v.img, sub: s.archivedSub, restore: function () { self.setState({ rooms: self.state.rooms.map(function (x) { return x.id === r.id ? Object.assign({}, x, { archived: false }) : x; }) }); self.showToast('restored', { room: v.name }); } };
      }),
      noArchive: archived.length === 0,
      // sheets
      hasSheet: !!sheetName,
      sh: { veto: sheetName === 'veto', options: sheetName === 'options', archive: sheetName === 'archive', del: sheetName === 'del', create: sheetName === 'create', invite: sheetName === 'invite', settings: sheetName === 'settings' },
      closeSheet: function () { self.setState({ sheet: null }); },
      sheetOpen: {
        settings: function () { self.open('settings'); },
        create: function () { self.setState({ sheet: 'create', form: { name: '', cover: 0, priv: true, mode: 'create' } }); },
        archiveTarget: function () { self.setState({ sheet: 'archive' }); }
      },
      target: target,
      vetoAvailable: st.vetoes > 0, vetoGone: st.vetoes <= 0,
      vetoLeftLabel: st.vetoes > 0 ? fill(s.vetoLeft, { n: st.vetoes }) : s.vetoNone,
      optItems: s.opt.map(function (o) {
        var key = o[0];
        return {
          title: o[1], sub: o[2], isRename: key === 'rename', isInvite: key === 'invite', isArchive: key === 'archive', isDelete: key === 'delete',
          rowBg: key === 'delete' ? t.dRow : t.sheetRow, boxBg: key === 'delete' ? t.dBox : (key === 'invite' ? t.lime : t.box), boxInk: key === 'delete' ? t.dInk : (key === 'invite' ? t.limeInk : t.ink), titleInk: key === 'delete' ? t.dInk : t.ink,
          run: function () {
            if (key === 'rename') { var r0 = tgt; self.setState({ sheet: 'create', form: { name: self.roomName(r0, s), cover: Math.max(0, COVERS.indexOf(r0.img)), priv: true, mode: 'rename' } }); }
            if (key === 'invite') self.setState({ sheet: 'invite', copied: false });
            if (key === 'archive') self.setState({ sheet: 'archive' });
            if (key === 'delete') self.setState({ sheet: 'del' });
          }
        };
      }),
      delText: fill(s.delText, { room: target.name }),
      createTitleA: form.mode === 'rename' ? s.renA : s.newA, createTitleB: form.mode === 'rename' ? s.renB : s.newB, createCta: form.mode === 'rename' ? s.saveCta : s.createCta,
      form: {
        name: form.name, privChecked: form.priv ? 'true' : 'false', privBg: form.priv ? '#D7F26B' : t.toggleOff, knob: form.priv ? '23px' : '3px',
        disabled: !formReady, ctaBg: formReady ? t.pri : t.disabled, ctaInk: formReady ? t.priInk : t.disabledInk, cursor: formReady ? 'pointer' : 'default'
      },
      covers: COVERS.map(function (c, i) { var on = form.cover === i; return { img: IMG[c], label: s.coverLabels[i], on: on, checked: on ? 'true' : 'false', ring: on ? '#D7F26B' : 'transparent', opacity: on ? '1' : '0.6', pick: function () { self.setState({ form: Object.assign({}, self.state.form, { cover: i }) }); } }; }),
      inviteTo: fill(s.invTo, { room: target.name }),
      inviteLink: 'watch.app/join/' + String(target.id || 'room').slice(0, 6).toUpperCase() + '-4821',
      copyBtn: { label: st.copied ? s.copied : s.copy, bg: st.copied ? '#D7F26B' : t.pri, ink: st.copied ? '#16171A' : t.priInk },
      contacts: s.people.map(function (x) {
        var on = !!st.invited[x[0]];
        return {
          name: x[1], initials: x[2], color: x[3], sub: x[4], label: on ? s.invited : s.inviteBtn, pressed: on ? 'true' : 'false',
          bg: on ? t.onBg : 'transparent', fg: on ? t.onInk : t.ink, border: on ? 'transparent' : t.offLine,
          toggle: function () { var nx = Object.assign({}, self.state.invited); nx[x[0]] = !nx[x[0]]; self.setState({ invited: nx }); if (nx[x[0]]) self.showToast('invited', { name: x[1] }); }
        };
      }),
      themeOpts: s.themeOpts.map(function (o) { var on = st.theme === o[0]; return { label: o[1], sel: on ? 'true' : 'false', bg: on ? t.seg : 'transparent', fg: on ? t.segInk : t.segOffInk, pick: function () { self.setState({ theme: o[0] }); } }; }),
      langOpts: [['en', 'English'], ['ru', 'Русский']].map(function (o) { var on = st.lang === o[0]; return { label: o[1], sel: on ? 'true' : 'false', bg: on ? t.seg : 'transparent', fg: on ? t.segInk : t.segOffInk, pick: function () { self.setState({ lang: o[0] }); } }; }),
      hasToast: !!toast, toast: toast || { text: '', hasAction: false, action: '', run: function () {} }
    };
  }
}
