(function () {
  'use strict';

  const GAME_KEY = 'lifeSequence';
  const STYLE_ID = 'sihyeon-life-sequence-style';
  const TOTAL_ROUNDS = 6;

  const MISSIONS = [
    {
      id: 'wash_hands',
      title: '손 씻기',
      guide: '손을 깨끗하게 씻어볼까?',
      completeText: '뽀득뽀득. 손이 깨끗해졌어요.',
      sequenceText: '손을 적시고 비누로 문질러요. 흐르는 물에 헹구고 수건으로 닦아요.',
      bg: './assets/life-sequence/wash-hands/bg.webp',
      completeImage: './assets/life-sequence/wash-hands/step3.webp',
      sceneEmoji: '🧼',
      completeEmoji: '✨',
      steps: [
        { id: 'water', order: 1, label: '손을 물에 적셔요', shortLabel: '물', emoji: '🚰', image: './assets/life-sequence/wash-hands/step1.webp', effect: '흐르는 물에 손을 적셔요.', hint: '먼저 손을 물에 적셔요.' },
        { id: 'soap', order: 2, label: '비누로 문질러요', shortLabel: '비누', emoji: '🫧', image: './assets/life-sequence/wash-hands/step2.webp', effect: '보글보글 거품이 생겼어요.', hint: '비누는 그 다음이에요.' },
        { id: 'rinse', order: 3, label: '흐르는 물에 헹궈요', shortLabel: '헹구기', emoji: '👐💧', image: '', visual: 'rinse-hands', effect: '흐르는 물에 비누 거품을 헹궈요.', hint: '비누 거품은 물로 헹궈야 해요.' },
        { id: 'towel', order: 4, label: '수건으로 닦아요', shortLabel: '수건', emoji: '🧻', image: './assets/life-sequence/wash-hands/step3.webp', effect: '보송보송 닦았어요.', hint: '수건은 마지막에 써요.' }
      ]
    },
    {
      id: 'brush_teeth',
      title: '양치하기',
      guide: '이를 반짝반짝 닦아볼까?',
      completeText: '반짝반짝. 이가 깨끗해졌어요.',
      sequenceText: '치약을 짜고 이를 쓱쓱 닦고 입을 헹궈요.',
      bg: './assets/life-sequence/brush-teeth/bg.webp',
      completeImage: './assets/life-sequence/brush-teeth/step3.webp',
      sceneEmoji: '🪥',
      completeEmoji: '😁',
      steps: [
        { id: 'paste', order: 1, label: '치약을 짜요', shortLabel: '치약', emoji: '🪥', image: './assets/life-sequence/brush-teeth/step1.webp', effect: '치약을 쭈욱 짰어요.', hint: '먼저 치약을 짜야 해요.' },
        { id: 'brush', order: 2, label: '이를 쓱쓱 닦아요', shortLabel: '쓱쓱', emoji: '🫧', image: './assets/life-sequence/brush-teeth/step2.webp', effect: '쓱쓱 깨끗하게 닦아요.', hint: '이를 닦는 건 그 다음이에요.' },
        { id: 'rinse', order: 3, label: '입을 헹궈요', shortLabel: '헹구기', emoji: '🥛', image: './assets/life-sequence/brush-teeth/step3.webp', effect: '입을 깨끗하게 헹궜어요.', hint: '입 헹구기는 마지막이에요.' }
      ]
    },
    {
      id: 'eat_meal',
      title: '밥 먹기',
      guide: '밥 먹을 준비를 해볼까?',
      completeText: '냠냠. 맛있게 잘 먹었어요.',
      sequenceText: '손을 씻고 자리에 앉고 맛있게 먹어요.',
      bg: './assets/life-sequence/eat-meal/bg.webp',
      completeImage: './assets/life-sequence/eat-meal/step3.webp',
      sceneEmoji: '🍚',
      completeEmoji: '😋',
      steps: [
        { id: 'clean', order: 1, label: '손을 씻어요', shortLabel: '손 씻기', emoji: '🧼', image: './assets/life-sequence/eat-meal/step1.webp', effect: '깨끗한 손이 되었어요.', hint: '밥 먹기 전에는 먼저 손을 씻어요.' },
        { id: 'sit', order: 2, label: '자리에 앉아요', shortLabel: '앉기', emoji: '🪑', image: './assets/life-sequence/eat-meal/step2.webp', effect: '의자에 바르게 앉았어요.', hint: '손을 씻고 나서 자리에 앉아요.' },
        { id: 'eat', order: 3, label: '맛있게 먹어요', shortLabel: '냠냠', emoji: '🍽️', image: './assets/life-sequence/eat-meal/step3.webp', effect: '냠냠 맛있게 먹어요.', hint: '먹는 건 준비가 끝난 뒤예요.' }
      ]
    },
    {
      id: 'sleep_time',
      title: '잠자기',
      guide: '잘 준비를 해볼까?',
      completeText: '코오 잘 자요. 내일 또 놀자!',
      sequenceText: '잠옷을 입고 책을 읽고 불을 끄고 자요.',
      bg: './assets/life-sequence/sleep/bg.webp',
      completeImage: './assets/life-sequence/sleep/step3.webp',
      sceneEmoji: '🌙',
      completeEmoji: '😴',
      steps: [
        { id: 'pajamas', order: 1, label: '잠옷을 입어요', shortLabel: '잠옷', emoji: '👕', image: './assets/life-sequence/sleep/step1.webp', effect: '포근한 잠옷을 입었어요.', hint: '먼저 잠옷을 입어요.' },
        { id: 'book', order: 2, label: '책을 읽어요', shortLabel: '책', emoji: '📖', image: './assets/life-sequence/sleep/step2.webp', effect: '조용히 책을 읽어요.', hint: '책 읽기는 그 다음이에요.' },
        { id: 'light', order: 3, label: '불을 끄고 자요', shortLabel: '잘 자요', emoji: '🛏️', image: './assets/life-sequence/sleep/step3.webp', effect: '불을 끄고 코오 자요.', hint: '자는 건 마지막이에요.' }
      ]
    },
    {
      id: 'go_out',
      title: '외출 준비',
      guide: '밖에 나갈 준비를 해볼까?',
      completeText: '준비 끝. 신나게 나가요.',
      sequenceText: '옷을 입고 신발을 신고 문 밖으로 나가요.',
      bg: './assets/life-sequence/go-out/bg.webp',
      completeImage: './assets/life-sequence/go-out/step3.webp',
      sceneEmoji: '🎒',
      completeEmoji: '🚪',
      steps: [
        { id: 'clothes', order: 1, label: '옷을 입어요', shortLabel: '옷', emoji: '🧥', image: './assets/life-sequence/go-out/step1.webp', effect: '멋진 옷을 입었어요.', hint: '밖에 나가기 전에 먼저 옷을 입어요.' },
        { id: 'shoes', order: 2, label: '신발을 신어요', shortLabel: '신발', emoji: '👟', image: './assets/life-sequence/go-out/step2.webp', effect: '신발을 꼭꼭 신었어요.', hint: '신발은 옷을 입은 다음이에요.' },
        { id: 'door', order: 3, label: '문 밖으로 나가요', shortLabel: '나가기', emoji: '🚪', image: './assets/life-sequence/go-out/step3.webp', effect: '문을 열고 신나게 나가요.', hint: '문 밖으로 나가는 건 마지막이에요.' }
      ]
    },
    {
      id: 'clean_up',
      title: '장난감 정리',
      guide: '놀고 난 뒤 정리해볼까?',
      completeText: '우와. 방이 깨끗해졌어요.',
      sequenceText: '장난감을 모으고 바구니에 넣고 정리해요.',
      bg: './assets/life-sequence/cleanup/bg.webp',
      completeImage: './assets/life-sequence/cleanup/step3.webp',
      sceneEmoji: '🧸',
      completeEmoji: '🏠',
      steps: [
        { id: 'gather', order: 1, label: '장난감을 모아요', shortLabel: '모으기', emoji: '🧩', image: './assets/life-sequence/cleanup/step1.webp', effect: '장난감을 하나씩 모아요.', hint: '먼저 장난감을 모아요.' },
        { id: 'basket', order: 2, label: '바구니에 넣어요', shortLabel: '바구니', emoji: '🧺', image: './assets/life-sequence/cleanup/step2.webp', effect: '바구니에 쏙쏙 넣어요.', hint: '바구니에 넣는 건 그 다음이에요.' },
        { id: 'clean', order: 3, label: '방이 깨끗해져요', shortLabel: '깨끗', emoji: '✨', image: './assets/life-sequence/cleanup/step3.webp', effect: '방이 깨끗해졌어요.', hint: '마지막에는 방이 깨끗해져요.' }
      ]
    }
  ];

  // Reasons describe the relationship between actions, not one family's routine.
  const REASONS = {
    wash_hands: {
      guide: '비누 거품은 물로 헹군 뒤 수건으로 닦아요.',
      water: '손을 적시면 비누 거품을 내기 쉬워요.',
      soap: '비누로 손 구석구석을 문질러요.',
      rinse: '비누 거품이 남지 않게 흐르는 물로 헹궈요.',
      towel: '거품을 헹군 다음 물기를 닦아요.'
    },
    brush_teeth: {
      guide: '치약을 준비하고 이를 닦은 뒤 마무리해요.',
      paste: '이를 닦을 준비로 칫솔에 치약을 짜요.',
      brush: '치약을 묻힌 칫솔로 이를 구석구석 닦아요.',
      rinse: '이를 닦고 나서 입안을 마무리해요.'
    },
    eat_meal: {
      guide: '손 씻기와 앉기는 바꿔도 돼요. 준비한 뒤 먹어요.',
      clean: '깨끗한 손으로 음식을 먹어요.',
      sit: '자리에 앉으면 편안하게 먹을 수 있어요.',
      eat: '손을 씻고 자리에 앉은 뒤 맛있게 먹어요.'
    },
    sleep_time: {
      guide: '잠옷과 책의 순서는 달라도 돼요. 준비한 뒤 쉬어요.',
      pajamas: '편한 잠옷을 입고 잘 준비를 해요.',
      book: '조용히 책을 보며 쉬는 시간을 준비해요.',
      light: '잠잘 준비를 마친 뒤 불을 끄고 편안히 쉬어요.'
    },
    go_out: {
      guide: '옷과 신발의 순서는 달라도 돼요. 준비한 뒤 나가요.',
      clothes: '바깥 날씨에 맞는 옷을 입어요.',
      shoes: '바깥에 나갈 때 신발이 발을 보호해요.',
      door: '옷과 신발을 준비한 뒤 어른과 함께 나가요.'
    },
    clean_up: {
      guide: '장난감을 모아 바구니에 넣으면 방이 정리돼요.',
      gather: '흩어진 장난감을 한곳에 모아요.',
      basket: '모은 장난감을 바구니에 넣어 자리를 찾아 줘요.',
      clean: '장난감을 정리하면 걸어 다닐 자리가 생겨요.'
    }
  };
  const FLEXIBLE_PREPARATION = new Set(['eat_meal', 'sleep_time', 'go_out']);
  const ENGLISH = {
    wash_hands: {
      guide: 'Rinse away the soap before drying your hands.',
      intro: 'Shall we wash our hands?', complete: 'Your hands are clean.',
      water: ['Wet your hands', 'Water helps the soap make bubbles.'],
      soap: ['Rub with soap', 'Rub the soap all around your hands.'],
      rinse: ['Rinse with running water', 'Wash the soap bubbles away with running water.'],
      towel: ['Dry with a towel', 'Dry your hands after rinsing away the soap.']
    },
    brush_teeth: {
      guide: 'Get the toothpaste ready, brush, then finish cleaning your mouth.',
      intro: 'Shall we brush our teeth?', complete: 'Your teeth are clean.',
      paste: ['Put toothpaste on the brush', 'Prepare the toothbrush before brushing.'],
      brush: ['Brush your teeth', 'Use the toothbrush to clean all around your teeth.'],
      rinse: ['Rinse your mouth', 'Finish cleaning your mouth after brushing.']
    },
    eat_meal: {
      guide: 'Washing and sitting can switch places. Get ready before eating.',
      intro: 'Shall we get ready to eat?', complete: 'You are ready to enjoy your meal.',
      clean: ['Wash your hands', 'Eat with clean hands.'],
      sit: ['Sit down', 'Sitting helps you eat comfortably.'],
      eat: ['Enjoy your meal', 'Wash your hands and sit down before enjoying your meal.']
    },
    sleep_time: {
      guide: 'Pajamas and a book can switch places. Get ready before resting.',
      intro: 'Shall we get ready for bed?', complete: 'Rest well. See you tomorrow.',
      pajamas: ['Put on pajamas', 'Comfortable pajamas help you get ready for bed.'],
      book: ['Read a book', 'A quiet story helps you get ready to rest.'],
      light: ['Turn off the light and rest', 'When you are ready, turn off the light and rest.']
    },
    go_out: {
      guide: 'Clothes and shoes can switch places. Get ready before going outside.',
      intro: 'Shall we get ready to go outside?', complete: 'You are ready to go outside.',
      clothes: ['Put on clothes', 'Choose clothes for the weather.'],
      shoes: ['Put on shoes', 'Shoes protect your feet outside.'],
      door: ['Go outside', 'With clothes and shoes ready, go outside with a grown-up.']
    },
    clean_up: {
      guide: 'Gather the toys and put them in a basket to make space.',
      intro: 'Shall we tidy up after playing?', complete: 'There is room to walk again.',
      gather: ['Gather the toys', 'Bring the scattered toys together.'],
      basket: ['Put the toys in the basket', 'Give the gathered toys a place in the basket.'],
      clean: ['The room is tidy', 'Putting the toys away makes room to walk.']
    }
  };

  function englishFor(text) {
    const mission = state.mission;
    if (!mission) return '';
    const data = ENGLISH[mission.id];
    if (text === REASONS[mission.id].guide) return data.guide;
    if (text === mission.guide) return data.intro;
    for (const step of mission.steps) {
      if (text === step.label) return data[step.id][0];
      if (text === REASONS[mission.id][step.id]) return data[step.id][1];
      if (text === `${step.label}. ${REASONS[mission.id][step.id]}`) return `${data[step.id][0]}. ${data[step.id][1]}`;
    }
    return '';
  }

  const state = {
    container: null,
    options: {},
    missions: [],
    round: 1,
    mission: null,
    pool: [],
    placed: [],
    locked: false,
    combo: 0,
    timers: [],
    destroyed: false,
    layoutMode: 'portrait',
    resizeTimer: null,
    handleResizeBound: null,
    successRewardGiven: false,
    completeRewardGiven: false,
    roundId: 0,
    roundAnswered: false,
    timerToken: 0,
    guideText: '',
    speechRevision: 0
  };

  function injectStyle() {
    const prev = document.getElementById(STYLE_ID);
    if (prev) prev.remove();

    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      .ls-root{width:100%;height:100%;min-height:0;position:relative;overflow:hidden;color:#233047;background:linear-gradient(180deg,#8fd8ff 0%,#c9f1ff 42%,#fff5c7 100%);font-family:'Arial Rounded MT Bold','Jua','Nanum Gothic',system-ui,sans-serif;user-select:none;touch-action:manipulation;box-sizing:border-box;isolation:isolate}
      .ls-root *{box-sizing:border-box}.ls-root::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 12% 72%,rgba(255,151,199,.3) 0 8%,transparent 8.8%),radial-gradient(circle at 88% 70%,rgba(255,214,80,.35) 0 10%,transparent 10.8%);animation:lsFloat 7s ease-in-out infinite alternate}
      .ls-play-shell{position:relative;z-index:3;width:100%;height:100%;min-height:0;display:flex;flex-direction:column;gap:8px;padding:8px;overflow:hidden}.ls-left-work{min-height:0;display:flex;flex-direction:column;gap:8px;overflow:hidden}.ls-mini-status{flex:0 0 auto;display:flex;align-items:center;justify-content:center;gap:10px;width:min(100%,470px);min-height:50px;margin:0 auto;padding:6px 10px;border-radius:999px;border:4px solid #fff;background:rgba(255,255,255,.9);box-shadow:0 6px 0 rgba(50,70,120,.14);backdrop-filter:blur(8px)}
      .ls-progress{display:flex;align-items:center;justify-content:center;gap:5px;min-width:0}.ls-dot{width:clamp(11px,2.8vw,18px);height:clamp(11px,2.8vw,18px);border-radius:999px;background:rgba(255,255,255,.62);border:2px solid #fff;box-shadow:0 2px 0 rgba(50,70,120,.14);flex:0 0 auto}.ls-dot.done{background:linear-gradient(180deg,#a9ff8b 0%,#25c85c 100%)}.ls-dot.active{background:linear-gradient(180deg,#fff56b 0%,#ff9e2d 100%);transform:scale(1.2)}
      .ls-mission-icon{flex:0 0 auto;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(180deg,#fff 0%,#fff4a8 100%);border:3px solid #fff;box-shadow:0 3px 0 rgba(50,70,120,.12);font-size:26px;line-height:1}.ls-icon-btn{flex:0 0 auto;width:42px;height:42px;border:0;border-radius:50%;display:grid;place-items:center;background:linear-gradient(180deg,#fff 0%,#ffe477 100%);box-shadow:0 4px 0 rgba(50,70,120,.18);font:inherit;font-size:24px;cursor:pointer;-webkit-tap-highlight-color:transparent}.ls-icon-btn:active,.ls-pool-card:active{transform:translateY(4px);box-shadow:0 1px 0 rgba(50,70,120,.18)}
      .ls-scene{position:relative;z-index:5;flex:1 1 auto;min-height:0;border-radius:28px;border:5px solid rgba(255,255,255,.94);overflow:hidden;box-shadow:0 8px 0 rgba(50,70,120,.14),inset 0 5px 0 rgba(255,255,255,.34);background:#fff}.ls-scene-bg,.ls-complete-image{position:absolute;inset:0;background-size:cover;background-position:center;opacity:0;transition:.45s ease}.ls-scene-bg{transform:scale(1.03)}.ls-scene.has-bg .ls-scene-bg{opacity:1}.ls-scene.has-complete .ls-complete-image{opacity:1}.ls-fallback{position:absolute;inset:0;display:grid;place-items:center;background:linear-gradient(160deg,#ffe39a 0%,#ffb0d4 48%,#9eeaff 100%)}.ls-scene.has-bg .ls-fallback{opacity:0}.ls-emoji{font-size:clamp(86px,26vw,168px);filter:drop-shadow(0 12px 0 rgba(0,0,0,.12));animation:lsBounce 1.8s ease-in-out infinite alternate}.ls-tint{position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,255,255,.02),rgba(255,255,255,.2));pointer-events:none}.ls-sparkle{position:absolute;inset:0;z-index:6;pointer-events:none;opacity:0;background:radial-gradient(circle at 18% 24%,#fff 0 1.8%,transparent 2.4%),radial-gradient(circle at 78% 28%,#fff68b 0 2.2%,transparent 2.8%),radial-gradient(circle at 35% 70%,#fff 0 1.7%,transparent 2.3%)}.ls-root.complete .ls-sparkle{animation:lsSparkle 1.2s ease-out forwards}.ls-complete-fallback{position:absolute;left:50%;top:50%;z-index:8;width:clamp(116px,34vw,220px);height:clamp(116px,34vw,220px);transform:translate(-50%,-50%) scale(0);border-radius:50%;border:7px solid #fff;background:linear-gradient(180deg,#fff56f 0%,#ff8fc5 100%);box-shadow:0 12px 0 rgba(50,70,120,.16);display:grid;place-items:center;font-size:clamp(58px,17vw,108px)}.ls-root.complete .ls-complete-fallback{animation:lsPop .72s cubic-bezier(.2,1.45,.32,1) forwards}.ls-scene.has-complete .ls-complete-fallback{display:none}
      .ls-slots{position:absolute;left:12px;right:12px;bottom:12px;z-index:12;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.ls-slot{min-height:clamp(76px,18vw,128px);border-radius:20px;border:4px dashed rgba(255,255,255,.96);background:rgba(255,255,255,.42);box-shadow:inset 0 0 18px rgba(255,255,255,.25),0 5px 0 rgba(50,70,120,.11);display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden}.ls-slot::before{content:attr(data-label);position:absolute;left:8px;top:8px;z-index:5;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.94);border:3px solid #fff;color:#5d4b18;font-size:18px;font-weight:900;box-shadow:0 3px 0 rgba(50,70,120,.12)}.ls-slot.filled{border-style:solid;background:rgba(255,255,255,.78)}.ls-slot.wrong{animation:lsWrong .45s ease-in-out;border-color:#ff9ca8}.ls-slot.correct{border-color:#7ed957;box-shadow:0 6px 0 rgba(34,120,54,.2),0 0 0 5px rgba(126,217,87,.24);animation:lsCheck .48s cubic-bezier(.2,1.45,.32,1)}.ls-slot.correct::after{content:"✓";position:absolute;right:6px;top:6px;z-index:6;width:clamp(26px,7vw,38px);height:clamp(26px,7vw,38px);border-radius:50%;display:grid;place-items:center;background:linear-gradient(180deg,#fff 0%,#9cff86 100%);border:3px solid #fff;color:#168934;font-size:clamp(18px,5vw,28px);font-weight:900}.ls-placeholder{font-size:clamp(36px,9vw,66px);opacity:.72;font-weight:900;color:#fff;text-shadow:0 4px 0 rgba(50,70,120,.18)}
      .ls-slot-card{width:100%;height:100%;min-height:72px;padding:10px 5px 5px;display:grid;place-items:center;border:0;background:transparent;color:inherit;font:inherit;cursor:pointer}.ls-card-img{max-width:100%;max-height:100%;width:100%;height:100%;object-fit:contain;border-radius:16px;filter:drop-shadow(0 7px 0 rgba(0,0,0,.12))}.ls-card-emoji{font-size:clamp(42px,10vw,78px);line-height:1}.ls-card-label,.ls-pool-label{display:none!important}
      .ls-pool{position:relative;z-index:10;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;min-height:0}.ls-pool-card{min-width:0;min-height:0;border-radius:22px;border:5px solid #fff;background:linear-gradient(180deg,#fff 0%,#fff1b8 100%);box-shadow:0 8px 0 rgba(50,70,120,.16);cursor:pointer;display:grid;place-items:center;padding:6px;color:#24324a;font:inherit;font-weight:900;position:relative;overflow:hidden;-webkit-tap-highlight-color:transparent}.ls-pool-card.used{opacity:.34;filter:grayscale(.2);pointer-events:none;transform:scale(.95)}.ls-pool-card .ls-card-img{width:100%;height:100%;max-width:100%;max-height:100%;object-fit:contain;border-radius:18px}.ls-pool-card .ls-card-emoji{font-size:clamp(54px,12vw,104px)}
      .ls-message{position:absolute;left:50%;bottom:clamp(102px,22vw,160px);z-index:40;width:min(88vw,520px);transform:translateX(-50%) translateY(20px) scale(.92);opacity:0;pointer-events:none;padding:14px 16px;border-radius:28px;border:5px solid #fff;background:rgba(255,255,255,.94);box-shadow:0 9px 0 rgba(50,70,120,.16);text-align:center;font-size:clamp(21px,5.8vw,34px);font-weight:900}.ls-message.show{animation:lsMsg 1.35s ease-out forwards}
      .ls-success{position:absolute;inset:0;z-index:80;display:grid;place-items:center;padding:18px;background:rgba(93,197,255,.2);backdrop-filter:blur(4px)}.ls-success-box{width:min(92vw,540px);border-radius:32px;border:7px solid #fff;background:linear-gradient(180deg,#fff 0%,#fff0a6 100%);box-shadow:0 14px 0 rgba(50,70,120,.18);padding:24px 18px 20px;text-align:center;display:grid;gap:14px}.ls-success-icon{font-size:clamp(78px,23vw,132px);animation:lsSuccess 1s ease-in-out infinite alternate}.ls-success-title{font-size:clamp(30px,8vw,46px);font-weight:900}.ls-success-sub{font-size:clamp(17px,4.8vw,24px);font-weight:900;color:#74501c}.ls-success-actions{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}.ls-btn{min-height:58px;border-radius:999px;border:4px solid #fff;background:linear-gradient(180deg,#fff 0%,#ffe477 100%);box-shadow:0 6px 0 rgba(50,70,120,.18);font:inherit;font-size:20px;font-weight:900;color:#233047;cursor:pointer}
      @keyframes lsFloat{from{transform:translateX(-8px)}to{transform:translateX(10px) translateY(-6px)}}@keyframes lsBounce{from{transform:translateY(0) rotate(-3deg) scale(1)}to{transform:translateY(-8px) rotate(4deg) scale(1.04)}}@keyframes lsPop{0%{transform:translate(-50%,-50%) scale(0);opacity:0}68%{transform:translate(-50%,-50%) scale(1.12);opacity:1}100%{transform:translate(-50%,-50%) scale(1);opacity:1}}@keyframes lsSparkle{0%{opacity:0;transform:scale(.9)}18%,72%{opacity:1}100%{opacity:0;transform:scale(1.12)}}@keyframes lsWrong{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px) rotate(-2deg)}40%{transform:translateX(7px) rotate(2deg)}60%{transform:translateX(-5px) rotate(-1deg)}80%{transform:translateX(4px) rotate(1deg)}}@keyframes lsCheck{0%{transform:scale(1)}58%{transform:scale(1.08) translateY(-4px)}100%{transform:scale(1)}}@keyframes lsMsg{0%{opacity:0;transform:translateX(-50%) translateY(24px) scale(.86)}18%,78%{opacity:1;transform:translateX(-50%) translateY(0) scale(1)}100%{opacity:0;transform:translateX(-50%) translateY(-12px) scale(.98)}}@keyframes lsSuccess{from{transform:translateY(0) rotate(-2deg)}to{transform:translateY(-10px) rotate(3deg)}}
      .life-sequence-portrait .ls-play-shell{grid-template-rows:auto minmax(0,1fr) auto}.life-sequence-portrait .ls-left-work{order:3;flex:0 0 auto}.life-sequence-portrait .ls-mini-status{order:1;margin-bottom:0}.life-sequence-portrait .ls-scene{order:2;margin:0;min-height:0}.life-sequence-portrait .ls-pool{height:clamp(104px,23vh,150px)}.life-sequence-portrait .ls-pool-card{height:100%}.life-sequence-portrait .ls-slots{left:9px;right:9px;bottom:9px;gap:7px}.life-sequence-portrait .ls-slot{min-height:clamp(74px,18vw,106px);border-width:4px}.life-sequence-portrait .ls-slot-card{padding:7px 4px 4px}.life-sequence-portrait .ls-message{bottom:clamp(116px,26vh,170px)}
      .life-sequence-landscape .ls-play-shell{display:grid;grid-template-columns:minmax(0,48%) minmax(0,52%);grid-template-rows:minmax(0,1fr);gap:10px;padding:10px}.life-sequence-landscape .ls-left-work{height:100%;min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr);gap:10px}.life-sequence-landscape .ls-mini-status{width:min(100%,520px);min-height:54px}.life-sequence-landscape .ls-pool{height:100%;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.life-sequence-landscape .ls-pool-card{height:100%;border-radius:28px;border-width:6px;padding:8px}.life-sequence-landscape .ls-scene{height:100%;margin:0;border-radius:34px;border-width:6px}.life-sequence-landscape .ls-slots{left:16px;right:16px;bottom:16px;gap:10px}.life-sequence-landscape .ls-slot{min-height:clamp(96px,18vh,150px)}.life-sequence-landscape .ls-message{left:74%;bottom:24px;width:min(42vw,560px)}.life-sequence-landscape .ls-success{grid-column:1 / span 2;grid-row:1}
      @media(orientation:landscape) and (min-width:1024px) and (min-height:640px){.life-sequence-landscape .ls-play-shell{grid-template-columns:minmax(0,48%) minmax(0,52%);gap:14px;padding:14px}.life-sequence-landscape .ls-mini-status{min-height:62px}.life-sequence-landscape .ls-mission-icon,.life-sequence-landscape .ls-icon-btn{width:48px;height:48px;font-size:28px}.life-sequence-landscape .ls-dot{width:17px;height:17px}.life-sequence-landscape .ls-pool{gap:14px}.life-sequence-landscape .ls-pool-card{border-radius:34px;border-width:7px}.life-sequence-landscape .ls-scene{border-radius:42px;border-width:8px}.life-sequence-landscape .ls-slot{min-height:clamp(120px,18vh,168px);border-radius:28px}.life-sequence-landscape .ls-slot::before{width:38px;height:38px;font-size:22px}.life-sequence-landscape .ls-pool-card .ls-card-img{border-radius:24px}}
      @media(orientation:landscape) and (max-height:540px){.life-sequence-landscape .ls-play-shell{grid-template-columns:minmax(0,48%) minmax(0,52%);gap:6px;padding:6px}.life-sequence-landscape .ls-left-work{gap:6px}.life-sequence-landscape .ls-mini-status{width:100%;min-height:38px;padding:4px 7px;gap:6px;border-width:3px}.life-sequence-landscape .ls-dot{width:9px;height:9px;border-width:1px}.life-sequence-landscape .ls-mission-icon,.life-sequence-landscape .ls-icon-btn{width:30px;height:30px;font-size:18px;border-width:2px}.life-sequence-landscape .ls-pool{gap:6px}.life-sequence-landscape .ls-pool-card{border-radius:16px;border-width:3px;padding:4px;box-shadow:0 4px 0 rgba(50,70,120,.16)}.life-sequence-landscape .ls-scene{border-radius:18px;border-width:3px;box-shadow:0 4px 0 rgba(50,70,120,.14)}.life-sequence-landscape .ls-slots{left:7px;right:7px;bottom:7px;gap:5px}.life-sequence-landscape .ls-slot{min-height:58px;border-width:3px;border-radius:14px}.life-sequence-landscape .ls-slot::before{left:5px;top:5px;width:23px;height:23px;font-size:13px;border-width:2px}.life-sequence-landscape .ls-placeholder{font-size:30px}.life-sequence-landscape .ls-message{bottom:12px;width:min(44vw,390px);font-size:18px;padding:9px;border-width:3px}}
      @media(max-width:620px) and (orientation:portrait){.ls-play-shell{padding:7px;gap:7px}.ls-mini-status{width:100%;min-height:46px;padding:5px 8px;gap:8px;border-width:3px}.ls-mission-icon,.ls-icon-btn{width:36px;height:36px;font-size:21px}.ls-dot{width:12px;height:12px}.ls-scene{border-radius:24px;border-width:5px}.ls-pool{height:clamp(96px,21vh,132px);gap:7px}.ls-pool-card{border-radius:18px;border-width:4px;padding:5px;box-shadow:0 5px 0 rgba(50,70,120,.16)}.ls-slots{left:7px;right:7px;bottom:7px;gap:6px}.ls-slot{min-height:70px;border-radius:16px;border-width:3px}.ls-slot::before{left:5px;top:5px;width:24px;height:24px;font-size:14px;border-width:2px}.ls-placeholder{font-size:32px}.ls-success-actions{grid-template-columns:1fr}.ls-message{font-size:22px;border-width:4px}}
      @media(max-height:610px) and (orientation:portrait){.life-sequence-portrait .ls-pool{height:96px}.life-sequence-portrait .ls-slot{min-height:62px}.ls-mini-status{min-height:40px}.ls-mission-icon,.ls-icon-btn{width:32px;height:32px;font-size:19px}.ls-dot{width:10px;height:10px}}
    `;
    style.textContent += `
      .ls-root .ls-mini-status{min-height:52px}
      .ls-root .ls-icon-btn{width:44px;height:44px;min-width:44px;min-height:44px}
      .ls-explanation{display:flex;align-items:center;gap:8px;flex:0 0 auto;padding:7px 9px;border:3px solid white;border-radius:18px;background:#fffdf1;color:#233047;min-height:58px}
      .ls-reason{flex:1;min-width:0;margin:0;font-size:clamp(15px,3.8vw,19px);font-weight:800;line-height:1.4;word-break:keep-all}
      .ls-explanation .ls-icon-btn{box-shadow:0 3px 0 #dfce9b;background:#ffea8c;font-size:22px}
      .life-sequence-landscape .ls-left-work{grid-template-rows:auto auto minmax(0,1fr)}
      .ls-root button:focus-visible{outline:3px solid #174e87;outline-offset:2px}
      .ls-root[data-step-count="4"] .ls-pool, .ls-root[data-step-count="4"] .ls-slots { grid-template-columns: repeat(2,minmax(0,1fr)); }
      .ls-root[data-step-count="4"] .ls-pool { grid-template-rows: repeat(2,minmax(0,1fr)); }
      .ls-root[data-step-count="4"].life-sequence-portrait .ls-pool { height: clamp(180px,28vh,230px); }
      .ls-root[data-step-count="4"] .ls-slots { top: 12px; bottom: 12px; grid-template-rows: repeat(2,minmax(0,1fr)); }
      .ls-root[data-step-count="4"] .ls-slot,
      .ls-root[data-step-count="4"] .ls-slot-card { min-height: 0; }
      .ls-root .ls-pool.ls-result-pool{display:flex;flex-direction:column;justify-content:center;gap:12px;padding:10px;border-radius:20px;background:rgba(255,255,255,.88)}
      .ls-round-status{text-align:center;font-size:clamp(18px,4vw,25px);font-weight:900;color:#165c4e}
      .ls-round-buttons{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
      .ls-round-buttons button{min-width:44px;min-height:48px;padding:10px 6px;border:3px solid #fff;border-radius:16px;font:inherit;font-size:clamp(15px,3.8vw,20px);font-weight:900;line-height:1.3;cursor:pointer;box-shadow:0 4px 0 rgba(50,70,120,.16)}
      .ls-round-next{background:#17695a;color:#fff}.ls-round-replay{background:#fff0a6;color:#233047}
      .ls-round-buttons button:focus-visible{outline:3px solid #233047;outline-offset:3px}
      .ls-root .ls-scene .ls-message{left:50%;bottom:12px;width:calc(100% - 24px);max-width:520px}
      @media(orientation:landscape) and (max-height:540px){
        .life-sequence-landscape .ls-success-box{padding:14px 18px;gap:10px}
        .life-sequence-landscape .ls-success-icon{font-size:64px;line-height:1.1}
        .life-sequence-landscape .ls-success-title{font-size:30px;line-height:1.2}
        .life-sequence-landscape .ls-success-sub{font-size:18px;line-height:1.3}
        .life-sequence-landscape .ls-success-actions .ls-btn{min-height:48px}
      }
    `;
    /* Child touch targets: every tappable control stays at least 64px on
       every layout, including the short-landscape tablet viewports. */
    style.textContent += `
      .ls-root .ls-mini-status,
      .life-sequence-landscape .ls-mini-status{min-height:76px;padding:4px 10px;gap:10px}
      .ls-root .ls-icon-btn,
      .life-sequence-landscape .ls-icon-btn,
      .ls-root .ls-explanation .ls-icon-btn{width:64px;height:64px;min-width:64px;min-height:64px;font-size:32px;border:3px solid #fff}
      .ls-root .ls-explanation{min-height:76px;padding:4px 8px 4px 12px}
      .ls-root .ls-slot,
      .life-sequence-landscape .ls-slot,
      .life-sequence-portrait .ls-slot{min-height:72px}
      .ls-root .ls-slot-card{min-height:64px}
      .ls-root[data-step-count="4"] .ls-slot,
      .ls-root[data-step-count="4"] .ls-slot-card{min-height:64px}
      .ls-root .ls-round-buttons button{min-width:64px;min-height:72px;padding:8px 6px;font-size:clamp(17px,2.2vw,22px);line-height:1.1;white-space:nowrap}
      .ls-root .ls-success-actions .ls-btn,
      .life-sequence-landscape .ls-success-actions .ls-btn{min-height:76px;font-size:34px}
      .ls-root .ls-success-actions{grid-template-columns:repeat(2,minmax(0,1fr))}
      @media(orientation:landscape) and (max-height:540px){
        .life-sequence-landscape .ls-reason{font-size:15px;line-height:1.25}
        .life-sequence-landscape .ls-success-icon{font-size:48px}
      }
      @media(max-width:420px){
        .ls-root .ls-round-buttons button{font-size:16px;padding:8px 2px}
      }
    `;
    document.head.appendChild(style);
  }

  function playGameVoice(id) {
    if (state.destroyed || (typeof document !== 'undefined' && document.hidden)) return;
    const missionId = state.mission?.id || 'wash_hands';
    if (missionId === 'wash_hands' && ['games.life.intro', 'games.common.wrong', 'games.common.correct'].includes(id)) return;
    const missionMap = {
      wash_hands: { intro: 'games.sequence.handIntro', complete: 'games.sequence.handComplete' },
      brush_teeth: { intro: 'games.sequence.teethIntro', complete: 'games.sequence.teethComplete' },
      eat_meal: { intro: 'games.sequence.mealIntro', complete: 'games.sequence.mealComplete' },
      sleep_time: { intro: 'games.sequence.sleepIntro', complete: 'games.sequence.sleepComplete' },
      go_out: { intro: 'games.sequence.outIntro', complete: 'games.sequence.outComplete' },
      clean_up: { intro: 'games.sequence.cleanIntro', complete: 'games.sequence.cleanComplete' }
    };
    const missionVoice = missionMap[missionId] || missionMap.wash_hands;
    const aliases = {
      'games.life.intro': missionVoice.intro,
      'games.common.wrong': 'games.sequence.wrong',
      'games.common.correct': missionVoice.complete,
      'games.common.complete': 'games.sequence.complete'
    };
    if (window.SihyeonVoice && typeof window.SihyeonVoice.play === 'function') {
      window.SihyeonVoice.play(aliases[id] || id).catch(() => {});
    }
  }

  // Native Korean counting word before 번: 2 -> 두, 3 -> 세, 11 -> 열한, 20 -> 스무.
  function nativeCountWord(n) {
    const ones = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉'];
    const tens = ['', '열', '스물', '서른', '마흔', '쉰', '예순', '일흔', '여든', '아흔'];
    const value = Math.floor(Number(n));
    if (!(value >= 1 && value <= 99)) return String(n);
    if (value === 20) return '스무';
    return tens[Math.floor(value / 10)] + ones[value % 10];
  }

  function speak(text, force, english) {
    if (!text || state.destroyed || (typeof document !== 'undefined' && document.hidden)) return;
    if (window.SihyeonPlaySettings?.getLanguage?.() === 'en') {
      text = english || englishFor(text);
      if (!text) return;
    }
    try {
      const result = typeof state.options.say === 'function'
        ? state.options.say(text)
        : window.SihyeonVoice?.speak?.(text);
      result?.catch?.(() => {});
    } catch (error) {}
  }

  function setExplanation(text, read = false) {
    state.guideText = text || REASONS[state.mission?.id]?.guide || state.mission?.guide || '';
    const target = state.container?.querySelector('[data-life-reason]');
    if (target) target.textContent = state.guideText;
    if (read) { state.speechRevision += 1; stopSpeech(); speak(state.guideText, true); }
  }

  function stopSpeech() {
    try { window.SihyeonVoice?.stop?.(); } catch (error) {}
    try { window.speechSynthesis?.cancel?.(); } catch (error) {}
  }

  function handleVisibility() {
    if (document.hidden) stopSpeech();
  }

  function vibrate(pattern) {
    if (!navigator.vibrate) return;
    try { navigator.vibrate(pattern); } catch (error) {}
  }

  function timer(fn, ms) {
    const token = state.timerToken;
    const id = setTimeout(() => {
      state.timers = state.timers.filter((timerId) => timerId !== id);
      if (!state.destroyed && token === state.timerToken) fn();
    }, ms);
    state.timers.push(id);
    return id;
  }

  function clearTimers() {
    state.timerToken += 1;
    state.timers.forEach(clearTimeout);
    state.timers = [];
  }

  function isLandscapeMode() {
    try {
      return window.matchMedia('(orientation: landscape) and (min-width: 640px)').matches;
    } catch (error) {
      return window.innerWidth >= 640 && window.innerWidth > window.innerHeight;
    }
  }

  function getLayoutMode() {
    return isLandscapeMode() ? 'landscape' : 'portrait';
  }

  function getRootLayoutClass() {
    const mode = getLayoutMode();
    state.layoutMode = mode;
    return `life-sequence-root life-sequence-${mode}`;
  }

  function applyRootLayoutClass() {
    const root = state.container?.querySelector('.ls-root');
    if (!root) return;
    root.classList.remove('life-sequence-portrait', 'life-sequence-landscape');
    root.classList.add('life-sequence-root', `life-sequence-${getLayoutMode()}`);
  }

  function bindResizeEvents() {
    if (state.handleResizeBound) return;
    state.handleResizeBound = handleResize;
    window.addEventListener('resize', state.handleResizeBound, { passive: true });
    window.addEventListener('orientationchange', state.handleResizeBound, { passive: true });
  }

  function unbindResizeEvents() {
    if (!state.handleResizeBound) return;
    window.removeEventListener('resize', state.handleResizeBound);
    window.removeEventListener('orientationchange', state.handleResizeBound);
    state.handleResizeBound = null;
  }

  function handleResize() {
    if (state.destroyed || !state.container) return;
    if (state.resizeTimer) clearTimeout(state.resizeTimer);
    state.resizeTimer = setTimeout(() => {
      state.resizeTimer = null;
      refreshLayoutOnly();
    }, 120);
  }

  function refreshLayoutOnly() {
    if (state.destroyed || !state.container) return;
    state.layoutMode = getLayoutMode();
    applyRootLayoutClass();
  }

  function shuffle(list) {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function render(container, options = {}) {
    destroy();
    injectStyle();
    state.container = container;
    state.options = options || {};
    state.destroyed = false;
    state.locked = false;
    state.round = 1;
    state.combo = 0;
    state.layoutMode = getLayoutMode();
    state.successRewardGiven = false;
    state.completeRewardGiven = false;
    state.missions = shuffle(MISSIONS).slice(0, TOTAL_ROUNDS);
    bindResizeEvents();
    document.addEventListener?.('visibilitychange', handleVisibility);
    startRound();
  }

  function startRound() {
    if (!state.container) return;
    clearTimers();
    state.roundId += 1;
    state.roundAnswered = false;
    state.locked = false;
    if (state.round > state.missions.length) {
      showComplete();
      return;
    }
    state.mission = state.missions[state.round - 1];
    state.guideText = REASONS[state.mission.id]?.guide || state.mission.guide;
    state.pool = shuffle(state.mission.steps.map((step) => ({ ...step })));
    state.placed = new Array(state.mission.steps.length).fill(null);
    state.successRewardGiven = false;
    draw();
    playGameVoice('games.life.intro');
    if (state.mission.id === 'wash_hands') speak(state.mission.guide, true);
  }

  function draw() {
    const mission = state.mission;
    if (!mission || !state.container) return;

    state.container.innerHTML = `
      <div class="ls-root ${getRootLayoutClass()}" data-step-count="${mission.steps.length}">
        <div class="ls-play-shell">
          <section class="ls-left-work">
            <div class="ls-mini-status" aria-label="진행 상태">
              <div class="ls-progress">
                ${state.missions.map((_, index) => `<span class="ls-dot ${index + 1 < state.round ? 'done' : index + 1 === state.round ? 'active' : ''}"></span>`).join('')}
              </div>
              <div class="ls-mission-icon" aria-label="${escapeAttr(mission.title)}">${escapeHtml(mission.sceneEmoji)}</div>
              <button class="ls-icon-btn" data-action="restart" type="button" aria-label="다시 하기">🔄</button>
            </div>
            <div class="ls-explanation">
              <p class="ls-reason" data-life-reason>${escapeHtml(state.guideText)}</p>
              <button class="ls-icon-btn" type="button" data-life-listen aria-label="설명 다시 듣기">🔊</button>
            </div>
            <div class="ls-pool">${state.pool.map(renderPoolCard).join('')}</div>
          </section>
          <section class="ls-scene" id="lsScene">
            <div class="ls-fallback"><div class="ls-emoji">${escapeHtml(mission.sceneEmoji)}</div></div>
            <div class="ls-scene-bg" style="background-image:url('${escapeAttr(mission.bg)}')"></div>
            <div class="ls-complete-image" style="background-image:url('${escapeAttr(mission.completeImage)}')"></div>
            <div class="ls-tint"></div>
            <div class="ls-sparkle"></div>
            <div class="ls-complete-fallback">${escapeHtml(mission.completeEmoji)}</div>
            <div class="ls-slots">${state.placed.map(renderSlot).join('')}</div>
            <div class="ls-message" id="lsMessage"></div>
          </section>
        </div>
      </div>
    `;

    bindEvents();
    bindImageFallbacks();
  }

  function renderVisual(card) {
    if (card.visual === 'rinse-hands') {
      return `<svg class="ls-card-img" viewBox="0 0 160 140" role="img" aria-label="흐르는 물로 손의 거품을 헹구기">
        <rect width="160" height="140" rx="20" fill="#e8f8ff"/>
        <path d="M21 38h56v19H61V50H21z" fill="#647c8b" stroke="#304d60" stroke-width="4" stroke-linejoin="round"/>
        <path d="M42 35V22m-12 0h24" stroke="#304d60" stroke-width="7" stroke-linecap="round"/>
        <path d="M65 64v18m10-16v23m-20-21v20" stroke="#48b8ef" stroke-width="5" stroke-linecap="round"/>
        <path d="M27 112c-7-10-3-17 5-16l25 6-14-15c-4-5 1-10 6-7l26 18 19 3c13 2 19 16 11 23H42z" fill="#eeb485" stroke="#9b643d" stroke-width="3" stroke-linejoin="round"/>
        <path d="M139 105c4-8-1-14-8-12l-25 5 13-15c4-5-2-10-7-6L90 95l-11 5" fill="#f4c49b" stroke="#9b643d" stroke-width="3" stroke-linecap="round"/>
        <circle cx="63" cy="96" r="6" fill="#fff" stroke="#82cff2" stroke-width="2"/><circle cx="78" cy="91" r="4" fill="#fff" stroke="#82cff2" stroke-width="2"/>
        <path d="M49 125c-5 5-7 8-4 11 5 3 10-2 4-11m43-2c-6 6-7 9-3 12 5 2 9-3 3-12" fill="#48b8ef"/>
      </svg>`;
    }
    return `<img class="ls-card-img" src="${escapeAttr(card.image)}" alt="${escapeAttr(card.label)}" draggable="false"><span class="ls-card-emoji" hidden>${escapeHtml(card.emoji || '✨')}</span>`;
  }

  function renderSlot(card, index) {
    return `
      <div class="ls-slot ${card ? 'filled' : ''}" data-slot="${index}" data-label="${index + 1}">
        ${card ? `<button class="ls-slot-card" type="button" data-remove="${index}" aria-label="${escapeAttr(card.label)}">${renderVisual(card)}</button>` : `<div class="ls-placeholder">${index + 1}</div>`}
      </div>
    `;
  }

  function renderPoolCard(card) {
    const used = state.placed.some((placedCard) => placedCard && placedCard.id === card.id);
    return `
      <button class="ls-pool-card ${used ? 'used' : ''}" type="button" data-card="${escapeAttr(card.id)}" aria-label="${escapeAttr(card.label)}">
        ${renderVisual(card)}
      </button>
    `;
  }

  function bindEvents() {
    const root = state.container;
    if (!root) return;

    root.querySelector('[data-action="restart"]')?.addEventListener('click', restart);
    const roundId = state.roundId;
    root.querySelector('[data-life-listen]')?.addEventListener('click', () => {
      if (!state.destroyed && state.roundId === roundId) setExplanation(state.guideText, true);
    });

    root.querySelectorAll('[data-card]').forEach((button) => {
      button.addEventListener('click', () => placeCard(button.dataset.card));
    });

    root.querySelectorAll('[data-remove]').forEach((button) => {
      button.addEventListener('click', () => removeCard(Number(button.dataset.remove)));
    });

    root.querySelectorAll('[data-slot]').forEach((slot) => {
      slot.addEventListener('click', (event) => {
        if (event.target.closest('[data-remove]')) return;
        const index = Number(slot.dataset.slot);
        if (state.placed[index]) removeCard(index);
      });
    });
  }

  function bindImageFallbacks() {
    const root = state.container;
    const scene = root?.querySelector('#lsScene');

    if (scene && state.mission) {
      const bg = new Image();
      bg.onload = () => scene.classList.add('has-bg');
      bg.onerror = () => scene.classList.remove('has-bg');
      bg.src = state.mission.bg;

      const complete = new Image();
      complete.onload = () => { scene.dataset.complete = '1'; };
      complete.onerror = () => { scene.dataset.complete = '0'; };
      complete.src = state.mission.completeImage;
    }

    root?.querySelectorAll('.ls-card-img').forEach((img) => {
      img.addEventListener('error', () => {
        img.hidden = true;
        const fallback = img.parentElement?.querySelector('.ls-card-emoji');
        if (fallback) fallback.hidden = false;
      });
    });
  }

  function placeCard(cardId) {
    if (state.locked) return;
    const card = state.pool.find((item) => item.id === cardId);
    if (!card || state.placed.some((item) => item && item.id === cardId)) return;

    const index = state.placed.findIndex((item) => !item);
    if (index < 0) return;

    state.placed[index] = card;
    setExplanation(REASONS[state.mission.id]?.[card.id] || card.effect || card.label);
    speak(`${card.label}. ${state.guideText}`, false);
    vibrate(40);
    draw();

    if (state.placed.every(Boolean)) {
      state.locked = true;
      timer(checkAnswer, 280);
    }
  }

  function removeCard(index) {
    if (state.locked || !state.placed[index]) return;
    state.placed[index] = null;
    vibrate(25);
    draw();
  }

  function checkAnswer() {
    const wrong = [];
    state.placed.forEach((card, index) => {
      const flexible = FLEXIBLE_PREPARATION.has(state.mission?.id) && index < 2;
      const fits = card && (flexible ? Number(card.order) < 3 : Number(card.order) === index + 1);
      if (!fits) wrong.push(index);
    });
    wrong.length ? handleWrong(wrong) : handleCorrect();
  }

  function handleWrong(wrongIndexes) {
    if (!state.container || !state.mission) return;

    state.combo = 0;
    vibrate([70, 40, 70]);

    wrongIndexes.forEach((index) => {
      state.container.querySelector(`[data-slot="${index}"]`)?.classList.add('wrong');
    });

    const retainedIds = state.placed.filter((_, index) => !wrongIndexes.includes(index)).filter(Boolean).map(card => card.id);
    const expected = FLEXIBLE_PREPARATION.has(state.mission.id) && wrongIndexes[0] < 2
      ? state.mission.steps.find(step => Number(step.order) < 3 && !retainedIds.includes(step.id))
      : state.mission.steps.find((step) => Number(step.order) === wrongIndexes[0] + 1);
    const text = REASONS[state.mission.id]?.[expected?.id] || expected?.hint || '괜찮아. 다시 해볼까?';

    showMessage(text);
    setExplanation(text, true);

    timer(() => {
      wrongIndexes.forEach((index) => { state.placed[index] = null; });
      state.locked = false;
      draw();
    }, 1150);
  }

  function handleCorrect() {
    if (!state.container || !state.mission || state.destroyed || state.roundAnswered) return;

    state.roundAnswered = true;
    state.locked = true;
    state.combo += 1;
    setExplanation(REASONS[state.mission.id]?.guide);
    vibrate(180);
    renderRoundActions();
    if (!state.successRewardGiven) {
      state.successRewardGiven = true;
      try { state.options.fireConfetti?.(); } catch (error) {}
      try { state.options.gainExp?.(10 + Math.min(state.combo, 3) * 2); } catch (error) {}
    }
    playSuccessAnimation();
  }

  function renderRoundActions() {
    const pool = state.container?.querySelector('.ls-pool');
    if (!pool) return;
    const roundId = state.roundId;
    pool.classList.add('ls-result-pool');
    pool.innerHTML = `
      <div class="ls-round-status" role="status">🌟 순서가 맞았어요!</div>
      <div class="ls-round-buttons">
        <button class="ls-round-next" type="button" data-life-next>${state.round === state.missions.length ? '🏁 마침' : '▶ 다음 놀이'}</button>
        <button class="ls-round-replay" type="button" data-life-replay>🔎 다시 보기</button>
      </div>`;
    pool.querySelector('[data-life-next]').onclick = () => advanceRound(roundId);
    pool.querySelector('[data-life-replay]').onclick = () => {
      if (state.destroyed || !state.roundAnswered || state.roundId !== roundId) return;
      playSuccessAnimation();
    };
  }

  function advanceRound(roundId) {
    if (state.destroyed || !state.container || !state.roundAnswered || state.roundId !== roundId) return;
    state.roundAnswered = false;
    clearTimers();
    stopSpeech();
    state.round += 1;
    startRound();
  }

  function playSuccessAnimation() {
    if (!state.container || !state.mission || !state.roundAnswered || state.destroyed) return;
    clearTimers();
    stopSpeech();
    const mission = state.mission;
    const speechRevision = state.speechRevision;
    const root = state.container.querySelector('.ls-root');
    const scene = state.container.querySelector('#lsScene');
    root?.classList.remove('complete');
    scene?.classList.remove('has-complete');
    state.container.querySelector('#lsMessage')?.classList.remove('show');

    const slots = Array.from(state.container.querySelectorAll('.ls-slot'));
    slots.forEach(slot => slot.classList.remove('correct'));
    if (root) void root.offsetWidth; // A replay restarts the existing CSS animations.
    slots.forEach((slot, index) => {
      timer(() => {
        const card = state.placed[index];
        slot.classList.add('correct');
        if (card) {
          setExplanation(`${card.label}. ${REASONS[mission.id]?.[card.id] || ''}`);
          if (index === 0 && speechRevision === state.speechRevision) speak(card.label, false);
        }
      }, index * 360);
    });

    const delay = slots.length * 360 + 300;
    timer(() => {
      root?.classList.add('complete');
      if (scene && scene.dataset.complete === '1') scene.classList.add('has-complete');

      const comboText = state.combo >= 2 ? ` ${state.combo}번 연속 성공!` : '';
      // Read the child's valid order, including flexible preparation pairs.
      const sequenceText = FLEXIBLE_PREPARATION.has(mission.id)
        ? ` ${state.placed.map(card => card.label).join('. ')}.`
        : mission.sequenceText ? ` ${mission.sequenceText}` : '';
      const message = `${mission.completeText} ${sequenceText}${comboText}`.replace(/\s+/g, ' ').trim();
      // Speech needs the native counting word ("두 번", "세 번"); a bare digit is read as 이/삼.
      const spokenCombo = state.combo >= 2 ? ` ${nativeCountWord(state.combo)} 번 연속 성공!` : '';
      const spokenMessage = `${mission.completeText} ${sequenceText}${spokenCombo}`.replace(/\s+/g, ' ').trim();

      showMessage(message);
      setExplanation(REASONS[mission.id]?.guide);
      const englishMessage = `${ENGLISH[mission.id].complete} ${state.placed.map(card => ENGLISH[mission.id][card.id][0]).join('. ')}.`;
      if (speechRevision === state.speechRevision) speak(spokenMessage, true, englishMessage);
    }, delay);
  }

  function showMessage(text) {
    const message = state.container?.querySelector('#lsMessage');
    if (!message) return;

    message.textContent = text;
    message.classList.remove('show');
    void message.offsetWidth;
    message.classList.add('show');
  }

  function showComplete() {
    if (!state.container) return;

    clearTimers();
    state.locked = true;
    if (!state.completeRewardGiven) {
      state.completeRewardGiven = true;
      try { state.options.fireConfetti?.(); } catch (error) {}
      try { state.options.gainExp?.(30); } catch (error) {}
      playGameVoice('games.common.complete');
      speak('차례차례 모두 해냈어요. 정말 멋져요!', true, 'You tried all six routines. Well done!');
    }

    state.container.innerHTML = `
      <div class="ls-root ${getRootLayoutClass()}">
        <div class="ls-scene" style="flex:1;margin:12px">
          <div class="ls-fallback"><div class="ls-emoji">🌈</div></div>
          <div class="ls-tint"></div>
          <div class="ls-sparkle" style="animation:lsSparkle 1.2s ease-out forwards"></div>
          <div class="ls-complete-fallback" style="animation:lsPop .72s cubic-bezier(.2,1.45,.32,1) forwards">🏆</div>
        </div>
        <div class="ls-success">
          <div class="ls-success-box">
            <div class="ls-success-icon">🌈</div>
            <div class="ls-success-title">하루놀이 완료!</div>
            <div class="ls-success-sub">순서를 아주 잘 맞췄어요!</div>
            <div class="ls-success-actions">
              <button class="ls-btn" type="button" data-restart>🔄</button>
              <button class="ls-btn" type="button" data-home>🏠</button>
            </div>
          </div>
        </div>
      </div>
    `;

    state.container.querySelector('[data-restart]')?.addEventListener('click', restart);
    state.container.querySelector('[data-home]')?.addEventListener('click', () => state.options.closeToParkHome?.());
  }

  function restart() {
    clearTimers();
    stopSpeech();
    state.round = 1;
    state.combo = 0;
    state.successRewardGiven = false;
    state.completeRewardGiven = false;
    state.guideText = '';
    state.missions = shuffle(MISSIONS).slice(0, TOTAL_ROUNDS);
    startRound();
  }

  function destroy() {
    clearTimers();
    if (state.container) stopSpeech();
    if (state.resizeTimer) {
      clearTimeout(state.resizeTimer);
      state.resizeTimer = null;
    }
    unbindResizeEvents();
    document.removeEventListener?.('visibilitychange', handleVisibility);
    state.destroyed = true;
    const prev = document.getElementById(STYLE_ID);
    if (prev) prev.remove();
    if (state.container) state.container.innerHTML = '';
    state.container = null;
    state.options = {};
    state.missions = [];
    state.round = 1;
    state.mission = null;
    state.pool = [];
    state.placed = [];
    state.locked = false;
    state.roundAnswered = false;
    state.roundId += 1;
    state.combo = 0;
    state.layoutMode = 'portrait';
    state.successRewardGiven = false;
    state.completeRewardGiven = false;
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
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
