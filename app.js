// =========================================================================
// TRẠNG NGUYÊN ROBO-RACER (TIẾNG VIỆT LỚP 4) - ENGINE CHÍNH
// =========================================================================

(function () {
  const STORAGE_KEY = 'tn_robo_racer_v1';

  // ---- PERSISTENT PLAYER PROFILE ----
  const defaultProfile = {
    name: 'Tay Đua Nhí',
    coins: 20,
    stars: 0,
    selectedCarId: 'red-bolt',
    unlockedCars: ['red-bolt', 'cyber-blue'],
    bestScores: {}
  };

  let profile = loadProfile();

  function loadProfile() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultProfile };
      const parsed = JSON.parse(raw);
      return {
        ...defaultProfile,
        ...parsed,
        unlockedCars: Array.isArray(parsed.unlockedCars)
          ? parsed.unlockedCars
          : [...defaultProfile.unlockedCars],
        bestScores: parsed.bestScores || {}
      };
    } catch {
      return { ...defaultProfile };
    }
  }

  function saveProfile() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota issues
    }
  }

  function getSelectedCar() {
    return (
      window.GAME_DATA.cars.find((c) => c.id === profile.selectedCarId) ||
      window.GAME_DATA.cars[0]
    );
  }

  // ---- ACTIVE GAME SESSION STATE ----
  let session = null;
  let timerInterval = null;

  // Smart non-repeating decks so consecutive rounds always serve fresh questions
  const questionDecks = {};

  function drawFromDeck(deckKey, sourceArray, count) {
    if (!questionDecks[deckKey] || questionDecks[deckKey].length === 0) {
      questionDecks[deckKey] = shuffle(sourceArray.map((_, i) => i));
    }
    const pickedIndices = [];
    while (pickedIndices.length < count && sourceArray.length > 0) {
      if (questionDecks[deckKey].length === 0) {
        const remaining = sourceArray
          .map((_, i) => i)
          .filter((i) => !pickedIndices.includes(i));
        questionDecks[deckKey] = shuffle(
          remaining.length > 0 ? remaining : sourceArray.map((_, i) => i)
        );
      }
      pickedIndices.push(questionDecks[deckKey].pop());
    }
    return pickedIndices.map((idx) => sourceArray[idx]);
  }

  // ---- DOM ELEMENTS ----
  const screens = {
    home: document.getElementById('screen-home'),
    garage: document.getElementById('screen-garage'),
    game: document.getElementById('screen-game'),
    result: document.getElementById('screen-result')
  };

  const elHudName = document.getElementById('hud-player-name');
  const elHudCoins = document.getElementById('hud-coins');
  const elHudStars = document.getElementById('hud-stars');
  const elSoundBtn = document.getElementById('btn-sound');

  const elHomeRobot = document.getElementById('home-robot-container');
  const elHomeCar = document.getElementById('home-car-container');
  const elHomeSpeech = document.getElementById('home-speech');

  const elGarageList = document.getElementById('garage-list');
  const elGarageCoins = document.getElementById('garage-coins');

  const elGameModeTitle = document.getElementById('game-mode-title');
  const elGameScore = document.getElementById('game-score');
  const elGameStreak = document.getElementById('game-streak');
  const elStreakBox = document.getElementById('streak-box');
  const elGameTimer = document.getElementById('game-timer');
  const elRaceStage = document.getElementById('race-stage');
  const elTrackStepText = document.getElementById('track-step-text');
  const elPlayerCarWrap = document.getElementById('player-car-wrap');
  const elRivalCarWrap = document.getElementById('rival-car-wrap');
  const elObstacleProp = document.getElementById('obstacle-prop');
  const elGameRobot = document.getElementById('game-robot-container');
  const elGameRobotSpeech = document.getElementById('game-robot-speech');
  const elNitroPercent = document.getElementById('nitro-percent');
  const elNitroFill = document.getElementById('nitro-fill');

  // Game views
  const viewMcq = document.getElementById('view-mcq');
  const viewMatch = document.getElementById('view-match');
  const viewBuild = document.getElementById('view-build');

  // MCQ elements
  const elMcqTopic = document.getElementById('mcq-topic');
  const elMcqNumber = document.getElementById('mcq-number');
  const elMcqPrompt = document.getElementById('mcq-prompt');
  const elMcqOptions = document.getElementById('mcq-options');
  const elMcqFeedback = document.getElementById('mcq-feedback');
  const elMcqFeedbackTitle = document.getElementById('mcq-feedback-title');
  const elMcqFeedbackExplain = document.getElementById('mcq-feedback-explain');
  const btnMcqNext = document.getElementById('btn-mcq-next');

  // Match elements
  const elMatchTopic = document.getElementById('match-topic');
  const elMatchProgress = document.getElementById('match-progress');
  const elMatchGrid = document.getElementById('match-grid');

  // Build elements
  const elBuildTopic = document.getElementById('build-topic');
  const elBuildNumber = document.getElementById('build-number');
  const elBuildHint = document.getElementById('build-hint');
  const elBuildSlots = document.getElementById('build-slots');
  const elBuildBank = document.getElementById('build-bank');
  const btnBuildReset = document.getElementById('btn-build-reset');
  const btnBuildCheck = document.getElementById('btn-build-check');
  const elBuildFeedback = document.getElementById('build-feedback');
  const elBuildFeedbackTitle = document.getElementById('build-feedback-title');
  const elBuildFeedbackExplain = document.getElementById('build-feedback-explain');
  const btnBuildNext = document.getElementById('btn-build-next');

  // Result elements
  const elResultBadge = document.getElementById('result-title-badge');
  const elResultHeading = document.getElementById('result-heading');
  const elResultRobot = document.getElementById('result-robot-container');
  const elResultCar = document.getElementById('result-car-container');
  const elResultStars = document.getElementById('result-stars');
  const elResScore = document.getElementById('res-score');
  const elResAccuracy = document.getElementById('res-accuracy');
  const elResTime = document.getElementById('res-time');
  const elResCoins = document.getElementById('res-coins');

  // Name modal
  const elNameModal = document.getElementById('name-modal');
  const elNameInput = document.getElementById('input-player-name');

  // ---- HELPERS ----
  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function showScreen(name) {
    stopTimer();
    Object.keys(screens).forEach((k) => {
      screens[k].classList.toggle('active', k === name);
    });
    if (name === 'home') {
      renderHome();
    } else if (name === 'garage') {
      renderGarage();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateHUD() {
    elHudName.textContent = profile.name;
    elHudCoins.textContent = profile.coins;
    elHudStars.textContent = profile.stars;

    ['speed', 'match', 'build', 'obstacle'].forEach((m) => {
      const bestEl = document.getElementById(`best-${m}`);
      if (bestEl) {
        bestEl.textContent = profile.bestScores[m]
          ? `Kỷ lục: ${profile.bestScores[m]}đ`
          : 'Chưa đua';
      }
    });
  }

  // ---- RENDER HOME ----
  function renderHome() {
    updateHUD();
    const car = getSelectedCar();
    elHomeRobot.innerHTML = window.Graphics.createRobotSVG('idle', car);
    elHomeCar.innerHTML = window.Graphics.createRoboCarSVG(car, false);
    elHomeSpeech.textContent = `Chào ${profile.name}! Siêu xe ${car.name} đã nạp đầy năng lượng rồi! 🚀`;
  }

  // ---- RENDER GARAGE ----
  function renderGarage() {
    updateHUD();
    elGarageCoins.textContent = profile.coins;
    elGarageList.innerHTML = '';

    window.GAME_DATA.cars.forEach((car) => {
      const isOwned = profile.unlockedCars.includes(car.id);
      const isSelected = profile.selectedCarId === car.id;

      const card = document.createElement('div');
      card.className = `car-card ${isSelected ? 'selected' : ''}`;

      let statusBadge = '';
      let actionBtn = '';
      if (isSelected) {
        statusBadge = '<span class="car-status-pill pill-equipped">Đang lái</span>';
        actionBtn = `<button class="btn btn-ghost" disabled>✔ Đang sử dụng</button>`;
      } else if (isOwned) {
        statusBadge = '<span class="car-status-pill pill-owned">Đã sở hữu</span>';
        actionBtn = `<button class="btn btn-secondary" data-select="${car.id}">Chọn xe này 🏎️</button>`;
      } else {
        const canBuy = profile.coins >= car.cost;
        statusBadge = `<span class="car-status-pill pill-locked">🔒 ${car.cost} ⚡ Xu</span>`;
        actionBtn = `<button class="btn ${canBuy ? 'btn-primary' : 'btn-ghost'}" data-buy="${car.id}" ${
          canBuy ? '' : 'disabled'
        }>${canBuy ? `Mở khóa (${car.cost} ⚡)` : `Cần thêm ${car.cost - profile.coins} ⚡ Xu`}</button>`;
      }

      card.innerHTML = `
        <div class="car-card-header">
          <div class="car-card-title">${car.name}</div>
          ${statusBadge}
        </div>
        <div class="car-preview-stage">
          ${window.Graphics.createRoboCarSVG(car, false)}
        </div>
        <p class="car-desc">${car.desc}</p>
        <div class="car-stats">
          <div class="car-stat-bar">
            Tốc độ: ${car.speedStat}
            <div class="mini-bar-bg"><div class="mini-bar-fill" style="width:${car.speedStat}%"></div></div>
          </div>
          <div class="car-stat-bar">
            Turbo Nitro: ${car.turboStat}
            <div class="mini-bar-bg"><div class="mini-bar-fill" style="width:${car.turboStat}%; background: linear-gradient(90deg,#facc15,#ff6b00)"></div></div>
          </div>
        </div>
        ${actionBtn}
      `;

      elGarageList.appendChild(card);
    });

    elGarageList.querySelectorAll('[data-select]').forEach((btn) => {
      btn.addEventListener('click', () => {
        profile.selectedCarId = btn.dataset.select;
        saveProfile();
        window.SoundFX.click();
        renderGarage();
      });
    });

    elGarageList.querySelectorAll('[data-buy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const carId = btn.dataset.buy;
        const car = window.GAME_DATA.cars.find((c) => c.id === carId);
        if (!car || profile.coins < car.cost) return;
        profile.coins -= car.cost;
        profile.unlockedCars.push(car.id);
        profile.selectedCarId = car.id;
        saveProfile();
        window.SoundFX.unlock();
        window.Graphics.launchFireworks();
        renderGarage();
      });
    });
  }

  // ---- TIMER ----
  function startTimer() {
    stopTimer();
    timerInterval = setInterval(() => {
      if (!session) return;
      session.elapsedSec += 1;
      elGameTimer.textContent = formatTime(session.elapsedSec);

      // Gentle rival bot movement so the race feels alive!
      if (session.rivalPos < 78) {
        session.rivalPos = Math.min(78, session.rivalPos + 0.55);
        elRivalCarWrap.style.left = `${session.rivalPos}%`;
      }
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  // ---- ROBOT COMPANION STATE ----
  function setRobotMood(mood, speechText) {
    const car = getSelectedCar();
    elGameRobot.classList.remove('state-happy', 'state-oops');
    if (mood === 'happy' || mood === 'victory') elGameRobot.classList.add('state-happy');
    if (mood === 'oops') elGameRobot.classList.add('state-oops');
    elGameRobot.innerHTML = window.Graphics.createRobotSVG(mood, car);
    if (speechText) {
      elGameRobotSpeech.textContent = speechText;
    }
  }

  // ---- TRACK & NITRO ANIMATIONS ----
  function updateTrackProgress() {
    if (!session) return;
    const ratio = session.totalSteps > 0 ? session.completedSteps / session.totalSteps : 0;
    const targetLeft = 4 + Math.min(1, ratio) * 78;
    elPlayerCarWrap.style.left = `${targetLeft}%`;
    elTrackStepText.textContent = `${session.completedSteps} / ${session.totalSteps}`;

    const nitroPct = Math.min(100, session.streak * 25);
    elNitroPercent.textContent = `${nitroPct}%`;
    elNitroFill.style.width = `${nitroPct}%`;
  }

  function triggerCorrectFX(isObstacle = false) {
    elGameScore.textContent = session.score;
    elGameStreak.textContent = `x${Math.max(1, session.streak)}`;
    elStreakBox.classList.toggle('hot', session.streak >= 2);

    // Trigger car surge or jump
    elPlayerCarWrap.classList.remove('boosting', 'jumping');
    void elPlayerCarWrap.offsetWidth;
    elPlayerCarWrap.classList.add(isObstacle ? 'jumping' : 'boosting');

    if (session.streak >= 2 || isObstacle) {
      elRaceStage.classList.add('turbo-active');
      setTimeout(() => elRaceStage.classList.remove('turbo-active'), 1100);
    }

    if (isObstacle) {
      elObstacleProp.classList.add('smashed');
    }

    // Spawn nitro sparks near player car
    const rect = elPlayerCarWrap.getBoundingClientRect();
    window.Graphics.burstNitro(rect.left + rect.width * 0.25, rect.top + rect.height * 0.6);

    window.SoundFX.correct(session.streak);
    setRobotMood('happy', pickRandom(window.GAME_DATA.robotCheers));
    updateTrackProgress();
  }

  function triggerWrongFX() {
    elGameStreak.textContent = 'x1';
    elStreakBox.classList.remove('hot');
    elRaceStage.classList.remove('shake-hit');
    void elRaceStage.offsetWidth;
    elRaceStage.classList.add('shake-hit');

    window.SoundFX.wrong();
    setRobotMood('oops', pickRandom(window.GAME_DATA.robotOops));
    updateTrackProgress();
  }

  // =========================================================================
  // START A GAME MODE
  // =========================================================================
  function startGame(mode) {
    window.SoundFX.engineStart();

    const car = getSelectedCar();
    elPlayerCarWrap.innerHTML = window.Graphics.createRoboCarSVG(car, false);
    elRivalCarWrap.innerHTML = window.Graphics.createRoboCarSVG(car, true);
    elPlayerCarWrap.style.left = '4%';
    elRivalCarWrap.style.left = '4%';
    elObstacleProp.classList.remove('visible', 'smashed');
    elRaceStage.classList.remove('turbo-active');

    // Hide all game views
    viewMcq.classList.add('hidden');
    viewMatch.classList.add('hidden');
    viewBuild.classList.add('hidden');

    session = {
      mode,
      score: 0,
      streak: 0,
      correctCount: 0,
      attempts: 0,
      completedSteps: 0,
      totalSteps: 10,
      elapsedSec: 0,
      rivalPos: 4,
      index: 0,
      items: []
    };

    if (mode === 'speed') {
      elGameModeTitle.textContent = '🏎️ Chặng 1: Đua Tốc Độ';
      session.items = drawFromDeck('speed', window.GAME_DATA.speedQuestions, 10);
      session.totalSteps = session.items.length;
      viewMcq.classList.remove('hidden');
      renderMcqQuestion();
    } else if (mode === 'obstacle') {
      elGameModeTitle.textContent = '🛡️ Chặng 4: Vượt Chướng Ngại Vật';
      session.items = drawFromDeck('obstacle', window.GAME_DATA.obstacleQuestions, 8);
      session.totalSteps = session.items.length;
      viewMcq.classList.remove('hidden');
      renderMcqQuestion();
    } else if (mode === 'exam') {
      elGameModeTitle.textContent = '🏆 Giải Đua Trạng Nguyên (300 Điểm)';
      const examPool = [
        ...window.GAME_DATA.speedQuestions,
        ...window.GAME_DATA.obstacleQuestions
      ];
      session.items = drawFromDeck('exam', examPool, 15);
      session.totalSteps = session.items.length;
      viewMcq.classList.remove('hidden');
      renderMcqQuestion();
    } else if (mode === 'match') {
      elGameModeTitle.textContent = '⚡ Chặng 2: Ghép Cặp Robot';
      const set = drawFromDeck('match', window.GAME_DATA.matchSets, 1)[0];
      session.matchSet = set;
      session.totalSteps = set.pairs.length;
      session.selectedTile = null;
      session.locked = false;
      viewMatch.classList.remove('hidden');
      renderMatchBoard();
    } else if (mode === 'build') {
      elGameModeTitle.textContent = '⚙️ Chặng 3: Lắp Ráp Động Cơ';
      session.items = drawFromDeck('build', window.GAME_DATA.buildQuestions, 8);
      session.totalSteps = session.items.length;
      viewBuild.classList.remove('hidden');
      renderBuildQuestion();
    }

    elGameScore.textContent = '0';
    elGameStreak.textContent = 'x1';
    elStreakBox.classList.remove('hot');
    elGameTimer.textContent = '00:00';
    updateTrackProgress();
    setRobotMood('idle', 'Xuất phát thôi! Chọn đáp án thật chính xác nhé! 🏁');

    showScreen('game');
    startTimer();
  }

  // =========================================================================
  // MODE 1, 4 & EXAM: MULTIPLE CHOICE / OBSTACLE
  // =========================================================================
  function renderMcqQuestion() {
    const q = session.items[session.index];
    const isObstacle = session.mode === 'obstacle';

    elMcqTopic.textContent = q.topic;
    elMcqNumber.textContent = `Câu ${session.index + 1} / ${session.totalSteps}`;
    elMcqPrompt.textContent = q.prompt;
    elMcqFeedback.classList.add('hidden');
    elMcqFeedback.classList.remove('is-correct', 'is-wrong');

    // Show obstacle icon on track for Chặng 4
    if (isObstacle) {
      elObstacleProp.textContent = q.obstacleIcon || '🚧';
      elObstacleProp.classList.remove('smashed');
      elObstacleProp.classList.add('visible');
    } else {
      elObstacleProp.classList.remove('visible', 'smashed');
    }

    const letters = ['A', 'B', 'C', 'D'];
    elMcqOptions.innerHTML = '';
    q.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.className = 'mcq-btn';
      btn.innerHTML = `<span class="opt-letter">${letters[idx]}</span><span>${optText}</span>`;
      btn.addEventListener('click', () => handleMcqAnswer(idx, btn));
      elMcqOptions.appendChild(btn);
    });
  }

  function handleMcqAnswer(chosenIdx, chosenBtn) {
    const q = session.items[session.index];
    const buttons = Array.from(elMcqOptions.querySelectorAll('.mcq-btn'));
    buttons.forEach((b) => (b.disabled = true));

    session.attempts += 1;
    session.completedSteps += 1;
    const isCorrect = chosenIdx === q.answer;
    const isObstacle = session.mode === 'obstacle';

    if (isCorrect) {
      chosenBtn.classList.add('correct');
      session.correctCount += 1;
      session.streak += 1;
      // Exam mode scales cleanly to 300 max (15 * 20 = 300)
      const pts = session.mode === 'exam' ? 20 : 20 + Math.min(session.streak - 1, 3) * 5;
      session.score += pts;

      elMcqFeedback.classList.add('is-correct');
      elMcqFeedbackTitle.textContent = `🎉 Chính xác! +${pts} điểm`;
      triggerCorrectFX(isObstacle);
    } else {
      chosenBtn.classList.add('wrong');
      if (buttons[q.answer]) buttons[q.answer].classList.add('correct');
      session.streak = 0;

      elMcqFeedback.classList.add('is-wrong');
      elMcqFeedbackTitle.textContent = '🔧 Chưa chính xác rồi! Xem giải thích nhé:';
      triggerWrongFX();
    }

    elMcqFeedbackExplain.textContent = q.explain;
    btnMcqNext.textContent =
      session.index + 1 >= session.totalSteps ? '🏁 Xem Kết Quả Về Đích!' : 'Câu tiếp theo ➜';
    elMcqFeedback.classList.remove('hidden');
  }

  btnMcqNext.addEventListener('click', () => {
    window.SoundFX.click();
    if (!session) return;
    session.index += 1;
    if (session.index >= session.totalSteps) {
      finishGame();
    } else {
      setRobotMood('idle', 'Chuẩn bị bứt tốc câu tiếp theo nào! 🏎️');
      renderMcqQuestion();
    }
  });

  // =========================================================================
  // MODE 2: MATCHING PAIRS (GHÉP CẶP ROBOT)
  // =========================================================================
  function renderMatchBoard() {
    const set = session.matchSet;
    elMatchTopic.textContent = set.title;
    elMatchProgress.textContent = `Đã ghép: 0 / ${set.pairs.length} cặp`;

    const tiles = [];
    set.pairs.forEach((pair, pairId) => {
      tiles.push({ pairId, text: pair[0] });
      tiles.push({ pairId, text: pair[1] });
    });

    const shuffled = shuffle(tiles);
    elMatchGrid.innerHTML = '';

    shuffled.forEach((tile) => {
      const btn = document.createElement('button');
      btn.className = 'match-tile';
      btn.textContent = tile.text;
      btn.dataset.pairId = String(tile.pairId);
      btn.addEventListener('click', () => handleMatchClick(btn));
      elMatchGrid.appendChild(btn);
    });
  }

  function handleMatchClick(btn) {
    if (session.locked || btn.classList.contains('matched') || btn === session.selectedTile) {
      return;
    }

    window.SoundFX.click();
    btn.classList.add('selected');

    if (!session.selectedTile) {
      session.selectedTile = btn;
      return;
    }

    const first = session.selectedTile;
    const second = btn;
    session.selectedTile = null;
    session.attempts += 1;

    if (first.dataset.pairId === second.dataset.pairId) {
      first.classList.remove('selected');
      second.classList.remove('selected');
      first.classList.add('matched');
      second.classList.add('matched');

      session.correctCount += 1;
      session.completedSteps += 1;
      session.streak += 1;
      session.score += 30 + Math.min(session.streak - 1, 3) * 10;

      elMatchProgress.textContent = `Đã ghép: ${session.completedSteps} / ${session.totalSteps} cặp`;
      triggerCorrectFX(false);

      if (session.completedSteps >= session.totalSteps) {
        setTimeout(() => finishGame(), 750);
      }
    } else {
      session.locked = true;
      session.streak = 0;
      first.classList.add('wrong-flash');
      second.classList.add('wrong-flash');
      triggerWrongFX();

      setTimeout(() => {
        first.classList.remove('selected', 'wrong-flash');
        second.classList.remove('selected', 'wrong-flash');
        session.locked = false;
      }, 550);
    }
  }

  // =========================================================================
  // MODE 3: SENTENCE BUILDER (LẮP RÁP ĐỘNG CƠ)
  // =========================================================================
  function renderBuildQuestion() {
    const q = session.items[session.index];
    session.chosenIndices = [];
    session.scrambledWords = shuffle(q.words.map((w, idx) => ({ text: w, origIdx: idx })));

    elBuildTopic.textContent = q.topic;
    elBuildNumber.textContent = `Động cơ ${session.index + 1} / ${session.totalSteps}`;
    elBuildHint.textContent = `💡 Gợi ý: ${q.hint}`;
    elBuildFeedback.classList.add('hidden');
    elBuildFeedback.classList.remove('is-correct', 'is-wrong');
    btnBuildCheck.disabled = false;
    btnBuildReset.disabled = false;

    renderBuildChips();
  }

  function renderBuildChips() {
    // Render slots
    elBuildSlots.innerHTML = '';
    if (session.chosenIndices.length === 0) {
      elBuildSlots.innerHTML = '<span style="color:#64748b;font-weight:700;font-size:0.9rem;">Bấm các mảnh từ bên dưới để lắp vào đây...</span>';
    } else {
      session.chosenIndices.forEach((bankIdx, pos) => {
        const chip = document.createElement('button');
        chip.className = 'word-chip in-slot';
        chip.textContent = session.scrambledWords[bankIdx].text;
        chip.addEventListener('click', () => {
          if (btnBuildCheck.disabled) return;
          window.SoundFX.click();
          session.chosenIndices.splice(pos, 1);
          renderBuildChips();
        });
        elBuildSlots.appendChild(chip);
      });
    }

    // Render bank
    elBuildBank.innerHTML = '';
    session.scrambledWords.forEach((item, bankIdx) => {
      const chip = document.createElement('button');
      const isUsed = session.chosenIndices.includes(bankIdx);
      chip.className = `word-chip ${isUsed ? 'used' : ''}`;
      chip.textContent = item.text;
      chip.addEventListener('click', () => {
        if (btnBuildCheck.disabled || isUsed) return;
        window.SoundFX.click();
        session.chosenIndices.push(bankIdx);
        renderBuildChips();
      });
      elBuildBank.appendChild(chip);
    });
  }

  btnBuildReset.addEventListener('click', () => {
    if (!session) return;
    window.SoundFX.click();
    session.chosenIndices = [];
    renderBuildChips();
  });

  btnBuildCheck.addEventListener('click', () => {
    if (!session) return;
    const q = session.items[session.index];
    if (session.chosenIndices.length < q.words.length) {
      setRobotMood('idle', 'Bạn hãy lắp đủ tất cả các mảnh từ vào khoang động cơ trước nhé! ⚙️');
      return;
    }

    btnBuildCheck.disabled = true;
    btnBuildReset.disabled = true;
    session.attempts += 1;
    session.completedSteps += 1;

    const assembled = session.chosenIndices.map((i) => session.scrambledWords[i].text).join(' ');
    const expected = q.words.join(' ');
    const isCorrect = assembled === expected;

    if (isCorrect) {
      session.correctCount += 1;
      session.streak += 1;
      const pts = 30 + Math.min(session.streak - 1, 3) * 5;
      session.score += pts;

      elBuildFeedback.classList.add('is-correct');
      elBuildFeedbackTitle.textContent = `🔥 Động cơ khởi động thành công! +${pts} điểm`;
      elBuildFeedbackExplain.textContent = q.explain;
      triggerCorrectFX(false);
    } else {
      session.streak = 0;
      elBuildFeedback.classList.add('is-wrong');
      elBuildFeedbackTitle.textContent = '🔧 Chưa khớp thứ tự rồi!';
      elBuildFeedbackExplain.textContent = `Câu đúng là: "${expected}" — ${q.explain}`;
      triggerWrongFX();
    }

    btnBuildNext.textContent =
      session.index + 1 >= session.totalSteps ? '🏁 Xem Kết Quả Về Đích!' : 'Động cơ tiếp theo ➜';
    elBuildFeedback.classList.remove('hidden');
  });

  btnBuildNext.addEventListener('click', () => {
    window.SoundFX.click();
    if (!session) return;
    session.index += 1;
    if (session.index >= session.totalSteps) {
      finishGame();
    } else {
      setRobotMood('idle', 'Lắp tiếp động cơ mới nào kỹ sư nhí! ⚙️');
      renderBuildQuestion();
    }
  });

  // =========================================================================
  // FINISH GAME & PODIUM
  // =========================================================================
  function finishGame() {
    stopTimer();
    const acc =
      session.attempts > 0 ? Math.round((session.correctCount / session.attempts) * 100) : 100;

    let starsEarned = 1;
    let rankBadge = '🏎️ TAY ĐUA TIỀM NĂNG';
    if (acc >= 90) {
      starsEarned = 3;
      rankBadge = '🏆 TRẠNG NGUYÊN SIÊU TỐC';
    } else if (acc >= 70) {
      starsEarned = 2;
      rankBadge = '🥈 BẢNG NHÃN TIA CHỚP';
    } else if (acc >= 50) {
      starsEarned = 1;
      rankBadge = '🥉 THÁM HOA CÔNG NGHỆ';
    }

    const coinsEarned = Math.max(10, Math.round(session.score / 5) + starsEarned * 5);

    // Update profile
    profile.coins += coinsEarned;
    profile.stars += starsEarned;
    const prevBest = profile.bestScores[session.mode] || 0;
    if (session.score > prevBest) {
      profile.bestScores[session.mode] = session.score;
    }
    saveProfile();
    updateHUD();

    // Populate Result Screen
    const car = getSelectedCar();
    elResultBadge.textContent = rankBadge;
    elResultHeading.textContent = `Chúc mừng ${profile.name} đã cán đích!`;
    elResultRobot.innerHTML = window.Graphics.createRobotSVG('victory', car);
    elResultCar.innerHTML = window.Graphics.createRoboCarSVG(car, false);
    elResultStars.textContent = '⭐'.repeat(starsEarned) + '☆'.repeat(3 - starsEarned);
    elResScore.textContent = session.score;
    elResAccuracy.textContent = `${acc}%`;
    elResTime.textContent = formatTime(session.elapsedSec);
    elResCoins.textContent = `+${coinsEarned} ⚡`;

    showScreen('result');
    window.SoundFX.victory();
    window.Graphics.launchFireworks();
  }

  // =========================================================================
  // EVENT LISTENERS
  // =========================================================================
  document.getElementById('btn-logo-home').addEventListener('click', () => {
    window.SoundFX.click();
    showScreen('home');
  });

  document.getElementById('btn-quick-exam').addEventListener('click', () => startGame('exam'));
  document.getElementById('btn-open-garage').addEventListener('click', () => {
    window.SoundFX.click();
    showScreen('garage');
  });
  document.getElementById('btn-garage-back').addEventListener('click', () => {
    window.SoundFX.click();
    showScreen('home');
  });

  document.querySelectorAll('.round-card').forEach((card) => {
    card.addEventListener('click', () => {
      startGame(card.dataset.mode);
    });
  });

  document.getElementById('btn-quit-game').addEventListener('click', () => {
    window.SoundFX.click();
    showScreen('home');
  });

  document.getElementById('btn-play-again').addEventListener('click', () => {
    if (session) startGame(session.mode);
  });
  document.getElementById('btn-result-garage').addEventListener('click', () => {
    window.SoundFX.click();
    showScreen('garage');
  });
  document.getElementById('btn-result-home').addEventListener('click', () => {
    window.SoundFX.click();
    showScreen('home');
  });

  // Sound toggle
  elSoundBtn.addEventListener('click', () => {
    const nextState = !window.SoundFX.isEnabled();
    window.SoundFX.setEnabled(nextState);
    elSoundBtn.textContent = nextState ? '🔊' : '🔇';
    if (nextState) window.SoundFX.click();
  });

  // Name edit modal
  document.getElementById('btn-edit-name').addEventListener('click', () => {
    window.SoundFX.click();
    elNameInput.value = profile.name;
    elNameModal.classList.remove('hidden');
    elNameInput.focus();
  });

  document.getElementById('btn-cancel-name').addEventListener('click', () => {
    elNameModal.classList.add('hidden');
  });

  document.getElementById('btn-save-name').addEventListener('click', () => {
    const trimmed = elNameInput.value.trim();
    if (trimmed) {
      profile.name = trimmed;
      saveProfile();
      updateHUD();
      if (screens.home.classList.contains('active')) renderHome();
    }
    window.SoundFX.click();
    elNameModal.classList.add('hidden');
  });

  elNameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      document.getElementById('btn-save-name').click();
    }
  });

  // Initial Boot
  renderHome();
})();
