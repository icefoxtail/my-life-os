/* ═══════════════════════════════════════════
   SIHYEON PLAY OS - NUMBER COUNT GAME MODULE
   js/games/number-count.js  [v5.3 — 5개 보기 + 모바일/태블릿 가로 최적화]
   - 세로모드 기존 흐름 유지
   - 가로모드: 좌측 자동차 종류 우선 / 중앙 자동차 최대 / 우측 숫자 보기
   - 자동차 1~9대 개수별 출력 크기 보정
   - 1단계 1~5 보기 5개 고정 / 2단계 1~9 중 5개 보기
═══════════════════════════════════════════ */
(function(){
  'use strict';

  window.SihyeonGames = window.SihyeonGames || {};

  const GAME_KEY     = 'numberCount';
  const STYLE_ID     = 'sihyeon-number-count-style';
  const MANIFEST_URL = './assets/vehicles/vehicles_manifest.json';
  const TOTAL_ROUNDS = 5;

  const VEHICLE_CATEGORIES = [
    { id: 'all', label: '🚗전체', name: '전체' },
    { id: 'fire', label: '🚒소방', name: '소방' },
    { id: 'police', label: '🚓경찰', name: '경찰' },
    { id: 'rescue', label: '🚑구조', name: '구조' },
    { id: 'construction', label: '🏗️공사', name: '공사' },
    { id: 'transport', label: '🚌교통', name: '교통' },
    { id: 'airport', label: '✈️공항', name: '공항' },
    { id: 'farm', label: '🚜농장', name: '농장' },
    { id: 'port', label: '⚓항구', name: '항구' },
    { id: 'road_service', label: '🛣️도로', name: '도로' },
    { id: 'military_special', label: '🛡️특수', name: '특수' },
    { id: 'town', label: '🏘️동네', name: '동네' },
  ];

  /* 글자를 못 읽어도 고를 수 있게: 종류별 그림 단추(인라인 SVG, 64x64). */
  const wheel = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#263238"/><circle cx="${x}" cy="${y}" r="${(r * 0.4).toFixed(1)}" fill="#ECEFF1" stroke="none"/>`;
  const miniCar = (x, y, color) => `<g transform="translate(${x} ${y})"><path d="M1 15v-5c0-1 1-2 2-2l4-1 3-5c.5-.7 1-1 2-1h7c1 0 1.5.3 2 1l3 5 4 1c1 0 2 1 2 2v5z" fill="${color}"/><path d="M12 3.5h6l2.5 4h-11z" fill="#E1F5FE" stroke-width="1.2"/><circle cx="8" cy="15" r="3.6" fill="#263238"/><circle cx="23" cy="15" r="3.6" fill="#263238"/></g>`;
  const CATEGORY_ART = {
    all: miniCar(17, 6, '#E53935') + miniCar(1, 36, '#1E88E5') + miniCar(33, 36, '#FDD835'),
    fire: `<path d="M9 21L45 12" stroke="#607D8B" stroke-width="6"/><path d="M9 21L45 12" stroke="#ECEFF1" stroke-width="2.5" stroke-dasharray="1 5"/>
      <rect x="5" y="24" width="38" height="22" rx="3" fill="#E53935"/><path d="M43 20h9l7 10v16H43z" fill="#EF5350"/>
      <path d="M46.5 24h4.5l4 6h-8.5z" fill="#B3E5FC" stroke-width="1.5"/><rect x="45" y="14" width="7" height="6" rx="2" fill="#29B6F6"/>
      <rect x="6.2" y="35" width="51.6" height="4" fill="#FFEB3B" stroke="none"/>` + wheel(17, 48) + wheel(47, 48),
    police: `<rect x="24" y="10" width="8" height="7" rx="2" fill="#E53935"/><rect x="32" y="10" width="8" height="7" rx="2" fill="#1E88E5"/>
      <path d="M4 45v-9c0-2 1-3 3-4l8-2 6-10c1-1.3 2-2 4-2h14c2 0 3 .7 4 2l6 10 8 2c2 1 3 2 3 4v9z" fill="#fff"/>
      <path d="M5.2 37h53.6v6.800H5.2z" fill="#1E88E5" stroke="none"/>
      <path d="M24 21h6.5v8H19.5z" fill="#B3E5FC" stroke-width="1.5"/><path d="M33.5 21H40l4.5 8h-11z" fill="#B3E5FC" stroke-width="1.5"/>
      <path d="M32 30.5l1.6 3.200 3.5.5-2.5 2.5.6 3.5-3.200-1.700-3.200 1.700.6-3.5-2.5-2.5 3.5-.5z" fill="#FDD835" stroke-width="1.2"/>` + wheel(17, 46) + wheel(47, 46),
    rescue: `<rect x="29" y="11" width="8" height="7" rx="2" fill="#E53935"/><path d="M4 18h37v28H4z" fill="#fff"/><path d="M41 24h9l9 10v12H41z" fill="#fff"/>
      <path d="M44.5 28h4.5l5 6h-9.5z" fill="#B3E5FC" stroke-width="1.5"/><rect x="5.2" y="39" width="52.6" height="4" fill="#E53935" stroke="none"/>
      <path d="M19 20.5h7v5h5v7h-5v5h-7v-5h-5v-7h5z" fill="#E53935" stroke-width="1.5"/>` + wheel(16, 47) + wheel(47, 47),
    construction: `<path d="M33 33L45 11l12 15" fill="none" stroke-width="9"/><path d="M33 33L45 11l12 15" fill="none" stroke="#FBC02D" stroke-width="4.5"/>
      <path d="M51 25h11l-2 10c-6 1.5-10-2-9-10z" fill="#78909C"/>
      <path d="M19 15h15v16H19z" fill="#FDD835"/><rect x="23" y="19" width="8" height="8" rx="1" fill="#B3E5FC" stroke-width="1.5"/>
      <rect x="7" y="30" width="30" height="14" rx="3" fill="#FBC02D"/><rect x="5" y="44" width="36" height="12" rx="6" fill="#455A64"/>
      <circle cx="12" cy="50" r="2.6" fill="#CFD8DC" stroke="none"/><circle cx="23" cy="50" r="2.6" fill="#CFD8DC" stroke="none"/><circle cx="34" cy="50" r="2.6" fill="#CFD8DC" stroke="none"/>`,
    transport: `<rect x="4" y="15" width="56" height="32" rx="6" fill="#FDD835"/>
      <rect x="9" y="21" width="9" height="10" rx="1.5" fill="#B3E5FC" stroke-width="1.5"/><rect x="21" y="21" width="9" height="10" rx="1.5" fill="#B3E5FC" stroke-width="1.5"/><rect x="33" y="21" width="9" height="10" rx="1.5" fill="#B3E5FC" stroke-width="1.5"/><rect x="45" y="21" width="11" height="10" rx="1.5" fill="#B3E5FC" stroke-width="1.5"/>
      <rect x="5.2" y="35.5" width="53.6" height="4.5" fill="#43A047" stroke="none"/>` + wheel(17, 48) + wheel(47, 48),
    airport: `<path d="M9 30L5 12h8l11 16z" fill="#1E88E5"/><path d="M5 34c0-4 4-7 10-7h30c9 0 15 4 15 8s-6 7-15 7H14c-5 0-9-4-9-8z" fill="#fff"/>
      <path d="M27 36h15L31 56h-8z" fill="#1E88E5"/><path d="M49 29.5c4 1 7 2.5 8.5 5H48z" fill="#B3E5FC" stroke-width="1.5"/>
      <circle cx="24" cy="32" r="2" fill="#29B6F6" stroke="none"/><circle cx="31" cy="32" r="2" fill="#29B6F6" stroke="none"/><circle cx="38" cy="32" r="2" fill="#29B6F6" stroke="none"/>`,
    farm: `<path d="M46 28V15" stroke-width="5"/><path d="M12 11h19v19H12z" fill="#66BB6A"/><rect x="16" y="15" width="11" height="10" rx="1" fill="#B3E5FC" stroke-width="1.5"/>
      <path d="M24 28h27c3 0 5 2 5 5v10H24z" fill="#43A047"/>
      <circle cx="20" cy="43" r="14" fill="#263238"/><circle cx="20" cy="43" r="6" fill="#FDD835" stroke="none"/>` + wheel(49, 49, 8),
    port: `<rect x="43" y="9" width="7" height="9" fill="#EF6C00"/><path d="M40 18h13v18H40z" fill="#fff"/><rect x="43.5" y="22" width="6" height="5" fill="#B3E5FC" stroke-width="1.5"/>
      <rect x="17" y="15" width="11" height="10" fill="#43A047"/><rect x="11" y="25" width="11" height="11" fill="#E53935"/><rect x="22" y="25" width="11" height="11" fill="#FDD835"/>
      <path d="M3 36h58l-7 15H11z" fill="#1565C0"/>
      <path d="M2 56c5-4 9 4 15 0s9 4 15 0 9 4 15 0 9 4 15 0" fill="none" stroke="#29B6F6" stroke-width="3.5"/>`,
    road_service: `<path d="M2 50h60v11H2z" fill="#607D8B"/><path d="M8 55.5h9M27.5 55.5h9M47 55.5h9" stroke="#fff" stroke-width="3"/>
      <path d="M27 7h10l10 36H17z" fill="#FB8C00"/><path d="M24.2 18h15.6l2.3 8H21.9z" fill="#fff" stroke-width="1.5"/><path d="M20.3 32h23.4l1.7 6H18.6z" fill="#fff" stroke-width="1.5"/>
      <rect x="9" y="42" width="46" height="8" rx="3" fill="#EF6C00"/>`,
    military_special: `<path d="M13 26V17" stroke-width="3"/><path d="M5 9c0 9 16 9 16 0z" fill="#CFD8DC"/>
      <path d="M4 26h31v20H4z" fill="#689F38"/><path d="M35 22h11l13 10v14H35z" fill="#7CB342"/><path d="M38.5 26H45l7 6H38.5z" fill="#B3E5FC" stroke-width="1.5"/>
      <path d="M19 29l1.7 3.5 3.8.5-2.7 2.7.6 3.8-3.400-1.800-3.400 1.800.6-3.8-2.7-2.7 3.8-.5z" fill="#fff" stroke-width="1.2"/>` + wheel(13, 47) + wheel(29, 47) + wheel(49, 47),
    town: `<path d="M9 30h34v25H9z" fill="#FFE0B2"/><path d="M3 31L26 8l23 23h-8.5L26 17 11.5 31z" fill="#E53935"/>
      <rect x="15" y="38" width="10" height="17" fill="#8D6E63"/><rect x="29" y="32" width="8" height="7" fill="#B3E5FC" stroke-width="1.5"/>
      <path d="M35 43h16l10 7v7H35z" fill="#42A5F5"/><path d="M48 46h2.5l4.5 3.5h-7z" fill="#E3F2FD" stroke-width="1.2"/>` + wheel(42, 57, 4.5) + wheel(55, 57, 4.5),
  };
  function categoryArt(id){
    const art = CATEGORY_ART[id] || CATEGORY_ART.all;
    return `<svg class="nc-cat-svg" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><g stroke="#263238" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${art}</g></svg>`;
  }

  const KOREAN_COUNT = ['', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉', '열', '열하나', '열둘', '열셋', '열넷', '열다섯', '열여섯', '열일곱', '열여덟', '열아홉', '스물', '스물하나', '스물둘', '스물셋', '스물넷', '스물다섯', '스물여섯', '스물일곱', '스물여덟', '스물아홉', '서른'];
  const SINO_KR      = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];

  function koreanVehicleCount(n){
    if(n === 20) return '스무';
    const unit = ['', '한', '두', '세', '네'][n % 10];
    if(!unit) return KOREAN_COUNT[n] || String(n);
    return (n >= 20 ? '스물' : n >= 10 ? '열' : '') + unit;
  }

  const BG_THEMES = [
    { sky:'linear-gradient(180deg,#87CEEB 0%,#E0F7FA 65%,#C8E6C9 100%)', road:'#9E9E9E', roadShadow:'#757575', cloud:true  },
    { sky:'linear-gradient(180deg,#FF7043 0%,#FFA726 45%,#FFE082 100%)', road:'#795548', roadShadow:'#4E342E', cloud:false },
    { sky:'linear-gradient(180deg,#1A237E 0%,#283593 50%,#1565C0 100%)', road:'#37474F', roadShadow:'#263238', cloud:false },
    { sky:'linear-gradient(180deg,#B0BEC5 0%,#ECEFF1 60%,#E3F2FD 100%)', road:'#78909C', roadShadow:'#546E7A', cloud:true  },
    { sky:'linear-gradient(180deg,#F48FB1 0%,#CE93D8 25%,#90CAF9 55%,#A5D6A7 100%)', road:'#8D6E63', roadShadow:'#6D4C41', cloud:true  },
  ];

  const FALLBACK = [
    { id:'pump_engine',    category:'fire',         name_ko:'펌프차',   file:'./assets/vehicles/fire/pump_engine.png',            sound_ko:'삐뽀삐뽀, 물을 뿜어요!' },
    { id:'ladder_truck',   category:'fire',         name_ko:'사다리차', file:'./assets/vehicles/fire/ladder_truck.png',           sound_ko:'사다리가 쭉쭉 올라가요!' },
    { id:'ambulance',      category:'rescue',       name_ko:'구급차',   file:'./assets/vehicles/rescue/ambulance.png',            sound_ko:'애앵애앵 도와주러 가요!' },
    { id:'excavator',      category:'construction', name_ko:'포크레인', file:'./assets/vehicles/construction/excavator.png',      sound_ko:'쿠궁쿠궁 흙을 퍼요!' },
    { id:'dump_truck',     category:'construction', name_ko:'덤프트럭', file:'./assets/vehicles/construction/dump_truck.png',     sound_ko:'우르르 짐을 내려요!' },
    { id:'concrete_mixer', category:'construction', name_ko:'레미콘',   file:'./assets/vehicles/construction/concrete_mixer.png', sound_ko:'빙글빙글 섞어요!' },
    { id:'train',          category:'transport',    name_ko:'기차',     file:'./assets/vehicles/transport/train.png',             sound_ko:'칙칙폭폭 달려요!' },
    { id:'bus',            category:'transport',    name_ko:'버스',     file:'./assets/vehicles/transport/bus.png',               sound_ko:'빵빵 친구들을 태워요!' },
    { id:'car',            category:'transport',    name_ko:'자동차',   file:'./assets/vehicles/transport/car.png',               sound_ko:'부릉부릉 달려요!' },
    { id:'airplane',       category:'transport',    name_ko:'비행기',   file:'./assets/vehicles/transport/airplane.png',          sound_ko:'슝 하늘을 날아요!' },
  ];

  function normalizeVehicle(item){
    if(!item) return null;
    const name  = item.name_ko || item.name || item.id || '자동차';
    const image = item.file || item.image || '';
    return {
      id: item.id || name,
      category: item.category || 'etc',
      name,
      image,
      sound: item.sound_ko || item.sound || name
    };
  }

  function shuffle(list){
    const arr = Array.isArray(list) ? [...list] : [];
    for(let i = arr.length - 1; i > 0; i -= 1){
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function playGameVoice(id){
    if(!id) return;
    if(window.SihyeonVoice && typeof window.SihyeonVoice.play === 'function'){
      window.SihyeonVoice.play(id).catch(()=>{});
    }
  }

  function getVehicleSoundVoiceId(vehicle){
    const map = {
      pump_engine: 'games.number.vehicleSound.siren',
      ladder_truck: 'games.number.vehicleSound.ladder',
      ambulance: 'games.number.vehicleSound.ambulance',
      excavator: 'games.number.vehicleSound.excavator',
      dump_truck: 'games.number.vehicleSound.dump',
      concrete_mixer: 'games.number.vehicleSound.mixer',
      train: 'games.number.vehicleSound.train',
      bus: 'games.number.vehicleSound.bus',
      car: 'games.number.vehicleSound.car',
      airplane: 'games.number.vehicleSound.airplane'
    };
    return map[vehicle && vehicle.id] || '';
  }

  function getAnswerMax(difficulty, level){
    if(difficulty === 1) return 5;
    if(difficulty === 2) return 10;
    if(difficulty === 3) return 15;
    if(difficulty === 4) return 20;
    if(difficulty === 5) return 30;
    return level <= 3 ? 5 : 9;
  }

  function pickAnswer(level, difficulty){
    const max = getAnswerMax(difficulty, level);
    const min = difficulty === 3 ? 11 : difficulty === 4 ? 16 : difficulty === 5 ? 21 : 1;
    return Math.floor(Math.random() * (max-min+1)) + min;
  }

  function colsFor(n){
    if(n >= 10) return 5;
    if(n === 1) return 1;
    if(n <= 4) return 2;
    return 3;
  }

  function getChoices(answer, level, difficulty){
    const max = getAnswerMax(difficulty, level);
    const targetCount = Math.min(5, max);

    if(max <= 5){
      const all = [];
      for(let n = 1; n <= max; n += 1) all.push(n);
      return shuffle(all);
    }

    const set = [answer];
    const offsets = [1, -1, 2, -2, 3, -3, 4, -4];

    offsets.forEach(offset => {
      if(set.length >= targetCount) return;
      const n = answer + offset;
      if(n >= 1 && n <= max && !set.includes(n)) set.push(n);
    });

    for(let n = 1; n <= max && set.length < targetCount; n += 1){
      if(!set.includes(n)) set.push(n);
    }

    return shuffle(set);
  }

  const NC_TOUCH_CSS = `
    /* ── 4살 손가락 기준: 그림 단추 고르기 + 모든 누르는 곳 64px 이상 ──
       index.html 의 (pointer:coarse),(max-width:1024px) !important 규칙보다
       선택자를 더 구체적으로 써서 같은 크기를 모든 화면에서 보장한다. */
    .number-count-root{--nc-sq:92px;--nc-gap:10px;--nc-right:200px}

    /* 종류 고르기: 네모 그림 단추 */
    .number-count-root .nc-vehicle-cat-tabs{gap:var(--nc-gap);padding:6px 12px 10px;scrollbar-width:thin;scrollbar-color:#17695a rgba(255,255,255,.55);overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
    .number-count-root .nc-vehicle-cat-tabs::-webkit-scrollbar{display:block;width:8px;height:8px}
    .number-count-root .nc-vehicle-cat-tabs::-webkit-scrollbar-thumb{background:#17695a;border-radius:8px}
    .number-count-root .nc-vehicle-cat-tabs::-webkit-scrollbar-track{background:rgba(255,255,255,.55);border-radius:8px}
    .number-count-root .nc-vehicle-cat-tab{
      position:relative;flex:0 0 var(--nc-sq);width:var(--nc-sq);height:var(--nc-sq);
      min-width:88px;min-height:88px !important;padding:7px 5px 5px;
      display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;
      border:4px solid #fff;border-radius:22px;background:#FFFDF4;color:#263238;
      font-size:17px;line-height:1.1;white-space:nowrap;overflow:hidden;
      box-shadow:0 5px 0 rgba(0,0,0,.16);transform:none;touch-action:manipulation;
      -webkit-tap-highlight-color:transparent;
    }
    .number-count-root .nc-cat-pic{flex:1 1 0;min-height:0;width:100%;display:flex;align-items:center;justify-content:center;pointer-events:none}
    .number-count-root .nc-cat-svg{display:block;height:100%;width:auto;max-width:100%}
    .number-count-root .nc-cat-name{flex:0 0 auto;font-size:17px;line-height:1.1;white-space:nowrap;pointer-events:none}
    .number-count-root .nc-vehicle-cat-tab.active{background:#FFE566;border-color:#FF6D00;color:#7A2E00;box-shadow:0 0 0 3px #FF6D00,0 6px 0 #B84A00;transform:none}
    .number-count-root .nc-vehicle-cat-tab.active::after{content:'✓';position:absolute;top:3px;right:3px;width:24px;height:24px;border-radius:50%;background:#FF6D00;color:#fff;font-size:17px;line-height:24px;text-align:center;font-family:sans-serif;font-weight:900}
    .number-count-root .nc-vehicle-cat-tab:active{transform:scale(.94)}
    .number-count-root .nc-vehicle-cat-tab:focus-visible{outline:4px solid #192e51;outline-offset:2px}
    .number-count-root .nc-cat-more{position:sticky;right:0;bottom:0;flex:0 0 0;width:0;height:0;align-self:center;pointer-events:none;z-index:3;visibility:hidden}
    .number-count-root .nc-has-more .nc-cat-more{visibility:visible}
    .number-count-root .nc-cat-more::before{content:'▶';position:absolute;right:0;top:-18px;width:36px;height:36px;border-radius:50%;background:#17695a;color:#fff;border:3px solid #fff;font-size:16px;line-height:30px;text-align:center;box-shadow:0 3px 6px rgba(0,0,0,.3);animation:ncMoreX 1s ease-in-out infinite alternate}
    @keyframes ncMoreX{from{transform:translateX(-4px)}to{transform:translateX(2px)}}
    @keyframes ncMoreY{from{transform:translate(-50%,-4px)}to{transform:translate(-50%,2px)}}

    /* 집 단추 · 수량 고르기 · 다음/다시 세기 · 자동차 칸 */
    .number-count-root .nc-game-header{min-height:80px;padding:6px 8px 6px 14px;gap:8px}
    .number-count-root .nc-home-btn{flex:0 0 68px;width:68px;height:68px;min-width:68px;min-height:68px;padding:0;display:grid;place-items:center;border:4px solid #fff;border-radius:50%;background:#FF9800;box-shadow:0 5px 0 rgba(0,0,0,.2);font-size:34px;line-height:1;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
    .number-count-root .nc-home-btn:active{transform:translateY(4px);box-shadow:0 1px 0 rgba(0,0,0,.2)}
    .number-count-root .nc-difficulty-tabs select{min-height:64px;font-size:18px}
    .number-count-root .nc-range-label{font-size:18px;white-space:nowrap}
    .number-count-root .nc-toy-block-btn{height:auto !important;touch-action:manipulation}
    .number-count-root .nc-round-actions button{min-height:72px !important;width:100%;font-size:18px;line-height:1.2;white-space:nowrap;word-break:keep-all;padding:8px 6px;touch-action:manipulation}
    .number-count-root .nc-round-result{font-size:18px;white-space:nowrap}
    .number-count-root .nc-vehicle-cell{min-height:64px;touch-action:manipulation}
    .number-count-root .nc-many{grid-auto-rows:minmax(64px,1fr);min-height:calc(var(--nc-rows)*70px)}
    .number-count-root .nc-objects-area:has(.nc-many){overflow-y:auto;overflow-x:hidden;align-items:safe center}

    /* 세로(휴대폰·세운 태블릿): 한 줄로 넘기는 네모 단추 */
    .number-count-portrait .nc-vehicle-cat-tabs{overflow-x:auto;overflow-y:hidden;touch-action:pan-x;flex:0 0 auto}
    @media (orientation:portrait) and (min-width:700px){
      .number-count-portrait{--nc-sq:104px}
      .number-count-portrait .nc-vehicle-cat-tabs{flex-wrap:wrap;justify-content:center;overflow:visible}
      .number-count-portrait .nc-cat-more{display:none}
    }

    /* 가로(태블릿): 왼쪽 그림 단추 2칸 격자, 오른쪽 숫자 단추 */
    .number-count-root.number-count-landscape{
      --nc-sq:96px;
      grid-template-columns:calc(var(--nc-sq)*2 + var(--nc-gap) + 28px) minmax(0,1fr) var(--nc-right);
      grid-template-rows:minmax(0,1fr) auto auto;gap:10px;padding:10px;
    }
    .number-count-root.number-count-landscape .nc-vehicle-cat-tabs{
      display:flex;flex-wrap:wrap;align-content:flex-start;justify-content:center;gap:var(--nc-gap);
      overflow-y:auto;overflow-x:hidden;touch-action:pan-y;padding:5px 4px 8px 5px;
    }
    .number-count-root.number-count-landscape .nc-vehicle-cat-tab{width:var(--nc-sq);height:var(--nc-sq);font-size:17px;padding:7px 5px 5px;border-width:4px;border-radius:22px}
    .number-count-root.number-count-landscape .nc-cat-more{flex:0 0 100%;width:100%;height:0;margin-top:calc(-1 * var(--nc-gap))}
    .number-count-root.number-count-landscape .nc-cat-more::before{content:'▼';right:auto;left:50%;top:auto;bottom:2px;line-height:28px;animation-name:ncMoreY}
    .number-count-root.number-count-landscape .nc-game-header{min-height:80px;padding:6px 6px 6px 12px;border-radius:22px}
    .number-count-root.number-count-landscape .nc-home-btn{font-size:34px}
    .number-count-root.number-count-landscape .nc-dot-progress{gap:6px;flex-wrap:nowrap}
    .number-count-root.number-count-landscape .nc-dot{width:18px;height:18px;border-width:2px}
    .number-count-root.number-count-landscape .nc-difficulty-tabs{display:grid;grid-template-columns:1fr;gap:4px}
    .number-count-root.number-count-landscape .nc-difficulty-tabs select{width:100%;min-height:64px;font-size:18px;padding:6px 8px}
    .number-count-root.number-count-landscape .nc-range-label{font-size:17px}
    .number-count-root.number-count-landscape .nc-interaction-area{align-items:stretch}
    .number-count-root.number-count-landscape .nc-choices-area:not(.nc-round-actions){
      height:100%;display:grid;grid-template-columns:1fr;grid-template-rows:repeat(5,minmax(64px,124px));
      gap:12px;align-content:center;justify-items:stretch;padding-bottom:6px;
    }
    .number-count-root.number-count-landscape .nc-toy-block-btn{
      width:100%;min-width:64px;min-height:64px !important;height:100% !important;
      flex-direction:row;gap:10px;padding:4px 8px;border-width:4px;border-radius:22px;
      box-shadow:0 6px 0 #E65100,0 8px 14px rgba(0,0,0,.2);
    }
    .number-count-root.number-count-landscape .nc-toy-block-btn:nth-child(2){box-shadow:0 6px 0 #1B5E20,0 8px 14px rgba(0,0,0,.2)}
    .number-count-root.number-count-landscape .nc-toy-block-btn:nth-child(3){box-shadow:0 6px 0 #0D47A1,0 8px 14px rgba(0,0,0,.2)}
    .number-count-root.number-count-landscape .nc-toy-block-btn:nth-child(4){box-shadow:0 6px 0 #AD1457,0 8px 14px rgba(0,0,0,.2)}
    .number-count-root.number-count-landscape .nc-toy-block-btn:nth-child(5){box-shadow:0 6px 0 #4527A0,0 8px 14px rgba(0,0,0,.2)}
    .number-count-root.number-count-landscape .nc-toy-block-btn:active{transform:translateY(5px);box-shadow:0 1px 0 rgba(0,0,0,.25)}
    .number-count-root.number-count-landscape .nc-choice-num{font-size:clamp(38px,5.4vw,60px)}
    .number-count-root.number-count-landscape .nc-choice-many .nc-choice-num{font-size:clamp(34px,4.6vw,52px)}
    .number-count-root.number-count-landscape .nc-choice-dots{display:grid;margin:0;flex:0 0 auto}
    .number-count-root.number-count-landscape .nc-choices-area.nc-round-actions{align-self:center;width:100%;gap:12px}
    .number-count-root.number-count-landscape .nc-success-panel{animation-name:ncSlideUpCenter}
    @keyframes ncSlideUpCenter{from{transform:translate(-50%,120%)}to{transform:translate(-50%,0)}}

    @media (orientation:landscape) and (min-width:1000px) and (min-height:700px){
      .number-count-root.number-count-landscape{--nc-sq:100px;--nc-right:224px;gap:12px;padding:12px}
      .number-count-root.number-count-landscape .nc-round-actions button{font-size:20px}
      .number-count-root.number-count-landscape .nc-round-result{font-size:21px}
    }
    /* 넓은 태블릿: 3칸 격자라 12가지가 넘기지 않고 다 보인다 */
    @media (orientation:landscape) and (min-width:1200px) and (min-height:700px){
      .number-count-root.number-count-landscape{--nc-sq:108px;--nc-right:240px;grid-template-columns:calc(var(--nc-sq)*3 + var(--nc-gap)*2 + 28px) minmax(0,1fr) var(--nc-right)}
      .number-count-root.number-count-landscape .nc-vehicle-cat-tab,.number-count-root.number-count-landscape .nc-cat-name{font-size:19px}
    }
    /* 작은·낮은 태블릿 화면: 줄이지 않고 88px 을 지킨다 */
    @media (orientation:landscape) and (max-height:560px), (orientation:landscape) and (max-width:900px){
      .number-count-root.number-count-landscape{--nc-sq:88px;--nc-right:156px;gap:6px;padding:4px}
      .number-count-root.number-count-landscape .nc-vehicle-cat-tabs{padding:5px 3px 8px 5px}
      .number-count-root.number-count-landscape .nc-game-header{min-height:76px;padding:4px 4px 4px 10px;border-radius:18px}
      .number-count-root.number-count-landscape .nc-dot{width:15px;height:15px}
      .number-count-root.number-count-landscape .nc-dot-progress{gap:5px}
      .number-count-root.number-count-landscape .nc-difficulty-tabs{gap:2px}
      .number-count-root.number-count-landscape .nc-range-label{font-size:16px}
      .number-count-root.number-count-landscape .nc-choices-area:not(.nc-round-actions){gap:10px}
      .number-count-root.number-count-landscape .nc-toy-block-btn{gap:6px;padding:2px 4px;border-width:3px;border-radius:18px}
      .number-count-root.number-count-landscape .nc-round-actions button{font-size:16px;padding:6px 2px}
      .number-count-root.number-count-landscape .nc-round-result{font-size:16px}
      .number-count-root.number-count-landscape .nc-objects-area{border-width:3px;border-radius:18px;padding:4px}
      .number-count-root.number-count-landscape .nc-many{gap:5px !important;padding:3px !important}
    }
    /* 아주 낮은 가로 화면(가로로 든 휴대폰): 그림 단추 1칸, 숫자 단추 2칸 */
    @media (orientation:landscape) and (max-height:420px){
      .number-count-root.number-count-landscape{--nc-right:164px;grid-template-columns:calc(var(--nc-sq) + 26px) minmax(0,1fr) var(--nc-right);grid-template-rows:minmax(0,1fr) auto}
      .number-count-root.number-count-landscape .nc-vehicle-cat-tabs{grid-row:1}
      .number-count-root.number-count-landscape .nc-game-header{grid-column:1;grid-row:2;flex-direction:column;justify-content:center;gap:5px;padding:5px 2px}
      .number-count-root.number-count-landscape .nc-dot{width:12px;height:12px}
      .number-count-root.number-count-landscape .nc-objects-area{grid-column:2;grid-row:1 / span 2}
      .number-count-root.number-count-landscape .nc-interaction-area{grid-column:3;grid-row:1}
      .number-count-root.number-count-landscape .nc-difficulty-tabs{grid-column:3;grid-row:2;display:block}
      .number-count-root.number-count-landscape .nc-range-label{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
      .number-count-root.number-count-landscape .nc-choices-area:not(.nc-round-actions){grid-template-columns:1fr 1fr;grid-template-rows:repeat(3,minmax(64px,1fr));gap:8px}
      .number-count-root.number-count-landscape .nc-toy-block-btn{flex-direction:column}
      .number-count-root.number-count-landscape .nc-choice-dots{display:none}
      .number-count-root.number-count-landscape .nc-choice-num,
      .number-count-root.number-count-landscape .nc-choice-many .nc-choice-num{font-size:38px}
      .number-count-root.number-count-landscape .nc-choices-area.nc-round-actions{gap:6px}
      .number-count-root.number-count-landscape .nc-round-actions button{min-height:64px !important}
      .number-count-root.number-count-landscape .nc-action-btn{width:84px;height:84px;font-size:38px}
      .number-count-root.number-count-landscape .nc-success-panel{padding:12px;bottom:8px}
    }
  `;

  window.SihyeonGames[GAME_KEY] = {
    id: 'numberCount',
    title: '🚗',

    state: {
      currentLevel: 1,
      currentAnswer: 0,
      currentVehicle: null,
      correctCount: 0,
      wrongCount: 0,
      vehicles: [],
      gameVehicles: [],
      difficulty: 1,
      selectedVehicleCategory: 'all',
      container: null,
      styleElement: null,
      isAnimating: false,
      options: {},
      timeoutIds: [],
      audioCtx: null,
      layoutMode: 'portrait',
      resizeTimer: null,
      handleResizeBound: null,
      successRewardGiven: false,
      completeRewardGiven: false,
      roundId: 0,
      roundAnswered: false,
      recountActive: false,
      recountToken: 0,
      recountTimerIds: []
    },

    initAudio:function(){
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if(!AudioContext) return;
      if(!this.state.audioCtx) this.state.audioCtx = new AudioContext();
      if(this.state.audioCtx.state === 'suspended') this.state.audioCtx.resume().catch(()=>{});
    },

    playTone:function(type){
      if(!this.state.audioCtx) return;
      const ctx = this.state.audioCtx;
      const now = ctx.currentTime;

      if(type === 'complete'){
        [440, 554.37, 659.25, 880].forEach((freq, i)=>{
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + i * 0.1);
          gain.gain.setValueAtTime(0.2, now + i * 0.1);
          gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.1 + 0.5);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + i * 0.1);
          osc.stop(now + i * 0.1 + 0.6);
        });
        return;
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if(type === 'pop'){
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.1);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.2);
        return;
      }

      if(type === 'wrong'){
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.linearRampToValueAtTime(100, now + 0.2);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.3);
      }
    },

    render:async function(container, options = {}){
      this.destroy();
      this.state.container = container;
      this.state.options = options || {};
      const challenge=window.SihyeonPlaySettings?.getChallenge('numberCount','1-10');
      this.state.difficulty=({'1-5':1,'1-10':2,'11-15':3,'16-20':4,'21-30':5})[challenge]||2;
      this.initAudio();
      this.injectStyles();
      this.state.layoutMode = this.getLayoutMode();
      this.bindResizeEvents();

      container.innerHTML = `
        <div class="number-count-game number-count-root ${this.getLayoutClass()}">
          <div class="nc-loading-card">
            <div class="nc-loading-icon">🚗</div>
          </div>
        </div>`;

      await this.loadVehicles();
      if(this.state.container !== container) return;

      container.innerHTML = `
        <div class="number-count-game number-count-root ${this.getLayoutClass()}" id="ncGame">
          <div class="nc-cloud nc-c1"></div>
          <div class="nc-cloud nc-c2"></div>

          <div class="nc-game-header">
            <div class="nc-dot-progress" id="ncDotProgress"></div>
            <button type="button" class="nc-home-btn" id="ncPlazaBtn" aria-label="놀이터로">🏠</button>
          </div>

          <div class="nc-difficulty-tabs" id="ncDifficultyTabs">
            <label for="ncRange" class="nc-range-label">몇 대 세어볼까?</label><select id="ncRange" aria-label="자동차 수량 고르기">${[[1,'1~5대'],[2,'1~10대'],[3,'11~15대'],[4,'16~20대'],[5,'21~30대']].map(([n,label])=>`<option value="${n}" ${this.state.difficulty===n?'selected':''}>${label}</option>`).join('')}</select>
          </div>

          <div class="nc-vehicle-cat-tabs" id="ncVehicleCatTabs"></div>

          <div class="nc-objects-area" id="ncObjectsArea">
            <div class="nc-road-bg" id="ncRoadBg"></div>
            <div class="nc-vehicles-wrapper" id="ncVehiclesWrapper"></div>
          </div>

          <div class="nc-interaction-area">
            <div class="nc-choices-area" id="ncChoicesArea"></div>
          </div>

          <div class="nc-success-panel" id="ncSuccessPanel" style="display:none;">
            <div class="nc-action-buttons">
              <button type="button" class="nc-action-btn nc-btn-replay" id="ncRestartBtn">🔁</button>
              <button type="button" class="nc-action-btn nc-btn-next" id="ncNextBtn">🎲</button>
              <button type="button" class="nc-action-btn nc-btn-home2" id="ncPlazaBtn2">🏠</button>
            </div>
          </div>
        </div>`;

      this.attachEvents();
      this.startNewGameSession();
    },

    loadVehicles:async function(){
      try{
        const res = await fetch(MANIFEST_URL, { cache:'no-store' });
        if(!res.ok) throw new Error('manifest fail');
        const data = await res.json();
        const raw = Array.isArray(data.vehicles) ? data.vehicles : (Array.isArray(data) ? data : []);
        const list = raw.map(normalizeVehicle).filter(v => v && v.id && v.image && v.name);
        if(list.length < TOTAL_ROUNDS) throw new Error('too few');
        this.state.vehicles = list;
      }catch(e){
        this.state.vehicles = FALLBACK.map(normalizeVehicle).filter(Boolean);
      }
    },

    startNewGameSession:function(){
      this.clearTimers();
      const allVehicles = this.state.vehicles.length ? this.state.vehicles : FALLBACK.map(normalizeVehicle).filter(Boolean);
      const filtered = this.state.selectedVehicleCategory === 'all'
        ? allVehicles.filter(v=>!window.SihyeonVehicleDisplay || window.SihyeonVehicleDisplay.isClean(v.image))
        : allVehicles.filter(v => v.category === this.state.selectedVehicleCategory);
      const pool = filtered.length ? filtered : allVehicles;
      this.state.gameVehicles = shuffle(pool).slice(0, TOTAL_ROUNDS);
      this.state.completeRewardGiven = false;
      this.restart();
    },

    restart:function(){
      this.clearTimers();
      this.state.currentLevel = 1;
      this.state.currentAnswer = 0;
      this.state.currentVehicle = null;
      this.state.correctCount = 0;
      this.state.wrongCount = 0;
      this.state.isAnimating = false;
      this.state.difficulty = this.state.difficulty || 1;
      this.state.successRewardGiven = false;
      this.state.completeRewardGiven = false;

      const panel = this.query('#ncSuccessPanel');
      const choices = this.query('#ncChoicesArea');
      if(panel) panel.style.display = 'none';
      if(choices){
        choices.style.display = '';
        choices.style.visibility = 'visible';
      }

      playGameVoice('games.number.intro');
      this.loadNextQuestion();
    },

    loadNextQuestion:function(){
      this.clearTimers();
      if(!this.state.container) return;
      this.state.roundId += 1;
      this.state.roundAnswered = false;
      this.state.container.querySelectorAll('.nc-star,.nc-sad-emoji,.nc-wrong-flash,.nc-correct-overlay,.nc-number-stamp,.nc-mega-flash').forEach(el => el.remove());
      if(this.state.currentLevel > TOTAL_ROUNDS){
        this.showCompleteScreen();
        return;
      }

      this.state.isAnimating = false;
      this.state.wrongCount = 0;
      this.state.successRewardGiven = false;
      this.state.currentAnswer = pickAnswer(this.state.currentLevel, this.state.difficulty);
      this.state.currentVehicle = this.state.gameVehicles[(this.state.currentLevel - 1) % this.state.gameVehicles.length];

      this.applyTheme(this.state.currentLevel - 1);
      this.renderDotProgress();

      const wrapper = this.query('#ncVehiclesWrapper');
      if(!wrapper) return;

      const count = this.state.currentAnswer;
      this.state.countedIds = new Map();
      const cols = colsFor(count);
      wrapper.innerHTML = '';
      wrapper.className = `nc-vehicles-wrapper nc-count-${count}${count>=10?' nc-many':''}`;
      wrapper.style.setProperty('--nc-rows',Math.ceil(count/colsFor(count)));
      wrapper.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;

      for(let i = 0; i < count; i += 1){
        const wrap = document.createElement('button');
        wrap.type='button';wrap.setAttribute('aria-label',`${this.state.currentVehicle.name} ${i+1}번 세기`);
        wrap.className = 'nc-vehicle-cell';
        wrap.style.transform = 'translateX(-110vw)';
        wrap.style.opacity = '0';
        wrap.style.transition = 'none';

        const img = document.createElement('img');
        img.src = this.state.currentVehicle.image;
        img.alt = '';
        img.className = 'nc-vehicle-img nc-idle-anim';
        img.draggable = false;
        let usedFallback = false;
        img.onerror = ()=>{
          if(!usedFallback){
            usedFallback = true;
            img.src = './assets/vehicles/transport/car.png';
            // Reuse the frame with the replacement's own bounds and ratio.
            window.SihyeonVehicleDisplay?.apply(img);
            return;
          }
          img.onerror = null;
          window.SihyeonVehicleDisplay?.reset(img);
          img.hidden = true;
          const fallback = document.createElement('span');
          fallback.className = 'nc-vehicle-emoji';
          fallback.setAttribute('aria-hidden','true');
          fallback.textContent = '🚗';
          wrap.appendChild(fallback);
        };

        wrap.appendChild(img);
        window.SihyeonVehicleDisplay?.apply(img);
        wrapper.appendChild(wrap);

        wrap.addEventListener('click', ()=>{
          this.initAudio();
          this.playTone('pop');
          if(this.state.isAnimating || this.state.recountActive)return;
          this.stopRecount();
          if(!this.state.countedIds.has(i)){
            const n=this.state.countedIds.size+1;this.state.countedIds.set(i,n);
            const badge=document.createElement('span');badge.className='nc-tap-count';badge.textContent=n;wrap.appendChild(badge);
          }
          const n=this.state.countedIds.get(i);
          this.state.options.say?.(window.SihyeonPlaySettings?.getLanguage?.()==='en'
            ? window.SihyeonEnglishListening.numberWord(n)
            : (KOREAN_COUNT[n]||String(n)));
          wrap.style.transition = 'transform 0.15s';
          wrap.style.transform = 'scale(1.2) rotate(-5deg)';
          this.setManagedTimeout(()=>{ wrap.style.transform = ''; }, 160);
        });
      }

      const choicesArea = this.query('#ncChoicesArea');
      if(choicesArea){
        choicesArea.classList.remove('nc-round-actions');
        choicesArea.style.visibility = 'hidden';
      }

      this.driveIn(wrapper, ()=>{
        if(choicesArea) choicesArea.style.visibility = 'visible';
        this.renderChoices();
        playGameVoice(getVehicleSoundVoiceId(this.state.currentVehicle));
        this.say(`시현아! ${this.state.currentVehicle.name}가 몇 대인지 세어볼까?`, true);
      });
    },

    driveIn:function(wrapper, done){
      const cells = Array.from(wrapper.querySelectorAll('.nc-vehicle-cell'));
      const stagger = Math.min(100, 500 / Math.max(1, cells.length - 1));
      cells.forEach((cell, i)=>{
        this.setManagedTimeout(()=>{
          cell.style.transition = 'transform 0.4s cubic-bezier(0.2,0.8,0.2,1), opacity 0.4s';
          cell.style.transform = 'translateX(0)';
          cell.style.opacity = '1';
        }, i * stagger);
      });
      this.setManagedTimeout(done, Math.max(0, cells.length - 1) * stagger + 400);
    },

    applyTheme:function(idx){
      const t = BG_THEMES[idx] || BG_THEMES[0];
      const game = this.query('#ncGame');
      const road = this.query('#ncRoadBg');
      const c1 = this.query('.nc-c1');
      const c2 = this.query('.nc-c2');
      if(game) game.style.background = t.sky;
      if(road){
        road.style.background = t.road;
        road.style.boxShadow = `0 12px 0 ${t.roadShadow}`;
      }
      if(c1) c1.style.opacity = t.cloud ? '0.82' : '0';
      if(c2) c2.style.opacity = t.cloud ? '0.82' : '0';

      const area = this.query('#ncObjectsArea');
      if(area) area.querySelectorAll('.nc-bg-star, .nc-snowflake').forEach(el => el.remove());
      if(idx === 2) this.spawnStars();
      if(idx === 3) this.spawnSnowflakes();
    },

    spawnStars:function(){
      const area = this.query('#ncObjectsArea');
      if(!area) return;
      for(let i = 0; i < 18; i += 1){
        const s = document.createElement('div');
        s.className = 'nc-bg-star';
        s.style.left = `${Math.random() * 100}%`;
        s.style.top = `${Math.random() * 55}%`;
        s.style.animationDelay = `${Math.random() * 3}s`;
        area.appendChild(s);
      }
    },

    spawnSnowflakes:function(){
      const area = this.query('#ncObjectsArea');
      if(!area) return;
      const flakes = ['❄', '❅', '❆', '✻'];
      for(let i = 0; i < 14; i += 1){
        const f = document.createElement('div');
        f.className = 'nc-snowflake';
        f.textContent = flakes[Math.floor(Math.random() * flakes.length)];
        f.style.left = `${Math.random() * 100}%`;
        f.style.animationDuration = `${3 + Math.random() * 4}s`;
        f.style.animationDelay = `${Math.random() * 4}s`;
        area.appendChild(f);
        this.setManagedTimeout(()=>{ if(f.parentNode) f.parentNode.removeChild(f); }, 9000);
      }
    },

    renderDotProgress:function(){
      const el = this.query('#ncDotProgress');
      if(!el) return;
      el.innerHTML = '';
      for(let i = 1; i <= TOTAL_ROUNDS; i += 1){
        const d = document.createElement('div');
        d.className = 'nc-dot'
          + (i < this.state.currentLevel ? ' done' : '')
          + (i === this.state.currentLevel ? ' active' : '');
        el.appendChild(d);
      }
    },

    renderChoices:function(){
      const area = this.query('#ncChoicesArea');
      if(!area) return;
      const ans = this.state.currentAnswer;
      const choices = getChoices(ans, this.state.currentLevel, this.state.difficulty);
      area.innerHTML = '';

      choices.forEach(num => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nc-toy-block-btn' + (num > 10 ? ' nc-choice-many' : '');
        btn.dataset.answer = String(num);
        if(num === ans) btn.dataset.correct = 'true';

        const dotHTML = '<span class="nc-choice-dot"></span>'.repeat(num);
        btn.innerHTML = `
          <div class="nc-choice-num">${num}</div>
          <div class="nc-choice-dots${num > 10 ? ' nc-choice-dots--many' : ''}" aria-hidden="true">${dotHTML}</div>
        `;
        btn.onclick = ()=>{
          this.initAudio();
          this.checkAnswer(num);
        };
        area.appendChild(btn);
      });
    },

    checkAnswer:function(selected){
      if(this.state.isAnimating || this.state.roundAnswered || !this.state.container) return;
      const wrapper = this.query('#ncVehiclesWrapper');
      const choices = this.query('#ncChoicesArea');
      if(!wrapper || !choices) return;

      if(selected === this.state.currentAnswer){
        this.state.roundAnswered = true;
        this.state.correctCount += 1;
        this.playTone('pop');
        this.createParticles(8);
        if(!this.state.successRewardGiven){
          this.state.successRewardGiven = true;
          if(this.state.options.fireConfetti) this.state.options.fireConfetti();
          this.say(`우와 맞았어! ${koreanVehicleCount(this.state.currentAnswer)} 대야!`, true);
        }
        this.renderRoundActions();
        return;
      }

      this.state.isAnimating = true;
      this.state.wrongCount += 1;
      this.playTone('wrong');
      if(navigator.vibrate) try{ navigator.vibrate([50, 50]); }catch(e){}

      if(this.state.wrongCount >= 1){
        this.query('.nc-toy-block-btn[data-correct="true"]')?.classList.add('hint-glow');
      }

      this.say('어라? 다시 한 번 천천히 세어보자!', true);
      this.showWrongFlash();
      wrapper.classList.add('shake');
      this.setManagedTimeout(()=>{
        wrapper.classList.remove('shake');
        this.state.isAnimating = false;
      }, 620);
    },

    flashScreen:function(){
      const game = this.query('#ncGame');
      if(!game) return;
      const flash = document.createElement('div');
      flash.className = 'nc-mega-flash';
      game.appendChild(flash);
      this.setManagedTimeout(()=>{ if(flash.parentNode) flash.parentNode.removeChild(flash); }, 600);
    },

    renderRoundActions:function(){
      const area = this.query('#ncChoicesArea');
      if(!area) return;
      const roundId = this.state.roundId;
      area.classList.add('nc-round-actions');
      area.innerHTML = `
        <div class="nc-round-result" role="status">🌟 ${this.state.currentAnswer}대, 맞았어!</div>
        <button type="button" class="nc-round-next" id="ncContinueBtn">${this.state.currentLevel === TOTAL_ROUNDS ? '🏁 다 셌어요' : '▶ 다음 놀이'}</button>
        <button type="button" class="nc-round-recount" id="ncRecountBtn" aria-pressed="false">🔎 다시 세어 보기</button>`;
      area.querySelector('#ncContinueBtn').onclick = ()=>this.advanceRound(roundId);
      area.querySelector('#ncRecountBtn').onclick = ()=>{
        if(this.state.roundId !== roundId || !this.state.roundAnswered) return;
        if(this.state.recountActive) this.stopRecount();
        else this.runCountingHighlight(this.query('#ncVehiclesWrapper'));
      };
    },

    advanceRound:function(roundId){
      if(!this.state.container || !this.state.roundAnswered || this.state.roundId !== roundId) return;
      // The child explicitly moves on: stop the previous quantity's feedback
      // before showing a different group of vehicles.
      try { window.SihyeonVoice?.stop?.(); } catch(_) {}
      try { window.speechSynthesis?.cancel?.(); } catch(_) {}
      this.state.roundAnswered = false;
      this.state.currentLevel += 1;
      this.loadNextQuestion();
    },

    stopRecount:function(){
      this.state.recountToken += 1;
      this.state.recountActive = false;
      this.state.recountTimerIds.forEach(id => clearTimeout(id));
      const cancelled = new Set(this.state.recountTimerIds);
      this.state.timeoutIds = this.state.timeoutIds.filter(id => !cancelled.has(id));
      this.state.recountTimerIds = [];
      const wrapper = this.query('#ncVehiclesWrapper');
      if(wrapper){
        wrapper.classList.remove('nc-recounting');
        wrapper.querySelectorAll('.nc-count-dot').forEach(dot => dot.remove());
      }
      const button = this.query('#ncRecountBtn');
      if(button){
        button.setAttribute('aria-pressed', 'false');
        button.textContent = '🔎 다시 세어 보기';
      }
    },

    runCountingHighlight:function(wrapper){
      this.stopRecount();
      if(!wrapper || !this.state.roundAnswered || !this.state.container) return;
      this.state.recountActive = true;
      wrapper.classList.add('nc-recounting');
      const token = this.state.recountToken;
      const roundId = this.state.roundId;
      const current = ()=>this.state.container && this.state.recountToken === token && this.state.roundId === roundId;
      const button = this.query('#ncRecountBtn');
      if(button){
        button.setAttribute('aria-pressed', 'true');
        button.textContent = '⏹ 세기 멈추기';
      }
      const cells = Array.from(wrapper.querySelectorAll('.nc-vehicle-cell'));
      const delay = 650;

      cells.forEach((cell, i)=>{
        this.state.recountTimerIds.push(this.setManagedTimeout(()=>{
          if(!current()) return;
          const dot = document.createElement('div');
          dot.className = 'nc-count-dot';
          dot.textContent = i + 1;
          cell.appendChild(dot);
        }, i * delay));
      });

      this.state.recountTimerIds.push(this.setManagedTimeout(()=>{
        if(!current()) return;
        this.state.recountActive = false;
        if(button){
          button.setAttribute('aria-pressed', 'false');
          button.textContent = '🔎 다시 세어 보기';
        }
      }, cells.length * delay + 300));
    },

    driveOut:function(wrapper, done){
      const cells = Array.from(wrapper.querySelectorAll('.nc-vehicle-cell'));
      cells.forEach((cell, i)=>{
        this.setManagedTimeout(()=>{
          cell.style.transition = 'transform 0.4s cubic-bezier(0.4,0,1,1), opacity 0.4s';
          cell.style.transform = 'translateX(130vw) rotate(10deg)';
          cell.style.opacity = '0';
        }, i * 60);
      });
      this.setManagedTimeout(done, cells.length * 60 + 400);
    },

    showNumberStamp:function(num){
      const area = this.query('#ncObjectsArea');
      if(!area) return;
      const stamp = document.createElement('div');
      stamp.className = 'nc-number-stamp';
      stamp.textContent = num;
      area.appendChild(stamp);

      this.setManagedTimeout(()=>{ if(stamp.parentNode) stamp.parentNode.removeChild(stamp); }, 1500);
    },

    showCorrectEmoji:function(){
      const area = this.query('#ncObjectsArea');
      if(!area) return;
      const ov = document.createElement('div');
      ov.className = 'nc-correct-overlay';
      ov.textContent = ['🎉', '🌟', '🏆', '✨'][Math.floor(Math.random() * 4)];
      area.appendChild(ov);
      this.setManagedTimeout(()=>{ if(ov.parentNode) ov.parentNode.removeChild(ov); }, 2000);
    },

    showWrongFlash:function(){
      const game = this.query('#ncGame');
      if(!game) return;
      const flash = document.createElement('div');
      flash.className = 'nc-wrong-flash';
      game.appendChild(flash);
      this.setManagedTimeout(()=>{ if(flash.parentNode) flash.parentNode.removeChild(flash); }, 600);

      const sad = document.createElement('div');
      sad.className = 'nc-sad-emoji';
      sad.textContent = ['😢', '🙈', '😅'][Math.floor(Math.random() * 3)];
      game.appendChild(sad);
      this.setManagedTimeout(()=>{ if(sad.parentNode) sad.parentNode.removeChild(sad); }, 800);
    },

    createParticles:function(count){
      const area = this.query('#ncObjectsArea');
      if(!area) return;
      const emojis = ['⭐', '✨', '🌟', '💫', '🎊'];
      for(let i = 0; i < count; i += 1){
        const s = document.createElement('div');
        s.className = 'nc-star';
        s.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        s.style.left = `${20 + Math.random() * 60}%`;
        s.style.top = `${20 + Math.random() * 60}%`;
        s.style.animationDelay = `${Math.random() * 0.2}s`;

        const angle = Math.random() * Math.PI * 2;
        const dist = 60 + Math.random() * 100;
        s.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
        s.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);

        area.appendChild(s);
        this.setManagedTimeout(()=>{ if(s.parentNode) s.parentNode.removeChild(s); }, 1000);
      }
    },

    showCompleteScreen:function(){
      const choices = this.query('#ncChoicesArea');
      const panel = this.query('#ncSuccessPanel');
      const wrapper = this.query('#ncVehiclesWrapper');
      if(!choices || !panel) return;
      this.clearTimers();
      this.state.isAnimating = false;
      choices.style.display = 'none';
      this.playTone('complete');

      const runCompleteReward = ()=>{
        if(this.state.completeRewardGiven) return;
        this.state.completeRewardGiven = true;
        playGameVoice('games.number.complete');
        this.say('우와! 다 맞혔어! 시현이 최고야!', true);
        if(this.state.options.fireConfetti) this.state.options.fireConfetti();
        if(this.state.options.gainExp) this.state.options.gainExp(30);
      };

      if(wrapper){
        this.driveOut(wrapper, ()=>{
          panel.style.display = 'flex';
          this.createParticles(30);
          runCompleteReward();
        });
      } else {
        panel.style.display = 'flex';
        runCompleteReward();
      }
    },

    attachEvents:function(){
      const restart = this.query('#ncRestartBtn');
      const next = this.query('#ncNextBtn');
      const home = this.query('#ncPlazaBtn');
      const home2 = this.query('#ncPlazaBtn2');

      if(restart) restart.onclick = ()=>{ this.initAudio(); this.restart(); };
      if(next) next.onclick = ()=>{ this.initAudio(); this.startNewGameSession(); };

      this.query('#ncDifficultyTabs')?.querySelectorAll('[data-difficulty]').forEach(btn=>{
        btn.onclick = ()=>{
          this.initAudio();
          const difficulty = Number(btn.dataset.difficulty) || 1;
          if(this.state.difficulty === difficulty || this.state.isAnimating) return;
          this.state.difficulty = difficulty;
          this.query('#ncDifficultyTabs')?.querySelectorAll('[data-difficulty]').forEach(tab=>{
            tab.classList.toggle('active', Number(tab.dataset.difficulty) === difficulty);
          });
          this.startNewGameSession();
        };
      });

      const range=this.query('#ncRange');
      if(range)range.onchange=()=>{
        if(this.state.isAnimating){range.value=this.state.difficulty;return;}
        this.state.difficulty=Number(range.value);
        window.SihyeonPlaySettings?.setChallenge('numberCount',({1:'1-5',2:'1-10',3:'11-15',4:'16-20',5:'21-30'})[this.state.difficulty]);
        this.startNewGameSession();
      };
      this.renderVehicleCategoryTabs();
      const goHome = ()=>{ if(this.state.options.closeToParkHome) this.state.options.closeToParkHome(); };
      if(home) home.onclick = goHome;
      if(home2) home2.onclick = goHome;
    },

    renderVehicleCategoryTabs:function(){
      const bar = this.query('#ncVehicleCatTabs');
      if(!bar) return;
      const available = new Set(this.state.vehicles.map(v => v.category));
      bar.setAttribute('role', 'group');
      bar.setAttribute('aria-label', '자동차 종류 고르기');
      bar.innerHTML = VEHICLE_CATEGORIES
        .filter(cat => cat.id === 'all' || available.has(cat.id))
        .map(cat => {
          const on = this.state.selectedVehicleCategory === cat.id;
          return `
          <button type="button"
            class="nc-vehicle-cat-tab ${on ? 'active' : ''}"
            data-vehicle-cat="${cat.id}" aria-label="${cat.name}" aria-pressed="${on}" title="${cat.name}"><span class="nc-cat-pic">${categoryArt(cat.id)}</span><span class="nc-cat-name">${cat.name}</span></button>`;
        }).join('') + '<div class="nc-cat-more" aria-hidden="true"></div>';

      bar.querySelectorAll('[data-vehicle-cat]').forEach(btn=>{
        btn.onclick = ()=>{
          this.initAudio();
          const category = btn.dataset.vehicleCat || 'all';
          if(this.state.selectedVehicleCategory === category || this.state.isAnimating) return;
          this.state.selectedVehicleCategory = category;
          bar.querySelectorAll('[data-vehicle-cat]').forEach(tab=>{
            const on = tab.dataset.vehicleCat === category;
            tab.classList.toggle('active', on);
            tab.setAttribute('aria-pressed', String(on));
          });
          this.startNewGameSession();
        };
      });
      bar.onscroll = ()=>this.updateCatScrollHint();
      this.updateCatScrollHint();
      setTimeout(()=>this.updateCatScrollHint(), 300);
    },

    /* 더 넘길 종류가 남았을 때만 화살표를 보여 준다. */
    updateCatScrollHint:function(){
      const bar = this.query('#ncVehicleCatTabs');
      if(!bar || !bar.classList) return;
      const moreY = bar.scrollHeight - bar.clientHeight - bar.scrollTop > 12;
      const moreX = bar.scrollWidth - bar.clientWidth - bar.scrollLeft > 12;
      bar.classList.toggle('nc-has-more', moreY || moreX);
    },

    isLandscapeMode:function(){
      try{
        return window.matchMedia('(orientation: landscape) and (min-width: 560px) and (min-height: 320px)').matches;
      }catch(e){
        return window.innerWidth >= 560 && window.innerWidth > window.innerHeight;
      }
    },

    getLayoutMode:function(){
      return this.isLandscapeMode() ? 'landscape' : 'portrait';
    },

    getLayoutClass:function(){
      const mode = this.getLayoutMode();
      this.state.layoutMode = mode;
      return `number-count-${mode}`;
    },

    applyLayoutClass:function(){
      const game = this.query('#ncGame') || this.state.container?.querySelector('.number-count-game');
      if(!game) return;
      game.classList.add('number-count-root');
      game.classList.remove('number-count-portrait', 'number-count-landscape');
      game.classList.add(`number-count-${this.getLayoutMode()}`);
    },

    bindResizeEvents:function(){
      if(this.state.handleResizeBound) return;
      this.state.handleResizeBound = ()=>this.handleResize();
      window.addEventListener('resize', this.state.handleResizeBound, { passive:true });
      window.addEventListener('orientationchange', this.state.handleResizeBound, { passive:true });
    },

    unbindResizeEvents:function(){
      if(!this.state.handleResizeBound) return;
      window.removeEventListener('resize', this.state.handleResizeBound);
      window.removeEventListener('orientationchange', this.state.handleResizeBound);
      this.state.handleResizeBound = null;
    },

    handleResize:function(){
      if(!this.state.container) return;
      if(this.state.resizeTimer) clearTimeout(this.state.resizeTimer);
      this.state.resizeTimer = setTimeout(()=>{
        this.state.resizeTimer = null;
        this.refreshLayoutOnly();
      }, 120);
    },

    refreshLayoutOnly:function(){
      if(!this.state.container) return;
      const nextMode = this.getLayoutMode();
      this.state.layoutMode = nextMode;
      this.applyLayoutClass();
      this.updateCatScrollHint();
    },

    say:function(text, force = false){
      if(!text) return;
      const raw = String(text).trim();
      if(window.SihyeonPlaySettings?.getLanguage?.()==='en'){
        const engine=window.SihyeonEnglishListening;
        const id=this.state.currentVehicle?.id;
        const label=window.SihyeonVoiceLabels?.entry?.('vehicle',id);
        const noun=label?.en || engine?.vehicleName(id) || 'vehicle';
        const plural=label?.enPlural || noun + (/\bbus$/i.test(noun) ? 'es' : 's');
        const n=engine?.numberWord(this.state.currentAnswer)||String(this.state.currentAnswer);
        let spoken='';
        if(/몇 대인지 세어볼까/.test(raw)) spoken='How many '+plural+' do you see?';
        else if(/우와 맞았어/.test(raw)) spoken="Yes! "+n+' '+(this.state.currentAnswer===1?noun:plural)+'! Great counting!';
        else if(/다 맞혔어/.test(raw)) spoken='Hooray! You counted them all!';
        else if(/다시 한 번/.test(raw)) spoken="Oops! Let's count again.";
        if(spoken) window.SihyeonVoice?.speak?.(spoken,{lang:'en-US',rate:.88})?.catch?.(()=>{});
        return;
      }
      if(/몇 대인지 세어볼까/.test(raw)){
        const name=this.state.currentVehicle?.name?.trim() || '자동차';
        const last=name.charCodeAt(name.length-1);
        const particle=last>=0xac00 && last<=0xd7a3 && (last-0xac00)%28!==0 ? '은' : '는';
        window.SihyeonVoice?.speak?.(name+particle+' 몇 대일까?',{lang:'ko-KR',rate:.93})?.catch?.(()=>{});
        return;
      }
      this.state.options.say?.(raw);
    },

    query:function(sel){
      return this.state.container ? this.state.container.querySelector(sel) : null;
    },

    setManagedTimeout:function(fn, delay){
      const id = setTimeout(()=>{
        this.state.timeoutIds = this.state.timeoutIds.filter(x => x !== id);
        fn();
      }, delay);
      this.state.timeoutIds.push(id);
      return id;
    },

    clearTimers:function(){
      this.stopRecount();
      this.state.timeoutIds.forEach(id => clearTimeout(id));
      this.state.timeoutIds = [];
    },

    injectStyles:function(){
      const ex = document.getElementById(STYLE_ID);
      if(ex) ex.remove();

      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = `
        .number-count-game{
          width:100%;height:100%;min-height:100%;position:relative;overflow:hidden;
          display:flex;flex-direction:column;
          font-family:'Jua','Nanum Gothic','Apple SD Gothic Neo',sans-serif;
          transition:background 1s ease; isolation:isolate;
        }
        .number-count-root{box-sizing:border-box;}
        .number-count-root *{box-sizing:border-box;}
        .number-count-portrait{display:flex;flex-direction:column;}

        .number-count-landscape{
          display:grid;
          grid-template-columns:180px minmax(0,1fr) 220px;
          grid-template-rows:minmax(0,1fr) auto auto;
          gap:10px;
          padding:10px;
          align-items:stretch;
        }
        .number-count-landscape .nc-cloud{z-index:0;}
        .number-count-landscape .nc-vehicle-cat-tabs{
          grid-column:1;grid-row:1;
          display:grid;grid-auto-rows:min-content;align-content:start;
          gap:8px;overflow-y:auto;overflow-x:hidden;
          padding:2px 2px 6px;min-height:0;z-index:20;
        }
        .number-count-landscape .nc-game-header{
          grid-column:1;grid-row:2;margin:0;border-radius:22px;min-height:52px;
          align-self:end;padding:8px 10px;z-index:20;
        }
        .number-count-landscape .nc-dot-progress{gap:6px;flex-wrap:wrap;}
        .number-count-landscape .nc-dot{width:18px;height:18px;border-width:2px;}
        .number-count-landscape .nc-home-btn{font-size:27px;}
        .number-count-landscape .nc-difficulty-tabs{
          grid-column:1;grid-row:3;display:grid;grid-template-columns:1fr;gap:8px;
          padding:0;align-self:end;z-index:20;
        }
        .number-count-landscape .nc-difficulty-tab{width:100%;min-height:48px;font-size:clamp(15px,1.45vw,20px);}
        .number-count-landscape .nc-vehicle-cat-tab{width:100%;min-height:47px;font-size:clamp(14px,1.35vw,19px);}
        .number-count-landscape .nc-objects-area{
          grid-column:2;grid-row:1 / span 3;
          padding:clamp(8px,1vw,16px);border-radius:30px;border:5px solid rgba(255,255,255,.55);
          background:rgba(255,255,255,.16);box-shadow:inset 0 4px 0 rgba(255,255,255,.22),0 10px 28px rgba(0,0,0,.08);
        }
        .number-count-landscape .nc-vehicles-wrapper{
          width:min(100%,1120px);height:100%;align-content:center;justify-content:center;
          gap:clamp(8px,1.6vw,24px);padding:0;
        }
        .number-count-landscape .nc-road-bg{height:clamp(54px,7vw,92px);bottom:7%;}
        .number-count-landscape .nc-interaction-area{
          grid-column:3;grid-row:1 / span 3;
          display:flex;align-items:center;justify-content:center;padding:0;min-height:0;z-index:20;
        }
        .number-count-landscape .nc-choices-area{
          width:100%;display:grid;grid-template-columns:1fr;gap:10px;align-content:center;justify-items:center;
        }
        .number-count-landscape .nc-toy-block-btn{width:min(100%,194px);min-height:clamp(96px,16vh,142px);font-size:clamp(44px,6vw,72px);}
        .number-count-landscape .nc-choice-num{font-size:clamp(48px,6vw,80px);}
        .number-count-landscape .nc-success-panel{left:50%;right:auto;bottom:20px;width:min(520px,46vw);transform:translateX(-50%);border-radius:35px;padding:24px;}

        .number-count-landscape .nc-count-1 .nc-vehicle-img{width:clamp(280px,30vw,430px);max-height:clamp(230px,30vw,390px);}
        .number-count-landscape .nc-count-2 .nc-vehicle-img{width:clamp(240px,25vw,360px);max-height:clamp(210px,25vw,330px);}
        .number-count-landscape .nc-count-3 .nc-vehicle-img,
        .number-count-landscape .nc-count-4 .nc-vehicle-img{width:clamp(190px,21vw,310px);max-height:clamp(170px,21vw,280px);}
        .number-count-landscape .nc-count-5 .nc-vehicle-img,
        .number-count-landscape .nc-count-6 .nc-vehicle-img{width:clamp(160px,17vw,250px);max-height:clamp(140px,17vw,220px);}
        .number-count-landscape .nc-count-7 .nc-vehicle-img,
        .number-count-landscape .nc-count-8 .nc-vehicle-img,
        .number-count-landscape .nc-count-9 .nc-vehicle-img{width:clamp(135px,14vw,210px);max-height:clamp(120px,14vw,190px);}

        .nc-mega-flash{position:absolute;inset:0;z-index:999;pointer-events:none;background:#fff;animation:ncFlashAnim 0.5s ease-out forwards;}
        @keyframes ncFlashAnim{0%{opacity:.9;}100%{opacity:0;}}

        .nc-loading-card{flex:1;display:flex;align-items:center;justify-content:center;}
        .nc-loading-icon{font-size:clamp(80px,22vw,160px);filter:drop-shadow(0 12px 0 rgba(0,0,0,.12));animation:ncLoadBounce .9s ease-in-out infinite alternate;}
        @keyframes ncLoadBounce{from{transform:translateY(0) rotate(-3deg);}to{transform:translateY(-16px) rotate(3deg);}}

        .nc-cloud{position:absolute;background:#fff;border-radius:50px;z-index:0;pointer-events:none;transition:opacity .8s;}
        .nc-cloud:before,.nc-cloud:after{content:'';position:absolute;background:#fff;border-radius:50%;}
        .nc-c1{width:130px;height:44px;top:12%;left:6%;animation:ncCloud 28s linear infinite;}
        .nc-c1:before{width:52px;height:52px;top:-22px;left:14px;}
        .nc-c1:after{width:62px;height:62px;top:-32px;left:46px;}
        .nc-c2{width:105px;height:36px;top:24%;right:-8%;animation:ncCloud 38s linear infinite reverse;}
        .nc-c2:before{width:42px;height:42px;top:-16px;left:10px;}
        .nc-c2:after{width:52px;height:52px;top:-22px;left:42px;}
        @keyframes ncCloud{from{transform:translateX(-18vw);}to{transform:translateX(115vw);}}

        .nc-bg-star{position:absolute;width:8px;height:8px;border-radius:50%;background:#fff;pointer-events:none;z-index:1;animation:ncTwinkle 2s ease-in-out infinite alternate;}
        @keyframes ncTwinkle{from{opacity:.2;transform:scale(.8);}to{opacity:1;transform:scale(1.5);box-shadow:0 0 10px #fff;}}
        .nc-snowflake{position:absolute;top:-40px;font-size:clamp(16px,4vw,26px);color:rgba(255,255,255,.9);pointer-events:none;z-index:2;animation:ncSnowFall linear infinite;}
        @keyframes ncSnowFall{0%{top:-40px;transform:translateX(0) rotate(0deg);}100%{top:110%;transform:translateX(30px) rotate(360deg);}}

        .nc-game-header{position:relative;z-index:10;display:flex;align-items:center;justify-content:space-between;padding:10px 16px;min-height:55px;background:rgba(255,255,255,.6);backdrop-filter:blur(8px);box-shadow:0 4px 15px rgba(0,0,0,.08);border-radius:0 0 25px 25px;}
        .nc-dot-progress{display:flex;gap:12px;align-items:center;}
        .nc-dot{width:22px;height:22px;border-radius:50%;background:rgba(255,255,255,.6);border:3px solid rgba(255,255,255,.9);box-shadow:0 2px 6px rgba(0,0,0,.15);transition:background .3s,transform .3s,box-shadow .3s;}
        .nc-dot.done{background:#4CAF50;border-color:#fff;}
        .nc-dot.active{background:#FF7A1A;border-color:#fff;transform:scale(1.4);box-shadow:0 0 0 4px rgba(255,122,26,.3);}
        .nc-home-btn{font-size:32px;cursor:pointer;user-select:none;line-height:1;transition:transform .15s;}
        .nc-home-btn:active{transform:scale(.85);}

        .nc-difficulty-tabs{position:relative;z-index:10;display:flex;justify-content:center;gap:10px;padding:12px 10px 4px;}
        .nc-difficulty-tab{min-height:40px;padding:0 15px;border:4px solid rgba(255,255,255,.9);border-radius:20px;background:rgba(255,255,255,.7);color:#1B5E20;font-family:'Jua',sans-serif;font-size:clamp(15px,3.8vw,20px);font-weight:900;box-shadow:0 5px 0 rgba(0,0,0,.1);cursor:pointer;transition:all .2s;}
        .nc-difficulty-tab.active{background:#FFD93D;color:#3E2723;box-shadow:0 5px 0 #F57F17;transform:translateY(-2px);}

        .nc-vehicle-cat-tabs{position:relative;z-index:10;display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:8px 12px 6px;}
        .nc-vehicle-cat-tabs::-webkit-scrollbar{display:none;}
        .nc-vehicle-cat-tab{flex:0 0 auto;min-height:38px;padding:0 15px;border:4px solid rgba(255,255,255,.9);border-radius:999px;background:rgba(255,255,255,.7);color:#263238;font-family:'Jua',sans-serif;font-size:clamp(14px,3.5vw,18px);font-weight:900;box-shadow:0 5px 0 rgba(0,0,0,.1);cursor:pointer;white-space:nowrap;transition:all .2s;}
        .nc-vehicle-cat-tab.active{background:#B3E5FC;color:#0D47A1;box-shadow:0 5px 0 rgba(13,71,161,.25);transform:translateY(-2px);}

        .nc-objects-area{flex:1;min-height:0;position:relative;z-index:5;display:flex;align-items:center;justify-content:center;padding:clamp(10px,2vw,20px);overflow:hidden;}
        .nc-road-bg{position:absolute;bottom:8%;left:-15%;right:-15%;height:clamp(50px,10vw,90px);border-radius:50%;transform:rotateX(72deg);border:4px solid rgba(255,255,255,.7);z-index:0;transition:background .8s,box-shadow .8s;}
        .nc-vehicles-wrapper{position:relative;z-index:10;width:min(100%,800px);display:grid;gap:clamp(10px,3vw,30px);padding:5px;justify-items:center;align-items:center;}
        .nc-vehicle-cell{position:relative;display:flex;align-items:flex-end;justify-content:center;cursor:pointer;-webkit-tap-highlight-color:transparent;}
        .nc-vehicle-img{width:clamp(95px,24vw,230px);max-height:clamp(85px,22vw,210px);object-fit:contain;user-select:none;pointer-events:none;filter:drop-shadow(0 12px 15px rgba(0,0,0,.3));}
        .nc-idle-anim{animation:ncIdleBounce 1.5s ease-in-out infinite alternate;}
        @keyframes ncIdleBounce{from{transform:translateY(0);}to{transform:translateY(-8px);}}

        .nc-count-dot{position:absolute;top:-25px;left:50%;transform:translateX(-50%);width:clamp(32px,8vw,48px);height:clamp(32px,8vw,48px);border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff 0%,#FFD700 50%,#FF8C00 100%);border:4px solid #fff;box-shadow:0 0 15px 5px rgba(255,200,0,.8);display:flex;align-items:center;justify-content:center;font-size:clamp(16px,4vw,24px);font-weight:900;color:#7B3F00;animation:ncCountPop .35s cubic-bezier(.175,.885,.32,1.275);pointer-events:none;z-index:20;}
        @keyframes ncCountPop{0%{transform:translateX(-50%) scale(0);}70%{transform:translateX(-50%) scale(1.3);}100%{transform:translateX(-50%) scale(1);}}
        .shake{animation:ncShake .45s ease-in-out;}
        @keyframes ncShake{0%,100%{transform:translateX(0);}22%{transform:translateX(-16px) rotate(-4deg);}66%{transform:translateX(16px) rotate(4deg);}}

        .nc-wrong-flash{position:absolute;inset:0;z-index:50;pointer-events:none;background:rgba(255,0,0,.3);animation:ncRedFlash .6s ease-out forwards;}
        @keyframes ncRedFlash{0%{opacity:0;}20%{opacity:1;}100%{opacity:0;}}
        .nc-sad-emoji{position:absolute;top:50%;left:50%;z-index:55;pointer-events:none;font-size:clamp(70px,20vw,140px);transform:translate(-50%,-50%);animation:ncSadPop .8s cubic-bezier(.175,.885,.32,1.275) forwards;}
        @keyframes ncSadPop{0%{transform:translate(-50%,-50%) scale(0);opacity:0;}40%{transform:translate(-50%,-50%) scale(1.2);opacity:1;}75%{transform:translate(-50%,-50%) scale(1);opacity:1;}100%{transform:translate(-50%,-50%) scale(.8);opacity:0;}}
        .nc-correct-overlay{position:absolute;top:10%;right:5%;z-index:30;pointer-events:none;font-size:clamp(60px,15vw,120px);animation:ncCornerPop 2s cubic-bezier(.175,.885,.32,1.275) forwards;}
        @keyframes ncCornerPop{0%{transform:scale(0) rotate(-25deg);opacity:0;}30%{transform:scale(1.4) rotate(10deg);opacity:1;}70%{transform:scale(1.1) rotate(-5deg);opacity:1;}100%{transform:scale(1.5) rotate(0);opacity:0;}}
        .nc-number-stamp{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) scale(0);font-size:clamp(150px,40vw,250px);font-weight:900;color:#FFD700;text-shadow:0 0 60px rgba(255,200,0,.8),0 0 20px rgba(255,150,0,.5),0 10px 0 rgba(0,0,0,.2);z-index:300;pointer-events:none;animation:ncStampPop 1.2s cubic-bezier(.34,1.56,.64,1) forwards;line-height:1;}
        @keyframes ncStampPop{0%{transform:translate(-50%,-50%) scale(0) rotate(-15deg);opacity:1;}40%{transform:translate(-50%,-50%) scale(1.15) rotate(5deg);opacity:1;}70%{transform:translate(-50%,-50%) scale(1) rotate(0deg);opacity:1;}100%{transform:translate(-50%,-60%) scale(.8) rotate(0deg);opacity:0;}}
        .nc-star{position:absolute;pointer-events:none;z-index:20;font-size:clamp(30px,8vw,60px);animation:ncStarBurst 1s forwards cubic-bezier(.1,.8,.2,1);}
        @keyframes ncStarBurst{0%{transform:scale(0) rotate(0deg);opacity:1;}100%{transform:translate(var(--dx),var(--dy)) scale(1.5) rotate(360deg);opacity:0;}}

        .nc-interaction-area{position:relative;z-index:10;padding:10px clamp(12px,4vw,25px) max(20px,env(safe-area-inset-bottom));}
        .nc-choices-area{display:flex;justify-content:center;gap:clamp(15px,4vw,30px);flex-wrap:wrap;}
        .nc-toy-block-btn{width:clamp(95px,24vw,150px);min-height:clamp(110px,26vw,170px);font-size:clamp(48px,12vw,80px);font-weight:900;font-family:'Jua',sans-serif;border-radius:30px;border:6px solid #fff;color:#fff;background:linear-gradient(135deg,#FFD93D,#FFAA00);box-shadow:0 12px 0 #E65100,0 15px 25px rgba(0,0,0,.25);transition:transform .1s,box-shadow .1s,filter .15s;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;padding:10px 8px;-webkit-tap-highlight-color:transparent;}
        .nc-toy-block-btn:nth-child(2){background:linear-gradient(135deg,#4CAF50,#2E7D32);box-shadow:0 12px 0 #1B5E20,0 15px 25px rgba(0,0,0,.25);}
        .nc-toy-block-btn:nth-child(3){background:linear-gradient(135deg,#1E90FF,#1565C0);box-shadow:0 12px 0 #0D47A1,0 15px 25px rgba(0,0,0,.25);}
        .nc-toy-block-btn:nth-child(4){background:linear-gradient(135deg,#FF88CC,#D81B60);box-shadow:0 12px 0 #AD1457,0 15px 25px rgba(0,0,0,.25);}
        .nc-toy-block-btn:nth-child(5){background:linear-gradient(135deg,#9C6BFF,#5E35B1);box-shadow:0 12px 0 #4527A0,0 15px 25px rgba(0,0,0,.25);}
        .nc-toy-block-btn:active{transform:translateY(12px);box-shadow:0 0 0 transparent,0 5px 10px rgba(0,0,0,.2);}
        .nc-toy-block-btn:disabled{filter:saturate(.5) brightness(.9);cursor:default;}
        .nc-toy-block-btn.hint-glow{animation:ncBtnGlow .6s ease-in-out infinite alternate !important;}
        @keyframes ncBtnGlow{from{filter:brightness(1) drop-shadow(0 0 5px rgba(255,255,255,.4));}to{filter:brightness(1.3) drop-shadow(0 0 25px rgba(255,255,255,1));}}
        .nc-choice-num{font-size:clamp(48px,12vw,80px);font-weight:900;line-height:1;text-shadow:0 4px 0 rgba(0,0,0,.25);}
        .nc-choice-dots{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;max-width:40px;margin:0 auto;}
        .nc-choice-dot{width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,.85);box-shadow:0 2px 0 rgba(0,0,0,.15);}

        .nc-success-panel{position:absolute;bottom:0;left:0;right:0;z-index:100;flex-direction:column;align-items:center;padding:25px 16px max(25px,env(safe-area-inset-bottom));background:rgba(255,255,255,.95);backdrop-filter:blur(10px);border-radius:35px 35px 0 0;box-shadow:0 -10px 40px rgba(0,0,0,.2);animation:ncSlideUp .5s cubic-bezier(.175,.885,.32,1.275);}
        @keyframes ncSlideUp{from{transform:translateY(100%);}to{transform:translateY(0);}}
        .nc-action-buttons{display:flex;gap:20px;justify-content:center;}
        .nc-action-btn{width:clamp(90px,22vw,120px);height:clamp(90px,22vw,120px);font-size:clamp(40px,10vw,60px);border-radius:50%;border:6px solid #fff;box-shadow:0 10px 0 rgba(0,0,0,.15);transition:transform .1s,box-shadow .1s;cursor:pointer;}
        .nc-action-btn:active{transform:translateY(8px);box-shadow:0 2px 0 rgba(0,0,0,.15);}
        .nc-btn-replay{background:#4CAF50;}.nc-btn-next{background:#2196F3;}.nc-btn-home2{background:#FF9800;}

        @media (orientation:landscape) and (min-width:1024px) and (min-height:640px){
          .number-count-landscape{grid-template-columns:200px minmax(0,1fr) 240px;gap:12px;padding:12px;}
          .number-count-landscape .nc-objects-area{border-radius:38px;border-width:7px;}
          .number-count-landscape .nc-vehicles-wrapper{width:min(100%,1180px);}
          .number-count-landscape .nc-toy-block-btn{width:min(100%,214px);min-height:clamp(104px,16vh,148px);}
          .number-count-landscape .nc-choice-num{font-size:clamp(58px,6vw,86px);}
        }

        @media (orientation:landscape) and (max-height:520px){
          .number-count-landscape{grid-template-columns:108px minmax(0,1fr) 118px;grid-template-rows:minmax(0,1fr) auto auto;gap:4px;padding:4px;}
          .number-count-landscape .nc-game-header{min-height:36px;padding:4px 6px;border-radius:12px;}
          .number-count-landscape .nc-dot-progress{gap:3px;}
          .number-count-landscape .nc-dot{width:11px;height:11px;border-width:1px;}
          .number-count-landscape .nc-dot.active{transform:scale(1.28);box-shadow:0 0 0 2px rgba(255,122,26,.25);}
          .number-count-landscape .nc-home-btn{font-size:18px;}
          .number-count-landscape .nc-difficulty-tabs{gap:4px;}
          .number-count-landscape .nc-difficulty-tab{min-height:30px;font-size:10px;border-width:2px;padding:0 4px;border-radius:11px;box-shadow:0 3px 0 rgba(0,0,0,.1);}
          .number-count-landscape .nc-vehicle-cat-tabs{gap:4px;padding:0 1px 4px;}
          .number-count-landscape .nc-vehicle-cat-tab{min-height:30px;font-size:10px;border-width:2px;padding:0 4px;border-radius:10px;box-shadow:0 3px 0 rgba(0,0,0,.1);}
          .number-count-landscape .nc-objects-area{border-width:2px;border-radius:14px;padding:4px;}
          .number-count-landscape .nc-vehicles-wrapper{width:100%;gap:clamp(4px,1vw,9px);}
          .number-count-landscape .nc-road-bg{height:38px;bottom:5%;}
          .number-count-landscape .nc-count-1 .nc-vehicle-img{width:clamp(150px,28vw,230px);max-height:clamp(120px,27vw,200px);}
          .number-count-landscape .nc-count-2 .nc-vehicle-img{width:clamp(130px,22vw,190px);max-height:clamp(110px,22vw,170px);}
          .number-count-landscape .nc-count-3 .nc-vehicle-img,
          .number-count-landscape .nc-count-4 .nc-vehicle-img{width:clamp(100px,18vw,150px);max-height:clamp(86px,18vw,135px);}
          .number-count-landscape .nc-count-5 .nc-vehicle-img,
          .number-count-landscape .nc-count-6 .nc-vehicle-img{width:clamp(78px,14vw,120px);max-height:clamp(68px,14vw,106px);}
          .number-count-landscape .nc-count-7 .nc-vehicle-img,
          .number-count-landscape .nc-count-8 .nc-vehicle-img,
          .number-count-landscape .nc-count-9 .nc-vehicle-img{width:clamp(64px,12vw,102px);max-height:clamp(58px,12vw,92px);}
          .number-count-landscape .nc-interaction-area{padding:0;}
          .number-count-landscape .nc-choices-area{gap:6px;}
          .number-count-landscape .nc-toy-block-btn{width:min(100%,106px);min-height:78px;border-width:3px;border-radius:16px;padding:6px 4px;box-shadow:0 6px 0 #E65100,0 8px 14px rgba(0,0,0,.18);}
          .number-count-landscape .nc-toy-block-btn:nth-child(2){box-shadow:0 6px 0 #1B5E20,0 8px 14px rgba(0,0,0,.18);}
          .number-count-landscape .nc-toy-block-btn:nth-child(3){box-shadow:0 6px 0 #0D47A1,0 8px 14px rgba(0,0,0,.18);}
          .number-count-landscape .nc-toy-block-btn:nth-child(4){box-shadow:0 6px 0 #AD1457,0 8px 14px rgba(0,0,0,.18);}
          .number-count-landscape .nc-toy-block-btn:nth-child(5){box-shadow:0 6px 0 #4527A0,0 8px 14px rgba(0,0,0,.18);}
          .number-count-landscape .nc-choice-num{font-size:36px;}
          .number-count-landscape .nc-choice-dots{max-width:28px;gap:3px;}
          .number-count-landscape .nc-choice-dot{width:7px;height:7px;}
        }

        @media (max-width:380px){
          .nc-vehicle-img{width:clamp(75px,24vw,115px);max-height:85px;}
          .nc-toy-block-btn{width:85px;min-height:95px;font-size:38px;}
          .nc-choice-dots{max-width:30px;}
          .nc-choice-dot{width:8px;height:8px;}
        }

        @media (max-height:600px) and (orientation:portrait){
          .nc-vehicle-img{width:clamp(65px,15vw,115px);max-height:80px;}
          .nc-toy-block-btn{width:80px;min-height:90px;}
          .nc-game-header{min-height:42px;padding:6px 14px;}
        }

        .number-count-portrait .nc-interaction-area{
          flex:0 0 auto;
          padding:8px clamp(6px,2.2vw,12px) max(10px,env(safe-area-inset-bottom));
        }
        .number-count-portrait .nc-choices-area{
          width:100%;
          display:grid;
          grid-template-columns:repeat(5,minmax(0,1fr));
          gap:clamp(4px,1.4vw,8px);
          flex-wrap:nowrap;
          align-items:stretch;
          justify-content:stretch;
        }
        .number-count-portrait .nc-toy-block-btn{
          width:100%;
          min-width:0;
          min-height:clamp(76px,18vw,106px);
          border-width:4px;
          border-radius:18px;
          padding:6px 3px;
          box-shadow:0 7px 0 #E65100,0 9px 16px rgba(0,0,0,.2);
        }
        .number-count-portrait .nc-toy-block-btn:nth-child(2){box-shadow:0 7px 0 #1B5E20,0 9px 16px rgba(0,0,0,.2);}
        .number-count-portrait .nc-toy-block-btn:nth-child(3){box-shadow:0 7px 0 #0D47A1,0 9px 16px rgba(0,0,0,.2);}
        .number-count-portrait .nc-toy-block-btn:nth-child(4){box-shadow:0 7px 0 #AD1457,0 9px 16px rgba(0,0,0,.2);}
        .number-count-portrait .nc-toy-block-btn:nth-child(5){box-shadow:0 7px 0 #4527A0,0 9px 16px rgba(0,0,0,.2);}
        .number-count-portrait .nc-choice-num{
          font-size:clamp(30px,9vw,54px);
        }
        .number-count-portrait .nc-choice-dots{
          max-width:30px;
          gap:3px;
        }
        .number-count-portrait .nc-choice-dot{
          width:7px;
          height:7px;
        }
      `;
      style.textContent += `
        .nc-range-label{font-size:18px;align-self:center;color:#194b56}.nc-difficulty-tabs select{font:inherit;font-size:18px;min-height:50px;border:3px solid white;border-radius:16px;background:#fff7cf;color:#174b51;max-width:100%;padding:8px}
        .nc-vehicles-wrapper{height:100%;grid-auto-rows:minmax(0,1fr);gap:12px;max-height:640px}
        .nc-vehicle-cell{width:100%;height:100%;min-height:50px;align-items:center;padding:8px;background:transparent;border-radius:16px}
        .nc-vehicle-cell .sv-vehicle-frame{width:90%!important;height:88%!important;max-height:none}
        .nc-vehicle-cell>.nc-vehicle-img{width:90%!important;height:90%;max-height:90%!important;object-fit:contain}
        .nc-vehicle-cell .sv-vehicle-frame img{max-width:none}
        .nc-vehicle-emoji{font-size:clamp(28px,9vw,90px);line-height:1}
        .nc-tap-count{position:absolute;right:2px;top:0;background:#17695a;color:white;border:2px solid white;min-width:26px;height:26px;border-radius:50%;font-size:16px;display:grid;place-items:center}
        .nc-many{gap:6px!important;align-content:center!important;grid-auto-rows:minmax(50px,1fr);padding:5px!important}
        .nc-many .nc-vehicle-cell{padding:5px 2px;background:#ffffffa0;border:1px solid #7ba7b4;border-radius:9px}
        .nc-many .nc-vehicle-cell:nth-child(10n+1),.nc-many .nc-vehicle-cell:nth-child(10n+2),.nc-many .nc-vehicle-cell:nth-child(10n+3),.nc-many .nc-vehicle-cell:nth-child(10n+4),.nc-many .nc-vehicle-cell:nth-child(10n+5){box-shadow:inset 0 3px 0 #4f9188}
        .nc-many .nc-tap-count{min-width:21px;height:21px;font-size:13px;border-width:1px}
        .nc-choice-dots.nc-choice-dots--many{grid-template-columns:repeat(5,6px);gap:2px;max-width:none!important;max-height:none;overflow:visible}
        .nc-choice-dots--many .nc-choice-dot{width:6px;height:6px}
        .nc-choice-many .nc-choice-num{font-size:clamp(30px,5vw,64px)}
        .nc-idle-anim{animation:none}
        .number-count-root .nc-choices-area.nc-round-actions{display:flex;flex-direction:column;align-items:stretch;justify-content:center;gap:8px;max-width:520px;margin:auto}
        .nc-round-result{text-align:center;font-size:clamp(16px,3.5vw,23px);font-weight:bold;color:#164b50;word-break:keep-all;line-height:1.35}
        .nc-round-actions button{min-height:48px;border:3px solid white;border-radius:16px;padding:10px 12px;font:inherit;font-size:clamp(14px,3vw,20px);font-weight:bold;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.14);line-height:1.35;word-break:keep-all}
        .nc-round-next{background:#17695a;color:#fff}
        .nc-round-recount{background:#fff7cf;color:#294d52}
        .nc-round-actions button:focus-visible{outline:3px solid #192e51;outline-offset:3px}
        .nc-recounting .nc-tap-count{visibility:hidden}
        .nc-recounting .nc-count-dot{top:0;left:auto;right:0;transform:none;width:28px;height:28px;font-size:16px;border-width:2px;box-shadow:0 2px 4px #0003}
        @media(orientation:portrait){.number-count-root .nc-choices-area.nc-round-actions{display:grid;grid-template-columns:1fr 1fr}.nc-round-result{grid-column:1/-1}}
        @media(orientation:landscape) and (max-height:520px){.nc-round-actions button{font-size:16px;padding:10px 4px}.nc-round-result{font-size:18px}}
        @media(orientation:landscape) and (max-height:520px){.number-count-landscape{grid-template-columns:120px minmax(0,1fr) 120px;gap:6px}.number-count-landscape .nc-difficulty-tabs{display:flex;flex-direction:column;gap:3px}.nc-range-label{font-size:14px}.nc-difficulty-tabs select{min-height:46px;font-size:16px;padding:5px}.number-count-landscape .nc-vehicle-cat-tab{font-size:14px;min-height:44px;padding:4px}.number-count-landscape .nc-toy-block-btn{min-height:48px;height:54px;width:104px}.number-count-landscape .nc-choice-num{font-size:30px}.number-count-landscape .nc-choice-dots{display:none}.nc-objects-area{overflow-y:auto}.nc-many{min-height:calc(var(--nc-rows)*54px)}}
      `;
      style.textContent += NC_TOUCH_CSS;
      document.head.appendChild(style);
      this.state.styleElement = style;
    },

    destroy:function(){
      this.clearTimers();
      if(this.state.resizeTimer){
        clearTimeout(this.state.resizeTimer);
        this.state.resizeTimer = null;
      }
      this.unbindResizeEvents();
      if(this.state.styleElement){
        this.state.styleElement.remove();
        this.state.styleElement = null;
      }
      if(this.state.container){
        this.state.container.innerHTML = '';
      }
      if(this.state.audioCtx && this.state.audioCtx.state !== 'closed'){
        this.state.audioCtx.close().catch(()=>{});
      }

      this.state.currentLevel = 1;
      this.state.currentAnswer = 0;
      this.state.currentVehicle = null;
      this.state.correctCount = 0;
      this.state.wrongCount = 0;
      this.state.isAnimating = false;
      this.state.roundAnswered = false;
      this.state.roundId += 1;
      this.state.difficulty = 1;
      this.state.selectedVehicleCategory = 'all';
      this.state.gameVehicles = [];
      this.state.container = null;
      this.state.options = {};
      this.state.audioCtx = null;
      this.state.layoutMode = 'portrait';
      this.state.successRewardGiven = false;
      this.state.completeRewardGiven = false;
    }
  };
})();
