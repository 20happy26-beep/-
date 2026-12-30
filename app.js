/* 성현임티 v1.0.1 — localStorage-first emoticon shop & game hub (16종 세트 단위 판매) */
(function () {
  'use strict';

  // ------------------------------------------------------------------ data
  var LS_KEY = 'seonghyeon_emoti_v1';
  var START_COINS = 60;
  var AD_REWARD = 30;
  var MISSION_REWARD = 20;
  var AD_COOLDOWN_SEC = 5;
  var CHECKIN_REWARDS = [20, 25, 30, 40, 50, 70, 100];

  // 이모티콘 = 16종 한 세트 · 세트 단위로만 판매 (시리즈 = 비슷한 이모티콘 여러 개를 모은 것)
  var SERIES = [
    { key: 'animal', seriesName: '동물 시리즈', emoticonName: '야옹이의 신나는 일상', emoji: '🐱', color: '#ff8a4c', desc: '하루 종일 귀여운 야옹이 16종', price: 300 },
    { key: 'sports', seriesName: '스포츠 시리즈', emoticonName: '야구광 필수 임티', emoji: '⚾', color: '#3f6fe0', desc: '야구 보는 날 필수 16종', price: 350 },
    { key: 'reaction', seriesName: '리액션 시리즈', emoticonName: '채팅방 만능 리액션', emoji: '💬', color: '#ffb703', desc: '채팅방에서 바로 쓰는 16종', price: 300 }
  ];
  var SERIES_MAP = {};
  SERIES.forEach(function (s) { SERIES_MAP[s.key] = s; });

  var STICKERS = [
    { id: 'a01', series: 'animal', slug: 'cat_01_greeting', caption: '안녕!', file: 'stickers/cat_01_greeting.png' },
    { id: 'a02', series: 'animal', slug: 'cat_02_excited', caption: '신난다!', file: 'stickers/cat_02_excited.png' },
    { id: 'a03', series: 'animal', slug: 'cat_03_hungry', caption: '배고파', file: 'stickers/cat_03_hungry.png' },
    { id: 'a04', series: 'animal', slug: 'cat_04_sleepy', caption: '졸려…', file: 'stickers/cat_04_sleepy.png' },
    { id: 'a05', series: 'animal', slug: 'cat_05_heart', caption: '하트 뿅', file: 'stickers/cat_05_heart.png' },
    { id: 'a06', series: 'animal', slug: 'cat_06_snack', caption: '간식 줘', file: 'stickers/cat_06_snack.png' },
    { id: 'a07', series: 'animal', slug: 'cat_07_best', caption: '최고야!', file: 'stickers/cat_07_best.png' },
    { id: 'a08', series: 'animal', slug: 'cat_08_bored', caption: '심심해', file: 'stickers/cat_08_bored.png' },
    { id: 'a09', series: 'animal', slug: 'cat_09_fighting', caption: '화이팅!', file: 'stickers/cat_09_fighting.png' },
    { id: 'a10', series: 'animal', slug: 'cat_10_pout', caption: '삐짐', file: 'stickers/cat_10_pout.png' },
    { id: 'a11', series: 'animal', slug: 'cat_11_surprise', caption: '깜짝!', file: 'stickers/cat_11_surprise.png' },
    { id: 'a12', series: 'animal', slug: 'cat_12_goodnight', caption: '잘자요', file: 'stickers/cat_12_goodnight.png' },
    { id: 'a13', series: 'animal', slug: 'cat_13_work', caption: '출근 싫어', file: 'stickers/cat_13_work.png' },
    { id: 'a14', series: 'animal', slug: 'cat_14_rest', caption: '휴식 중', file: 'stickers/cat_14_rest.png' },
    { id: 'a15', series: 'animal', slug: 'cat_15_spacing', caption: '멍때림', file: 'stickers/cat_15_spacing.png' },
    { id: 'a16', series: 'animal', slug: 'cat_16_love', caption: '완전 좋아', file: 'stickers/cat_16_love.png' },
    { id: 's01', series: 'sports', slug: 'base_01_homerun', caption: '홈런!!', file: 'stickers/base_01_homerun.png' },
    { id: 's02', series: 'sports', slug: 'base_02_comeback', caption: '역전승!', file: 'stickers/base_02_comeback.png' },
    { id: 's03', series: 'sports', slug: 'base_03_strikeout', caption: '삼진 아웃', file: 'stickers/base_03_strikeout.png' },
    { id: 's04', series: 'sports', slug: 'base_04_hit', caption: '안타다!', file: 'stickers/base_04_hit.png' },
    { id: 's05', series: 'sports', slug: 'base_05_basesloaded', caption: '만루찬스', file: 'stickers/base_05_basesloaded.png' },
    { id: 's06', series: 'sports', slug: 'base_06_letsgo', caption: '직관 가자!', file: 'stickers/base_06_letsgo.png' },
    { id: 's07', series: 'sports', slug: 'base_07_mental', caption: '멘붕…', file: 'stickers/base_07_mental.png' },
    { id: 's08', series: 'sports', slug: 'base_08_ninth', caption: '9회말 2아웃', file: 'stickers/base_08_ninth.png' },
    { id: 's09', series: 'sports', slug: 'base_09_walkoff', caption: '끝내기!', file: 'stickers/base_09_walkoff.png' },
    { id: 's10', series: 'sports', slug: 'base_10_doubleplay', caption: '병살 아악', file: 'stickers/base_10_doubleplay.png' },
    { id: 's11', series: 'sports', slug: 'base_11_pitching', caption: '투수 교체!', file: 'stickers/base_11_pitching.png' },
    { id: 's12', series: 'sports', slug: 'base_12_error', caption: '에러야?!', file: 'stickers/base_12_error.png' },
    { id: 's13', series: 'sports', slug: 'base_13_defense', caption: '수비 미쳤다', file: 'stickers/base_13_defense.png' },
    { id: 's14', series: 'sports', slug: 'base_14_extra', caption: '연장전 간다', file: 'stickers/base_14_extra.png' },
    { id: 's15', series: 'sports', slug: 'base_15_chimaek', caption: '치맥 대기', file: 'stickers/base_15_chimaek.png' },
    { id: 's16', series: 'sports', slug: 'base_16_fairy', caption: '승리 요정', file: 'stickers/base_16_fairy.png' },
    { id: 'r01', series: 'reaction', slug: 'chat_01_ok', caption: 'ㅇㅋ!', file: 'stickers/chat_01_ok.png' },
    { id: 'r02', series: 'reaction', slug: 'chat_02_lol', caption: 'ㅋㅋㅋ', file: 'stickers/chat_02_lol.png' },
    { id: 'r03', series: 'reaction', slug: 'chat_03_angry', caption: '킹받네', file: 'stickers/chat_03_angry.png' },
    { id: 'r04', series: 'reaction', slug: 'chat_04_wow', caption: '대박!', file: 'stickers/chat_04_wow.png' },
    { id: 'r05', series: 'reaction', slug: 'chat_05_cry', caption: '쥬륵', file: 'stickers/chat_05_cry.png' },
    { id: 'r06', series: 'reaction', slug: 'chat_06_shock', caption: '헐', file: 'stickers/chat_06_shock.png' },
    { id: 'r07', series: 'reaction', slug: 'chat_07_wait', caption: '잠깐만', file: 'stickers/chat_07_wait.png' },
    { id: 'r08', series: 'reaction', slug: 'chat_08_thanks', caption: '감사합니다', file: 'stickers/chat_08_thanks.png' },
    { id: 'r09', series: 'reaction', slug: 'chat_09_sorry', caption: '죄송해요', file: 'stickers/chat_09_sorry.png' },
    { id: 'r10', series: 'reaction', slug: 'chat_10_thinking', caption: '고민 중', file: 'stickers/chat_10_thinking.png' },
    { id: 'r11', series: 'reaction', slug: 'chat_11_agree', caption: '맞아맞아', file: 'stickers/chat_11_agree.png' },
    { id: 'r12', series: 'reaction', slug: 'chat_12_legend', caption: '레전드', file: 'stickers/chat_12_legend.png' },
    { id: 'r13', series: 'reaction', slug: 'chat_13_understood', caption: '이해 완', file: 'stickers/chat_13_understood.png' },
    { id: 'r14', series: 'reaction', slug: 'chat_14_hurry', caption: '빨리요', file: 'stickers/chat_14_hurry.png' },
    { id: 'r15', series: 'reaction', slug: 'chat_15_clap', caption: '박수 짝짝', file: 'stickers/chat_15_clap.png' },
    { id: 'r16', series: 'reaction', slug: 'chat_16_goodjob', caption: '수고했어요', file: 'stickers/chat_16_goodjob.png' }
  ];
  var STICKER_MAP = {};
  STICKERS.forEach(function (s) { s.thumb = s.file.replace('stickers/', 'stickers/thumb/'); STICKER_MAP[s.id] = s; });

  var GAMES = [
    { id: 'kbo', emoji: '⚾', name: 'KBO경영 - 더 레전드', desc: '1982~2026, 45개 시즌 5,344장 카드 감독 시뮬레이션', adCopy: '1982~2026, 45개 시즌 5,344장 카드로 최고의 감독 도전!', url: 'https://20happy26-beep.github.io/KBO/', color: '#ff7a45' },
    { id: 'rpg', emoji: '🗡️', name: '환장 온라인 RPG', desc: '친구들과 같이 즐기는 2.5D 온라인 RPG', adCopy: '친구들과 함께 도는 2.5D 온라인 RPG!', url: 'https://20happy26-beep.github.io/RPG/', color: '#7c5cff' },
    { id: 'arcade', emoji: '🕹️', name: '오락실 타이쿤', desc: '내 오락실을 꾸미는 2.5D 아이소메트릭 경영 게임', adCopy: '내 오락실을 직접 꾸미는 2.5D 경영 게임!', url: 'https://20happy26-beep.github.io/Arcade-Tycoon/', color: '#19c37d' },
    { id: 'kblm', emoji: '🏀', name: 'KBL 경영', desc: '카드로 선수를 육성하는 농구 감독 시뮬레이션', adCopy: '카드로 선수를 키우는 농구 감독 시뮬레이션!', url: 'https://20happy26-beep.github.io/KBL-/', color: '#ff9f1c' },
    { id: 'mini', emoji: '🎯', name: '미니게임즈', desc: '미니게임 6종 + 랭킹 리그', adCopy: '미니게임 6종 + 랭킹 리그에서 최고를 노려봐!', url: 'https://20happy26-beep.github.io/Mini-games/', color: '#3fa9f5' },
    { id: 'kbl', emoji: '📊', name: 'KBL 기록실', desc: '1997~26시즌 KBL 기록·우승 기록실', adCopy: '1997~26시즌 KBL 기록·우승 기록실을 한눈에!', url: 'https://20happy26-beep.github.io/KBL/', color: '#f25f5c' }
  ];
  var GAME_MAP = {};
  GAMES.forEach(function (g) { GAME_MAP[g.id] = g; });

  var ADS = GAMES.map(function (g) {
    return { id: 'ad_' + g.id, emoji: g.emoji, name: g.name, copy: g.adCopy, tag: '성현님 제작 게임', url: g.url, color: g.color };
  }).concat([
    { id: 'ad_kt', emoji: '🏀', name: '수원 KT 소닉붐 응원!', copy: '빨간 물결! 오늘도 수원 KT 소닉붐 응원 한 스푼 💪', tag: '팬심 추천', url: '', color: '#e63946' },
    { id: 'ad_hanwha', emoji: '🦅', name: '한화 이글스 응원!', copy: '대전의 뜨거운 마음! 한화 이글스 화이팅!', tag: '팬심 추천', url: '', color: '#f77f00' },
    { id: 'ad_tapit', emoji: '📱', name: '탭잇 · 50만 개의 사람입니까?', copy: '성현님이 직접 만든 탭잇 게임! 한 판 해볼래?', tag: '팬심 추천', url: '', color: '#8b5cf6' }
  ]);
  var AD_MAP = {};
  ADS.forEach(function (a) { AD_MAP[a.id] = a; });

  // 보너스 코드 (화면에는 절대 노출하지 않음)
  var CODES = { SEONGHYEON2026: 100, SONICBOOM: 50, KBOLEGEND: 50 };

  var FORTUNE_COLORS = [
    ['빨강', '#ff5252'], ['주황', '#ff9800'], ['노랑', '#ffd600'], ['초록', '#43a047'],
    ['하늘', '#29b6f6'], ['파랑', '#3f51b5'], ['보라', '#9c27b0'], ['핑크', '#ec407a'], ['민트', '#1ec99a']
  ];
  var FORTUNE_TIPS = [
    '오늘은 먼저 연락하는 쪽이 이득이에요!',
    '작은 지출 하나를 참으면 큰 행운이 와요.',
    '고민은 3초만, 결정은 바로!',
    '주변을 한 번 더 살피면 좋은 기회가 보여요.',
    '오늘의 간식은 조금 더 달콤하게!',
    '미뤄둔 연락 하나를 보내보세요.',
    '크게 한 번 웃으면 복이 두 배로 와요.',
    '1등보다 ‘한판 더’ 정신이 통하는 날!'
  ];
  var FORTUNE_SPORTS = [
    '오늘 농구는 4쿼터 역전승 각! 🏀',
    '야구는 9회말 끝내기 한 방이 나올 기세! ⚾',
    '오늘의 나는 3점슛 성공률 100%! 🎯',
    '팀 승리를 부르는 승리 요정이 붙었어요! 🧚',
    '오늘은 직관 가기 딱 좋은 날! 🎟️',
    '슛! 패스! 덩크! 기세가 완벽해요 🔥',
    '수비는 단단하게, 응원은 크게! 📣',
    '한 골 한 골, 마음먹은 대로 되는 날!'
  ];

  // ------------------------------------------------------------------ helpers
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function dateKey(d) { d = d || new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function yesterdayKey() { var d = new Date(); d.setDate(d.getDate() - 1); return dateKey(d); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  // ------------------------------------------------------------------ state
  function defaultState() {
    return {
      coins: START_COINS, unlocked: [], nickname: '',
      lastCheckin: '', streak: 0, lastFortune: null,
      ads: {}, missions: {}, usedCodes: [],
      totalEarned: 0, totalAds: 0, createdAt: Date.now()
    };
  }
  var state = (function load() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (!raw) return defaultState();
      var parsed = JSON.parse(raw);
      // v1.0.1 마이그레이션: 예전 저장값(unlocked 또는 owned)의 보유 이모티콘 ID를 그대로 보존
      if (!Array.isArray(parsed.unlocked) && Array.isArray(parsed.owned)) parsed.unlocked = parsed.owned;
      if (Array.isArray(parsed.owned)) delete parsed.owned;
      var base = defaultState();
      Object.keys(base).forEach(function (k) { if (parsed[k] === undefined) parsed[k] = base[k]; });
      if (typeof parsed.coins !== 'number' || isNaN(parsed.coins)) parsed.coins = START_COINS;
      if (!Array.isArray(parsed.unlocked)) parsed.unlocked = [];
      parsed.unlocked = parsed.unlocked.filter(function (id, i, arr) {
        return !!STICKER_MAP[id] && arr.indexOf(id) === i;
      });
      if (!Array.isArray(parsed.usedCodes)) parsed.usedCodes = [];
      if (!parsed.ads || typeof parsed.ads !== 'object') parsed.ads = {};
      if (!parsed.missions || typeof parsed.missions !== 'object') parsed.missions = {};
      return parsed;
    } catch (e) {
      return defaultState();
    }
  })();
  function save() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) { /* storage full/blocked */ }
  }

  var activeTab = 'home';
  var shopFilter = 'all';
  var codeMsg = { text: '', cls: '' };
  var nickMsg = '';
  var modal = null;        // {type, id, phase, remaining}
  var countdownTimer = null;
  var toastTimer = null;

  // ------------------------------------------------------------------ derived
  function currentStreak() {
    var t = dateKey(), y = yesterdayKey();
    if (state.lastCheckin === t || state.lastCheckin === y) return state.streak;
    return 0;
  }
  function ownedCount() { return state.unlocked.length; }
  function isOwned(id) { return state.unlocked.indexOf(id) !== -1; }
  function setStickers(seriesKey) {
    return STICKERS.filter(function (s) { return s.series === seriesKey; });
  }
  function setPrice(seriesKey) { return SERIES_MAP[seriesKey].price; }
  function setOwnedCount(seriesKey) {
    return setStickers(seriesKey).filter(function (s) { return isOwned(s.id); }).length;
  }
  function isSetOwned(seriesKey) {
    var list = setStickers(seriesKey);
    return list.length > 0 && list.every(function (s) { return isOwned(s.id); });
  }
  function ownedSetCount() {
    return SERIES.filter(function (ser) { return isSetOwned(ser.key); }).length;
  }
  function adsWatchedToday() {
    var t = dateKey();
    return ADS.filter(function (a) { return state.ads[a.id] === t; }).length;
  }
  function missionsDoneToday() {
    var t = dateKey();
    return GAMES.filter(function (g) { return state.missions[g.id] === t; }).length;
  }

  // ------------------------------------------------------------------ actions
  function addCoins(n) { state.coins += n; state.totalEarned += n; }

  function toast(msg) {
    var root = $('#toastRoot');
    root.innerHTML = '<div class="toast">' + esc(msg) + '</div>';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { root.innerHTML = ''; }, 2200);
  }

  function doCheckin() {
    var t = dateKey();
    if (state.lastCheckin === t) { toast('오늘은 이미 출석했어요!'); return; }
    if (state.lastCheckin === yesterdayKey()) {
      state.streak = state.streak >= 7 ? 1 : state.streak + 1;
    } else {
      state.streak = 1;
    }
    state.lastCheckin = t;
    var reward = CHECKIN_REWARDS[state.streak - 1];
    addCoins(reward);
    save(); renderAll();
    toast('📅 출석 체크 완료! +' + reward + ' 코인');
  }

  function doFortune() {
    var t = dateKey();
    if (state.lastFortune && state.lastFortune.date === t) return;
    var col = pick(FORTUNE_COLORS);
    var coins = 10 + 5 * Math.floor(Math.random() * 15); // 10~80
    state.lastFortune = {
      date: t, colorName: col[0], colorHex: col[1],
      number: 1 + Math.floor(Math.random() * 99),
      tip: pick(FORTUNE_TIPS), sports: pick(FORTUNE_SPORTS), coins: coins
    };
    addCoins(coins);
    save(); renderAll();
    toast('🔮 오늘의 운세 공개! +' + coins + ' 코인');
  }

  function claimMission(gameId, silentIfDone) {
    var t = dateKey();
    if (!GAME_MAP[gameId]) return;
    if (state.missions[gameId] === t) { if (!silentIfDone) toast('오늘은 이미 방문 미션을 완료했어요!'); return; }
    state.missions[gameId] = t;
    addCoins(MISSION_REWARD);
    save(); renderAll();
    toast('🎮 방문 미션 완료! +' + MISSION_REWARD + ' 코인');
  }

  function redeemCode(raw) {
    var norm = String(raw || '').trim().toUpperCase().replace(/\s+/g, '');
    if (!norm) { codeMsg = { text: '코드를 입력해 주세요!', cls: 'err' }; return; }
    if (!Object.prototype.hasOwnProperty.call(CODES, norm)) {
      codeMsg = { text: '코드를 찾을 수 없어요. 다시 확인해봐요!', cls: 'err' }; return;
    }
    if (state.usedCodes.indexOf(norm) !== -1) {
      codeMsg = { text: '이미 사용한 코드예요!', cls: 'err' }; return;
    }
    state.usedCodes.push(norm);
    addCoins(CODES[norm]);
    codeMsg = { text: '🎉 +' + CODES[norm] + ' 코인! 보너스 코드가 적용됐어요.', cls: 'ok' };
    save(); renderAll();
    toast('🎁 보너스 코드 성공! +' + CODES[norm] + ' 코인');
  }

  function unlockSet(seriesKey) {
    var ser = SERIES_MAP[seriesKey];
    if (!ser) return;
    var list = setStickers(seriesKey);
    var missing = list.filter(function (s) { return !isOwned(s.id); });
    if (missing.length === 0) { toast('이미 보유 중인 세트예요!'); return; }
    var price = ser.price;
    if (state.coins < price) {
      toast('코인이 부족해요! 필요 ' + price + ' / 보유 ' + state.coins + ' 코인');
      return;
    }
    state.coins -= price;
    missing.forEach(function (s) { state.unlocked.push(s.id); });
    save(); renderAll(); renderModal();
    toast('🎁 ' + ser.emoticonName + ' 세트 구매 완료! 16종 모두 저장할 수 있어요 (-' + price + ' 코인)');
  }

  function downloadSticker(id) {
    var s = STICKER_MAP[id];
    if (!s) return;
    if (!isOwned(id)) { toast('세트를 구매하면 저장할 수 있어요!'); return; }
    var safeCap = s.caption.replace(/[!?…\s]+/g, '_').replace(/^_+|_+$/g, '');
    var fileName = '성현임티_' + SERIES_MAP[s.series].emoticonName.replace(/\s+/g, '') + '_' + safeCap + '.png';
    var a = document.createElement('a');
    a.href = s.file;
    a.download = fileName;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
    toast('⬇️ PNG 저장을 시작했어요! (' + fileName + ')');
  }

  function resetAll() {
    state = defaultState();
    save();
    closeModal();
    shopFilter = 'all';
    codeMsg = { text: '', cls: '' };
    renderAll();
    toast('🔄 처음 상태로 초기화했어요 (60 코인)');
  }

  // ------------------------------------------------------------------ render: header & tabs
  function renderHeader() {
    $('#coinBal').textContent = state.coins;
    $('#ownedCount').textContent = ownedSetCount();
    $('#streakBadge').textContent = currentStreak();
  }

  function renderTabs() {
    $all('.tab-btn').forEach(function (b) {
      var on = b.dataset.tab === activeTab;
      b.classList.toggle('active', on);
      b.setAttribute('aria-current', on ? 'page' : 'false');
    });
  }

  function renderAll() {
    renderHeader();
    renderTabs();
    var app = $('#app');
    var html = '';
    if (activeTab === 'home') html = renderHome();
    else if (activeTab === 'ads') html = renderAds();
    else if (activeTab === 'shop') html = renderShop();
    else if (activeTab === 'games') html = renderGames();
    else if (activeTab === 'bag') html = renderBag();
    html += '<div class="foot-note">성현임티 v1.0.1 · 모든 기록은 이 기기 브라우저에만 저장돼요</div>';
    app.innerHTML = html;
    // 광고 모달 진행 중이 아니면 모달도 상태에 맞춰 갱신
    if (modal && (modal.type === 'sticker' || modal.type === 'confirm')) renderModal();
    // 코드 입력창 값 유지
    var ci = $('#codeInput');
    if (ci && activeTab === 'games') {
      var prev = window.__codeInputValue || '';
      ci.value = prev;
      ci.addEventListener('input', function () { window.__codeInputValue = ci.value; });
    }
    var ni = $('#nickInput');
    if (ni && activeTab === 'bag') {
      ni.addEventListener('input', function () { window.__nickTyping = ni.value; });
    }
  }

  // ------------------------------------------------------------------ HOME
  function renderHome() {
    var t = dateKey();
    var nick = state.nickname ? state.nickname : '친구';
    var checkedToday = state.lastCheckin === t;
    var cs = currentStreak();
    var todayIdx = checkedToday ? state.streak - 1 : (cs >= 7 ? 0 : cs); // 0-based 강조 타일
    var completedDays = checkedToday ? state.streak : (cs >= 7 ? 0 : cs);
    var nextReward = CHECKIN_REWARDS[checkedToday ? (state.streak >= 7 ? 0 : state.streak) : todayIdx];

    var board = '';
    for (var i = 0; i < 7; i++) {
      var cls = 'future', mark = '';
      if (i < completedDays) { cls = 'done'; mark = '✓'; }
      if (i === state.streak - 1 && checkedToday) { cls = 'done today'; mark = '✓'; }
      else if (i === todayIdx && !checkedToday) { cls = 'today'; mark = '오늘'; }
      board += '<div class="day-tile ' + cls + '">' +
        '<div class="d-day">' + (i + 1) + '일차</div>' +
        '<div class="d-mark">' + mark + '</div>' +
        '<div class="d-coin">+' + CHECKIN_REWARDS[i] + '</div></div>';
    }

    var checkinBtn = checkedToday
      ? '<button class="btn btn-mint btn-block mt-12" type="button" disabled>오늘 출석 완료 ✓ 내일 또 만나요!</button>'
      : '<button class="btn btn-primary btn-block mt-12" type="button" data-action="checkin">📅 오늘 출석 체크하기 (+' + nextReward + ' 코인)</button>';

    var f = (state.lastFortune && state.lastFortune.date === t) ? state.lastFortune : null;
    var fortuneHtml;
    if (f) {
      fortuneHtml =
        '<div class="fortune-grid">' +
        '<div class="fortune-item">오늘의 행운 색<b><span class="swatch" style="background:' + f.colorHex + '"></span>' + esc(f.colorName) + '</b></div>' +
        '<div class="fortune-item">행운의 숫자<b>' + f.number + '</b></div>' +
        '<div class="fortune-item wide">오늘의 한마디<b>' + esc(f.tip) + '</b></div>' +
        '<div class="fortune-item wide" style="background:#fff6e6">스포츠 한 줄<b>' + esc(f.sports) + '</b></div>' +
        '</div>' +
        '<div class="owned-banner mt-12">🪙 오늘의 행운 코인 +' + f.coins + ' 획득! 내일 또 봐요</div>';
    } else {
      fortuneHtml =
        '<div class="fortune-hidden">' +
        '<div class="fortune-orb" aria-hidden="true">🔮</div>' +
        '<p class="sec-sub">하루 한 번, 오늘의 행운 색·숫자·한마디와<br>랜덤 행운 코인(10~80)을 받아가세요!</p>' +
        '<button class="btn btn-purple btn-block mt-12" type="button" data-action="fortune">🔮 오늘의 운세 보기</button>' +
        '</div>';
    }

    return '' +
      '<section class="card hero-card">' +
      '<div class="hero-emoji" aria-hidden="true">😎</div>' +
      '<div class="grow">' +
      '<h2 class="hero-title">안녕, ' + esc(nick) + '! 오늘도 코인 줍자 🪙</h2>' +
      '<p class="hero-sub">출석 · 운세 · 5초 자체 홍보 카드로 코인을 모아 진짜 PNG 이모티콘 3세트(48종)를 받아가요!</p>' +
      '</div>' +
      '</section>' +

      '<div class="home-cols">' +
      '<section class="card">' +
      '<div class="row-between"><h3 class="sec-title">📅 일일 출석 체크</h3>' +
      '<span class="pill pill-coral">🔥 ' + currentStreak() + '일 연속</span></div>' +
      '<p class="sec-sub">하루에 한 번! 연속 출석할수록 보상이 커져요 (1일차 20 → 7일차 100 코인)</p>' +
      '<div class="streak-board">' + board + '</div>' +
      checkinBtn +
      '</section>' +

      '<section class="card">' +
      '<div class="row-between"><h3 class="sec-title">🔮 오늘의 운세</h3>' +
      (f ? '<span class="pill pill-mint">오늘 완료 ✓</span>' : '<span class="pill pill-purple">1일 1회</span>') +
      '</div>' + fortuneHtml +
      '</section>' +
      '</div>' +

      '<section class="card">' +
      '<h3 class="sec-title">⚡ 바로 가기</h3>' +
      '<div class="shortcut-grid mt-10">' +
      '<button class="shortcut" type="button" data-action="go" data-tab="ads"><div class="s-ico">📺</div><div class="s-t">광고보기</div><div class="s-d">5초 보고 +30</div></button>' +
      '<button class="shortcut" type="button" data-action="go" data-tab="shop"><div class="s-ico">🛍️</div><div class="s-t">임티상점</div><div class="s-d">세트 3종 · 48종</div></button>' +
      '<button class="shortcut" type="button" data-action="go" data-tab="games"><div class="s-ico">🎮</div><div class="s-t">게임허브</div><div class="s-d">게임 6종 + 미션</div></button>' +
      '</div>' +
      '</section>';
  }

  // ------------------------------------------------------------------ ADS
  function renderAds() {
    var t = dateKey();
    var cards = ADS.map(function (ad) {
      var done = state.ads[ad.id] === t;
      return '<article class="card ad-card">' +
        '<div class="ad-visual">' +
        '<div class="ad-icon" style="background:' + ad.color + '">' + ad.emoji + '</div>' +
        '<div class="grow">' +
        '<div class="row wrap" style="gap:5px"><span class="pill pill-yellow">' + esc(ad.tag) + '</span><span class="pill pill-mint">+30 코인</span>' + (done ? '<span class="pill pill-sky">오늘 완료 ✓</span>' : '') + '</div>' +
        '<div class="ad-name mt-4">' + esc(ad.name) + '</div>' +
        '</div></div>' +
        '<p class="ad-copy">' + esc(ad.copy) + '</p>' +
        '<div class="ad-foot">' +
        (ad.url ? '<a class="btn btn-sm btn-ghost" href="' + ad.url + '" target="_blank" rel="noopener noreferrer">게임하러 가기 ↗</a>' : '') +
        (done
          ? '<button class="btn btn-sm btn-mint" type="button" disabled>오늘 완료 ✓</button>'
          : '<button class="btn btn-sm btn-primary" type="button" data-action="open-ad" data-ad="' + ad.id + '">▶ 5초 보고 +30 코인</button>') +
        '</div>' +
        '</article>';
    }).join('');

    return '' +
      '<section class="card" style="background:#fffdf3">' +
      '<div class="row wrap" style="gap:8px"><h3 class="sec-title">📺 자체 홍보 카드</h3><span class="honest-tag">자체 홍보 · 팬심 추천 (유료 광고 아님)</span></div>' +
      '<p class="sec-sub mt-8">진짜 유료 광고가 아니에요! 성현님이 직접 만든 게임 6종과 팬심 추천 카드를 5초 동안 보면 코인이 쌓여요. 카드마다 하루 1회 · +30 코인.</p>' +
      '<div class="row wrap mt-10"><span class="pill pill-mint">오늘 본 카드 ' + adsWatchedToday() + ' / ' + ADS.length + '</span><span class="pill pill-sky">하루 최대 +' + (ADS.length * AD_REWARD) + ' 코인</span></div>' +
      '</section>' +
      '<div class="ad-grid">' + cards + '</div>';
  }

  // ------------------------------------------------------------------ SHOP
  function renderShop() {
    var chips = '<button class="chip' + (shopFilter === 'all' ? ' active' : '') + '" type="button" data-action="filter" data-filter="all">전체 3세트</button>';
    SERIES.forEach(function (ser) {
      chips += '<button class="chip' + (shopFilter === ser.key ? ' active' : '') + '" type="button" data-action="filter" data-filter="' + ser.key + '">' + ser.emoji + ' ' + esc(ser.emoticonName) + '</button>';
    });

    var blocks = '';
    SERIES.forEach(function (ser) {
      if (shopFilter !== 'all' && shopFilter !== ser.key) return;
      var list = setStickers(ser.key);
      var owned = setOwnedCount(ser.key);
      var total = list.length;
      var allOwned = owned === total;
      var partial = owned > 0 && !allOwned;
      var price = setPrice(ser.key);
      var tiles = list.map(function (s) {
        var own = isOwned(s.id);
        return '<button class="sticker-tile ' + (own ? 'owned' : 'preview') + '" type="button" data-action="open-sticker" data-sticker="' + s.id + '">' +
          (own ? '<span class="own-badge" aria-label="보유">✅</span>' : '') +
          '<img class="thumb" src="' + s.thumb + '" alt="' + esc(s.caption) + ' 이모티콘" loading="lazy" width="200" height="200">' +
          '<div class="cap">' + esc(s.caption) + '</div>' +
          '</button>';
      }).join('');

      blocks += '<section class="card emoticon-block" data-series="' + ser.key + '">' +
        '<div class="emoticon-head">' +
        '<span class="series-tag" style="background:' + ser.color + '">' + esc(ser.seriesName) + '</span>' +
        '<h3 class="emoticon-title">' + ser.emoji + ' ' + esc(ser.emoticonName) + '<span class="cnt"> (16종)</span></h3>' +
        '<p class="emoticon-desc">' + esc(ser.desc) + ' · 16종 한 세트</p>' +
        (partial ? '<p class="legacy-note">이전 버전에서 보유한 ' + owned + '종이 있어요. 세트 구매 시 나머지 ' + (total - owned) + '종도 함께 저장돼요.</p>' : '') +
        '<div class="set-cta">' +
        (allOwned
          ? '<button class="btn btn-mint btn-block set-buy-btn" type="button" disabled>✓ 보유 중</button>'
          : '<button class="btn btn-yellow btn-block set-buy-btn" type="button" data-action="unlock-set" data-set="' + ser.key + '">' + price + ' 코인 · 세트 구매</button>') +
        '</div>' +
        '</div>' +
        '<div class="sticker-grid">' + tiles + '</div>' +
        '</section>';
    });

    return '' +
      '<section class="card" style="background:#f6fbff">' +
      '<h3 class="sec-title">🛍️ 시리즈별 모음</h3>' +
      '<p class="sec-sub mt-8">동물 · 스포츠 · 리액션 3개 시리즈에 이모티콘 3세트, 총 48종! 이모티콘은 <b>16종 한 세트 단위</b>로만 판매해요. 세트를 구매하면 16종을 모두 저장하고 PNG로 받을 수 있어요.</p>' +
      '</section>' +
      '<div class="filter-bar">' + chips + '</div>' +
      blocks;
  }

  // ------------------------------------------------------------------ GAMES
  function renderGames() {
    var t = dateKey();
    var cards = GAMES.map(function (g) {
      var done = state.missions[g.id] === t;
      return '<article class="card game-card">' +
        '<div class="game-top">' +
        '<div class="game-icon" style="background:' + g.color + '">' + g.emoji + '</div>' +
        '<div class="grow"><div class="game-name">' + esc(g.name) + '</div><div class="game-desc">' + esc(g.desc) + '</div></div>' +
        '</div>' +
        '<div class="game-btns">' +
        '<a class="btn btn-sm btn-primary" href="' + g.url + '" target="_blank" rel="noopener noreferrer" data-action="launch-game" data-game="' + g.id + '">바로 플레이 ↗</a>' +
        (done
          ? '<button class="btn btn-sm btn-mint" type="button" disabled>방문 완료 ✓</button>'
          : '<button class="btn btn-sm btn-yellow" type="button" data-action="mission" data-game="' + g.id + '">오늘 방문 +20 코인</button>') +
        '</div>' +
        '</article>';
    }).join('');

    return '' +
      '<section class="card" style="background:#f3fbf6">' +
      '<h3 class="sec-title">🎮 게임허브</h3>' +
      '<p class="sec-sub mt-8">성현님의 게임 6종을 한 번에! 게임을 방문하면 <b>하루 1회 게임당 +20 코인</b> 방문 미션을 받아갈 수 있어요.</p>' +
      '<div class="row wrap mt-10"><span class="pill pill-mint">오늘 방문 미션 ' + missionsDoneToday() + ' / ' + GAMES.length + '</span><span class="pill pill-sky">하루 최대 +' + (GAMES.length * MISSION_REWARD) + ' 코인</span></div>' +
      '</section>' +
      '<div class="game-grid">' + cards + '</div>' +

      '<section class="card mt-14">' +
      '<h3 class="sec-title">🎁 보너스 코드</h3>' +
      '<p class="sec-sub">보너스 코드를 입력하면 코인이 한 번에 짠! 대소문자는 상관없어요 (계정당 1회).</p>' +
      '<form class="code-box" id="codeForm" autocomplete="off">' +
      '<input id="codeInput" type="text" placeholder="코드 입력" maxlength="24" aria-label="보너스 코드 입력" autocapitalize="characters" spellcheck="false">' +
      '<button class="btn btn-primary" type="submit">등록</button>' +
      '</form>' +
      '<div class="code-msg ' + codeMsg.cls + '" id="codeMsg">' + esc(codeMsg.text) + '</div>' +
      '<div class="muted" style="font-size:11.5px;font-weight:800;margin-top:2px">사용한 코드 ' + state.usedCodes.length + '개</div>' +
      '</section>' +

      '<section class="card note-card">' +
      '💡 게임을 플레이한 시간을 자동으로 연동해서 더 많은 코인을 주는 기능은 다음 버전 <b>v1.1.0</b>에서 준비 중이에요. 지금은 방문 미션과 보너스 코드로 코인을 모을 수 있어요!' +
      '</section>';
  }

  // ------------------------------------------------------------------ BAG
  function renderBag() {
    var owned = STICKERS.filter(function (s) { return isOwned(s.id); });
    var setsOk = ownedSetCount();
    var setChips = SERIES.map(function (ser) {
      var ok = isSetOwned(ser.key);
      var cnt = setOwnedCount(ser.key);
      return '<div class="set-chip ' + (ok ? 'owned' : 'locked') + '">' +
        '<span class="set-chip-ico" aria-hidden="true">' + (ok ? '✅' : '🔒') + '</span>' +
        '<div class="grow">' +
        '<div class="set-chip-name">' + ser.emoji + ' ' + esc(ser.emoticonName) + '</div>' +
        '<div class="set-chip-sub">' + esc(ser.seriesName) + ' · ' + (ok ? '16종 보유 중' : (cnt > 0 ? cnt + ' / 16종' : '미보유')) + '</div>' +
        '</div></div>';
    }).join('');

    var grid = '';
    if (owned.length) {
      grid = '<div class="sticker-grid" style="padding:12px 0 0">' + owned.map(function (s) {
        return '<div class="sticker-tile owned">' +
          '<button class="tile-open" type="button" data-action="open-sticker" data-sticker="' + s.id + '" style="all:unset;display:block;width:100%;cursor:pointer">' +
          '<img class="thumb" src="' + s.thumb + '" alt="' + esc(s.caption) + ' 이모티콘" loading="lazy" width="200" height="200">' +
          '<div class="cap">' + esc(s.caption) + '</div></button>' +
          '<button class="btn btn-sm btn-yellow btn-block mt-4" type="button" data-action="download-sticker" data-sticker="' + s.id + '">⬇ PNG 저장</button>' +
          '</div>';
      }).join('') + '</div>';
    } else {
      grid = '<div class="empty-box">' +
        '<div class="e-ico">🫙</div>' +
        '<p>아직 보관한 이모티콘이 없어요.<br>출석·운세·광고로 코인을 모아 임티상점에서 세트를 받아가세요!</p>' +
        '<button class="btn btn-primary btn-sm mt-12" type="button" data-action="go" data-tab="shop">🛍️ 임티상점 가기</button>' +
        '</div>';
    }

    return '' +
      '<section class="card">' +
      '<h3 class="sec-title">😎 내 프로필</h3>' +
      '<p class="sec-sub">닉네임을 정하면 홈 인사말에 나와요.</p>' +
      '<form class="nick-row" id="nickForm" autocomplete="off">' +
      '<input id="nickInput" type="text" maxlength="12" placeholder="닉네임 입력 (예: 성현팬)" value="' + esc(state.nickname) + '" aria-label="닉네임 입력">' +
      '<button class="btn btn-primary" type="submit">저장</button>' +
      '</form>' +
      (nickMsg ? '<div class="code-msg ok">' + esc(nickMsg) + '</div>' : '') +
      '<div class="stat-grid mt-12">' +
      '<div class="stat-box"><div class="v">' + state.totalEarned + '</div><div class="l">총 모은 코인</div></div>' +
      '<div class="stat-box"><div class="v">' + state.totalAds + '</div><div class="l">본 광고 수</div></div>' +
      '<div class="stat-box"><div class="v">' + currentStreak() + '일</div><div class="l">출석 스트릭</div></div>' +
      '<div class="stat-box"><div class="v">' + owned.length + '/48종</div><div class="l">보유 이모티콘</div></div>' +
      '</div>' +
      '</section>' +

      '<section class="card" id="bagCard">' +
      '<div class="row-between wrap">' +
      '<h3 class="sec-title">🎒 내 보관함</h3>' +
      '<div class="row wrap bag-counts">' +
      '<span class="pill pill-mint">보유 세트 <b id="bagSetCount">' + setsOk + '</b> / 3</span>' +
      '<span class="pill pill-sky"><b id="bagStickerCount">' + owned.length + '</b> / 48종</span>' +
      '</div>' +
      '</div>' +
      '<p class="sec-sub">세트 현황과 보유 이모티콘을 한눈에! 이모티콘을 누르면 크게 보고, <b>⬇ PNG 저장</b>으로 512×512 PNG 파일을 바로 받아요.</p>' +
      '<div class="set-chips">' + setChips + '</div>' +
      grid +
      '</section>' +

      '<section class="card">' +
      '<div class="row-between wrap">' +
      '<div><h3 class="sec-title">🔄 기록 초기화</h3><p class="sec-sub">코인·보유 이모티콘·출석 기록이 모두 사라지고 60 코인으로 새로 시작해요.</p></div>' +
      '<button class="btn btn-sm btn-ghost" type="button" data-action="reset-open">초기화</button>' +
      '</div>' +
      '</section>';
  }

  // ------------------------------------------------------------------ MODALS
  function closeModal() {
    clearInterval(countdownTimer);
    countdownTimer = null;
    modal = null;
    $('#modalRoot').innerHTML = '';
    document.body.style.overflow = '';
  }

  function openModal(m) {
    modal = m;
    renderModal();
    document.body.style.overflow = 'hidden';
  }

  function renderModal() {
    var root = $('#modalRoot');
    if (!modal) { root.innerHTML = ''; return; }
    var html = '';
    if (modal.type === 'ad') html = adModalHtml();
    else if (modal.type === 'sticker') html = stickerModalHtml();
    else if (modal.type === 'confirm') html = confirmModalHtml();
    root.innerHTML = '<div class="overlay" data-overlay="1">' + html + '</div>';
    if (modal.type === 'ad' && modal.phase === 'counting') {
      var fill = $('#cdFill');
      if (fill) {
        // 리플로우 후 run 클래스 → 5초 linear 애니메이션
        requestAnimationFrame(function () { requestAnimationFrame(function () { fill.classList.add('run'); }); });
      }
    }
  }

  function adModalHtml() {
    var ad = AD_MAP[modal.id];
    if (!ad) return '';
    var visual = '<div class="ad-view-visual" style="background:' + ad.color + '">' +
      '<span class="av-tag">' + esc(ad.tag) + '</span>' +
      '<div class="av-emoji">' + ad.emoji + '</div>' +
      '<div class="av-name">' + esc(ad.name) + '</div>' +
      '<div class="av-copy">' + esc(ad.copy) + '</div>' +
      '</div>';
    var body = '';
    if (modal.phase === 'counting') {
      body =
        '<h3 class="modal-title">카드 보는 중… 👀</h3>' +
        visual +
        '<div class="countdown-wrap">' +
        '<div class="countdown-num" id="cdNum">' + modal.remaining + '</div>' +
        '<div class="countdown-label">5초만 보면 +30 코인이 짠!</div>' +
        '<div class="countdown-bar"><div class="countdown-fill" id="cdFill"></div></div>' +
        '</div>' +
        '<button class="btn btn-primary btn-block mt-12" type="button" disabled>5초 후 받을 수 있어요…</button>';
    } else if (modal.phase === 'ready') {
      body =
        '<h3 class="modal-title">준비 완료! 🎉</h3>' +
        visual +
        '<button class="btn btn-primary btn-block mt-12" type="button" data-action="claim-ad">🪙 +30 코인 받기!</button>' +
        (ad.url ? '<a class="btn btn-ghost btn-block mt-8" href="' + ad.url + '" target="_blank" rel="noopener noreferrer">게임하러 가기 ↗</a>' : '') +
        '<p class="sec-sub mt-8" style="text-align:center">지금 닫으면 코인을 못 받아요!</p>';
    } else {
      body =
        '<h3 class="modal-title">획득 완료! 🪙</h3>' +
        visual +
        '<div class="owned-banner mt-12">✅ +30 코인을 받았어요! 오늘 이 카드는 완료!</div>' +
        (ad.url ? '<a class="btn btn-primary btn-block mt-12" href="' + ad.url + '" target="_blank" rel="noopener noreferrer">게임하러 가기 ↗</a>' : '') +
        '<button class="btn btn-ghost btn-block mt-8" type="button" data-action="close-modal">닫기</button>';
    }
    return '<div class="modal" role="dialog" aria-modal="true">' +
      '<button class="modal-close" type="button" data-action="close-modal" aria-label="닫기">✕</button>' + body + '</div>';
  }

  function stickerModalHtml() {
    var s = STICKER_MAP[modal.id];
    if (!s) return '';
    var ser = SERIES_MAP[s.series];
    var own = isOwned(s.id);
    var price = setPrice(s.series);
    var actions;
    if (own) {
      actions = '<div class="owned-banner">✅ 내 보관함에 있어요! ' + esc(ser.emoticonName) + ' 세트</div>' +
        '<div class="sticker-actions">' +
        '<button class="btn btn-yellow" type="button" data-action="download-sticker" data-sticker="' + s.id + '">⬇ PNG 저장 (512×512)</button>' +
        '<button class="btn btn-ghost" type="button" data-action="close-modal">닫기</button>' +
        '</div>';
    } else {
      actions = '<div class="set-buy-note">이 이모티콘 세트를 구매하면 16종 모두 저장할 수 있어요</div>' +
        '<div class="sticker-actions">' +
        '<button class="btn btn-yellow" type="button" data-action="unlock-set" data-set="' + s.series + '">🪙 ' + price + ' 코인 · 세트 구매</button>' +
        '<button class="btn btn-ghost" type="button" data-action="close-modal">닫기</button>' +
        '</div>' +
        '<p class="sec-sub mt-8" style="text-align:center">' + esc(ser.seriesName) + ' · ' + esc(ser.emoticonName) + ' (16종) · 보유 코인 ' + state.coins + (state.coins < price ? ' · 코인이 부족해요! 광고·출석으로 모아보세요' : '') + '</p>';
    }

    return '<div class="modal" role="dialog" aria-modal="true">' +
      '<button class="modal-close" type="button" data-action="close-modal" aria-label="닫기">✕</button>' +
      '<h3 class="modal-title">' + (own ? '보유 중인 이모티콘 🎉' : '이모티콘 미리보기') + '</h3>' +
      '<div class="sticker-preview"><img src="' + s.file + '" alt="' + esc(s.caption) + ' 이모티콘 512x512" width="512" height="512"></div>' +
      '<div class="sticker-meta">' +
      '<div class="sticker-caption">' + esc(s.caption) + '</div>' +
      '<div class="sticker-set-name">' + esc(ser.seriesName) + ' · ' + esc(ser.emoticonName) + ' (16종)</div>' +
      '</div>' +
      actions +
      '</div>';
  }

  function confirmModalHtml() {
    return '<div class="modal" role="dialog" aria-modal="true">' +
      '<button class="modal-close" type="button" data-action="close-modal" aria-label="닫기">✕</button>' +
      '<h3 class="modal-title">정말 초기화할까요? 🔄</h3>' +
      '<p class="modal-body-text">코인 · 보유 이모티콘 · 출석 · 운세 · 광고 기록이 <b>모두 사라지고</b> 60 코인으로 새로 시작해요. 되돌릴 수 없어요!</p>' +
      '<div class="modal-actions">' +
      '<button class="btn btn-ghost" type="button" data-action="close-modal">취소</button>' +
      '<button class="btn btn-primary" type="button" data-action="reset-confirm">초기화하기</button>' +
      '</div></div>';
  }

  function openAdModal(adId) {
    var ad = AD_MAP[adId];
    if (!ad) return;
    if (state.ads[adId] === dateKey()) { toast('오늘은 이미 본 카드예요! 내일 또 봐요 😊'); return; }
    clearInterval(countdownTimer);
    openModal({ type: 'ad', id: adId, phase: 'counting', remaining: AD_COOLDOWN_SEC });
    countdownTimer = setInterval(function () {
      if (!modal || modal.type !== 'ad' || modal.phase !== 'counting') { clearInterval(countdownTimer); return; }
      modal.remaining -= 1;
      if (modal.remaining <= 0) {
        clearInterval(countdownTimer);
        countdownTimer = null;
        modal.phase = 'ready';
        renderModal();
      } else {
        var n = $('#cdNum');
        if (n) n.textContent = modal.remaining;
      }
    }, 1000);
  }

  function claimAd() {
    if (!modal || modal.type !== 'ad' || modal.phase !== 'ready') return;
    var ad = AD_MAP[modal.id];
    if (!ad) return;
    if (state.ads[ad.id] === dateKey()) { closeModal(); return; }
    state.ads[ad.id] = dateKey();
    state.totalAds += 1;
    addCoins(AD_REWARD);
    modal.phase = 'claimed';
    save(); renderAll(); renderModal();
    toast('🪙 +' + AD_REWARD + ' 코인 획득!');
  }

  // ------------------------------------------------------------------ events
  document.addEventListener('click', function (e) {
    var tabBtn = e.target.closest ? e.target.closest('.tab-btn') : null;
    if (tabBtn) {
      var tab = tabBtn.dataset.tab;
      if (tab && tab !== activeTab) {
        activeTab = tab;
        closeModal();
        renderAll();
        window.scrollTo(0, 0);
      }
      return;
    }
    if (e.target && e.target.dataset && e.target.dataset.overlay === '1') { closeModal(); return; }

    var el = e.target.closest ? e.target.closest('[data-action]') : null;
    if (!el) return;
    var action = el.dataset.action;

    if (action === 'go') {
      activeTab = el.dataset.tab;
      closeModal();
      renderAll();
      window.scrollTo(0, 0);
    } else if (action === 'checkin') {
      doCheckin();
    } else if (action === 'fortune') {
      doFortune();
    } else if (action === 'open-ad') {
      openAdModal(el.dataset.ad);
    } else if (action === 'claim-ad') {
      claimAd();
    } else if (action === 'close-modal') {
      closeModal();
    } else if (action === 'open-sticker') {
      openModal({ type: 'sticker', id: el.dataset.sticker });
    } else if (action === 'unlock-set') {
      unlockSet(el.dataset.set);
    } else if (action === 'download-sticker') {
      downloadSticker(el.dataset.sticker);
    } else if (action === 'filter') {
      shopFilter = el.dataset.filter;
      renderAll();
    } else if (action === 'mission') {
      claimMission(el.dataset.game);
    } else if (action === 'launch-game') {
      // 새 탭으로 게임을 열고, 방문 미션(+20)을 자동 완료 처리
      e.preventDefault();
      var g = GAME_MAP[el.dataset.game];
      if (g) window.open(g.url, '_blank', 'noopener');
      setTimeout(function () { claimMission(el.dataset.game, true); }, 0);
    } else if (action === 'reset-open') {
      openModal({ type: 'confirm' });
    } else if (action === 'reset-confirm') {
      resetAll();
    }
  });

  document.addEventListener('submit', function (e) {
    if (e.target && e.target.id === 'codeForm') {
      e.preventDefault();
      var inp = $('#codeInput');
      var val = inp ? inp.value : '';
      redeemCode(val);
      window.__codeInputValue = '';
      renderAll();
      var ni = $('#codeInput');
      if (ni) ni.focus();
    } else if (e.target && e.target.id === 'nickForm') {
      e.preventDefault();
      var nin = $('#nickInput');
      var name = nin ? nin.value.trim().slice(0, 12) : '';
      state.nickname = name;
      save();
      nickMsg = name ? '닉네임 저장 완료! 홈 인사말을 확인해봐요 😎' : '닉네임을 비웠어요';
      renderAll();
      toast('😎 닉네임 저장 완료!');
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal) closeModal();
  });

  // ------------------------------------------------------------------ init
  renderAll();
})();
