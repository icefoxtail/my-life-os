/**
 * 시현이 놀이터 OS — 🚗 자동차 메모리 게임 (Vehicle Memory)
 * 파일: js/games/vehicle-memory.js
 * 버전: v5.4.0
 * 수정:
 * - 원본 v5.3.0 기능 유지
 * - 모바일 세로 / 태블릿 가로 DOM 이원화
 * - resize/orientationchange 대응
 * - resize 시 현재 카드 상태, 매칭 상태, 힌트 상태 유지
 * - 성공 보상 중복 방지
 */
(function () {
  const GAME_KEY = 'vehicleMemory';
  const STYLE_ID = 'sihyeon-vehicle-memory-style';
  const MANIFEST_URL = './assets/vehicles/vehicles_manifest.json';

  const EMOJI_CATEGORIES = {
    '🍎과일': [
      { id:'fruit_1',  name:'사과',   emoji:'🍎', role:'맛있는 사과예요' },
      { id:'fruit_2',  name:'바나나', emoji:'🍌', role:'길쭉하고 달콤한 바나나예요' },
      { id:'fruit_3',  name:'딸기',   emoji:'🍓', role:'빨갛고 새콤달콤한 딸기예요' },
      { id:'fruit_4',  name:'포도',   emoji:'🍇', role:'동글동글 포도알이 모여 있어요' },
      { id:'fruit_5',  name:'수박',   emoji:'🍉', role:'시원한 수박이에요' },
      { id:'fruit_6',  name:'귤',     emoji:'🍊', role:'상큼한 귤이에요' },
      { id:'fruit_7',  name:'레몬',   emoji:'🍋', role:'새콤한 레몬이에요' },
      { id:'fruit_8',  name:'복숭아', emoji:'🍑', role:'말랑말랑 복숭아예요' },
      { id:'fruit_9',  name:'키위',   emoji:'🥝', role:'초록색 키위예요' },
      { id:'fruit_10', name:'체리',   emoji:'🍒', role:'작고 귀여운 체리예요' },
      { id:'fruit_11', name:'파인애플',emoji:'🍍', role:'뾰족뾰족 파인애플이에요' },
      { id:'fruit_12', name:'망고',   emoji:'🥭', role:'달콤한 망고예요' },
      { id:'fruit_13', name:'배',     emoji:'🍐', role:'아삭아삭한 배예요' },
      { id:'fruit_14', name:'블루베리',emoji:'🫐', role:'작고 파란 블루베리예요' },
    ],
    '🍕음식': [
      { id:'food_1',  name:'피자',      emoji:'🍕', role:'치즈가 쭉 늘어나는 피자예요' },
      { id:'food_2',  name:'라면',      emoji:'🍜', role:'따뜻한 라면이에요' },
      { id:'food_3',  name:'밥',        emoji:'🍚', role:'든든한 밥이에요' },
      { id:'food_4',  name:'케이크',    emoji:'🎂', role:'축하할 때 먹는 케이크예요' },
      { id:'food_5',  name:'아이스크림',emoji:'🍦', role:'차갑고 달콤한 아이스크림이에요' },
      { id:'food_6',  name:'햄버거',    emoji:'🍔', role:'맛있는 햄버거예요' },
      { id:'food_7',  name:'초밥',      emoji:'🍣', role:'동글동글 초밥이에요' },
      { id:'food_8',  name:'떡볶이',    emoji:'🌶️', role:'매콤달콤 떡볶이예요' },
      { id:'food_9',  name:'치킨',      emoji:'🍗', role:'바삭바삭 치킨이에요' },
      { id:'food_10', name:'도넛',      emoji:'🍩', role:'동그란 도넛이에요' },
      { id:'food_11', name:'사탕',      emoji:'🍭', role:'달콤한 사탕이에요' },
      { id:'food_12', name:'쿠키',      emoji:'🍪', role:'바삭한 쿠키예요' },
      { id:'food_13', name:'빵',        emoji:'🍞', role:'고소한 빵이에요' },
      { id:'food_14', name:'스파게티',  emoji:'🍝', role:'길쭉길쭉 스파게티예요' },
      { id:'food_15', name:'타코',      emoji:'🌮', role:'바삭한 타코예요' },
    ],
    '🐶동물': [
      { id:'animal_1',  name:'강아지', emoji:'🐶', role:'멍멍 짖는 강아지예요' },
      { id:'animal_2',  name:'고양이', emoji:'🐱', role:'야옹야옹 고양이예요' },
      { id:'animal_3',  name:'토끼',   emoji:'🐰', role:'깡충깡충 토끼예요' },
      { id:'animal_4',  name:'곰',     emoji:'🐻', role:'커다란 곰이에요' },
      { id:'animal_5',  name:'사자',   emoji:'🦁', role:'어흥 사자예요' },
      { id:'animal_6',  name:'코끼리', emoji:'🐘', role:'긴 코를 가진 코끼리예요' },
      { id:'animal_7',  name:'기린',   emoji:'🦒', role:'목이 긴 기린이에요' },
      { id:'animal_8',  name:'펭귄',   emoji:'🐧', role:'뒤뚱뒤뚱 펭귄이에요' },
      { id:'animal_9',  name:'오리',   emoji:'🐥', role:'꽥꽥 오리예요' },
      { id:'animal_10', name:'개구리', emoji:'🐸', role:'개굴개굴 개구리예요' },
      { id:'animal_11', name:'판다',   emoji:'🐼', role:'대나무를 좋아하는 판다예요' },
      { id:'animal_12', name:'호랑이', emoji:'🐯', role:'어흥 호랑이예요' },
      { id:'animal_13', name:'원숭이', emoji:'🐒', role:'장난꾸러기 원숭이예요' },
      { id:'animal_14', name:'돼지',   emoji:'🐷', role:'꿀꿀 돼지예요' },
      { id:'animal_15', name:'닭',     emoji:'🐔', role:'꼬끼오 닭이에요' },
      { id:'animal_16', name:'양',     emoji:'🐑', role:'메에 양이에요' },
    ],
  };

  let selectedCategory = '🚗탈것';
  let selectedVehicleCategory = 'all';
  let selectedCardCount = 8;

  // name = short word under the picture, image = one real vehicle of that kind.
  const VEHICLE_CATEGORIES = [
    { id: 'all', label: '🚗전체', name: '전체', image: 'assets/vehicles/transport/car.png' },
    { id: 'fire', label: '🚒소방', name: '소방', image: 'assets/vehicles/fire/pump_engine.png' },
    { id: 'police', label: '🚓경찰', name: '경찰', image: 'assets/vehicles/police/korean_police_car.png' },
    { id: 'rescue', label: '🚑구조', name: '구조', image: 'assets/vehicles/rescue/ambulance.png' },
    { id: 'construction', label: '🏗️공사', name: '공사', image: 'assets/vehicles/construction/excavator.png' },
    { id: 'transport', label: '🚌교통', name: '교통', image: 'assets/vehicles/transport/bus.png' },
    { id: 'airport', label: '✈️공항', name: '공항', art: '<svg viewBox="0 0 96 96" aria-hidden="true"><path d="M8 54c0-8 10-12 26-12h34c12 0 20 5 20 12s-8 12-20 12H34C18 66 8 62 8 54z" fill="#fff" stroke="#17324a" stroke-width="5" stroke-linejoin="round"/><path d="M40 44L28 18h12l22 26z" fill="#4d96ff" stroke="#17324a" stroke-width="5" stroke-linejoin="round"/><path d="M42 62L32 86h11l21-24z" fill="#4d96ff" stroke="#17324a" stroke-width="5" stroke-linejoin="round"/><path d="M12 46L6 28h10l10 16z" fill="#ff6b5e" stroke="#17324a" stroke-width="5" stroke-linejoin="round"/><path d="M70 49h9" stroke="#17324a" stroke-width="5" stroke-linecap="round"/><circle cx="44" cy="54" r="3" fill="#17324a"/><circle cx="55" cy="54" r="3" fill="#17324a"/></svg>' },
    { id: 'farm', label: '🚜농장', name: '농장', image: 'assets/vehicles/farm/tractor.webp' },
    { id: 'port', label: '⚓항구', name: '항구', image: 'assets/vehicles/port/tugboat.webp' },
    { id: 'road_service', label: '🛣️도로', name: '도로', image: 'assets/vehicles/road_service/road_repair_truck.webp' },
    { id: 'military_special', label: '🛡️특수', name: '특수', image: 'assets/vehicles/military_special/military_truck.webp' },
    { id: 'town', label: '🏘️동네', name: '동네', image: 'assets/vehicles/town/school_van.webp' },
  ];

  // Bold pictograms for the theme buttons that have no photo-like asset.
  const THEME_PICKS = {
    '🚗탈것': { name: '탈것', art: '<img src="./assets/vehicles/transport/car.png" alt="" draggable="false">' },
    '🍎과일': { name: '과일', art: '<svg viewBox="0 0 96 96" aria-hidden="true"><path d="M48 30c-9-8-30-6-32 16-2 20 12 38 22 38 5 0 6-3 10-3s5 3 10 3c10 0 24-18 22-38-2-22-23-24-32-16z" fill="#f0453a" stroke="#8f1d17" stroke-width="5" stroke-linejoin="round"/><path d="M48 30c0-8 2-14 7-19" fill="none" stroke="#7a4a1c" stroke-width="6" stroke-linecap="round"/><path d="M54 21c5-10 16-12 24-9-2 10-12 15-24 9z" fill="#57c244" stroke="#2c7a22" stroke-width="4" stroke-linejoin="round"/><ellipse cx="32" cy="48" rx="6" ry="10" fill="#fff" opacity=".45" transform="rotate(18 32 48)"/></svg>' },
    '🍕음식': { name: '음식', art: '<svg viewBox="0 0 96 96" aria-hidden="true"><path d="M10 26c24-14 52-14 76 0L48 88z" fill="#ffd45a" stroke="#a8641a" stroke-width="5" stroke-linejoin="round"/><path d="M10 26c24-14 52-14 76 0" fill="none" stroke="#d98a2b" stroke-width="12" stroke-linecap="round"/><circle cx="38" cy="40" r="8" fill="#e5412f"/><circle cx="60" cy="44" r="8" fill="#e5412f"/><circle cx="48" cy="62" r="7" fill="#e5412f"/><circle cx="50" cy="32" r="3.5" fill="#3f8f35"/><circle cx="42" cy="54" r="3.5" fill="#3f8f35"/></svg>' },
    '🐶동물': { name: '동물', art: '<svg viewBox="0 0 96 96" aria-hidden="true"><path d="M20 20c-12 4-14 26-8 40 6 6 14 0 16-10z" fill="#8a5a2f" stroke="#4d2f14" stroke-width="5" stroke-linejoin="round"/><path d="M76 20c12 4 14 26 8 40-6 6-14 0-16-10z" fill="#8a5a2f" stroke="#4d2f14" stroke-width="5" stroke-linejoin="round"/><ellipse cx="48" cy="50" rx="30" ry="32" fill="#e8b876" stroke="#4d2f14" stroke-width="5"/><ellipse cx="48" cy="62" rx="15" ry="12" fill="#fff4dc"/><circle cx="36" cy="44" r="5.5" fill="#2b1a0c"/><circle cx="60" cy="44" r="5.5" fill="#2b1a0c"/><ellipse cx="48" cy="56" rx="6.5" ry="5" fill="#2b1a0c"/><path d="M48 61v5m0 0c-3 4-8 4-10 1m10-1c3 4 8 4 10 1" fill="none" stroke="#2b1a0c" stroke-width="3.5" stroke-linecap="round"/></svg>' },
  };

  function getLevelArt(count) {
    const rows = count / 4;
    const cardW = 15, gap = 6;
    const cardH = rows === 2 ? 24 : rows === 3 ? 18 : 14;
    const totalH = rows * cardH + (rows - 1) * gap;
    const top = (96 - totalH) / 2;
    const left = (96 - (4 * cardW + 3 * gap)) / 2;
    const colors = ['#ff8a3d', '#4d96ff', '#57c244', '#ff6fae'];
    let rects = '';
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < 4; c += 1) {
        rects += `<rect x="${left + c * (cardW + gap)}" y="${top + r * (cardH + gap)}" width="${cardW}" height="${cardH}" rx="4" fill="${colors[(r + c) % 4]}" stroke="#17324a" stroke-width="2.5"/>`;
      }
    }
    return `<svg viewBox="0 0 96 96" aria-hidden="true">${rects}</svg>`;
  }

  function getVehicleCategory(id) {
    return VEHICLE_CATEGORIES.find((cat) => cat.id === id) || VEHICLE_CATEGORIES[0];
  }

  function getVehicleCategoryArt(cat) {
    return cat.art || `<img src="./${cat.image}" alt="" draggable="false">`;
  }

  // Fit each picker photo to its measured visible box so small vehicles fill the button.
  function fitPickerImages(root) {
    root?.querySelectorAll?.('.memory-pick-art img').forEach((img) => {
      window.SihyeonVehicleDisplay?.apply(img);
      img.addEventListener('error', () => { window.SihyeonVehicleDisplay?.reset(img); });
    });
  }

  const VEHICLE_ROLE_FALLBACKS = {
    fire: '불이 난 곳에 달려가서 불을 꺼요',
    police: '우리 동네를 안전하게 지켜요',
    rescue: '위험한 곳에서 사람을 도와줘요',
    construction: '공사장에서 무거운 일을 해요',
    transport: '사람들을 태우고 이동해요',
    airport: '공항에서 비행기를 도와줘요',
    farm: '농장에서 일을 도와줘요',
    port: '항구에서 배와 짐을 도와줘요',
    road_service: '도로를 깨끗하고 안전하게 만들어요',
    military_special: '특별한 임무를 해요',
    town: '동네에서 우리를 도와줘요',
  };

  const HINT_COLORS = ['red', 'yellow', 'blue', 'green', 'purple', 'pink'];
  // A four-year-old needs time to look at every open card: about 6 / 9 / 12
  // seconds for 8 / 12 / 16 cards, shown by one calm emptying bar.
  const PREVIEW_MS_BY_COUNT = { 8: 6000, 12: 9000, 16: 12000 };
  const MISMATCH_VISIBLE_MS = 1600;

  function getPreviewMs() {
    return PREVIEW_MS_BY_COUNT[selectedCardCount] || 6000;
  }
  const ROLE_VOICE_TIMEOUT_MS = 15000;

  const state = {
    container: null,
    options: {},
    vehicles: [],
    cards: [],
    flipped: [],
    matched: 0,
    matchedCardUids: new Set(),
    locked: false,
    round: 1,
    destroyed: false,
    isPreviewing: false,
    noticeTimer: null,
    finaleTimer: null,
    previewTimer: null,
    resizeTimer: null,
    handleResizeBound: null,
    pendingVoiceToken: 0,
    cancelRoleWait: null,
    roundToken: 0,
    roundTimers: new Set(),
    seenCards: new Set(),
    seenPairs: {},
    hintPairs: {},
    wrongCount: 0,
    hintColorIndex: 0,
    layoutMode: 'portrait',
    currentScreen: 'game',
    successRewardGiven: false
  };

  function isLandscapeMode() {
    return window.innerWidth > window.innerHeight && window.innerWidth >= 600;
  }

  function getLayoutMode() {
    return isLandscapeMode() ? 'landscape' : 'portrait';
  }

  function playGameVoice(id) {
    if (!id) return Promise.resolve(false);
    if (window.SihyeonVoice && typeof window.SihyeonVoice.play === 'function') {
      return window.SihyeonVoice.play(id).then(() => true).catch(() => false);
    }
    return Promise.resolve(false);
  }

  function speakMemoryPrompt(korean, english) {
    const voice = window.SihyeonVoice;
    if (typeof voice?.speak !== 'function') return Promise.resolve(false);
    const isEnglish = window.SihyeonPlaySettings?.getLanguage?.() === 'en';
    return voice.speak(isEnglish ? english : korean, {
      lang: isEnglish ? 'en-US' : 'ko-KR', rate: isEnglish ? 0.88 : 0.92, pitch: 1.04
    }).catch(() => false);
  }

  function scheduleRoundTimeout(callback, ms) {
    const token = state.roundToken;
    const timer = window.setTimeout(() => {
      state.roundTimers.delete(timer);
      if (state.destroyed || token !== state.roundToken) return;
      callback();
    }, ms);
    state.roundTimers.add(timer);
    return timer;
  }

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      .memory-game-container {
        position: relative;
        width: 100%;
        height: 100%;
        min-height: 0;
        padding: 8px 10px 12px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        color: #17324a;
        overflow: hidden;
        font-family: 'Jua', sans-serif;
      }

      .memory-game-container.memory-portrait {
        display: flex;
        flex-direction: column;
      }

      /* The public game shell keeps its back button fixed above the game.
         Leave its full touch area clear before the portrait control rows. */
      .game-play-body .memory-game-container.memory-portrait {
        padding-top: max(72px, calc(env(safe-area-inset-top, 0px) + 64px));
      }

      .memory-game-container.memory-landscape {
        display: grid;
        grid-template-columns: clamp(320px, 36vw, 460px) minmax(0, 1fr);
        grid-template-rows: minmax(0, 1fr);
        gap: clamp(10px, 1.6vw, 20px);
        padding: max(10px, env(safe-area-inset-top)) max(12px, env(safe-area-inset-right)) max(10px, env(safe-area-inset-bottom)) max(12px, env(safe-area-inset-left));
      }

      .memory-land-left {
        min-height: 0;
        min-width: 0;
        display: grid;
        grid-template-rows: auto minmax(0, 1fr);
        gap: 8px;
      }

      /* Compact header: the 68px back button of the game shell floats over its left end. */
      .memory-land-title-card {
        min-height: 68px;
        padding: 4px 12px 4px 80px;
        display: flex;
        align-items: center;
        gap: 10px;
        border: 0;
        background: transparent;
      }

      .memory-land-title-emoji {
        font-size: clamp(30px, 3.4vw, 44px);
        line-height: 1;
        white-space: nowrap;
      }

      .memory-land-title {
        font-size: clamp(22px, 2.5vw, 32px);
        font-weight: 900;
        line-height: 1.08;
        color: #fff;
        text-shadow: 0 2px 0 rgba(0,0,0,0.2);
        white-space: nowrap;
      }

      .memory-land-sub {
        display: none;
      }

      .memory-land-main {
        min-height: 0;
        min-width: 0;
        display: grid;
      }

      /* Picker = one grid of square picture buttons (picture first, name under). */
      .memory-control-panel {
        flex-shrink: 0;
        width: 100%;
        max-width: 500px;
        margin: 0 auto;
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 10px;
        padding: 0;
        align-content: start;
      }

      .memory-landscape .memory-control-panel {
        max-width: none;
        min-height: 0;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        border: 4px solid #fff;
        border-radius: 28px;
        background: rgba(255,255,255,0.72);
        box-shadow: 0 12px 28px rgba(0,0,0,0.13);
        padding: 10px;
        overflow-x: hidden;
        overflow-y: auto;
        scrollbar-width: none;
        align-self: start;
        max-height: 100%;
      }

      .memory-control-panel::-webkit-scrollbar {
        display: none;
      }

      .memory-filter-row {
        display: contents;
      }

      .memory-level-chip { order: 1; }
      .memory-category-picker-btn { order: 2; }
      .memory-cat-chip { order: 3; }
      .memory-landscape .memory-category-picker-btn { order: 4; grid-column: span 2; }

      .memory-cat-chip,
      .memory-level-chip,
      .memory-vehicle-cat-chip,
      .memory-category-picker-btn {
        position: relative;
        min-width: 0;
        min-height: 88px;
        aspect-ratio: 1 / 1;
        padding: 6px 4px 7px;
        border-radius: 22px;
        background: #fff;
        border: 4px solid #fff;
        box-shadow: 0 5px 0 rgba(0,0,0,0.16);
        font-weight: 900;
        cursor: pointer;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
        color: #17324a;
        font-family: inherit;
        line-height: 1;
        display: grid;
        grid-template-rows: minmax(0, 1fr) auto;
        justify-items: center;
        align-items: center;
        gap: 3px;
        overflow: hidden;
      }

      .memory-landscape .memory-category-picker-btn {
        aspect-ratio: auto;
        height: 100%;
        grid-template-rows: none;
        grid-template-columns: minmax(0, 0.8fr) auto;
        gap: 8px;
        padding: 6px 12px;
      }

      .memory-pick-art {
        position: relative;
        align-self: stretch;
        justify-self: stretch;
        min-height: 0;
        min-width: 0;
        overflow: hidden;
        pointer-events: none;
      }

      .memory-pick-art > img,
      .memory-pick-art > svg {
        position: absolute;
        inset: 0;
        margin: auto;
        display: block;
        width: 100%;
        height: 100%;
        max-width: 110px;
        max-height: 110px;
        object-fit: contain;
      }

      .memory-pick-label {
        max-width: 100%;
        font-size: clamp(16px, 1.7vw, 20px);
        line-height: 1.1;
        white-space: nowrap;
        pointer-events: none;
      }

      .memory-cat-chip:active,
      .memory-level-chip:active,
      .memory-vehicle-cat-chip:active,
      .memory-category-picker-btn:active {
        transform: translateY(3px);
        box-shadow: 0 2px 0 rgba(0,0,0,0.16);
      }

      .memory-level-chip {
        background: #fffdf0;
        border-color: #ffd54a;
        color: #8a6200;
      }

      .memory-category-picker-btn {
        background: linear-gradient(180deg,#ffffff 0%,#b8edff 100%);
        border-color: #7cc8f5;
        color: #0d47a1;
      }

      .memory-level-chip.active,
      .memory-cat-chip.active,
      .memory-vehicle-cat-chip.active {
        background: linear-gradient(180deg,#fff7c9 0%,#ffd84d 100%);
        border-color: #ff8a00;
        color: #17324a;
        box-shadow: 0 5px 0 rgba(230,81,0,0.32), 0 0 0 3px rgba(255,138,0,0.28);
      }

      .memory-level-chip.active::after,
      .memory-cat-chip.active::after,
      .memory-vehicle-cat-chip.active::after {
        content: '';
        position: absolute;
        top: 5px;
        right: 5px;
        width: 22px;
        height: 22px;
        border-radius: 50%;
        background: #ff8a00 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5' fill='none' stroke='%23fff' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center / 15px no-repeat;
      }

      .memory-board {
        flex: 1;
        min-height: 0;
        display: grid;
        gap: clamp(7px, 2vw, 12px);
        align-items: stretch;
        justify-items: stretch;
      }

      .memory-landscape .memory-board {
        width: 100%;
        height: 100%;
        min-height: 0;
        border: 6px solid rgba(255,255,255,0.78);
        border-radius: 34px;
        background: rgba(255,255,255,0.22);
        box-shadow: 0 12px 28px rgba(0,0,0,0.13);
        padding: clamp(10px, 1.5vw, 18px);
      }

      .memory-board.count-8 {
        grid-template-columns: repeat(4, minmax(0, 1fr));
        grid-template-rows: repeat(2, minmax(0, 1fr));
      }

      .memory-board.count-12 {
        grid-template-columns: repeat(4, minmax(0, 1fr));
        grid-template-rows: repeat(3, minmax(0, 1fr));
      }

      .memory-board.count-16 {
        grid-template-columns: repeat(4, minmax(0, 1fr));
        grid-template-rows: repeat(4, minmax(0, 1fr));
      }

      .memory-card {
        position: relative;
        width: 100%;
        height: 100%;
        min-height: 0;
        border: 0;
        background: transparent;
        perspective: 900px;
        cursor: pointer;
        touch-action: manipulation;
      }

      .memory-card:active .memory-card-inner {
        transform: scale(0.96);
      }

      .memory-card.is-open:active .memory-card-inner,
      .memory-card.is-matched:active .memory-card-inner,
      .memory-card.is-preview:active .memory-card-inner {
        transform: rotateY(180deg) scale(0.96);
      }

      .memory-card-inner {
        position: absolute;
        inset: 0;
        transform-style: preserve-3d;
        transition: transform 0.38s cubic-bezier(0.2,0.8,0.2,1);
      }

      .memory-card.is-open .memory-card-inner,
      .memory-card.is-matched .memory-card-inner,
      .memory-card.is-preview .memory-card-inner {
        transform: rotateY(180deg);
      }

      .memory-card-face {
        position: absolute;
        inset: 0;
        backface-visibility: hidden;
        border-radius: clamp(16px, 4vw, 24px);
        display: grid;
        place-items: center;
        overflow: hidden;
      }

      .memory-card-back {
        background: radial-gradient(circle at 30% 20%, rgba(255,255,255,0.72), transparent 30%),
                    linear-gradient(45deg, #48d3b5, #8ee36f, #5fc9ff, #48d3b5);
        background-size: 260% 260%;
        animation: magicRainbow 5s ease infinite;
        border: 5px solid #fff;
        box-shadow: inset 0 0 18px rgba(255,255,255,0.72), 0 7px 0 rgba(0,0,0,0.18);
        color: #fff;
      }

      .memory-card-back::before {
        content: '🌟';
        font-size: clamp(42px, 13vw, 76px);
        filter: drop-shadow(0 4px 6px rgba(0,0,0,0.26));
        animation: starPulse 1.5s ease-in-out infinite alternate;
      }

      @keyframes magicRainbow {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }

      @keyframes starPulse {
        0% { transform: scale(0.86) rotate(-12deg); opacity: 0.9; }
        100% { transform: scale(1.16) rotate(12deg); opacity: 1; }
      }

      .memory-card.hint-red:not(.is-open):not(.is-matched):not(.is-preview) .memory-card-back {
        border-color: #ff5a6f;
        box-shadow: inset 0 0 18px rgba(255,255,255,0.72), 0 7px 0 rgba(0,0,0,0.18), 0 0 0 5px rgba(255,90,111,0.34), 0 0 22px rgba(255,90,111,0.68);
        animation: magicRainbow 5s ease infinite, memoryHintPulseRed 1.35s ease-in-out infinite alternate;
      }

      .memory-card.hint-yellow:not(.is-open):not(.is-matched):not(.is-preview) .memory-card-back {
        border-color: #ffd23f;
        box-shadow: inset 0 0 18px rgba(255,255,255,0.72), 0 7px 0 rgba(0,0,0,0.18), 0 0 0 5px rgba(255,210,63,0.34), 0 0 22px rgba(255,210,63,0.68);
        animation: magicRainbow 5s ease infinite, memoryHintPulseYellow 1.35s ease-in-out infinite alternate;
      }

      .memory-card.hint-blue:not(.is-open):not(.is-matched):not(.is-preview) .memory-card-back {
        border-color: #4d96ff;
        box-shadow: inset 0 0 18px rgba(255,255,255,0.72), 0 7px 0 rgba(0,0,0,0.18), 0 0 0 5px rgba(77,150,255,0.34), 0 0 22px rgba(77,150,255,0.68);
        animation: magicRainbow 5s ease infinite, memoryHintPulseBlue 1.35s ease-in-out infinite alternate;
      }

      .memory-card.hint-green:not(.is-open):not(.is-matched):not(.is-preview) .memory-card-back {
        border-color: #69db7c;
        box-shadow: inset 0 0 18px rgba(255,255,255,0.72), 0 7px 0 rgba(0,0,0,0.18), 0 0 0 5px rgba(105,219,124,0.34), 0 0 22px rgba(105,219,124,0.68);
        animation: magicRainbow 5s ease infinite, memoryHintPulseGreen 1.35s ease-in-out infinite alternate;
      }

      .memory-card.hint-purple:not(.is-open):not(.is-matched):not(.is-preview) .memory-card-back {
        border-color: #b197fc;
        box-shadow: inset 0 0 18px rgba(255,255,255,0.72), 0 7px 0 rgba(0,0,0,0.18), 0 0 0 5px rgba(177,151,252,0.34), 0 0 22px rgba(177,151,252,0.68);
        animation: magicRainbow 5s ease infinite, memoryHintPulsePurple 1.35s ease-in-out infinite alternate;
      }

      .memory-card.hint-pink:not(.is-open):not(.is-matched):not(.is-preview) .memory-card-back {
        border-color: #ff8cc6;
        box-shadow: inset 0 0 18px rgba(255,255,255,0.72), 0 7px 0 rgba(0,0,0,0.18), 0 0 0 5px rgba(255,140,198,0.34), 0 0 22px rgba(255,140,198,0.68);
        animation: magicRainbow 5s ease infinite, memoryHintPulsePink 1.35s ease-in-out infinite alternate;
      }

      @keyframes memoryHintPulseRed {
        from { filter: drop-shadow(0 0 0 rgba(255,90,111,0)); }
        to { filter: drop-shadow(0 0 12px rgba(255,90,111,0.72)); }
      }

      @keyframes memoryHintPulseYellow {
        from { filter: drop-shadow(0 0 0 rgba(255,210,63,0)); }
        to { filter: drop-shadow(0 0 12px rgba(255,210,63,0.72)); }
      }

      @keyframes memoryHintPulseBlue {
        from { filter: drop-shadow(0 0 0 rgba(77,150,255,0)); }
        to { filter: drop-shadow(0 0 12px rgba(77,150,255,0.72)); }
      }

      @keyframes memoryHintPulseGreen {
        from { filter: drop-shadow(0 0 0 rgba(105,219,124,0)); }
        to { filter: drop-shadow(0 0 12px rgba(105,219,124,0.72)); }
      }

      @keyframes memoryHintPulsePurple {
        from { filter: drop-shadow(0 0 0 rgba(177,151,252,0)); }
        to { filter: drop-shadow(0 0 12px rgba(177,151,252,0.72)); }
      }

      @keyframes memoryHintPulsePink {
        from { filter: drop-shadow(0 0 0 rgba(255,140,198,0)); }
        to { filter: drop-shadow(0 0 12px rgba(255,140,198,0.72)); }
      }

      .memory-card-front {
        transform: rotateY(180deg);
        background: linear-gradient(180deg,#ffffff 0%,#fff5bd 100%);
        border: 5px solid #fff;
        box-shadow: 0 7px 0 rgba(0,0,0,0.18), inset 0 3px 0 rgba(255,255,255,0.55);
      }

      .memory-card-front img {
        width: 100%;
        height: 100%;
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        filter: drop-shadow(0 7px 0 rgba(0,0,0,0.12));
        transform: scale(var(--vehicle-scale, 1.16));
      }

      .memory-card-fallback {
        font-size: clamp(48px, 15vw, 82px);
      }

      .memory-card-front .memory-emoji-face {
        font-size: clamp(56px, 18vw, 94px);
        line-height: 1;
        filter: drop-shadow(0 6px 0 rgba(0,0,0,0.15));
      }

      .memory-card.is-matched {
        z-index: 10;
      }

      .memory-card.is-matched .memory-card-face {
        border-color: #7ed957;
        box-shadow: 0 7px 0 rgba(34,120,54,0.26), 0 0 0 6px rgba(126,217,87,0.35);
      }

      .memory-card.is-matched .memory-card-front::after {
        content: '⭐';
        position: absolute;
        right: 7px;
        top: 5px;
        z-index: 2;
        font-size: clamp(20px, 6vw, 34px);
        filter: drop-shadow(0 3px 0 rgba(0,0,0,0.18));
        animation: matchedStarPop 0.42s ease-out;
      }

      @keyframes matchedStarPop {
        0% { transform: scale(0.2) rotate(-20deg); opacity: 0; }
        70% { transform: scale(1.24) rotate(8deg); opacity: 1; }
        100% { transform: scale(1) rotate(0deg); opacity: 1; }
      }

      .memory-card.is-matched .memory-card-inner {
        animation: cardBounce 0.56s cubic-bezier(0.2, 0.8, 0.2, 1);
      }

      @keyframes cardBounce {
        0% { transform: rotateY(180deg) scale(1); }
        50% { transform: rotateY(180deg) scale(1.12) translateY(-8px); }
        100% { transform: rotateY(180deg) scale(1); }
      }

      .memory-card.is-wrong .memory-card-inner {
        animation: wrongShake 0.46s ease-in-out;
      }

      @keyframes wrongShake {
        0%, 100% { transform: rotateY(180deg) translateX(0); }
        20% { transform: rotateY(180deg) translateX(-7px); }
        40% { transform: rotateY(180deg) translateX(7px); }
        60% { transform: rotateY(180deg) translateX(-5px); }
        80% { transform: rotateY(180deg) translateX(5px); }
      }

      .memory-card.is-finale .memory-card-inner {
        animation: finaleDance 1.5s infinite alternate;
      }

      @keyframes finaleDance {
        0% { transform: rotateY(180deg) translateY(0) rotate(0deg); }
        33% { transform: rotateY(180deg) translateY(-8px) rotate(-3deg); }
        66% { transform: rotateY(180deg) translateY(0) rotate(3deg); }
        100% { transform: rotateY(180deg) translateY(-8px) rotate(0deg); }
      }

      .memory-speech-banner {
        position: absolute;
        left: 50%;
        bottom: 16px;
        z-index: 16;
        transform: translateX(-50%);
        width: min(92vw, 560px);
        min-height: 54px;
        padding: 12px 18px;
        border-radius: 999px;
        border: 5px solid #fff;
        background: linear-gradient(180deg,#ffffff 0%,#fff4a7 100%);
        box-shadow: 0 8px 0 rgba(0,0,0,0.18);
        color: #17324a;
        text-align: center;
        font-size: clamp(20px, 5.4vw, 30px);
        font-weight: 900;
        line-height: 1.14;
        display: grid;
        place-items: center;
        pointer-events: none;
        animation: speechPop 0.22s ease-out;
      }

      /* Landscape: speak from the left column so no card is ever covered. */
      .memory-landscape .memory-speech-banner {
        left: max(12px, env(safe-area-inset-left));
        bottom: max(12px, env(safe-area-inset-bottom));
        width: clamp(320px, 36vw, 460px);
        transform: none;
        animation: memorySpeechPopLeft 0.22s ease-out;
        font-size: clamp(20px, 2.3vw, 28px);
      }

      @keyframes memorySpeechPopLeft {
        from { opacity: 0; transform: translateY(12px) scale(0.94); }
        to { opacity: 1; transform: none; }
      }

      .memory-speech-banner.preview {
        background: linear-gradient(180deg,#ffffff 0%,#c9f7ff 100%);
        color: #0d47a1;
        overflow: hidden;
        padding-bottom: 20px;
      }

      /* Calm countdown: one bar that empties once while the cards stay open. */
      .memory-speech-banner.preview::before,
      .memory-speech-banner.preview::after {
        content: '';
        position: absolute;
        left: 22px;
        right: 22px;
        bottom: 7px;
        height: 8px;
        border-radius: 999px;
      }

      .memory-speech-banner.preview::before {
        background: rgba(13,71,161,0.16);
      }

      .memory-speech-banner.preview::after {
        background: #2f9bff;
        transform-origin: left center;
        animation: memoryPreviewCountdown var(--memory-preview-ms, 6000ms) linear forwards;
      }

      @keyframes memoryPreviewCountdown {
        from { transform: scaleX(1); }
        to { transform: scaleX(0); }
      }

      @keyframes speechPop {
        from { opacity: 0; transform: translateX(-50%) translateY(12px) scale(0.94); }
        to { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); }
      }

      .memory-success-panel {
        position: absolute;
        inset: 0;
        z-index: 20;
        display: grid;
        place-items: center;
        padding: 18px;
        background: rgba(255,122,26,0.18);
        backdrop-filter: blur(4px);
        animation: fadeIn 0.4s ease-out;
      }

      @keyframes fadeIn {
        from { opacity: 0; transform: scale(0.94); }
        to { opacity: 1; transform: scale(1); }
      }

      .memory-success-box {
        width: min(92vw, 520px);
        border-radius: 28px;
        background: rgba(255,255,255,0.96);
        border: 6px solid #fff;
        box-shadow: 0 12px 0 rgba(0,0,0,0.2);
        padding: 24px 18px;
        text-align: center;
        display: grid;
        gap: 14px;
      }

      .memory-success-icon {
        font-size: clamp(72px, 22vw, 120px);
        line-height: 1;
        animation: starPulse 1s infinite alternate;
      }

      .memory-success-title {
        font-size: clamp(28px, 8vw, 44px);
        line-height: 1.08;
        font-weight: 900;
        color: #17324a;
      }

      .memory-success-actions {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 10px;
      }

      .memory-game-btn {
        min-height: 72px;
        white-space: nowrap;
        padding: 8px 13px;
        border-radius: 999px;
        background: linear-gradient(180deg,#fff 0%,#ffe577 100%);
        border: 4px solid #fff;
        box-shadow: 0 6px 0 rgba(0,0,0,0.16);
        color: #17324a;
        font: inherit;
        font-size: 20px;
        font-weight: 900;
        cursor: pointer;
      }

      .memory-game-btn:active {
        transform: translateY(4px);
        box-shadow: 0 2px 0 rgba(0,0,0,0.18);
      }

      .memory-category-sheet {
        position: absolute;
        inset: 0;
        z-index: 30;
        display: grid;
        align-items: end;
        background: rgba(0,0,0,0.24);
        animation: sheetFadeIn 0.18s ease-out;
      }

      @keyframes sheetFadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }

      .memory-category-sheet-box {
        width: 100%;
        max-height: 88vh;
        grid-template-rows: auto minmax(0, 1fr);
        padding: 14px 14px calc(16px + env(safe-area-inset-bottom));
        border-radius: 28px 28px 0 0;
        border: 6px solid #fff;
        border-bottom: 0;
        background: linear-gradient(180deg,#ffffff 0%,#eefaff 100%);
        box-shadow: 0 -10px 28px rgba(0,0,0,0.22);
        display: grid;
        gap: 12px;
        animation: sheetSlideUp 0.22s cubic-bezier(0.2,0.8,0.2,1);
      }

      .memory-landscape .memory-category-sheet {
        align-items: center;
        justify-items: center;
      }

      .memory-landscape .memory-category-sheet-box {
        width: min(900px, 94vw);
        max-height: 94vh;
        border-radius: 30px;
        border-bottom: 6px solid #fff;
      }

      @keyframes sheetSlideUp {
        from { transform: translateY(24px); }
        to { transform: translateY(0); }
      }

      .memory-category-sheet-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      .memory-category-sheet-title {
        font-size: clamp(23px, 6vw, 34px);
        font-weight: 900;
        color: #17324a;
        line-height: 1.05;
      }

      .memory-category-sheet-close {
        flex: 0 0 auto;
        width: 68px;
        height: 68px;
        border-radius: 999px;
        border: 4px solid #fff;
        background: linear-gradient(180deg,#fff 0%,#ffe577 100%);
        box-shadow: 0 5px 0 rgba(0,0,0,0.16);
        color: #17324a;
        font-family: inherit;
        font-size: 30px;
        font-weight: 900;
        cursor: pointer;
      }

      .memory-category-sheet-close:active {
        transform: translateY(3px);
        box-shadow: 0 2px 0 rgba(0,0,0,0.16);
      }

      .memory-category-sheet-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
        gap: 10px;
        overflow-y: auto;
        padding: 4px 4px 8px;
      }

      .memory-landscape .memory-category-sheet-grid {
        grid-template-columns: repeat(6, minmax(88px, 1fr));
      }

      .memory-loading,
      .memory-error {
        flex: 1;
        display: grid;
        place-items: center;
        padding: 26px;
        text-align: center;
        color: #fff;
        font-size: clamp(22px, 6vw, 32px);
        text-shadow: 0 2px 0 rgba(0,0,0,0.2);
      }

      @media (max-width: 620px) {
        .memory-game-container {
          padding: 7px 8px 10px;
          gap: 8px;
        }

        .memory-board {
          gap: 7px;
        }

        .memory-card-face {
          border-width: 4px;
        }

        .memory-card-front img {
          width: 100%;
          height: 100%;
          max-width: 100%;
          max-height: 100%;
          transform: scale(var(--vehicle-scale, 1.18));
        }

        .memory-category-sheet-grid {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
      }

      @media (max-height: 720px) {
        .memory-board {
          gap: 6px;
        }
      }

      @media (max-height: 620px) {
        .memory-speech-banner {
          bottom: 10px;
          min-height: 46px;
          padding: 9px 14px;
          border-width: 4px;
        }

        .memory-category-sheet-box {
          padding-top: 10px;
          gap: 8px;
        }

        .memory-category-sheet-title {
          font-size: 22px;
        }
      }

      /* Very short landscape (a phone on its side): two rows of four keep
         every picker button at 88px instead of shrinking it. */
      @media (orientation: landscape) and (max-height: 430px) {
        .memory-game-container.memory-landscape {
          grid-template-columns: 412px minmax(0, 1fr);
          gap: 10px;
          padding: 8px 10px;
        }

        .memory-landscape .memory-control-panel {
          grid-template-columns: repeat(4, minmax(0, 1fr));
          padding: 8px;
          border-radius: 22px;
        }

        .memory-landscape .memory-category-picker-btn {
          order: 2;
          grid-column: auto;
          aspect-ratio: 1 / 1;
          height: auto;
          grid-template-columns: none;
          grid-template-rows: minmax(0, 1fr) auto;
          gap: 3px;
          padding: 6px 4px 7px;
        }

        .memory-landscape .memory-board {
          gap: 6px;
          padding: 8px;
          border-width: 4px;
          border-radius: 24px;
        }

        .memory-landscape .memory-speech-banner {
          left: 10px;
          bottom: 8px;
          width: 412px;
          min-height: 42px;
          font-size: 18px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function shuffle(list) {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function normalizeVehicle(vehicle, index) {
    const file = vehicle.file || vehicle.src || '';
    const baseId = vehicle.id || `${file}-${index}`;
    const name = vehicle.name_ko || vehicle.name || vehicle.title || vehicle.id || `vehicle-${index}`;
    const category = vehicle.category || 'transport';
    const role = vehicle.role_ko
      || vehicle.work_ko
      || vehicle.job_ko
      || vehicle.desc_ko
      || vehicle.description_ko
      || vehicle.sound_ko
      || VEHICLE_ROLE_FALLBACKS[category]
      || '멋진 일을 해요';

    const scaleValue = Number(vehicle.scale || vehicle.image_scale || vehicle.card_scale || 0);
    const scale = Number.isFinite(scaleValue) && scaleValue > 0 ? scaleValue : null;

    return {
      ...vehicle,
      id: baseId,
      baseId,
      name,
      file,
      category,
      role,
      sound: vehicle.sound_ko || role,
      scale,
      voiceNameId: vehicle.voice_name_id || vehicle.voiceNameId || vehicle.name_voice_id || vehicle.nameVoiceId || vehicle.name_audio_id || vehicle.nameAudioId || '',
      voiceRoleId: vehicle.voice_role_id || vehicle.voiceRoleId || vehicle.role_voice_id || vehicle.roleVoiceId || vehicle.work_voice_id || vehicle.workVoiceId || vehicle.sound_id || vehicle.soundId || vehicle.audio_id || vehicle.audioId || '',
    };
  }

  async function fetchMemoryVehicles() {
    const response = await fetch(MANIFEST_URL, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`Vehicle manifest load failed: ${response.status}`);

    const manifest = await response.json();
    const vehicles = Array.isArray(manifest.vehicles) ? manifest.vehicles : [];

    const available = vehicles.map(normalizeVehicle).filter((vehicle) => vehicle.file);
    if (!available.length) throw new Error('Vehicle manifest has no usable cards.');
    return available;
  }

  function pickRoundVehicles() {
    const pool = selectedVehicleCategory === 'all'
      ? state.vehicles
      : state.vehicles.filter((vehicle) => vehicle.category === selectedVehicleCategory);
    const sourcePool = pool.length ? pool : state.vehicles;
    const pairCount = Math.floor(selectedCardCount / 2);
    if (!sourcePool.length) return [];

    let expanded = [...sourcePool];
    while (expanded.length < pairCount) expanded = expanded.concat(sourcePool);

    const source = shuffle(expanded).slice(0, pairCount);

    return shuffle(source.flatMap((vehicle, index) => {
      // Children match the picture, not the invisible copy number. Several
      // pairs may share a picture when a category has fewer vehicle types.
      const pairKey = `vehicle:${vehicle.file}`;
      const copyId = `${vehicle.baseId || vehicle.id}-${index}`;
      return [
        { ...vehicle, id: copyId, pairKey, uid: `${copyId}-a` },
        { ...vehicle, id: copyId, pairKey, uid: `${copyId}-b` }
      ];
    }));
  }

  function pickRoundEmoji() {
    const pool = EMOJI_CATEGORIES[selectedCategory] || [];
    const pairCount = Math.floor(selectedCardCount / 2);
    if (!pool.length) return [];

    let expanded = [...pool];
    while (expanded.length < pairCount) expanded = expanded.concat(pool);

    const picked = shuffle(expanded).slice(0, pairCount);

    return shuffle(picked.flatMap((item, index) => {
      const pairKey = `emoji:${item.emoji}`;
      const copyId = `${item.id}-${index}`;
      return [
        { ...item, id: copyId, pairKey, uid: `${copyId}-a`, isEmoji: true },
        { ...item, id: copyId, pairKey, uid: `${copyId}-b`, isEmoji: true }
      ];
    }));
  }

  function render(container, options = {}) {
    destroy();
    injectStyle();

    state.container = container;
    state.options = options;
    state.destroyed = false;
    state.round = 1;
    state.layoutMode = getLayoutMode();
    state.currentScreen = 'game';
    state.successRewardGiven = false;

    container.innerHTML = `
      <div class="memory-game-container memory-${state.layoutMode}">
        <div class="memory-loading">자동차 카드를 준비하고 있어요!</div>
      </div>
    `;

    state.handleResizeBound = handleResize;
    window.addEventListener('resize', state.handleResizeBound);
    window.addEventListener('orientationchange', state.handleResizeBound);

    const renderToken = state.roundToken;
    fetchMemoryVehicles()
      .then((vehicles) => {
        if (state.destroyed || renderToken !== state.roundToken) return;
        state.vehicles = vehicles;
        startRound();
      })
      .catch((error) => {
        if (!state.container || state.destroyed || renderToken !== state.roundToken) return;
        console.warn(error);
        state.container.innerHTML = `
          <div class="memory-game-container memory-${getLayoutMode()}">
            <div class="memory-error">자동차 카드를 불러오지 못했어요.</div>
          </div>
        `;
      });
  }

  function startRound() {
    if (!state.container) return;

    clearTimers();

    state.cards = selectedCategory === '🚗탈것'
      ? pickRoundVehicles()
      : pickRoundEmoji();

    state.flipped = [];
    state.matched = 0;
    state.matchedCardUids = new Set();
    state.locked = false;
    state.isPreviewing = false;
    state.seenCards = new Set();
    state.seenPairs = {};
    state.hintPairs = {};
    state.wrongCount = 0;
    state.hintColorIndex = 0;
    state.currentScreen = 'game';
    state.successRewardGiven = false;

    renderMemoryBoard();
    speakMemoryPrompt('카드 두 장을 잘 보고 같은 그림을 찾아요!', 'Look at the cards and find the matching pictures!');
    startPreview();
  }

  function getLevelBarMarkup() {
    return `
      <div class="memory-filter-row memory-level-row" aria-label="카드 개수 선택">
        ${[8, 12, 16].map(num => `
          <button class="memory-level-chip ${selectedCardCount === num ? 'active' : ''}"
            type="button" data-count="${num}" aria-pressed="${selectedCardCount === num}"
            aria-label="${num === 8 ? '8장 쉬움' : num === 12 ? '12장 보통' : '16장 도전'}">
            <span class="memory-pick-art">${getLevelArt(num)}</span>
            <span class="memory-pick-label">${num}장</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  function getCategoryBarMarkup() {
    return `
      <div class="memory-filter-row memory-main-cat-row" aria-label="카테고리 선택">
        ${['🚗탈것', ...Object.keys(EMOJI_CATEGORIES)].map(cat => `
          <button class="memory-cat-chip ${selectedCategory === cat ? 'active' : ''}"
            type="button" data-cat="${cat}" aria-pressed="${selectedCategory === cat}" aria-label="${THEME_PICKS[cat]?.name || cat}">
            <span class="memory-pick-art">${THEME_PICKS[cat]?.art || ''}</span>
            <span class="memory-pick-label">${THEME_PICKS[cat]?.name || cat}</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  function getPickerButtonMarkup() {
    return selectedCategory === '🚗탈것'
      ? `
        <button class="memory-category-picker-btn" type="button" data-action="open-category-sheet"
          aria-label="자동차 종류 바꾸기, 지금은 ${getVehicleCategory(selectedVehicleCategory).name}">
          <span class="memory-pick-art">${getVehicleCategoryArt(getVehicleCategory(selectedVehicleCategory))}</span>
          <span class="memory-pick-label">${getVehicleCategory(selectedVehicleCategory).name} 바꾸기</span>
        </button>
      `
      : '';
  }

  function getControlPanelMarkup() {
    return `
      <div class="memory-control-panel ${selectedCategory === '🚗탈것' ? 'has-picker' : 'no-picker'}">
        ${getLevelBarMarkup()}
        ${getCategoryBarMarkup()}
        ${getPickerButtonMarkup()}
      </div>
    `;
  }

  function getCardClass(card, index) {
    const classes = ['memory-card'];

    if (state.isPreviewing) classes.push('is-preview');
    if (state.matchedCardUids.has(card.uid)) classes.push('is-matched');
    if (state.flipped.some((item) => item.index === index)) classes.push('is-open');

    return classes.join(' ');
  }

  function getBoardMarkup() {
    return `
      <div class="memory-board count-${selectedCardCount}" role="grid" aria-label="카드 맞추기">
        ${state.cards.map((card, index) => {
          const scale = Number(card.scale || 0);
          const scaleStyle = scale > 0 ? ` style="--vehicle-scale:${escapeAttr(scale)}"` : '';

          return `
            <button class="${getCardClass(card, index)}" type="button" data-index="${index}" data-card-uid="${escapeAttr(card.uid)}" data-pair-key="${escapeAttr(card.pairKey)}" aria-label="카드">
              <span class="memory-card-inner">
                <span class="memory-card-face memory-card-back"></span>
                <span class="memory-card-face memory-card-front">
                  ${card.isEmoji
                    ? `<span class="memory-emoji-face">${card.emoji}</span>`
                    : `<img src="./${card.file}" alt="${escapeAttr(card.name)}" draggable="false"${scaleStyle}>
                       <span class="memory-card-fallback" hidden>🚗</span>`
                  }
                </span>
              </span>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function getMemorySuccessMarkup() {
    if (state.currentScreen !== 'success') return '';

    return `
      <div class="memory-success-panel">
        <div class="memory-success-box">
          <div class="memory-success-icon">🏆</div>
          <div class="memory-success-title">다 찾았다!<br>다음 판 갈까?</div>
          <div class="memory-success-actions">
            <button class="memory-game-btn" type="button" data-action="restart-success">다시 하기</button>
            <button class="memory-game-btn" type="button" data-action="next">다음 판!</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderMemoryBoard() {
    const layoutMode = getLayoutMode();
    state.layoutMode = layoutMode;

    if (layoutMode === 'landscape') {
      state.container.innerHTML = `
        <div class="memory-game-container memory-landscape">
          <aside class="memory-land-left">
            <div class="memory-land-title-card">
              <div class="memory-land-title-emoji" aria-hidden="true">🃏</div>
              <div class="memory-land-title">짝맞추기</div>
              <div class="memory-land-sub">카드를 기억해서<br>같은 짝을 찾아요</div>
            </div>
            ${getControlPanelMarkup()}
          </aside>

          <main class="memory-land-main">
            ${getBoardMarkup()}
          </main>

          ${getMemorySuccessMarkup()}
        </div>
      `;
    } else {
      state.container.innerHTML = `
        <div class="memory-game-container memory-portrait">
          ${getControlPanelMarkup()}
          ${getBoardMarkup()}
          ${getMemorySuccessMarkup()}
        </div>
      `;
    }

    bindBoardEvents();
    refreshFlippedElements();
    applyHintClasses();
  }

  function refreshFlippedElements() {
    if (!state.container || !state.flipped.length) return;

    state.flipped = state.flipped.map((item) => ({
      ...item,
      el: state.container.querySelector(`.memory-card[data-index="${item.index}"]`)
    })).filter((item) => item.el);
  }

  function bindBoardEvents() {
    const root = state.container;
    if (!root) return;

    root.querySelector('[data-action="open-category-sheet"]')?.addEventListener('click', openCategorySheet);
    fitPickerImages(root.querySelector('.memory-control-panel'));

    root.querySelectorAll('.memory-card').forEach((card) => {
      card.addEventListener('click', () => handleMemoryCardClick(Number(card.dataset.index)));
    });

    root.querySelectorAll('.memory-card-front img').forEach((img) => {
      window.SihyeonVehicleDisplay?.apply(img);
      img.addEventListener('error', () => {
        window.SihyeonVehicleDisplay?.reset(img);
        img.hidden = true;
        if (img.nextElementSibling) img.nextElementSibling.hidden = false;
      });
    });

    root.querySelectorAll('.memory-cat-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        selectedCategory = chip.dataset.cat;
        state.round = 1;
        startRound();
      });
    });

    root.querySelectorAll('.memory-level-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        selectedCardCount = parseInt(chip.dataset.count, 10);
        state.round = 1;
        startRound();
      });
    });

    root.querySelector('[data-action="restart-success"]')?.addEventListener('click', restartMemoryGame);
    root.querySelector('[data-action="next"]')?.addEventListener('click', nextMemoryGame);
  }

  function startPreview() {
    if (!state.container) return;

    clearTimeout(state.previewTimer);

    state.isPreviewing = true;
    state.locked = true;

    state.container.querySelectorAll('.memory-card').forEach((card) => {
      card.classList.add('is-preview');
    });

    const previewMs = getPreviewMs();
    showSpeechBanner('잠깐 보고 기억해요!', 'preview');
    state.container.querySelector('.memory-speech-banner')?.style?.setProperty?.('--memory-preview-ms', `${previewMs}ms`);

    state.previewTimer = window.setTimeout(() => {
      endPreview();
    }, previewMs);
  }

  function endPreview() {
    if (!state.container || state.destroyed) return;

    state.container.querySelectorAll('.memory-card').forEach((card) => {
      card.classList.remove('is-preview');
    });

    hideSpeechBanner();

    state.isPreviewing = false;
    state.locked = false;
    state.flipped = [];
    state.seenCards = new Set();
    state.seenPairs = {};
    state.hintPairs = {};
    state.wrongCount = 0;
    state.hintColorIndex = 0;

    applyHintClasses();
  }

  function openCategorySheet() {
    if (!state.container || selectedCategory !== '🚗탈것') return;

    const existing = state.container.querySelector('.memory-category-sheet');
    if (existing) existing.remove();

    const availableVehicleCategories = new Set(state.vehicles.map((vehicle) => vehicle.category));
    const categories = VEHICLE_CATEGORIES.filter((cat) => cat.id === 'all' || availableVehicleCategories.has(cat.id));

    const sheet = document.createElement('div');
    sheet.className = 'memory-category-sheet';
    sheet.innerHTML = `
      <div class="memory-category-sheet-box" role="dialog" aria-label="자동차 종류 선택">
        <div class="memory-category-sheet-head">
          <div class="memory-category-sheet-title">자동차 종류를 골라요</div>
          <button class="memory-category-sheet-close" type="button" data-action="close-category-sheet" aria-label="닫기">×</button>
        </div>
        <div class="memory-category-sheet-grid">
          ${categories.map((cat) => `
            <button class="memory-vehicle-cat-chip ${selectedVehicleCategory === cat.id ? 'active' : ''}"
              type="button" data-vehicle-cat="${cat.id}" aria-pressed="${selectedVehicleCategory === cat.id}" aria-label="${cat.name}">
              <span class="memory-pick-art">${getVehicleCategoryArt(cat)}</span>
              <span class="memory-pick-label">${cat.name}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    state.container.querySelector('.memory-game-container')?.appendChild(sheet);
    fitPickerImages(sheet);

    sheet.addEventListener('click', (event) => {
      if (event.target === sheet) {
        closeCategorySheet();
      }
    });

    sheet.querySelector('[data-action="close-category-sheet"]')?.addEventListener('click', closeCategorySheet);

    sheet.querySelectorAll('.memory-vehicle-cat-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        selectedVehicleCategory = chip.dataset.vehicleCat || 'all';
        closeCategorySheet();
        state.round = 1;
        startRound();
      });
    });
  }

  function closeCategorySheet() {
    const sheet = state.container?.querySelector('.memory-category-sheet');
    if (sheet) sheet.remove();
  }

  function handleMemoryCardClick(index) {
    if (state.locked || state.isPreviewing || state.currentScreen === 'success') return;

    const cardData = state.cards[index];
    const cardEl = state.container?.querySelector(`.memory-card[data-index="${index}"]`);

    if (!cardData || !cardEl || state.matchedCardUids.has(cardData.uid)
      || cardEl.classList.contains('is-open') || cardEl.classList.contains('is-matched')) return;

    cardEl.classList.add('is-open');
    rememberSeenCard(index, cardData);
    state.flipped.push({ index, data: cardData, el: cardEl });
    applyHintClasses();

    if (state.flipped.length === 1) {
      announceCardName(cardData);
      return;
    }

    if (state.flipped.length === 2) {
      checkMemoryMatch();
    }
  }

  function rememberSeenCard(index, cardData) {
    const pairKey = cardData?.pairKey || cardData?.id;
    if (!pairKey) return;

    state.seenCards.add(index);

    if (!state.seenPairs[pairKey]) {
      state.seenPairs[pairKey] = [];
    }

    if (!state.seenPairs[pairKey].includes(index)) {
      state.seenPairs[pairKey].push(index);
    }

    maybeRegisterHint(pairKey);
  }

  function maybeRegisterHint(pairKey) {
    if (!pairKey) return;
    if (state.hintPairs[pairKey]) return;
    if (!isHintAllowed()) return;

    const seenIndexes = state.seenPairs[pairKey] || [];
    const uniqueIndexes = Array.from(new Set(seenIndexes)).filter((index) => {
      const card = state.cards[index];
      return card && !state.matchedCardUids.has(card.uid);
    });
    if (uniqueIndexes.length < 2) return;

    const color = HINT_COLORS[state.hintColorIndex % HINT_COLORS.length];
    state.hintColorIndex += 1;
    state.hintPairs[pairKey] = color;
  }

  function isHintAllowed() {
    if (selectedCardCount === 16) {
      return state.wrongCount >= 2;
    }
    return true;
  }

  function refreshHintsAfterWrong() {
    Object.keys(state.seenPairs).forEach((pairKey) => {
      maybeRegisterHint(pairKey);
    });
    applyHintClasses();
  }

  function applyHintClasses() {
    if (!state.container) return;

    state.container.querySelectorAll('.memory-card').forEach((cardEl) => {
      HINT_COLORS.forEach((color) => cardEl.classList.remove(`hint-${color}`));

      if (cardEl.classList.contains('is-matched') || cardEl.classList.contains('is-open') || cardEl.classList.contains('is-preview')) {
        return;
      }
      // A shared picture key must not reveal the positions of unseen copies.
      if (!state.seenCards.has(Number(cardEl.dataset.index))) return;

      const pairKey = cardEl.dataset.pairKey;
      const color = pairKey ? state.hintPairs[pairKey] : '';
      if (color) {
        cardEl.classList.add(`hint-${color}`);
      }
    });
  }

  function clearHintForPair(pairKey) {
    if (!pairKey) return;
    delete state.hintPairs[pairKey];
    applyHintClasses();
  }

  function getCardElement(index, fallbackEl) {
    return state.container?.querySelector(`.memory-card[data-index="${index}"]`) || fallbackEl;
  }

  function checkMemoryMatch() {
    const [first, second] = state.flipped;
    const roundToken = state.roundToken;
    state.locked = true;

    if (first.data.pairKey === second.data.pairKey) {
      scheduleRoundTimeout(() => {
        const pairKey = first.data.pairKey || first.data.id;
        const firstEl = getCardElement(first.index, first.el);
        const secondEl = getCardElement(second.index, second.el);

        if (!firstEl || !secondEl || state.destroyed) return;

        firstEl.classList.add('is-matched');
        secondEl.classList.add('is-matched');
        HINT_COLORS.forEach((color) => {
          firstEl.classList.remove(`hint-${color}`);
          secondEl.classList.remove(`hint-${color}`);
        });

        // Remember the two physical cards only. Marking the picture itself
        // would finish its still-unmatched copies when the board is resized.
        state.matchedCardUids.add(first.data.uid);
        state.matchedCardUids.add(second.data.uid);
        clearHintForPair(pairKey);
        maybeRegisterHint(pairKey);

        state.matched += 2;
        state.flipped = [];

        const isFinal = state.matched >= selectedCardCount;
        announceCardRole(first.data, isFinal).then((result) => {
          if (!result || state.destroyed || roundToken !== state.roundToken) return;

          if (isFinal) {
            triggerFinaleAfterRole(result.voiceEnded);
          } else {
            state.locked = false;
            applyHintClasses();
          }
        });
      }, 360);
      return;
    }

    state.wrongCount += 1;

    const firstEl = getCardElement(first.index, first.el);
    const secondEl = getCardElement(second.index, second.el);

    firstEl?.classList.add('is-wrong');
    secondEl?.classList.add('is-wrong');
    showSpeechBanner('다시 찾아보자!');
    speakMemoryPrompt('다시 찾아볼까?', 'Try another pair!');

    scheduleRoundTimeout(() => {
      const latestFirstEl = getCardElement(first.index, firstEl);
      const latestSecondEl = getCardElement(second.index, secondEl);

      latestFirstEl?.classList.remove('is-wrong');
      latestSecondEl?.classList.remove('is-wrong');
      latestFirstEl?.classList.remove('is-open');
      latestSecondEl?.classList.remove('is-open');

      state.flipped = [];
      state.locked = false;

      refreshHintsAfterWrong();

      state.noticeTimer = scheduleRoundTimeout(() => {
        hideSpeechBanner();
      }, 700);
    }, MISMATCH_VISIBLE_MS);
  }

  function announceCardName(cardData) {
    const name = cardData?.name || '멋진 카드';
    showSpeechBanner(`${name}!`);
    playVehicleVoice(cardData, 'name');
  }

  function announceCardRole(cardData, isFinal) {
    const text = getRoleText(cardData);
    const token = ++state.pendingVoiceToken;
    const roundToken = state.roundToken;
    const startedAt = Date.now();

    state.cancelRoleWait?.();

    showSpeechBanner(text);

    return new Promise((resolve) => {
      let settled = false;
      const timers = new Set();

      const finish = (result) => {
        if (settled) return;
        settled = true;
        timers.forEach((timer) => {
          clearTimeout(timer);
          state.roundTimers.delete(timer);
        });
        timers.clear();
        if (state.cancelRoleWait === cancel) state.cancelRoleWait = null;
        resolve(result);
      };
      const cancel = () => finish(null);
      state.cancelRoleWait = cancel;

      const schedule = (callback, ms) => {
        const timer = scheduleRoundTimeout(() => {
          timers.delete(timer);
          callback();
        }, ms);
        timers.add(timer);
      };

      const finishWithoutAudio = () => {
        if (settled) return;
        // Without audible guidance, retain time to read the banner. Time
        // already spent waiting for an unavailable voice counts toward it.
        const remaining = estimateSpeechMs(text, isFinal) - (Date.now() - startedAt);
        if (remaining > 0) schedule(() => finish({ voiceEnded: true }), remaining);
        else finish({ voiceEnded: true });
      };

      // Some browsers never deliver an audio/TTS completion callback. Recover
      // input without stopping that voice or automatically replacing it.
      schedule(() => finish({ voiceEnded: false }), ROLE_VOICE_TIMEOUT_MS);
      Promise.resolve().then(() => {
        if (settled || token !== state.pendingVoiceToken || roundToken !== state.roundToken || state.destroyed) return false;
        return playVehicleVoice(cardData, 'role');
      }).then((played) => {
        if (settled) return;
        if (played) finish({ voiceEnded: true });
        else finishWithoutAudio();
      }, finishWithoutAudio);
    }).then((result) => {
      if (!result || token !== state.pendingVoiceToken || roundToken !== state.roundToken || state.destroyed) return null;
      if (!isFinal) hideSpeechBanner();
      return result;
    });
  }

  function playVehicleVoice(cardData, type) {
    if (!cardData) return Promise.resolve(false);

    const rawBaseId = String(cardData.baseId || cardData.id || '')
      .replace(/-\d+$/g, '');

    const baseId = rawBaseId.replace(/[^a-zA-Z0-9_-]/g, '_');
    // Card IDs are the authority: display label, English label and spoken
    // name share the same manifest identity. Do not trust mislinked audio names.
    const labels=window.SihyeonVoiceLabels;
    const spoken=labels?.entry?.('vehicle',baseId);
    const voice=window.SihyeonVoice;
    if(spoken && typeof voice?.speak==='function'){
      const english=window.SihyeonPlaySettings?.getLanguage?.()==='en';
      const text=type==='name'
        ? spoken[english?'en':'ko']+'!'
        : (english?'Great match! '+spoken.en+'!':getRoleText(cardData));
      return voice.speak(text,{lang:english?'en-US':'ko-KR',rate:.93,pitch:1.02}).catch(()=>false);
    }

    const explicitIds = type === 'name'
      ? [
          cardData.voiceNameId,
          cardData.name_voice_id,
          cardData.nameVoiceId,
          cardData.nameAudioId,
          cardData.audio_name_id,
        ]
      : [
          cardData.voiceRoleId,
          cardData.role_voice_id,
          cardData.roleVoiceId,
          cardData.work_voice_id,
          cardData.workVoiceId,
          cardData.sound_id,
          cardData.soundId,
          cardData.audio_id,
          cardData.audioId,
        ];

    const candidateIds = [
      ...explicitIds,
      `vehicles.${baseId}.${type}`,
      `vehicle.${baseId}.${type}`,
      `games.vehicleMemory.${baseId}.${type}`,
      `games.memory.${baseId}.${type}`,
      `memory.${baseId}.${type}`,
    ].filter(Boolean);

    return playFirstAvailableVoice(candidateIds);
  }

  function playFirstAvailableVoice(ids) {
    if (!window.SihyeonVoice || typeof window.SihyeonVoice.play !== 'function') {
      return Promise.resolve(false);
    }

    let index = 0;

    function next() {
      const id = ids[index];
      index += 1;

      if (!id) return Promise.resolve(false);

      return window.SihyeonVoice.play(id)
        .then(ok => ok ? true : next())
        .catch(() => next());
    }

    return next();
  }

  function getRoleText(cardData) {
    if (!cardData) return '멋진 일을 해요';

    const name = cardData.name || '';
    const role = cardData.role
      || cardData.work_ko
      || cardData.job_ko
      || cardData.desc_ko
      || cardData.description_ko
      || cardData.sound
      || VEHICLE_ROLE_FALLBACKS[cardData.category]
      || '멋진 일을 해요';

    if (cardData.isEmoji) {
      return `${name}! ${role}`;
    }

    if (String(role).includes(name)) {
      return role;
    }

    return `${name}${topicParticle(name)} ${role}`;
  }

  // 은/는 follows the last sound of the name: 레미콘은, 소방차는. A trailing digit
  // is read in Korean (1 일 -> 은, 2 이 -> 는) and a Latin letter by its name (L 엘 -> 은).
  function topicParticle(word) {
    const text = String(word || '').replace(/[^0-9A-Za-z가-힣]+$/, '');
    const last = text.charAt(text.length - 1);
    if (!last) return '는';
    const code = last.charCodeAt(0);
    if (code >= 0xAC00 && code <= 0xD7A3) return (code - 0xAC00) % 28 === 0 ? '는' : '은';
    if (/[0-9]/.test(last)) return '013678'.includes(last) ? '은' : '는';
    return /[lmnrLMNR]/.test(last) ? '은' : '는';
  }

  function showSpeechBanner(text, mode) {
    if (!state.container) return;

    clearTimeout(state.noticeTimer);

    let banner = state.container.querySelector('.memory-speech-banner');
    if (!banner) {
      banner = document.createElement('div');
      banner.className = 'memory-speech-banner';
      state.container.querySelector('.memory-game-container')?.appendChild(banner);
    }

    banner.classList.toggle('preview', mode === 'preview');
    banner.textContent = text;
  }

  function hideSpeechBanner() {
    clearTimeout(state.noticeTimer);
    state.noticeTimer = null;

    const banner = state.container?.querySelector('.memory-speech-banner');
    if (banner) banner.remove();
  }

  function estimateSpeechMs(text, isFinal) {
    const len = String(text || '').replace(/\s+/g, '').length;
    const base = Math.max(1600, Math.min(4200, 900 + len * 95));
    return isFinal ? base + 500 : base;
  }

  function triggerFinaleAfterRole(voiceEnded = true) {
    state.locked = true;
    state.options.fireConfetti?.();
    if (voiceEnded) playGameVoice('games.memory.complete');

    state.container?.querySelectorAll('.memory-card').forEach((card, idx) => {
      scheduleRoundTimeout(() => card.classList.add('is-finale'), idx * 70);
    });

    clearTimeout(state.finaleTimer);
    state.finaleTimer = scheduleRoundTimeout(() => {
      hideSpeechBanner();
      showMemorySuccess();
    }, 850);
  }

  function showMemorySuccess() {
    if (!state.container) return;

    state.currentScreen = 'success';
    state.locked = true;

    if (!state.successRewardGiven) {
      state.options.gainExp?.(selectedCardCount * 2);
      state.successRewardGiven = true;
    }

    if (state.container.querySelector('.memory-success-panel')) return;

    const panel = document.createElement('div');
    panel.className = 'memory-success-panel';
    panel.innerHTML = `
      <div class="memory-success-box">
        <div class="memory-success-icon">🏆</div>
        <div class="memory-success-title">다 찾았다!<br>다음 판 갈까?</div>
        <div class="memory-success-actions">
          <button class="memory-game-btn" type="button" data-action="restart-success">다시 하기</button>
          <button class="memory-game-btn" type="button" data-action="next">다음 판!</button>
        </div>
      </div>
    `;

    state.container.querySelector('.memory-game-container')?.appendChild(panel);
    panel.querySelector('[data-action="restart-success"]')?.addEventListener('click', restartMemoryGame);
    panel.querySelector('[data-action="next"]')?.addEventListener('click', nextMemoryGame);
  }

  function restartMemoryGame() {
    state.round = Math.max(1, state.round);
    startRound();
  }

  function nextMemoryGame() {
    state.round += 1;
    startRound();
  }

  function handleResize() {
    if (state.destroyed || !state.container) return;

    clearTimeout(state.resizeTimer);

    state.resizeTimer = window.setTimeout(() => {
      if (state.destroyed || !state.container) return;

      const nextMode = getLayoutMode();

      if (nextMode !== state.layoutMode) {
        renderMemoryBoard();
      }
    }, 150);
  }

  function clearTimers() {
    state.roundToken += 1;
    state.pendingVoiceToken += 1;
    state.cancelRoleWait?.();
    state.roundTimers.forEach((timer) => clearTimeout(timer));
    state.roundTimers.clear();
    clearTimeout(state.noticeTimer);
    clearTimeout(state.finaleTimer);
    clearTimeout(state.previewTimer);
    clearTimeout(state.resizeTimer);
    state.noticeTimer = null;
    state.finaleTimer = null;
    state.previewTimer = null;
    state.resizeTimer = null;
    if (state.container && !state.destroyed) {
      try { window.SihyeonVoice?.stop?.(); } catch (_) {}
    }
  }

  function destroy() {
    clearTimers();

    state.destroyed = true;

    if (state.handleResizeBound) {
      window.removeEventListener('resize', state.handleResizeBound);
      window.removeEventListener('orientationchange', state.handleResizeBound);
      state.handleResizeBound = null;
    }

    if (state.container) state.container.innerHTML = '';

    state.container = null;
    state.options = {};
    state.cards = [];
    state.flipped = [];
    state.matched = 0;
    state.matchedCardUids = new Set();
    state.locked = false;
    state.isPreviewing = false;
    state.seenCards = new Set();
    state.seenPairs = {};
    state.hintPairs = {};
    state.wrongCount = 0;
    state.hintColorIndex = 0;
    state.layoutMode = 'portrait';
    state.currentScreen = 'game';
    state.successRewardGiven = false;
  }

  function escapeAttr(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  window.SihyeonGames = window.SihyeonGames || {};
  window.SihyeonGames[GAME_KEY] = { render, destroy };
})();
