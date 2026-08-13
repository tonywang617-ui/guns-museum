/**
 * 小小枪械探险家 - 交互逻辑
 */

// ===== 状态 =====
const state = {
  currentFilter: "all",
  searchQuery: "",
  collectedIds: loadCollected(),
  currentSection: "museum",
  activeModalTab: "usage",
  playerProfile: loadPlayerProfile(),
  quiz: { active: false, score: 0, current: 0, questions: [], combo: 0, maxCombo: 0, roundScore: 0 },
  odd: { active: false, score: 0, current: 0, questions: [], combo: 0, maxCombo: 0, roundScore: 0 },
  compare: { active: false, score: 0, current: 0, questions: [], combo: 0, maxCombo: 0, roundScore: 0 },
  daily: { active: false, completed: false, question: null, answered: false, today: null }
};

// ===== DOM 引用 =====
const dom = {
  introScreen: document.getElementById("intro-screen"),
  enterBtn: document.getElementById("enter-btn"),
  app: document.getElementById("app"),
  navBtns: document.querySelectorAll(".nav-btn"),
  sections: document.querySelectorAll(".section"),
  filterBtns: document.querySelectorAll(".filter-btn"),
  searchInput: document.getElementById("search-input"),
  cardsGrid: document.getElementById("cards-grid"),
  mapTrack: document.getElementById("map-track"),
  progressText: document.getElementById("progress-text"),
  timelineContainer: document.getElementById("timeline-container"),
  dailyFactBtn: document.getElementById("daily-fact-btn"),
  factModal: document.getElementById("fact-modal"),
  factText: document.getElementById("fact-text"),
  detailModal: document.getElementById("detail-modal"),
  modalBody: document.getElementById("modal-body"),
  modals: document.querySelectorAll(".modal"),
  resultModal: document.getElementById("result-modal"),
  resultBody: document.getElementById("result-body"),
  playerLevelBadge: document.getElementById("player-level-badge"),
  playerScore: document.getElementById("player-score"),
  badgeWall: document.getElementById("badge-wall"),
  resetProgressBtn: document.getElementById("reset-progress-btn"),
  gameMenuBtns: document.querySelectorAll(".game-menu-btn"),
  gamePanels: document.querySelectorAll(".game-panel")
};

// ===== 工具函数 =====
function loadCollected() {
  try {
    const raw = localStorage.getItem(CONFIG.storageKey);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveCollected() {
  try {
    localStorage.setItem(CONFIG.storageKey, JSON.stringify(state.collectedIds));
  } catch (e) {
    // 忽略存储错误
  }
}

function loadPlayerProfile() {
  const defaultProfile = {
    totalScore: 0,
    unlockedBadges: [],
    stats: {
      quizCorrectTotal: 0,
      oddCorrectTotal: 0,
      compareCorrectTotal: 0,
      dailyChallengeCompleted: 0
    },
    lastDailyDate: null
  };
  try {
    const raw = localStorage.getItem(CONFIG.playerProfileKey);
    if (!raw) return defaultProfile;
    const parsed = JSON.parse(raw);
    return { ...defaultProfile, ...parsed, stats: { ...defaultProfile.stats, ...(parsed.stats || {}) } };
  } catch (e) {
    return defaultProfile;
  }
}

function savePlayerProfile() {
  try {
    localStorage.setItem(CONFIG.playerProfileKey, JSON.stringify(state.playerProfile));
  } catch (e) {
    // 忽略存储错误
  }
}

function resetAllProgress() {
  const confirmed = confirm("确定要清空所有探险进度吗？收藏、分数、等级和徽章都会消失，无法恢复。");
  if (!confirmed) return;

  try {
    localStorage.removeItem(CONFIG.storageKey);
    localStorage.removeItem(CONFIG.playerProfileKey);
  } catch (e) {
    // 忽略存储错误
  }

  state.collectedIds = [];
  state.playerProfile = {
    totalScore: 0,
    unlockedBadges: [],
    stats: {
      quizCorrectTotal: 0,
      oddCorrectTotal: 0,
      compareCorrectTotal: 0,
      dailyChallengeCompleted: 0
    },
    lastDailyDate: null
  };
  state.quiz = { active: false, score: 0, current: 0, questions: [], combo: 0, maxCombo: 0, roundScore: 0 };
  state.odd = { active: false, score: 0, current: 0, questions: [], combo: 0, maxCombo: 0, roundScore: 0 };
  state.compare = { active: false, score: 0, current: 0, questions: [], combo: 0, maxCombo: 0, roundScore: 0 };
  state.daily = { active: false, completed: false, question: null, answered: false, today: null };

  renderCards();
  renderTimeline();
  renderMapProgress();
  updatePlayerProfileUI();
  renderBadgeWall();
  updateDailyStatus();

  alert("探险进度已清空，准备开始新的冒险吧！");
}

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickRandom(array, count) {
  return shuffle(array).slice(0, count);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
}

function getImageUrl(gun) {
  return gun.imageUrl || IMAGE_PLACEHOLDER;
}

function normalizeYear(year) {
  if (typeof year === "string") return parseInt(year, 10) || 0;
  return year || 0;
}

function getCurrentLevelIndex(score) {
  const thresholds = CONFIG.levelThresholds;
  let idx = 0;
  for (let i = 0; i < thresholds.length; i++) {
    if (score >= thresholds[i]) idx = i;
  }
  return idx;
}

function getCurrentTitle(score) {
  return CONFIG.levelTitles[getCurrentLevelIndex(score)] || CONFIG.levelTitles[0];
}

function getTodayString() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

// ===== 玩家档案与徽章 =====
function updatePlayerProfileUI() {
  const profile = state.playerProfile;
  dom.playerLevelBadge.textContent = getCurrentTitle(profile.totalScore);
  dom.playerScore.textContent = `${profile.totalScore} 分`;
  renderBadgeWall();
}

function renderBadgeWall() {
  const unlocked = new Set(state.playerProfile.unlockedBadges);
  dom.badgeWall.innerHTML = CONFIG.badgeDefinitions.map(badge => {
    const isUnlocked = unlocked.has(badge.id);
    return `<div class="badge-item ${isUnlocked ? "unlocked" : ""}" title="${escapeHtml(badge.name)}：${escapeHtml(badge.desc)}">${escapeHtml(badge.name)}</div>`;
  }).join("");
}

function addScore(points, gameType) {
  const profile = state.playerProfile;
  profile.totalScore += points;
  if (gameType && profile.stats[gameType] !== undefined) {
    profile.stats[gameType] += 1;
  }
  checkBadges();
  savePlayerProfile();
  updatePlayerProfileUI();
}

function checkBadges() {
  const profile = state.playerProfile;
  const unlocked = new Set(profile.unlockedBadges);
  const newBadges = [];
  CONFIG.badgeDefinitions.forEach(badge => {
    if (unlocked.has(badge.id)) return;
    const value = profile.stats[badge.condition] || 0;
    if (value >= badge.threshold) {
      unlocked.add(badge.id);
      newBadges.push(badge);
    }
  });
  if (newBadges.length) {
    profile.unlockedBadges = Array.from(unlocked);
  }
  return newBadges;
}

function showResultModal(titleHtml, bodyHtml) {
  dom.resultBody.innerHTML = `
    <div class="result-title">${titleHtml}</div>
    ${bodyHtml}
  `;
  dom.resultModal.classList.remove("hidden");
}

// ===== 初始化 =====
function init() {
  bindEvents();
  renderCards();
  renderTimeline();
  renderMapProgress();
  updatePlayerProfileUI();
  updateDailyStatus();
}

function bindEvents() {
  dom.enterBtn.addEventListener("click", () => {
    dom.introScreen.classList.add("hidden");
    dom.app.classList.remove("hidden");
  });

  dom.navBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const section = btn.dataset.section;
      switchSection(section);
    });
  });

  dom.filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      state.currentFilter = btn.dataset.filter;
      dom.filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderCards();
    });
  });

  dom.searchInput.addEventListener("input", e => {
    state.searchQuery = e.target.value.trim().toLowerCase();
    renderCards();
  });

  dom.dailyFactBtn.addEventListener("click", showDailyFact);

  dom.resetProgressBtn.addEventListener("click", resetAllProgress);

  document.querySelectorAll(".modal-close, .modal-close-btn, .modal-backdrop").forEach(el => {
    el.addEventListener("click", e => {
      if (e.target.classList.contains("modal-backdrop") ||
          e.target.classList.contains("modal-close") ||
          e.target.classList.contains("modal-close-btn")) {
        closeAllModals();
      }
    });
  });

  dom.gameMenuBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const game = btn.dataset.game;
      dom.gameMenuBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      dom.gamePanels.forEach(p => p.classList.remove("active"));
      document.getElementById(`${game}-game`).classList.add("active");
    });
  });

  document.getElementById("quiz-start-btn").addEventListener("click", startQuiz);
  document.getElementById("odd-start-btn").addEventListener("click", startOddOneOut);
  document.getElementById("compare-start-btn").addEventListener("click", startCompare);
  document.getElementById("daily-start-btn").addEventListener("click", startDailyChallenge);
}

function switchSection(section) {
  state.currentSection = section;
  dom.navBtns.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.section === section);
  });
  dom.sections.forEach(sec => {
    sec.classList.toggle("active", sec.id === `${section}-section`);
  });
}

function closeAllModals() {
  dom.modals.forEach(m => m.classList.add("hidden"));
}

// ===== 卡片渲染 =====
function getFilteredGuns() {
  return GUNS_DATA.filter(gun => {
    const matchesFilter = state.currentFilter === "all" || gun.category === state.currentFilter;
    const q = state.searchQuery;
    const matchesSearch = !q ||
      gun.name.toLowerCase().includes(q) ||
      gun.nameEn.toLowerCase().includes(q) ||
      gun.country.toLowerCase().includes(q) ||
      String(gun.year).includes(q);
    return matchesFilter && matchesSearch;
  });
}

function renderCards() {
  const guns = getFilteredGuns();
  dom.cardsGrid.innerHTML = "";

  if (guns.length === 0) {
    dom.cardsGrid.innerHTML = `<p class="game-hint">没有找到匹配的枪，换个词试试。</p>`;
    return;
  }

  guns.forEach(gun => {
    const card = document.createElement("div");
    card.className = "gun-card";
    card.dataset.id = gun.id;

    const coolPreview = gun.coolFacts && gun.coolFacts[0] ? gun.coolFacts[0] : "";
    const collected = state.collectedIds.includes(gun.id);
    const yearLabel = gun.year ? `${gun.year} 年 · ${gun.country}` : gun.country;

    card.innerHTML = `
      <img class="card-image" src="${escapeHtml(getImageUrl(gun))}" alt="${escapeHtml(gun.imageAlt)}" loading="lazy" onerror="this.src='${IMAGE_PLACEHOLDER}'">
      <div class="card-body">
        <span class="card-category">${escapeHtml(gun.category)}</span>
        <h3 class="card-title">${escapeHtml(gun.name)}</h3>
        <p class="card-subtitle">${escapeHtml(gun.nameEn)}</p>
        <p class="card-usage">${escapeHtml(gun.usage)}</p>
        ${coolPreview ? `<p class="card-cool">你知道吗：${escapeHtml(coolPreview)}</p>` : ""}
        <div class="card-footer">
          <button class="star-btn ${collected ? "collected" : ""}" data-id="${gun.id}" aria-label="收藏">★</button>
          <span class="card-year">${escapeHtml(yearLabel)}</span>
        </div>
      </div>
    `;

    card.addEventListener("click", e => {
      if (e.target.classList.contains("star-btn")) {
        toggleCollect(gun.id);
        e.stopPropagation();
      } else {
        openDetail(gun);
      }
    });

    dom.cardsGrid.appendChild(card);
  });
}

function toggleCollect(id) {
  const idx = state.collectedIds.indexOf(id);
  if (idx >= 0) {
    state.collectedIds.splice(idx, 1);
  } else {
    state.collectedIds.push(id);
  }
  saveCollected();
  renderCards();
  renderMapProgress();
}

function renderMapProgress() {
  const nonTimeline = GUNS_DATA.filter(g => g.type !== "timeline");
  const total = nonTimeline.length;
  const current = state.collectedIds.length;
  const percent = total ? (current / total) * 100 : 0;

  let html = `<div class="map-fill" style="width:${percent}%"></div>`;
  html += nonTimeline.map(gun => {
    const active = state.collectedIds.includes(gun.id) ? "active" : "";
    return `<div class="map-station ${active}" title="${escapeHtml(gun.name)}"></div>`;
  }).join("");

  dom.mapTrack.innerHTML = html;
  dom.progressText.textContent = `${current} / ${total}`;
}

// ===== 时间线 =====
function renderTimeline() {
  const timelineGuns = GUNS_DATA.filter(g => g.type === "timeline").sort((a, b) => normalizeYear(a.year) - normalizeYear(b.year));

  dom.timelineContainer.innerHTML = `
    <div class="timeline-line"></div>
    ${timelineGuns.map(gun => `
      <div class="timeline-item" data-id="${gun.id}">
        <div class="timeline-dot"></div>
        <div class="timeline-card">
          <img src="${escapeHtml(getImageUrl(gun))}" alt="${escapeHtml(gun.imageAlt)}" onerror="this.src='${IMAGE_PLACEHOLDER}'">
          <div class="timeline-info">
            <h3>${escapeHtml(gun.name)} <span class="year">${gun.year ? "(" + gun.year + ")" : ""}</span></h3>
            <p>${escapeHtml(gun.usage)}</p>
          </div>
        </div>
      </div>
    `).join("")}
  `;

  dom.timelineContainer.querySelectorAll(".timeline-card").forEach(card => {
    card.addEventListener("click", () => {
      const id = card.parentElement.dataset.id;
      const gun = GUNS_DATA.find(g => g.id === id);
      if (gun) openDetail(gun);
    });
  });
}

// ===== 详情弹窗 =====
function openDetail(gun) {
  state.activeModalTab = "usage";
  const hasGameTab = gun.type === "game";

  dom.modalBody.innerHTML = `
    <img class="modal-image" src="${escapeHtml(getImageUrl(gun))}" alt="${escapeHtml(gun.imageAlt)}" onerror="this.src='${IMAGE_PLACEHOLDER}'">
    <h2 class="modal-title">${escapeHtml(gun.name)}</h2>
    <p class="modal-subtitle">${escapeHtml(gun.nameEn)} · ${escapeHtml(gun.category)} · ${escapeHtml(gun.country)}${gun.year ? " · " + gun.year + " 年" : ""}</p>
    <div class="modal-tabs">
      <button class="modal-tab active" data-tab="usage">它是做什么的</button>
      <button class="modal-tab" data-tab="story">它的故事</button>
      <button class="modal-tab" data-tab="cool">超酷冷知识</button>
      ${hasGameTab ? `<button class="modal-tab" data-tab="game">游戏与现实</button>` : ""}
    </div>
    <div class="modal-tab-content active" data-tab-content="usage">
      <h3>用途</h3>
      <p>${escapeHtml(gun.usage)}</p>
      <p><strong>发明者：</strong>${escapeHtml(gun.inventor || "不详")}</p>
    </div>
    <div class="modal-tab-content" data-tab-content="story">
      <h3>它的故事</h3>
      <p>${escapeHtml(gun.originStory)}</p>
      <h3>小知识</h3>
      <ul>
        ${(gun.facts || []).map(f => `<li>${escapeHtml(f)}</li>`).join("")}
      </ul>
    </div>
    <div class="modal-tab-content" data-tab-content="cool">
      <h3>超酷冷知识</h3>
      <ul>
        ${(gun.coolFacts || []).map(f => `<li>${escapeHtml(f)}</li>`).join("")}
      </ul>
    </div>
    ${hasGameTab ? `
    <div class="modal-tab-content" data-tab-content="game">
      <h3>游戏与现实</h3>
      <p><strong>出现在游戏：</strong>${escapeHtml(gun.gameName)}</p>
      <p><strong>真实原型：</strong>${escapeHtml(gun.realWorldCounterpart)}</p>
      <p>游戏里的枪是虚拟的，只能出现在屏幕上；真实世界的枪需要成年人严格管理，小朋友不能碰。</p>
    </div>
    ` : ""}
  `;

  dom.modalBody.querySelectorAll(".modal-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      const tabName = tab.dataset.tab;
      state.activeModalTab = tabName;
      dom.modalBody.querySelectorAll(".modal-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      dom.modalBody.querySelectorAll(".modal-tab-content").forEach(c => {
        c.classList.toggle("active", c.dataset.tabContent === tabName);
      });
    });
  });

  dom.detailModal.classList.remove("hidden");
}

// ===== 今日冷知识 =====
function showDailyFact() {
  const fact = DAILY_FACTS[Math.floor(Math.random() * DAILY_FACTS.length)];
  dom.factText.textContent = fact;
  dom.factModal.classList.remove("hidden");
}

// ===== 通用游戏辅助 =====
function baseScoreForCombo(combo) {
  const base = 10;
  const bonus = Math.max(0, combo) * (CONFIG.comboBonus - 1);
  return Math.round(base * (1 + bonus));
}

function updateGameStats(gameKey) {
  const g = state[gameKey];
  const levelNum = g.current + 1;
  const panel = document.getElementById(`${gameKey}-game`);
  panel.querySelector(`#${gameKey}-level`).textContent = `关卡 ${levelNum}`;
  panel.querySelector(`#${gameKey}-score`).textContent = `得分：${g.roundScore}`;
  panel.querySelector(`#${gameKey}-combo`).textContent = `连对 x${g.combo}`;
  panel.querySelector(`#${gameKey}-progress`).textContent = `第 ${levelNum} / ${g.questions.length} 题`;
  panel.querySelector(`#${gameKey}-rank`).textContent = getCurrentTitle(state.playerProfile.totalScore);
}

function finishGame(gameKey, gameType) {
  const g = state[gameKey];
  g.active = false;
  const title = getCurrentTitle(state.playerProfile.totalScore);
  savePlayerProfile();
  updatePlayerProfileUI();

  showResultModal("闯关结束！", `
    <p>本轮得分：<strong>${g.roundScore}</strong></p>
    <p>最高连对：<strong>x${g.maxCombo}</strong></p>
    <p>总积分：<strong>${state.playerProfile.totalScore}</strong> · 称号：<strong>${title}</strong></p>
    <div style="display:flex;gap:0.75rem;justify-content:center;margin-top:1.5rem;flex-wrap:wrap">
      <button class="btn btn-primary" id="result-replay-btn">再玩一次</button>
      <button class="btn btn-secondary" id="result-back-btn">返回展览馆</button>
    </div>
  `);

  document.getElementById("result-replay-btn").addEventListener("click", () => {
    closeAllModals();
    if (gameKey === "quiz") startQuiz();
    else if (gameKey === "odd") startOddOneOut();
    else if (gameKey === "compare") startCompare();
  });
  document.getElementById("result-back-btn").addEventListener("click", () => {
    closeAllModals();
    switchSection("museum");
  });

  const startBtn = document.getElementById(`${gameKey}-start-btn`);
  startBtn.textContent = "再玩一次";
  startBtn.classList.remove("hidden");
  startBtn.disabled = false;
  startBtn.onclick = () => {
    if (gameKey === "quiz") startQuiz();
    else if (gameKey === "odd") startOddOneOut();
    else if (gameKey === "compare") startCompare();
  };
}

// ===== 猜枪闯关 =====
function startQuiz() {
  const realGuns = GUNS_DATA.filter(g => g.type !== "timeline");
  state.quiz.questions = generateQuizQuestions(realGuns, CONFIG.gameLevelCount);
  state.quiz.score = 0;
  state.quiz.current = 0;
  state.quiz.combo = 0;
  state.quiz.maxCombo = 0;
  state.quiz.roundScore = 0;
  state.quiz.active = true;
  renderQuiz();
}

function generateQuizQuestions(guns, count) {
  const questions = [];
  const used = new Set();
  let attempts = 0;

  while (questions.length < count && attempts < 200) {
    attempts++;
    const gun = guns[Math.floor(Math.random() * guns.length)];
    if (used.has(gun.id)) continue;
    used.add(gun.id);

    const typeRoll = Math.random();
    if (typeRoll < 0.33) {
      const options = pickRandom([gun, ...guns.filter(g => g.id !== gun.id)], 3);
      questions.push({
        type: "image",
        gun: gun,
        options: shuffle(options),
        question: "这把枪叫什么名字？"
      });
    } else if (typeRoll < 0.66) {
      const options = pickRandom([gun, ...guns.filter(g => g.id !== gun.id)], 3);
      questions.push({
        type: "usage",
        gun: gun,
        options: shuffle(options),
        question: `「${gun.usage}」说的是哪把枪？`
      });
    } else {
      const clue = `它来自${gun.country}${gun.year ? "，大约在 " + gun.year + " 年出现" : ""}，属于${gun.category}。`;
      const options = pickRandom([gun, ...guns.filter(g => g.id !== gun.id)], 3);
      questions.push({
        type: "clue",
        gun: gun,
        options: shuffle(options),
        question: clue
      });
    }
  }

  return questions;
}

function renderQuiz() {
  const g = state.quiz;
  updateGameStats("quiz");

  const content = document.getElementById("quiz-content");
  const tip = document.getElementById("quiz-tip");
  const startBtn = document.getElementById("quiz-start-btn");

  if (g.current >= g.questions.length) {
    finishGame("quiz", "quizCorrectTotal");
    return;
  }

  startBtn.classList.add("hidden");
  tip.textContent = "";

  const q = g.questions[g.current];
  let html = `<div class="game-question">${escapeHtml(q.question)}</div>`;

  if (q.type === "image") {
    html += `<img class="game-image" src="${escapeHtml(getImageUrl(q.gun))}" alt="${escapeHtml(q.gun.imageAlt)}" onerror="this.src='${IMAGE_PLACEHOLDER}'">`;
  }

  html += `<div class="game-options">`;
  q.options.forEach(opt => {
    html += `<button class="btn btn-option quiz-option" data-id="${opt.id}">${escapeHtml(opt.name)}</button>`;
  });
  html += `</div>`;

  content.innerHTML = html;

  content.querySelectorAll(".quiz-option").forEach(btn => {
    btn.addEventListener("click", () => handleQuizAnswer(btn, q.gun.id));
  });
}

function handleQuizAnswer(btn, correctId) {
  const content = document.getElementById("quiz-content");
  const tip = document.getElementById("quiz-tip");
  const startBtn = document.getElementById("quiz-start-btn");
  const selectedId = btn.dataset.id;
  const isCorrect = selectedId === correctId;

  content.querySelectorAll(".quiz-option").forEach(b => {
    b.disabled = true;
    if (b.dataset.id === correctId) {
      b.classList.add("correct");
    } else if (b === btn) {
      b.classList.add("wrong");
    }
  });

  if (isCorrect) {
    state.quiz.score++;
    state.quiz.combo++;
    state.quiz.maxCombo = Math.max(state.quiz.maxCombo, state.quiz.combo);
    const points = baseScoreForCombo(state.quiz.combo - 1);
    state.quiz.roundScore += points;
    addScore(points, "quizCorrectTotal");
    updateGameStats("quiz");
    tip.textContent = `答对了！+${points} 分` + (state.quiz.combo > 1 ? `，连对 x${state.quiz.combo}！` : "！");
  } else {
    state.quiz.combo = 0;
    updateGameStats("quiz");
    const correctGun = GUNS_DATA.find(g => g.id === correctId);
    const learnFact = correctGun.coolFacts ? correctGun.coolFacts[0] : (correctGun.facts ? correctGun.facts[0] : "");
    tip.textContent = `不对哦，正确答案是 ${correctGun.name}。${learnFact ? "小知识：" + learnFact : ""}`;
  }

  startBtn.classList.remove("hidden");
  startBtn.disabled = false;
  startBtn.textContent = state.quiz.current + 1 >= state.quiz.questions.length ? "查看结果" : "下一题";
  startBtn.onclick = () => {
    state.quiz.current++;
    renderQuiz();
  };
}

// ===== 找不同闯关 =====
function startOddOneOut() {
  state.odd.questions = generateOddQuestions(CONFIG.gameLevelCount);
  state.odd.score = 0;
  state.odd.current = 0;
  state.odd.combo = 0;
  state.odd.maxCombo = 0;
  state.odd.roundScore = 0;
  state.odd.active = true;
  renderOddOneOut();
}

function generateOddQuestions(count) {
  const questions = [];
  const realGuns = GUNS_DATA.filter(g => g.type !== "timeline");

  for (let i = 0; i < count; i++) {
    const modeRoll = Math.random();
    let mode, oddGun, group;

    if (modeRoll < 0.33) {
      const categories = [...new Set(realGuns.map(g => g.category))];
      const oddCategory = categories[Math.floor(Math.random() * categories.length)];
      const sameCategory = realGuns.filter(g => g.category === oddCategory);
      const diffCategory = realGuns.filter(g => g.category !== oddCategory);
      if (sameCategory.length < 3 || diffCategory.length < 1) continue;
      group = [...pickRandom(sameCategory, 3), pickRandom(diffCategory, 1)[0]];
      oddGun = group[3];
      mode = "category";
    } else if (modeRoll < 0.66) {
      const countries = [...new Set(realGuns.map(g => g.country))];
      const oddCountry = countries[Math.floor(Math.random() * countries.length)];
      const sameCountry = realGuns.filter(g => g.country === oddCountry);
      const diffCountry = realGuns.filter(g => g.country !== oddCountry);
      if (sameCountry.length < 3 || diffCountry.length < 1) continue;
      group = [...pickRandom(sameCountry, 3), pickRandom(diffCountry, 1)[0]];
      oddGun = group[3];
      mode = "country";
    } else {
      const sorted = [...realGuns].sort((a, b) => normalizeYear(a.year) - normalizeYear(b.year));
      const oldGroup = sorted.slice(0, Math.floor(sorted.length / 2));
      const newGroup = sorted.slice(Math.floor(sorted.length / 2));
      if (oldGroup.length < 1 || newGroup.length < 3) continue;
      const isOldOdd = Math.random() < 0.5;
      if (isOldOdd) {
        group = [...pickRandom(newGroup, 3), pickRandom(oldGroup, 1)[0]];
      } else {
        group = [...pickRandom(oldGroup, 3), pickRandom(newGroup, 1)[0]];
      }
      oddGun = group[3];
      mode = "year";
    }

    questions.push({
      mode,
      group: shuffle(group),
      oddGun
    });
  }

  return questions;
}

function renderOddOneOut() {
  const g = state.odd;
  updateGameStats("odd");

  const content = document.getElementById("odd-content");
  const tip = document.getElementById("odd-tip");
  const startBtn = document.getElementById("odd-start-btn");

  if (g.current >= g.questions.length) {
    finishGame("odd", "oddCorrectTotal");
    return;
  }

  startBtn.classList.add("hidden");
  tip.textContent = "";

  const q = g.questions[g.current];
  let html = `<div class="game-question">找出类别/国家/年代不一样的那把枪</div>`;
  html += `<div class="odd-options">`;
  q.group.forEach(gun => {
    html += `
      <div class="odd-card" data-id="${gun.id}">
        <img src="${escapeHtml(getImageUrl(gun))}" alt="${escapeHtml(gun.imageAlt)}" onerror="this.src='${IMAGE_PLACEHOLDER}'">
        <h4>${escapeHtml(gun.name)}</h4>
        <p>${escapeHtml(gun.category)} · ${escapeHtml(gun.country)}</p>
      </div>
    `;
  });
  html += `</div>`;

  content.innerHTML = html;

  content.querySelectorAll(".odd-card").forEach(card => {
    card.addEventListener("click", () => handleOddAnswer(card, q.oddGun.id, q.mode));
  });
}

function handleOddAnswer(card, correctId, mode) {
  const content = document.getElementById("odd-content");
  const tip = document.getElementById("odd-tip");
  const startBtn = document.getElementById("odd-start-btn");
  const selectedId = card.dataset.id;
  const isCorrect = selectedId === correctId;

  content.querySelectorAll(".odd-card").forEach(c => {
    c.style.pointerEvents = "none";
    if (c.dataset.id === correctId) {
      c.classList.add("correct");
    } else if (c === card) {
      c.classList.add("wrong");
    }
  });

  if (isCorrect) {
    state.odd.score++;
    state.odd.combo++;
    state.odd.maxCombo = Math.max(state.odd.maxCombo, state.odd.combo);
    const points = baseScoreForCombo(state.odd.combo - 1);
    state.odd.roundScore += points;
    addScore(points, "oddCorrectTotal");
    updateGameStats("odd");
    tip.textContent = `答对了！+${points} 分` + (state.odd.combo > 1 ? `，连对 x${state.odd.combo}！` : "！");
  } else {
    state.odd.combo = 0;
    updateGameStats("odd");
    const correctGun = GUNS_DATA.find(g => g.id === correctId);
    const learnFact = correctGun.coolFacts ? correctGun.coolFacts[0] : "";
    tip.textContent = `不对哦，${correctGun.name} 才是不同的那一个。${learnFact ? "小知识：" + learnFact : ""}`;
  }

  startBtn.classList.remove("hidden");
  startBtn.textContent = state.odd.current + 1 >= state.odd.questions.length ? "查看结果" : "下一题";
  startBtn.onclick = () => {
    state.odd.current++;
    renderOddOneOut();
  };
}

// ===== 比一比闯关 =====
function startCompare() {
  const realGuns = GUNS_DATA.filter(g => g.type !== "timeline");
  state.compare.questions = generateCompareQuestions(realGuns, CONFIG.gameLevelCount);
  state.compare.score = 0;
  state.compare.current = 0;
  state.compare.combo = 0;
  state.compare.maxCombo = 0;
  state.compare.roundScore = 0;
  state.compare.active = true;
  renderCompare();
}

function generateCompareQuestions(guns, count) {
  const questions = [];

  for (let i = 0; i < count; i++) {
    const modes = ["older", "europe", "pistol"];
    const mode = modes[Math.floor(Math.random() * modes.length)];
    let a, b, correctId, questionText;

    if (mode === "older") {
      const pair = pickRandom(guns, 2);
      a = pair[0];
      b = pair[1];
      correctId = normalizeYear(a.year) < normalizeYear(b.year) ? a.id : b.id;
      questionText = "哪把枪更老（发明得更早）？";
    } else if (mode === "europe") {
      const european = guns.filter(g => ["奥地利", "意大利", "德国", "瑞士", "比利时", "捷克", "英国", "苏联", "俄罗斯帝国", "俄罗斯/苏联"].includes(g.country));
      const nonEuropean = guns.filter(g => !["奥地利", "意大利", "德国", "瑞士", "比利时", "捷克", "英国", "苏联", "俄罗斯帝国", "俄罗斯/苏联", "美国", "美国/以色列", "美国/比利时"].includes(g.country) && g.country !== "中国");
      if (european.length < 1 || nonEuropean.length < 1) {
        a = pickRandom(guns, 2)[0];
        b = pickRandom(guns.filter(g => g.id !== a.id), 2)[0];
        correctId = ["奥地利", "意大利", "德国", "瑞士", "比利时", "捷克", "英国", "苏联", "俄罗斯帝国", "俄罗斯/苏联"].includes(a.country) ? a.id : b.id;
        questionText = "哪把枪来自欧洲？";
      } else {
        a = pickRandom(european, 1)[0];
        b = pickRandom(nonEuropean, 1)[0];
        correctId = a.id;
        questionText = "哪把枪来自欧洲？";
      }
    } else {
      const pistols = guns.filter(g => g.category === "手枪" || g.category === "左轮");
      const nonPistols = guns.filter(g => g.category !== "手枪" && g.category !== "左轮");
      if (pistols.length < 1 || nonPistols.length < 1) {
        a = pickRandom(guns, 2)[0];
        b = pickRandom(guns.filter(g => g.id !== a.id), 2)[0];
        correctId = (a.category === "手枪" || a.category === "左轮") ? a.id : b.id;
      } else {
        a = pickRandom(pistols, 1)[0];
        b = pickRandom(nonPistols, 1)[0];
        correctId = a.id;
      }
      questionText = "哪把是手枪/左轮手枪？";
    }

    questions.push({ mode, a, b, correctId, questionText });
  }

  return questions;
}

function renderCompare() {
  const g = state.compare;
  updateGameStats("compare");

  const content = document.getElementById("compare-content");
  const tip = document.getElementById("compare-tip");
  const startBtn = document.getElementById("compare-start-btn");

  if (g.current >= g.questions.length) {
    finishGame("compare", "compareCorrectTotal");
    return;
  }

  startBtn.classList.add("hidden");
  tip.textContent = "";

  const q = g.questions[g.current];
  content.innerHTML = `
    <div class="game-question">${escapeHtml(q.questionText)}</div>
    <div class="compare-card">
      <div class="compare-item compare-option" data-id="${q.a.id}">
        <img src="${escapeHtml(getImageUrl(q.a))}" alt="${escapeHtml(q.a.imageAlt)}" onerror="this.src='${IMAGE_PLACEHOLDER}'">
        <h4>${escapeHtml(q.a.name)}</h4>
        <p>${q.a.year || ""}</p>
      </div>
      <div class="compare-item compare-option" data-id="${q.b.id}">
        <img src="${escapeHtml(getImageUrl(q.b))}" alt="${escapeHtml(q.b.imageAlt)}" onerror="this.src='${IMAGE_PLACEHOLDER}'">
        <h4>${escapeHtml(q.b.name)}</h4>
        <p>${q.b.year || ""}</p>
      </div>
    </div>
  `;

  content.querySelectorAll(".compare-option").forEach(opt => {
    opt.addEventListener("click", () => handleCompareAnswer(opt, q.correctId));
  });
}

function handleCompareAnswer(opt, correctId) {
  const content = document.getElementById("compare-content");
  const tip = document.getElementById("compare-tip");
  const startBtn = document.getElementById("compare-start-btn");
  const selectedId = opt.dataset.id;
  const isCorrect = selectedId === correctId;

  content.querySelectorAll(".compare-option").forEach(o => {
    o.style.pointerEvents = "none";
    if (o.dataset.id === correctId) {
      o.style.border = "3px solid var(--success)";
      o.style.background = "#e8f5e9";
      o.style.animation = "pop 0.4s ease";
    } else if (o === opt) {
      o.style.border = "3px solid var(--danger)";
      o.style.background = "#ffebee";
      o.style.animation = "shake 0.4s ease";
    }
  });

  if (isCorrect) {
    state.compare.score++;
    state.compare.combo++;
    state.compare.maxCombo = Math.max(state.compare.maxCombo, state.compare.combo);
    const points = baseScoreForCombo(state.compare.combo - 1);
    state.compare.roundScore += points;
    addScore(points, "compareCorrectTotal");
    updateGameStats("compare");
    tip.textContent = `答对了！+${points} 分` + (state.compare.combo > 1 ? `，连对 x${state.compare.combo}！` : "！");
  } else {
    state.compare.combo = 0;
    updateGameStats("compare");
    const correctGun = GUNS_DATA.find(g => g.id === correctId);
    const learnFact = correctGun.coolFacts ? correctGun.coolFacts[0] : "";
    tip.textContent = `不对哦，正确答案是 ${correctGun.name}。${learnFact ? "小知识：" + learnFact : ""}`;
  }

  startBtn.classList.remove("hidden");
  startBtn.textContent = state.compare.current + 1 >= state.compare.questions.length ? "查看结果" : "下一题";
  startBtn.onclick = () => {
    state.compare.current++;
    renderCompare();
  };
}

// ===== 每日挑战 =====
function updateDailyStatus() {
  const today = getTodayString();
  const completed = state.playerProfile.lastDailyDate === today;
  document.getElementById("daily-status").textContent = completed ? "今日已完成" : "今日尚未挑战";
  const startBtn = document.getElementById("daily-start-btn");
  startBtn.textContent = completed ? "明天再来" : "接受今日挑战";
  startBtn.disabled = completed;
  if (completed) startBtn.classList.add("hidden");
  else startBtn.classList.remove("hidden");
}

function startDailyChallenge() {
  const today = getTodayString();
  if (state.playerProfile.lastDailyDate === today) {
    document.getElementById("daily-tip").textContent = "今天的挑战已经完成啦，明天再来！";
    return;
  }

  state.daily.today = today;
  state.daily.answered = false;
  state.daily.completed = false;
  state.daily.question = generateDailyQuestion(today);
  state.daily.active = true;
  renderDailyChallenge();
}

function generateDailyQuestion(today) {
  const realGuns = GUNS_DATA.filter(g => g.type !== "timeline");
  const seed = hashString(today);
  const gun = realGuns[seed % realGuns.length];
  const options = pickRandom([gun, ...realGuns.filter(g => g.id !== gun.id)], 3);
  return {
    gun,
    options: shuffle(options),
    question: "今天的主角是哪把枪？"
  };
}

function renderDailyChallenge() {
  const q = state.daily.question;
  const content = document.getElementById("daily-content");
  const tip = document.getElementById("daily-tip");
  const startBtn = document.getElementById("daily-start-btn");

  startBtn.classList.add("hidden");
  tip.textContent = "";

  content.innerHTML = `
    <div class="game-question">${escapeHtml(q.question)}</div>
    <img class="game-image" src="${escapeHtml(getImageUrl(q.gun))}" alt="${escapeHtml(q.gun.imageAlt)}" onerror="this.src='${IMAGE_PLACEHOLDER}'">
    <div class="game-options">
      ${q.options.map(opt => `<button class="btn btn-option daily-option" data-id="${opt.id}">${escapeHtml(opt.name)}</button>`).join("")}
    </div>
  `;

  content.querySelectorAll(".daily-option").forEach(btn => {
    btn.addEventListener("click", () => handleDailyAnswer(btn, q.gun.id));
  });
}

function handleDailyAnswer(btn, correctId) {
  const content = document.getElementById("daily-content");
  const tip = document.getElementById("daily-tip");
  const selectedId = btn.dataset.id;
  const isCorrect = selectedId === correctId;

  content.querySelectorAll(".daily-option").forEach(b => {
    b.disabled = true;
    if (b.dataset.id === correctId) {
      b.classList.add("correct");
    } else if (b === btn) {
      b.classList.add("wrong");
    }
  });

  const correctGun = GUNS_DATA.find(g => g.id === correctId);
  state.playerProfile.lastDailyDate = state.daily.today;

  if (isCorrect) {
    state.playerProfile.stats.dailyChallengeCompleted += 1;
    state.daily.completed = true;
    addScore(30, null);
    const learnFact = correctGun.coolFacts ? correctGun.coolFacts[0] : "";
    tip.innerHTML = `答对了！获得 <strong>每日勇者</strong> 徽章资格和 30 积分。${learnFact ? "<br>小知识：" + escapeHtml(learnFact) : ""}`;
  } else {
    const learnFact = correctGun.coolFacts ? correctGun.coolFacts[0] : "";
    tip.textContent = `不对哦，正确答案是 ${correctGun.name}。${learnFact ? "小知识：" + learnFact : ""}`;
  }

  savePlayerProfile();
  updatePlayerProfileUI();
  updateDailyStatus();

  const newBadges = checkBadges();
  if (newBadges.length) {
    savePlayerProfile();
    updatePlayerProfileUI();
    setTimeout(() => {
      showResultModal("解锁新徽章！", `
        <p>恭喜你获得：</p>
        <div class="result-badges">
          ${newBadges.map(b => `<div class="result-badge" title="${escapeHtml(b.desc)}">${escapeHtml(b.name)}</div>`).join("")}
        </div>
      `);
    }, 600);
  }
}

// ===== 启动 =====
init();
