const gradeBlock = document.getElementById("grade-block");
const gradeButtons = document.querySelectorAll(".grade-btn:not(.term-btn)");
const termButtons = document.querySelectorAll(".term-btn");
const termBlock = document.getElementById("term-block");
const countHint = document.getElementById("count-hint");
const blockModeSummary = document.getElementById("block-mode-summary");
const operationBlock = document.getElementById("operation-block");
const operationList = document.getElementById("operation-list");
const negSwitch = document.getElementById("neg-switch");
const negToggle = document.getElementById("neg-toggle");
let largeMulControl = null;
let largeMulToggle = null;
let largeMulHint = null;
const createBlock = document.getElementById("create-block");
const adMidRow = document.getElementById("ad-mid-row");
const createBtn = document.getElementById("create-btn");
const notesToggle = document.getElementById("notes-toggle");
const notesSwitch = document.getElementById("notes-switch");
const adSlots = document.querySelectorAll(".ad-slot");
const pageShell = document.querySelector(".page-shell");
const worksheet = document.getElementById("worksheet");
const blocks = document.getElementById("blocks");
const checkBtn = document.getElementById("check-btn");
const startBtn = document.getElementById("start-btn");
const statusEl = document.getElementById("status");
const timerEl = document.getElementById("timer");
const countdownToggle = document.getElementById("countdown-toggle");
const revealToggle = document.getElementById("reveal-toggle");
const countdownSetup = document.getElementById("countdown-setup");
const countdownMinutesInput = document.getElementById("countdown-minutes");
const countdownEl = document.getElementById("countdown");
const pdfBtn = document.getElementById("pdf-btn");
const pdfSolutionsBtn = document.getElementById("pdf-solutions-btn");
const newSheetBtn = document.getElementById("new-sheet-btn");
const progressEl = document.getElementById("progress");
const printHeader = document.getElementById("print-header");
const pageCorner = document.getElementById("page-corner");
const practiceStartSlot = document.getElementById("practice-start-slot");
const practiceCheckSlot = document.getElementById("practice-check-slot");
const practiceFooterSlot = document.getElementById("practice-footer-slot");
const mobilePracticeQuery = window.matchMedia("(max-width: 1024px), (pointer: coarse)");

/* Werbung: auf true setzen und body-Klasse "ads-off" in index.html entfernen */
const SHOW_ADS = false;
const TASK_BLOCK_SIZE = 10;
const BLOCK_MODE_HINT =
  "Pro Rechenart stellst du ein, wie viele 10er-Blöcke auf das Blatt kommen.";

function layoutPracticeControls() {
  if (!pageCorner || !practiceStartSlot || !practiceCheckSlot || !practiceFooterSlot) {
    return;
  }
  if (mobilePracticeQuery.matches) {
    practiceStartSlot.append(countdownEl, startBtn);
    practiceCheckSlot.append(checkBtn);
    practiceFooterSlot.append(document.getElementById("reset-best-btn"));
    return;
  }
  pageCorner.append(
    countdownEl,
    startBtn,
    checkBtn,
    document.getElementById("reset-best-btn")
  );
}

layoutPracticeControls();
if (typeof mobilePracticeQuery.addEventListener === "function") {
  mobilePracticeQuery.addEventListener("change", layoutPracticeControls);
} else {
  mobilePracticeQuery.addListener(layoutPracticeControls);
}

const difficulty = {
  1: {
    1: {
      addMax: 10,
      addMin: 0,
      hint: "Plus und Minus bis 10.",
    },
    2: {
      addMax: 20,
      addMin: 1,
      hint: "Plus und Minus bis 20. Einfaches Geld und volle Stunden.",
    },
  },
  2: {
    1: {
      addMax: 50,
      addMin: 2,
      mul: { a: [1, 2, 5, 10], b: { min: 1, max: 10 } },
      div: { divisors: [1, 2, 5, 10], quotient: { min: 1, max: 10 } },
      hint: "Plus und Minus bis 50. Mal und Geteilt nur mit 1, 2, 5 und 10.",
    },
    2: {
      addMax: 100,
      addMin: 3,
      mul: { a: { min: 1, max: 10 }, b: { min: 1, max: 10 } },
      div: { divisors: { min: 1, max: 10 }, quotient: { min: 1, max: 10 } },
      hint: "Plus und Minus bis 100. Kleines Einmaleins 1 bis 10.",
    },
  },
  3: {
    1: {
      addMax: 500,
      addMin: 12,
      mul: { a: { min: 10, max: 30 }, b: { min: 2, max: 5 } },
      div: { divisors: { min: 2, max: 5 }, quotient: { min: 10, max: 30 } },
      hint: "Plus und Minus bis 500. Mal und Geteilt noch etwas leichter.",
    },
    2: {
      addMax: 1000,
      addMin: 15,
      mul: { a: { min: 10, max: 99 }, b: { min: 2, max: 9 } },
      div: { divisors: { min: 2, max: 9 }, quotient: { min: 10, max: 99 } },
      hint: "Plus und Minus bis 1000. Zweistellig mal einstellig.",
    },
  },
  4: {
    1: {
      addMax: 10000,
      addMin: 25,
      mul: { a: { min: 10, max: 99 }, b: { min: 2, max: 9 } },
      div: { divisors: { min: 2, max: 9 }, quotient: { min: 12, max: 50 } },
      hint: "Plus und Minus bis 10.000. Zweistellig mal einstellig.",
    },
    2: {
      addMax: 100000,
      addMin: 50,
      mul: { a: { min: 10, max: 99 }, b: { min: 10, max: 20 } },
      div: { divisors: { min: 2, max: 12 }, quotient: { min: 12, max: 80 } },
      hint: "Plus und Minus bis 100.000 und etwas schwerere Malaufgaben.",
    },
  },
  5: {
    1: {
      addMax: 1000000,
      addMin: 100,
      mul: { a: { min: 10, max: 99 }, b: { min: 10, max: 20 } },
      div: { divisors: { min: 2, max: 12 }, quotient: { min: 12, max: 80 } },
      hint: "Plus und Minus bis 1.000.000. Zweistellig mal zweistellig.",
      neg: {
        addMax: 40,
        addMin: 2,
        mul: { a: { min: 2, max: 12 }, b: { min: 2, max: 12 } },
        div: { divisors: { min: 2, max: 10 }, quotient: { min: 2, max: 12 } },
      },
    },
    2: {
      addMax: 1000000,
      addMin: 120,
      mul: { a: { min: 12, max: 99 }, b: { min: 11, max: 25 } },
      div: { divisors: { min: 2, max: 12 }, quotient: { min: 12, max: 90 } },
      hint: "Plus und Minus bis 1.000.000. Etwas umfangreichere Mal- und Geteiltaufgaben.",
      neg: {
        addMax: 50,
        addMin: 2,
        mul: { a: { min: 2, max: 12 }, b: { min: 2, max: 12 } },
        div: { divisors: { min: 2, max: 12 }, quotient: { min: 2, max: 12 } },
      },
    },
  },
  6: {
    1: {
      addMax: 1000000,
      addMin: 150,
      mul: { a: { min: 15, max: 99 }, b: { min: 12, max: 30 } },
      div: { divisors: { min: 3, max: 15 }, quotient: { min: 12, max: 80 } },
      hint: "Große Zahlen und umfangreichere Mal- und Geteiltaufgaben.",
      neg: {
        addMax: 60,
        addMin: 3,
        mul: { a: { min: 2, max: 15 }, b: { min: 2, max: 12 } },
        div: { divisors: { min: 2, max: 12 }, quotient: { min: 2, max: 15 } },
      },
    },
    2: {
      addMax: 1000000,
      addMin: 200,
      mul: { a: { min: 20, max: 99 }, b: { min: 12, max: 35 } },
      div: { divisors: { min: 3, max: 16 }, quotient: { min: 12, max: 90 } },
      hint: "Anspruchsvollere Aufgaben bis 1.000.000, auch mit größeren Faktoren.",
      neg: {
        addMax: 80,
        addMin: 3,
        mul: { a: { min: 3, max: 16 }, b: { min: 3, max: 12 } },
        div: { divisors: { min: 3, max: 12 }, quotient: { min: 3, max: 16 } },
      },
    },
  },
};

const symbols = {
  addition: "+",
  subtraction: "−",
  multiplication: "×",
  division: ":",
};

let selectedGrade = null;
let selectedTerm = null;
let pendingTopicIds = null;
let pendingBlockMap = null;
let classMode = false;
let activeSheetSeed = null;
let classLinkRenewed = false;
let pendingCheckQr = "";
let timesRow = 0;
let tasks = [];
let lastPdfUrl = "";
let activeTopicIds = [];
let activeBlockMode = false;
let celebrated = false;
let fireworksFrame = 0;
let timerStartedAt = 0;
let timerElapsedMs = 0;
let timerInterval = 0;
let timerFrozen = false;
let timerStarted = false;
let countdownActive = false;
let countdownLimitMs = 0;
let countdownExpired = false;
let countdownMinutesDirty = false;

const successDialog = document.getElementById("success-dialog");
const successClose = document.getElementById("success-close");
const fireworksCanvas = document.getElementById("fireworks");
const fireworkColors = ["#ff5a36", "#ffd166", "#06d6a0", "#4cc9f0", "#f72585", "#fff4d6"];
const successMessages = [
  { title: "Prima!", text: "Du hast es geschafft. Alle Aufgaben sind richtig." },
  { title: "Super gemacht!", text: "Das hast du ganz allein gerechnet." },
  { title: "Klasse!", text: "Alle Ergebnisse stimmen. Toll!" },
  { title: "Bravo!", text: "Du bist ein echter Rechenkünstler." },
  { title: "Spitze!", text: "Kein Fehler – das war stark." },
  { title: "Toll!", text: "Du hast alle Aufgaben richtig gelöst." },
  { title: "Fantastisch!", text: "Weiter so, das Rechnen klappt super." },
  { title: "Geschafft!", text: "Heute bist du besonders gut drauf." },
  { title: "Stark!", text: "Alle Rechnungen sind richtig. Respekt!" },
  { title: "Ausgezeichnet!", text: "Das hat richtig gut geklappt." },
];
let lastSuccessIndex = -1;

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function hashSeed(value) {
  let hash = 2166136261;
  const text = String(value);
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed) {
  let state = seed >>> 0;
  return function random() {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function runWithSeed(seed, fn) {
  if (!seed) {
    return fn();
  }
  const previous = Math.random;
  Math.random = mulberry32(hashSeed(seed));
  try {
    return fn();
  } finally {
    Math.random = previous;
  }
}

function newSheetSeed() {
  const bytes = new Uint32Array(1);
  crypto.getRandomValues(bytes);
  return bytes[0].toString(36);
}

function pickValue(spec) {
  if (Array.isArray(spec)) {
    return spec[randomInt(0, spec.length - 1)];
  }
  return randomInt(spec.min, spec.max);
}

function isTopicAllowed(topic, grade, term) {
  if (grade < topic.fromGrade) {
    return false;
  }
  if (grade === topic.fromGrade && term < topic.fromTerm) {
    return false;
  }
  if (topic.untilGrade != null && grade > topic.untilGrade) {
    return false;
  }
  if (
    topic.untilGrade != null &&
    grade === topic.untilGrade &&
    topic.untilTerm != null &&
    term > topic.untilTerm
  ) {
    return false;
  }
  return true;
}

function isTopicListed(topic, grade) {
  if (topic.untilGrade != null && grade > topic.untilGrade) {
    return false;
  }
  return topic.fromGrade <= grade + 1;
}

function getTopic(id) {
  return topics.find((item) => item.id === id);
}

function selectedTopics() {
  return [...operationList.querySelectorAll("input[data-topic]:checked:not(:disabled)")].map(
    (input) => input.value
  );
}

function isBlockMode() {
  return true;
}

function topicBlocksOf(input) {
  const n = Number(input.dataset.blocks);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function selectedTopicQuotas() {
  return [...operationList.querySelectorAll("input[data-topic]:checked:not(:disabled)")].map((input) => ({
    id: input.value,
    blocks: Math.max(1, topicBlocksOf(input) || 1),
  }));
}

function totalSelectedBlocks() {
  return selectedTopicQuotas().reduce((sum, item) => sum + item.blocks, 0);
}

function selectedTaskCount() {
  return totalSelectedBlocks() * TASK_BLOCK_SIZE;
}

function shuffleArray(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = randomInt(0, index);
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

function buildBlockTopicPlan(blockCount, selectedOps) {
  const topicCount = selectedOps.length;
  let remainder = blockCount % topicCount;
  const blockPlan = [];
  for (const id of selectedOps) {
    let quota = Math.floor(blockCount / topicCount) + (remainder > 0 ? 1 : 0);
    if (remainder > 0) {
      remainder -= 1;
    }
    for (let i = 0; i < quota; i += 1) {
      blockPlan.push(id);
    }
  }
  return shuffleArray(blockPlan);
}

function buildTopicPlan(count, selectedOps, blockSize = 10) {
  const plan = [];
  for (let start = 0; start < count; start += blockSize) {
    plan.push(...buildBlockTopicPlan(Math.min(blockSize, count - start), selectedOps));
  }
  return plan;
}

function taskKey(task) {
  if (task.operation && Array.isArray(task.operands) && task.operands.length >= 2) {
    return `${task.type}|${task.operation}|${task.operands.join("|")}`;
  }
  if (task.a != null && task.b != null && task.operation) {
    return `${task.type}|${task.operation}|${task.a}|${task.b}`;
  }
  if (task.key) {
    return `${task.type}|${task.key}`;
  }
  const answerPart =
    task.answer != null && typeof task.answer === "object"
      ? JSON.stringify(task.answer)
      : String(task.answer);
  return `${task.type}|${task.prompt}|${answerPart}`;
}

function negativesAllowed() {
  return selectedGrade >= 5 && negToggle.checked;
}

const TOPIC_SECONDS = {
  addition: 22,
  subtraction: 24,
  multiplication: 26,
  division: 28,
  order_ops: 32,
  brackets: 36,
  laws: 22,
  placeholder: 30,
  equations: 48,
  fractions_share: 28,
  fractions_read: 16,
  fractions: 52,
  decimals: 40,
  percent: 36,
  proportion: 50,
  mean: 40,
  word: 52,
  word_times: 52,
  division_rest: 36,
  decompose: 16,
  number_wall: 42,
  compare: 12,
  neighbor: 12,
  double_half: 18,
  even_odd: 10,
  round: 22,
  estimate: 28,
  divisible: 14,
  roman: 30,
  primes: 16,
  squares: 16,
  table_read: 24,
  money: 26,
  clock: 18,
  length: 22,
  length_convert: 30,
  weight: 22,
  capacity: 28,
  time_units: 22,
  perimeter_area: 36,
  scale: 42,
  cuboid: 44,
  unit_convert: 32,
  shapes: 12,
  solids: 16,
  position: 12,
  pattern: 18,
  number_line: 16,
  mirror: 14,
  coordinates: 22,
  angles: 20,
};

function secondsForTopic(id, grade, term) {
  let seconds = TOPIC_SECONDS[id] ?? 25;
  const growsWithGrade = new Set([
    "addition",
    "subtraction",
    "multiplication",
    "division",
    "division_rest",
    "number_wall",
    "round",
    "estimate",
    "word",
    "word_times",
    "money",
    "length_convert",
    "unit_convert",
    "order_ops",
    "brackets",
  ]);
  if (growsWithGrade.has(id)) {
    seconds += (grade - 1) * 5;
    if (term === 2) {
      seconds += 4;
    }
  } else if (grade >= 5) {
    seconds += 4;
  }
  // Ab Klasse 3 (bis 1.000) und Klasse 4 (bis 1.000.000) brauchen Grundrechenarten deutlich mehr Zwischenschritte
  if (grade >= 3 && ["addition", "subtraction", "multiplication", "division"].includes(id)) {
    seconds += grade >= 4 ? 10 : 6;
  }
  if (term === 2 && ["equations", "fractions", "decimals", "percent", "proportion", "cuboid", "perimeter_area"].includes(id)) {
    seconds += 8;
  }
  return seconds;
}

function suggestedCountdownMinutes() {
  const count = selectedTaskCount();
  const topicIds = selectedTopics();
  if (!count || !topicIds.length || !selectedGrade || !selectedTerm) {
    return 5;
  }
  const average =
    topicIds.reduce((sum, id) => sum + secondsForTopic(id, selectedGrade, selectedTerm), 0) / topicIds.length;
  let total = average * count * 1.25;
  if (notesToggle.checked) {
    total *= 1.4;
  }
  if (negativesAllowed()) {
    total *= 1.12;
  }
  return Math.min(90, Math.max(2, Math.round(total / 60)));
}

function syncCountdownPreset() {
  if (!countdownToggle.checked || countdownMinutesDirty) {
    return;
  }
  countdownMinutesInput.value = String(suggestedCountdownMinutes());
}

function withSigns(a, b, allowNegatives) {
  if (!allowNegatives) {
    return { a, b };
  }

  const pattern = randomInt(0, 2);
  if (pattern === 0) {
    return { a: -Math.abs(a), b: Math.abs(b) };
  }
  if (pattern === 1) {
    return { a: Math.abs(a), b: -Math.abs(b) };
  }
  return { a: -Math.abs(a), b: -Math.abs(b) };
}

const { topics, GROUP: topicGroups } = buildTopics({
  randomInt,
  pickValue,
  difficulty,
  withSigns,
  symbols,
});

function formatDeNumber(value) {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return String(value).replace("-", "−");
  }
  if (!Number.isInteger(value)) {
    return String(value).replace(".", ",").replace("-", "−");
  }
  const sign = value < 0 ? "−" : "";
  const grouped = String(Math.abs(value)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f");
  return sign + grouped;
}

function formatOperand(value, wrapNegative) {
  const text = formatDeNumber(value);
  if (wrapNegative && value < 0) {
    return `(${text})`;
  }
  return text;
}

function parseNumberInput(value) {
  const trimmed = value.trim().replace(/[−–]/g, "-").replace(/\s/g, "");
  if (trimmed === "" || trimmed === "-") {
    return null;
  }
  const normalized = trimmed
    .replace(/\u00a0|\u202f|\u2009/g, "")
    .replace(/'/g, "")
    .replace(/\.(?=\d{3}(?:\D|$))/g, "")
    .replace(",", ".");
  const number = Number(normalized);
  return Number.isFinite(number) ? number : NaN;
}

function parseFractionInput(value) {
  const trimmed = value.trim().replace(/\s/g, "").replace("⁄", "/");
  const mixed = trimmed.match(/^(-?\d+)\/(\d+)$/);
  if (!mixed) {
    return null;
  }
  const n = Number(mixed[1]);
  const d = Number(mixed[2]);
  if (!d) {
    return null;
  }
  return { n, d };
}

function parseAnswer(value) {
  return parseNumberInput(value);
}

const TIMES_TOPICS = new Set(["multiplication", "division", "word_times"]);

function smallTimesTable() {
  return selectedGrade === 3 && Boolean(largeMulToggle) && !largeMulToggle.checked;
}

function generateTask(grade, term, topicId, allowNegatives) {
  const topic = getTopic(topicId);
  const task = topic.generate(grade, term, {
    allowNegatives: Boolean(allowNegatives && topic.usesNegatives),
    smallTimes: smallTimesTable() && TIMES_TOPICS.has(topicId),
    timesRow: topicId === "multiplication" && timesRow >= 1 && timesRow <= 10 ? timesRow : 0,
  });
  return { ...task, type: topicId };
}

function createTasksFromPlan(grade, term, plan, allowNegatives) {
  const created = [];
  const seen = new Set();

  for (const topicId of plan) {
    let added = false;
    for (let attempt = 0; attempt < 80; attempt += 1) {
      const task = generateTask(grade, term, topicId, allowNegatives);
      const key = taskKey(task);
      if (seen.has(key)) {
        continue;
      }
      seen.add(key);
      created.push(task);
      added = true;
      break;
    }
    if (!added) {
      created.push(generateTask(grade, term, topicId, allowNegatives));
    }
  }

  return created;
}

function generateTasks(grade, term, count, selectedOps, allowNegatives) {
  return createTasksFromPlan(grade, term, buildTopicPlan(count, selectedOps), allowNegatives);
}

function generateTasksFromQuotas(grade, term, quotas, allowNegatives) {
  const plan = [];
  for (const { id, blocks } of quotas) {
    const n = Math.max(0, blocks) * TASK_BLOCK_SIZE;
    for (let i = 0; i < n; i += 1) {
      plan.push(id);
    }
  }
  return createTasksFromPlan(grade, term, plan, allowNegatives);
}

function updateNegSwitch(grade) {
  if (grade >= 5) {
    show(negSwitch);
    return;
  }
  hide(negSwitch);
  negToggle.checked = false;
}

function updateNotesSwitch(grade) {
  if (grade >= 3) {
    show(notesSwitch);
    return;
  }
  hide(notesSwitch);
  setNotesEnabled(false);
}

function syncGroupToggle(groupEl) {
  const boxes = [...groupEl.querySelectorAll("input[data-topic]:not(:disabled)")];
  const toggle = groupEl.querySelector(".group-toggle");
  if (!toggle || !boxes.length) {
    return;
  }
  const checkedCount = boxes.filter((box) => box.checked).length;
  toggle.checked = checkedCount === boxes.length;
  toggle.indeterminate = checkedCount > 0 && checkedCount < boxes.length;
}

function fillOperations(grade, term) {
  const previous = pendingTopicIds ?? new Set(selectedTopics());
  pendingTopicIds = null;
  const hint = document.getElementById("operation-hint");
  operationList.innerHTML = "";

  const groupOrder = ["rechnen", "zahlen", "groessen", "geometrie"];
  groupOrder.forEach((groupId) => {
    const listed = topics.filter((item) => item.group === groupId && isTopicListed(item, grade));
    const hasAllowedInTerm = listed.some((item) => isTopicAllowed(item, grade, term));
    const hasAllowedInGrade = listed.some(
      (item) => isTopicAllowed(item, grade, 1) || isTopicAllowed(item, grade, 2)
    );
    if (!hasAllowedInGrade) {
      return;
    }

    const group = document.createElement("section");
    group.className = "topic-group";
    group.dataset.group = groupId;

    const head = document.createElement("div");
    head.className = "topic-group-head";
    const title = document.createElement("h3");
    title.textContent = topicGroups[groupId];
    head.append(title);
    if (hasAllowedInTerm) {
      const allLabel = document.createElement("label");
      allLabel.className = "group-all";
      allLabel.innerHTML = `<input type="checkbox" class="group-toggle" /> Alle in dieser Gruppe`;
      head.append(allLabel);
    }

    const grid = document.createElement("div");
    grid.className = "topic-grid";

    listed.forEach((item) => {
      const allowed = isTopicAllowed(item, grade, term);
      const label = document.createElement("label");
      label.className = allowed ? "topic-choice" : "topic-choice is-disabled";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.dataset.topic = item.id;
      checkbox.value = item.id;
      checkbox.disabled = !allowed;
      checkbox.checked = allowed && previous.has(item.id);
      const name = document.createElement("span");
      name.className = "topic-choice-name";
      const choiceLabel = item.id === "decompose" ? decomposeLabel(grade) : item.label;
      const disabledReason =
        item.fromGrade === grade && item.fromTerm > term
          ? `ab ${item.fromTerm}. Halbjahr`
          : `ab Klasse ${item.fromGrade}`;
      name.textContent = allowed ? choiceLabel : `${choiceLabel} (${disabledReason})`;
      const example = document.createElement("span");
      example.className = "topic-example";
      example.textContent = item.example(grade, term);
      const stepper = document.createElement("div");
      stepper.className = "topic-blocks";
      const safeLabel = escapeHtml(choiceLabel);
      stepper.innerHTML = `
        <button type="button" class="topic-blocks-btn" data-block-delta="-1" aria-label="Einen 10er-Block weniger für ${safeLabel}">−</button>
        <span class="topic-blocks-count" aria-live="polite">1 × 10</span>
        <button type="button" class="topic-blocks-btn" data-block-delta="1" aria-label="Einen 10er-Block mehr für ${safeLabel}">+</button>
      `;
      label.append(checkbox, name, example, stepper);
      grid.append(label);
    });

    group.append(head, grid);
    operationList.append(group);
    syncGroupToggle(group);
  });

  hint.textContent = difficulty[grade][term].hint;
  updateNegSwitch(grade);
  updateNotesSwitch(grade);
  updateLargeMulSwitch();
  ensureDefaultBlocks();
  updateBlockModeSummary();
  updateTopicBlockControls();
}

function fillTermHints(grade) {
  document.getElementById("term-hint-1").textContent = difficulty[grade][1].hint;
  document.getElementById("term-hint-2").textContent = difficulty[grade][2].hint;
}

function show(element) {
  element?.classList.remove("is-hidden");
}

function hide(element) {
  element?.classList.add("is-hidden");
}

function ensureDefaultBlocks() {
  operationList.querySelectorAll("input[data-topic]:checked:not(:disabled)").forEach((input) => {
    if (pendingBlockMap && pendingBlockMap.has(input.value)) {
      input.dataset.blocks = String(pendingBlockMap.get(input.value));
      return;
    }
    if (topicBlocksOf(input) < 1) {
      input.dataset.blocks = "1";
    }
  });
  pendingBlockMap = null;
}

function parseBlockCounts(raw, topicIds) {
  if (!raw || !topicIds.length) {
    return null;
  }
  const parts = raw.split(",");
  const map = new Map();
  topicIds.forEach((id, index) => {
    const count = Number(parts[index]);
    map.set(id, Number.isFinite(count) && count > 0 ? Math.min(12, Math.floor(count)) : 1);
  });
  return map;
}

function quotasFromTasks(taskList) {
  const runs = [];
  for (const task of taskList) {
    const last = runs[runs.length - 1];
    if (last && last.id === task.type) {
      last.count += 1;
    } else {
      runs.push({ id: task.type, count: 1 });
    }
  }
  return runs.map((item) => ({
    id: item.id,
    blocks: Math.max(1, Math.round(item.count / 10)),
  }));
}

function sheetParams(seed) {
  const params = new URLSearchParams();
  if (timesRow >= 1 && timesRow <= 10) {
    params.set("reihe", String(timesRow));
    const quotas = tasks.length ? quotasFromTasks(tasks) : selectedTopicQuotas();
    const blocks = quotas.reduce((sum, item) => sum + item.blocks, 0) || 1;
    params.set("bloecke", String(blocks));
  } else {
    const quotas = tasks.length ? quotasFromTasks(tasks) : selectedTopicQuotas();
    params.set("halbjahr", String(selectedTerm));
    params.set("themen", quotas.map((item) => item.id).join(","));
    params.set("bloecke", quotas.map((item) => item.blocks).join(","));
    if (negativesAllowed()) {
      params.set("negativ", "1");
    }
    if (selectedGrade === 3 && largeMulToggle) {
      params.set("gross", largeMulToggle.checked ? "1" : "0");
    }
  }
  params.set("start", seed);
  return params;
}

function sheetUrl(seed, extra) {
  const params = sheetParams(seed);
  if (extra) {
    for (const [key, value] of Object.entries(extra)) {
      params.set(key, value);
    }
  }
  return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
}

function classSheetUrl(seed) {
  return sheetUrl(seed);
}

function checkSheetUrl(seed) {
  return sheetUrl(seed, { pruefen: "1" });
}

function ensureClassLinkPanel() {
  let panel = document.getElementById("class-link-panel");
  if (panel) {
    return panel;
  }
  panel = document.createElement("div");
  panel.id = "class-link-panel";
  panel.className = "class-link-panel";
  panel.innerHTML = `
    <p class="class-link-title">Link für die Tablets</p>
    <p class="hint">Kopieren und einfügen: in Apple Classroom bei „Navigieren“, oder auf eine Pinnwand wie TaskCards oder Padlet.</p>
    <p class="hint">Den Link kannst du auch gezielt an einzelne Schüler schicken, damit sie genau diese Aufgaben üben.</p>
    <div class="class-link-row">
      <input id="class-link-input" type="text" readonly aria-label="Link für die Klasse" />
      <button type="button" class="pdf-btn" id="class-link-copy">Kopieren</button>
    </div>
    <p class="hint" id="class-link-status" aria-live="polite"></p>
  `;
  const checkBar = worksheet.querySelector(".check-bar");
  worksheet.insertBefore(panel, checkBar);
  panel.querySelector("#class-link-copy").addEventListener("click", async () => {
    const input = panel.querySelector("#class-link-input");
    const status = panel.querySelector("#class-link-status");
    try {
      await navigator.clipboard.writeText(input.value);
      status.textContent = "Kopiert.";
    } catch {
      input.focus();
      input.select();
      status.textContent = "Bitte den Link markieren und kopieren.";
    }
  });
  return panel;
}

function showClassLink(seed, renewed) {
  const panel = ensureClassLinkPanel();
  panel.querySelector("#class-link-input").value = classSheetUrl(seed);
  panel.querySelector("#class-link-status").textContent = renewed
    ? "Neues Blatt. Den Link bitte erneut kopieren."
    : "";
  show(panel);
}

function prepareClassMode() {
  document.querySelectorAll('.intro .class-nav-grid a[href^="/klasse-"]').forEach((link) => {
    const match = link.getAttribute("href")?.match(/^\/klasse-([1-6])$/);
    if (match) {
      link.setAttribute("href", `/klasse-${match[1]}/uebungen?unterricht=1`);
    }
  });
  if (!createBtn) {
    return;
  }
  createBtn.textContent = "Blatt für die Klasse";
  if (document.getElementById("class-mode-hint")) {
    return;
  }
  const hint = document.createElement("p");
  hint.id = "class-mode-hint";
  hint.className = "hint";
  hint.textContent = "Danach entsteht ein Link für genau dieses Blatt. Den kopierst du in Apple Classroom bei „Navigieren“ oder setzt ihn auf eine Pinnwand, zum Beispiel TaskCards oder Padlet. Du kannst ihn auch gezielt an einzelne Schüler schicken, damit sie genau diese Aufgaben üben.";
  createBtn.parentElement.append(hint);
}

function applySheetFlags(params) {
  if (params.get("negativ") === "1" && negToggle) {
    negToggle.checked = true;
  }
  if (largeMulToggle && params.has("gross")) {
    largeMulToggle.checked = params.get("gross") === "1";
  }
}

function updateTopicBlockControls() {
  if (!operationList) {
    return;
  }
  operationList.querySelectorAll(".topic-choice").forEach((choice) => {
    const input = choice.querySelector("input[data-topic]");
    const valueEl = choice.querySelector(".topic-blocks-count");
    const minusBtn = choice.querySelector('[data-block-delta="-1"]');
    const plusBtn = choice.querySelector('[data-block-delta="1"]');
    if (!input || !valueEl) {
      return;
    }
    const blocks = Math.max(1, topicBlocksOf(input) || 1);
    valueEl.textContent = `${blocks} × 10`;
    if (minusBtn) {
      minusBtn.disabled = !input.checked || blocks <= 1;
    }
    if (plusBtn) {
      plusBtn.disabled = !input.checked || blocks >= 12;
    }
  });
}

function updateBlockModeSummary() {
  if (!blockModeSummary) {
    return;
  }
  const quotas = selectedTopicQuotas();
  const total = quotas.reduce((sum, item) => sum + item.blocks, 0) * TASK_BLOCK_SIZE;
  if (!quotas.length) {
    blockModeSummary.textContent =
      "Hake unten die Rechenarten an. Jede startet mit einem 10er-Block.";
    return;
  }
  const parts = quotas.map((item) => {
    const label = topicSheetLabel(item.id) || item.id;
    return `${label} ${item.blocks}×10`;
  });
  blockModeSummary.textContent = `${total} Aufgaben: ${parts.join(", ")}`;
}

function setBlockModeUi() {
  if (countHint) {
    countHint.textContent = BLOCK_MODE_HINT;
  }
  if (blockModeSummary) {
    blockModeSummary.classList.remove("is-hidden");
  }
  ensureDefaultBlocks();
  updateBlockModeSummary();
  updateTopicBlockControls();
  show(operationBlock);
  syncCreateButton();
}

function scrollToNext(element, align = "reveal") {
  if (!element || element.classList.contains("is-hidden")) {
    return;
  }

  const run = () => {
    const behavior = prefersReducedMotion() ? "auto" : "smooth";
    if (align === "start") {
      element.scrollIntoView({ behavior, block: "start" });
      return;
    }
    if (align === "center-top") {
      const rect = element.getBoundingClientRect();
      const delta = rect.top - window.innerHeight / 2;
      if (Math.abs(delta) > 1) {
        window.scrollBy({ top: delta, behavior });
      }
      return;
    }

    const padding = 32;
    const rect = element.getBoundingClientRect();
    const hiddenBelow = rect.bottom - (window.innerHeight - padding);
    const hiddenAbove = padding - rect.top;
    let delta = 0;
    if (hiddenBelow > 0) {
      delta = hiddenBelow;
    } else if (hiddenAbove > 0) {
      delta = -hiddenAbove;
    }
    if (delta !== 0) {
      window.scrollBy({ top: delta, behavior });
    }
  };

  requestAnimationFrame(() => requestAnimationFrame(run));
}

function showAds() {
  if (!SHOW_ADS) {
    pageShell.classList.remove("is-practicing");
    return;
  }
  adSlots.forEach(show);
  pageShell.classList.remove("is-practicing");
}

function hideAds() {
  if (!SHOW_ADS) {
    pageShell.classList.add("is-practicing");
    return;
  }
  adSlots.forEach(hide);
  hide(adMidRow);
  pageShell.classList.add("is-practicing");
}

function syncCreateButton() {
  if (!createBtn) {
    return;
  }
  const ready = selectedTopics().length > 0;
  createBtn.disabled = !ready;
  if (SHOW_ADS) {
    if (ready) {
      show(adMidRow);
    } else {
      hide(adMidRow);
    }
  }
  show(createBlock);
}

function showCreateStep() {
  syncCreateButton();
}

function hideCreateStep() {
  hide(adMidRow);
  hide(createBlock);
}

function resetLaterSteps({ preserveTopics = false, preserveBlocks = false } = {}) {
  if (!preserveTopics) {
    operationList.querySelectorAll("input").forEach((input) => {
      input.checked = false;
      input.indeterminate = false;
    });
  }
  if (!preserveBlocks) {
    operationList.querySelectorAll("input[data-topic]").forEach((input) => {
      delete input.dataset.blocks;
    });
  }
  hide(operationBlock);
  hideCreateStep();
  hide(worksheet);
  if (typeof window.clearExamDayCards === "function") {
    window.clearExamDayCards();
  }
  hide(checkBtn);
  hide(pdfBtn);
  hide(pdfSolutionsBtn);
  hide(newSheetBtn);
  hide(progressEl);
  progressEl.textContent = "";
  hide(startBtn);
  startBtn.disabled = false;
  hide(countdownEl);
  clearTimerInterval();
  timerStarted = false;
  worksheet.classList.remove("is-overtime");
  showAds();
  statusEl.textContent = "";
  countdownMinutesDirty = false;
  syncCountdownPreset();
}

function selectGrade(grade, options = {}) {
  const { scroll = true } = options;
  selectedGrade = grade;
  selectedTerm = null;
  gradeButtons.forEach((item) =>
    item.classList.toggle("is-active", Number(item.dataset.grade) === grade)
  );
  termButtons.forEach((item) => item.classList.remove("is-active"));
  fillTermHints(selectedGrade);
  updateNegSwitch(selectedGrade);
  updateNotesSwitch(selectedGrade);
  show(termBlock);
  hide(operationBlock);
  resetLaterSteps();
  if (scroll) {
    scrollToNext(termBlock);
  }
}

function selectTerm(term, options = {}) {
  const { scroll = true, preserveBlocks = false } = options;
  selectedTerm = term;
  if (selectedGrade === 3 && largeMulToggle) {
    largeMulToggle.checked = term === 2;
  }
  termButtons.forEach((item) =>
    item.classList.toggle("is-active", Number(item.dataset.term) === term)
  );
  fillOperations(selectedGrade, selectedTerm);
  resetLaterSteps({ preserveTopics: true, preserveBlocks });
  setBlockModeUi();
  if (scroll) {
    scrollToNext(operationBlock, "center-top");
  }
}

function getLockedGrade() {
  const fromBody = Number(document.body.dataset.lockedGrade);
  if (fromBody >= 1 && fromBody <= 6) {
    return fromBody;
  }
  const match = window.location.pathname.match(/\/klasse-(\d+)\/uebungen\/?$/);
  if (match) {
    return Number(match[1]);
  }
  return 0;
}

function applyCompactSetupLayout() {
  if (gradeBlock) {
    hide(gradeBlock);
  }
  document.body.classList.add("is-grade-locked");
  const termTitle = termBlock.querySelector("h2");
  const operationTitle = operationBlock.querySelector("h2");
  if (termTitle) {
    termTitle.textContent = "1. Halbjahr wählen";
  }
  if (operationTitle) {
    operationTitle.textContent = "2. Was möchtest du üben?";
  }
}

function parseTopicIds(themen) {
  if (!themen) {
    return [];
  }
  return themen
    .split(",")
    .map((item) => item.trim())
    .filter((item) => topics.some((topic) => topic.id === item));
}

function applyTimesRowChrome(row) {
  document.body.classList.add("is-times-row");
  document.title = `${row}er-Reihe – Einmaleins üben`;
  const heading = document.querySelector(".intro h1");
  if (heading) {
    heading.textContent = `${row}er-Reihe`;
  }
  const description = document.querySelector(".intro .description");
  if (description) {
    description.textContent = `Nur die ${row}er-Reihe, von ${row} × 1 bis ${row} × 10. Gemischte Malaufgaben nach Klasse stehen auf der Einmaleins-Seite.`;
  }
  const crumbs = document.querySelector(".intro .breadcrumbs ol");
  if (crumbs) {
    crumbs.innerHTML = `<li><a href="/">Startseite</a></li><li><a href="/einmaleins">Einmaleins</a></li><li><span aria-current="page">${row}er-Reihe</span></li>`;
  }
  if (document.getElementById("times-row-banner")) {
    return;
  }
  const banner = document.createElement("div");
  banner.id = "times-row-banner";
  banner.className = "times-row-banner";
  const links = Array.from({ length: 10 }, (_, index) => {
    const number = index + 1;
    const current = number === row ? ' aria-current="page"' : "";
    return `<a class="times-row-link${number === row ? " is-current" : ""}" href="/klasse-2/uebungen?reihe=${number}"${current}>${number}er</a>`;
  }).join("");
  banner.innerHTML = `
    <p><strong>${row}er-Reihe.</strong> Nur ${row} × 1 bis ${row} × 10.</p>
    <nav class="times-row-switch" aria-label="Andere Reihe">${links}</nav>
    <p class="times-row-alt"><a href="/einmaleins#gemischt">Lieber gemischt nach Klasse, mit PDF</a></p>
  `;
  worksheet.insertBefore(banner, worksheet.firstChild);
}

function initPageEntry() {
  const lockedGrade = getLockedGrade();
  const params = new URLSearchParams(window.location.search);
  const gradeFromUrl = Number(params.get("klasse"));
  const termParam = Number(params.get("halbjahr"));
  const topicIds = parseTopicIds(params.get("themen"));
  const reihe = Number(params.get("reihe"));
  const hasTerm = termParam === 1 || termParam === 2;
  const sheetSeed = params.get("start");
  if (!sheetSeed && params.get("unterricht") !== "1" && /\/klasse-[1-6]\/uebungen\/?$/.test(location.pathname)) {
    let teacherStored = false;
    try {
      teacherStored = localStorage.getItem("mathe-lehrer") === "1";
    } catch {
      teacherStored = false;
    }
    if (teacherStored) {
      params.set("unterricht", "1");
      window.location.replace(`${location.pathname}?${params.toString()}${location.hash}`);
      return;
    }
  }
  classMode = params.get("unterricht") === "1" && !sheetSeed;

  if (!lockedGrade && gradeFromUrl >= 1 && gradeFromUrl <= 6) {
    params.delete("klasse");
    const query = params.toString();
    window.location.replace(`/klasse-${gradeFromUrl}/uebungen${query ? `?${query}` : ""}`);
    return;
  }

  if (!lockedGrade) {
    return;
  }

  applyCompactSetupLayout();
  selectGrade(lockedGrade, { scroll: false });
  if (classMode) {
    prepareClassMode();
  }

  if (reihe >= 1 && reihe <= 10) {
    timesRow = reihe;
    pendingTopicIds = new Set(["multiplication"]);
    pendingBlockMap = parseBlockCounts(params.get("bloecke") || "1", ["multiplication"]);
    if (sheetSeed) {
      activeSheetSeed = sheetSeed;
    }
    selectTerm(1, { scroll: false, preserveBlocks: Boolean(params.get("bloecke")) });
    applyTimesRowChrome(reihe);
    if (buildWorksheet()) {
      if (params.get("pruefen") === "1") {
        showCheckSheet();
      } else {
        scrollToNext(worksheet, "start");
      }
    }
    return;
  }

  if (sheetSeed && hasTerm && topicIds.length) {
    activeSheetSeed = sheetSeed;
    pendingTopicIds = new Set(topicIds);
    pendingBlockMap = parseBlockCounts(params.get("bloecke"), topicIds);
    selectTerm(termParam, { scroll: false, preserveBlocks: Boolean(params.get("bloecke")) });
    applySheetFlags(params);
    if (buildWorksheet()) {
      hide(document.querySelector(".setup"));
      if (params.get("pruefen") === "1") {
        showCheckSheet();
      } else {
        scrollToNext(worksheet, "start");
      }
    }
    return;
  }

  if (hasTerm || topicIds.length) {
    if (topicIds.length) {
      pendingTopicIds = new Set(topicIds);
    }
    let initialTerm = hasTerm ? termParam : 2;
    if (
      topicIds.length &&
      !topicIds.some((id) => {
        const topic = getTopic(id);
        return topic && isTopicAllowed(topic, lockedGrade, initialTerm);
      }) &&
      topicIds.some((id) => {
        const topic = getTopic(id);
        return topic && isTopicAllowed(topic, lockedGrade, 2);
      })
    ) {
      initialTerm = 2;
    }
    selectTerm(initialTerm, { scroll: false });
    if (topicIds.length) {
      scrollToNext(operationBlock, "center-top");
    } else if (hasTerm) {
      scrollToNext(operationBlock, "center-top");
    }
    return;
  }

  scrollToNext(termBlock);
}

gradeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectGrade(Number(button.dataset.grade));
  });
});

termButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectTerm(Number(button.dataset.term));
  });
});

function mountLargeMulSwitch() {
  const toolbar = document.querySelector(".topic-toolbar");
  if (!toolbar) {
    return;
  }
  const wrap = document.createElement("div");
  wrap.id = "large-mul-control";
  wrap.className = "large-mul-control is-hidden";
  wrap.innerHTML = `
    <label class="neg-switch" id="large-mul-switch">
      <input type="checkbox" id="large-mul-toggle" />
      <span class="neg-slider" aria-hidden="true"></span>
      <span>Auch größere Malaufgaben</span>
    </label>
    <p class="hint" id="large-mul-hint"></p>
  `;
  toolbar.append(wrap);
  largeMulControl = wrap;
  largeMulToggle = wrap.querySelector("#large-mul-toggle");
  largeMulHint = wrap.querySelector("#large-mul-hint");
  largeMulToggle.addEventListener("change", () => {
    updateLargeMulHint();
    applyTimesExamples();
  });
}

function updateLargeMulHint() {
  if (!largeMulHint || !largeMulToggle) {
    return;
  }
  largeMulHint.textContent = largeMulToggle.checked
    ? "An: auch Mal- und Geteiltaufgaben über 10."
    : "Aus: nur kleines Einmaleins, beide Zahlen bis 10.";
}

function applyTimesExamples() {
  if (!operationList || selectedTerm == null) {
    return;
  }
  const small = smallTimesTable();
  ["multiplication", "division", "word_times"].forEach((id) => {
    const input = operationList.querySelector(`input[data-topic="${id}"]`);
    const example = input?.closest("label")?.querySelector(".topic-example");
    const topic = getTopic(id);
    if (!example || !topic) {
      return;
    }
    if (small && id === "word_times") {
      example.textContent = "z. B. 4 Stück je 3 Cent, oder 20 auf 4 Kinder";
      return;
    }
    example.textContent = small
      ? id === "multiplication"
        ? "z. B. 4 × 7"
        : "z. B. 8 : 4"
      : id === "division" && selectedGrade === 3
        ? selectedTerm === 2
          ? "z. B. 84 : 7"
          : "z. B. 48 : 3"
        : topic.example(selectedGrade, selectedTerm);
  });
}

function updateLargeMulSwitch() {
  if (!largeMulControl) {
    return;
  }
  const visible = selectedGrade === 3 && selectedTopics().some((id) => TIMES_TOPICS.has(id));
  largeMulControl.classList.toggle("is-hidden", !visible);
  if (visible) {
    updateLargeMulHint();
  }
  applyTimesExamples();
}

mountLargeMulSwitch();
initPageEntry();

operationList.addEventListener("mousedown", (event) => {
  if (event.target.closest("[data-block-delta]")) {
    event.preventDefault();
  }
});

operationList.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-block-delta]");
  if (!btn) {
    return;
  }
  event.preventDefault();
  event.stopPropagation();
  const choice = btn.closest(".topic-choice");
  const input = choice?.querySelector("input[data-topic]");
  if (!input || !input.checked || input.disabled) {
    return;
  }
  const delta = Number(btn.dataset.blockDelta);
  const current = Math.max(1, topicBlocksOf(input) || 1);
  const next = Math.min(12, Math.max(1, current + delta));
  input.dataset.blocks = String(next);
  updateBlockModeSummary();
  updateTopicBlockControls();
  countdownMinutesDirty = false;
  syncCountdownPreset();
});

operationList.addEventListener("change", (event) => {
  const target = event.target;
  if (target instanceof HTMLInputElement && target.classList.contains("group-toggle")) {
    const group = target.closest(".topic-group");
    group.querySelectorAll("input[data-topic]:not(:disabled)").forEach((box) => {
      box.checked = target.checked;
      if (!target.checked) {
        delete box.dataset.blocks;
      }
    });
  }
  if (target instanceof HTMLInputElement && target.matches("input[data-topic]")) {
    if (target.checked) {
      if (topicBlocksOf(target) < 1) {
        target.dataset.blocks = "1";
      }
    } else {
      delete target.dataset.blocks;
    }
  }
  ensureDefaultBlocks();
  updateBlockModeSummary();
  updateTopicBlockControls();
  operationList.querySelectorAll(".topic-group").forEach((groupEl) => syncGroupToggle(groupEl));
  const group = target instanceof Element ? target.closest(".topic-group") : null;
  if (group) {
    syncGroupToggle(group);
  }
  countdownMinutesDirty = false;
  syncCountdownPreset();
  syncCreateButton();
  updateLargeMulSwitch();
});

function snapshotTasks() {
  return [...document.querySelectorAll(".task")].map((row) => {
    const digits = [...row.querySelectorAll(".sum-digit-input")];
    const carries = [...row.querySelectorAll(".sum-carry-input")];
    const radios = [...row.querySelectorAll("input[type=radio]")];
    const quotientInput = row.querySelector('.answer-input[data-part="q"]');
    const remainderInput = row.querySelector('.answer-input[data-part="r"]');
    const input = row.querySelector(".answer-input");
    const notes = row.closest(".task-item")?.querySelector("textarea");
    let value = "";
    if (digits.length) {
      value = digits.map((digit) => digit.value);
    } else if (radios.length) {
      value = radios.find((radio) => radio.checked)?.value ?? "";
    } else if (quotientInput && remainderInput) {
      value = [quotientInput.value, remainderInput.value];
    } else if (input) {
      value = input.value;
    }
    return {
      stacked: digits.length > 0,
      carries: carries.map((carry) => carry.value),
      choice: radios.length > 0,
      value,
      notes: notes ? notes.value : "",
      disabled: digits.length
        ? digits.every((digit) => digit.disabled)
        : radios.length
          ? radios.every((radio) => radio.disabled)
          : Boolean(input?.disabled),
      correct: row.classList.contains("is-correct"),
      wrong: row.classList.contains("is-wrong"),
      late: row.classList.contains("is-late"),
    };
  });
}

function applySnapshot(snapshot) {
  document.querySelectorAll(".task").forEach((row, index) => {
    const saved = snapshot[index];
    if (!saved) {
      return;
    }
    const digits = [...row.querySelectorAll(".sum-digit-input")];
    const carries = [...row.querySelectorAll(".sum-carry-input")];
    const radios = [...row.querySelectorAll("input[type=radio]")];
    const quotientInput = row.querySelector('.answer-input[data-part="q"]');
    const remainderInput = row.querySelector('.answer-input[data-part="r"]');
    const input = row.querySelector(".answer-input");
    const notes = row.closest(".task-item")?.querySelector("textarea");

    if (digits.length) {
      let values = Array.isArray(saved.value) ? [...saved.value] : String(saved.value ?? "").replace(/[^0-9]/g, "").split("");
      while (values.length < digits.length) {
        values.unshift("");
      }
      values = values.slice(-digits.length);
      digits.forEach((digit, digitIndex) => {
        digit.value = values[digitIndex] ?? "";
        digit.disabled = saved.disabled;
      });
      if (carries.length) {
        const carryValues = Array.isArray(saved.carries) ? saved.carries : [];
        carries.forEach((carry, carryIndex) => {
          carry.value = carryValues[carryIndex] ?? "";
          carry.disabled = saved.disabled;
        });
      }
    } else if (radios.length) {
      radios.forEach((radio) => {
        radio.checked = radio.value === saved.value;
        radio.disabled = saved.disabled;
      });
    } else if (quotientInput && remainderInput) {
      const values = Array.isArray(saved.value) ? saved.value : ["", ""];
      quotientInput.value = values[0] ?? "";
      remainderInput.value = values[1] ?? "";
      quotientInput.disabled = saved.disabled;
      remainderInput.disabled = saved.disabled;
    } else if (input) {
      input.value = Array.isArray(saved.value)
        ? saved.value.join("").replace(/^0+(?=\d)/, "")
        : saved.value;
      input.disabled = saved.disabled;
    }

    if (notes) {
      notes.value = saved.notes;
    }
    row.classList.toggle("is-correct", saved.correct);
    row.classList.toggle("is-wrong", saved.wrong);
    row.classList.toggle("is-late", saved.late);
  });
  refreshAnswerReveal();
}

function taskOperands(task) {
  if (Array.isArray(task.operands) && task.operands.length >= 2) {
    return task.operands;
  }
  if (task.a != null && task.b != null) {
    return [task.a, task.b];
  }
  return [];
}

function stackColumns(task) {
  const lengthOf = (number) => String(Math.abs(number)).length;
  const operands = taskOperands(task);
  let columns = Math.max(...operands.map(lengthOf), lengthOf(task.answer), 1);
  if (operands.some((number) => number < 0)) {
    columns += 1;
  }
  return columns;
}

function operandDigitHtml(number, columns) {
  const digits = String(Math.abs(number)).split("");
  const start = columns - digits.length;
  let html = "";
  for (let index = 0; index < columns; index += 1) {
    if (number < 0 && index === start - 1) {
      html += `<span class="sum-digit">−</span>`;
    } else if (index < start) {
      html += `<span class="sum-digit"></span>`;
    } else {
      html += `<span class="sum-digit">${digits[index - start]}</span>`;
    }
  }
  return html;
}

function carryDigitHtml(taskIndex, columns, labelNum = taskIndex + 1) {
  let html = "";
  for (let index = 0; index < columns; index += 1) {
    html += `
      <input
        class="sum-carry-input"
        type="text"
        inputmode="numeric"
        maxlength="2"
        name="carry-${taskIndex}-${index}"
        autocomplete="off"
        autocorrect="off"
        spellcheck="false"
        tabindex="-1"
        aria-label="Übertrag Stelle ${columns - index} von rechts, Aufgabe ${labelNum}"
      />
    `;
  }
  return html;
}

function answerDigitHtml(taskIndex, columns, labelNum = taskIndex + 1) {
  let html = "";
  for (let index = 0; index < columns; index += 1) {
    const isOnes = index === columns - 1;
    html += `
      <input
        class="sum-digit-input"
        type="text"
        inputmode="numeric"
        maxlength="1"
        name="d-${taskIndex}-${index}"
        autocomplete="off"
        autocorrect="off"
        spellcheck="false"
        tabindex="${isOnes ? 0 : -1}"
        aria-label="Ziffer von rechts ${columns - index}, Aufgabe ${labelNum}"
      />
    `;
  }
  return html;
}

function readTaskAnswer(row) {
  const digits = [...row.querySelectorAll(".sum-digit-input")];
  if (digits.length) {
    const values = digits.map((digit) => digit.value.trim());
    if (values.every((value) => value === "")) {
      return null;
    }
    const start = values.findIndex((value) => value !== "");
    let end = values.length - 1;
    while (end > start && values[end] === "") {
      end -= 1;
    }
    const joined = values
      .slice(start, end + 1)
      .map((value) => (value === "" ? "0" : value))
      .join("");
    const number = Number(joined);
    return Number.isFinite(number) ? number : NaN;
  }
  const radios = [...row.querySelectorAll("input[type=radio]")];
  if (radios.length) {
    const chosen = radios.find((radio) => radio.checked);
    return chosen ? chosen.value : null;
  }
  const quotientInput = row.querySelector('.answer-input[data-part="q"]');
  const remainderInput = row.querySelector('.answer-input[data-part="r"]');
  if (quotientInput && remainderInput) {
    const quotient = quotientInput.value.trim();
    const remainder = remainderInput.value.trim();
    if (quotient === "" && remainder === "") {
      return null;
    }
    return { q: quotient, r: remainder };
  }
  const input = row.querySelector(".answer-input");
  if (!input) {
    return null;
  }
  const raw = input.value.trim();
  return raw === "" ? null : raw;
}

function isAnswerCorrect(task, value) {
  if (value === null) {
    return false;
  }
  if (task.kind === "remainder") {
    const quotient = parseNumberInput(String(value.q ?? ""));
    const remainder = parseNumberInput(String(value.r ?? ""));
    if (quotient === null || remainder === null || Number.isNaN(quotient) || Number.isNaN(remainder)) {
      return false;
    }
    return quotient === task.answer.q && remainder === task.answer.r;
  }
  if (task.kind === "choice" || task.kind === "text") {
    const left = String(value).trim().toLowerCase().replace(/\s/g, "");
    const right = String(task.answer).trim().toLowerCase().replace(/\s/g, "");
    if (task.type === "coordinates") {
      const normalize = (text) =>
        text
          .replace(/[()]/g, "")
          .replace(/[|,;/_]|–|—/g, "-")
          .replace(/,/g, "-");
      return normalize(left) === normalize(right);
    }
    if (task.type === "clock") {
      const clock = left.replace(".", ":");
      if (clock === right || clock === `0${right}`) {
        return true;
      }
      if (right.endsWith(":00")) {
        const hourOnly = right.slice(0, -3);
        const stripped = clock.replace(/uhr$/, "");
        return stripped === hourOnly || stripped === `0${hourOnly}`;
      }
      return false;
    }
    return left === right;
  }
  if (task.kind === "fraction") {
    const parsed = parseFractionInput(String(value));
    if (!parsed) {
      const asNumber = parseNumberInput(String(value));
      return asNumber !== null && Number.isFinite(asNumber) && Math.abs(asNumber - task.answer.n / task.answer.d) < 0.001;
    }
    return parsed.n * task.answer.d === parsed.d * task.answer.n;
  }
  const number = parseNumberInput(String(value));
  if (number === null || Number.isNaN(number)) {
    return false;
  }
  const expected = Number(task.answer);
  if (!Number.isFinite(expected)) {
    return false;
  }
  if (task.kind === "decimal" || !Number.isInteger(expected) || !Number.isInteger(number)) {
    return Math.abs(number - expected) < 0.001;
  }
  return number === expected;
}

function formatAnswerHint(task) {
  if (task.kind === "choice") {
    return String(task.answer);
  }
  if (task.kind === "remainder" && task.answer) {
    return `${task.answer.q} Rest ${task.answer.r}`;
  }
  if (task.kind === "fraction" && task.answer && typeof task.answer === "object") {
    return `${task.answer.n}/${task.answer.d}`;
  }
  if (typeof task.answer === "number") {
    return formatDeNumber(task.answer);
  }
  return String(task.answer).replace("-", "−");
}

function markChoiceReview(row, task) {
  row.querySelectorAll(".choice-chip").forEach((chip) => {
    const input = chip.querySelector("input");
    if (!input) {
      return;
    }
    chip.classList.toggle("is-picked", input.checked);
    chip.classList.toggle("is-solution", input.value === String(task.answer));
  });
}

function clearTaskReview(row) {
  row.classList.remove("is-wrong");
  row.querySelector(".task-answer-hint")?.remove();
  row.querySelectorAll(".choice-chip").forEach((chip) => {
    chip.classList.remove("is-picked", "is-solution");
  });
}

function setTaskHint(row, task, isCorrect) {
  row.querySelector(".task-answer-hint")?.remove();
  if (isCorrect || task.kind === "choice") {
    return;
  }
  const hint = document.createElement("p");
  hint.className = "task-answer-hint";
  hint.textContent = `Richtig: ${formatAnswerHint(task)}`;
  row.append(hint);
}

function showCheckedAnswer(row, task, isCorrect) {
  if (revealToggle?.checked) {
    markChoiceReview(row, task);
    setTaskHint(row, task, isCorrect);
    return;
  }
  row.querySelector(".task-answer-hint")?.remove();
  row.querySelectorAll(".choice-chip").forEach((chip) => {
    const input = chip.querySelector("input");
    if (!input) {
      return;
    }
    chip.classList.toggle("is-picked", input.checked);
    chip.classList.remove("is-solution");
  });
}

function refreshAnswerReveal() {
  document.querySelectorAll(".task").forEach((row) => {
    if (!row.classList.contains("is-correct") && !row.classList.contains("is-wrong")) {
      return;
    }
    const task = tasks[Number(row.dataset.index)];
    if (!task) {
      return;
    }
    showCheckedAnswer(row, task, row.classList.contains("is-correct"));
  });
}

function setTaskInputsDisabled(row, disabled) {
  row.querySelectorAll("input, textarea").forEach((input) => {
    input.disabled = disabled;
  });
}

function setPracticeLocked(locked) {
  worksheet.classList.toggle("is-locked", locked);
  blocks.querySelectorAll("input, textarea").forEach((el) => {
    el.disabled = locked;
  });
}

function stackDigitInputs(row) {
  return [...row.querySelectorAll(".sum-digit-input")];
}

function stackCarryInputs(row) {
  return [...row.querySelectorAll(".sum-carry-input")];
}

function focusTaskEntry(row) {
  const digits = stackDigitInputs(row);
  if (digits.length) {
    digits[digits.length - 1].focus();
    return;
  }
  const radio = row.querySelector("input[type=radio]");
  if (radio) {
    radio.focus();
    return;
  }
  row.querySelector(".answer-input")?.focus();
}

const workingTypes = new Set([
  "addition",
  "subtraction",
  "multiplication",
  "division",
  "division_rest",
  "order_ops",
  "brackets",
  "laws",
  "placeholder",
  "equations",
  "fractions_share",
  "fractions",
  "decimals",
  "percent",
  "proportion",
  "mean",
  "word",
  "word_times",
  "double_half",
  "round",
  "estimate",
  "table_read",
  "money",
  "length",
  "length_convert",
  "weight",
  "capacity",
  "time_units",
  "perimeter_area",
  "scale",
  "cuboid",
  "unit_convert",
  "pattern",
  "angles",
]);

function usesNotesField(task) {
  if (!notesToggle.checked || task.kind === "choice" || task.visualHtml) {
    return false;
  }
  return workingTypes.has(task.type) || isArithmeticTask(task);
}

function appendNotesField(item, labelNum) {
  const notes = document.createElement("label");
  notes.className = "task-notes";
  notes.innerHTML = `
    <span>Rechenweg</span>
    <textarea rows="2" aria-label="Rechenweg Aufgabe ${labelNum}"></textarea>
  `;
  item.append(notes);
}

function appendPdfWorkLines(item) {
  const lines = document.createElement("div");
  lines.className = "pdf-work-lines";
  lines.setAttribute("aria-hidden", "true");
  lines.innerHTML = "<span></span><span></span><span></span>";
  item.append(lines);
}

function usesPdfWorkGrid(task) {
  return (
    usesNotesField(task) &&
    (task.operation === "multiplication" || task.operation === "division")
  );
}

function appendPdfWorkGrid(item) {
  const grid = document.createElement("div");
  grid.className = "pdf-work-grid";
  grid.setAttribute("aria-hidden", "true");
  const cols = 20;
  const rows = 4;
  grid.style.setProperty("--grid-cols", String(cols));
  grid.style.setProperty("--grid-rows", String(rows));
  grid.innerHTML = "<span></span>".repeat(cols * rows);
  item.append(grid);
}

function appendPdfWorkSpace(item, task) {
  if (usesPdfWorkGrid(task)) {
    appendPdfWorkGrid(item);
    return;
  }
  appendPdfWorkLines(item);
}

function isArithmeticTask(task) {
  return (
    task.operation === "addition" ||
    task.operation === "subtraction" ||
    task.operation === "multiplication" ||
    task.operation === "division"
  );
}

function usesWrittenStack(task) {
  return (
    notesToggle.checked &&
    (task.operation === "addition" || task.operation === "subtraction")
  );
}

function taskNeedsWideInput(task) {
  if (task.wide) {
    return true;
  }
  if (task.kind === "choice" || task.answer == null || typeof task.answer === "object") {
    return false;
  }
  return String(task.answer).replace(/[.\s\-]/g, "").length >= 5;
}

function answerInput(index, task, allowMinusInput, labelNum = index + 1) {
  const wide = taskNeedsWideInput(task) ? " is-wide" : "";
  const mode = task.kind === "text" || task.kind === "fraction" || task.allowMinus || allowMinusInput ? "text" : "numeric";
  return `
    <input
      class="answer-input${wide}"
      type="text"
      inputmode="${mode}"
      autocomplete="off"
      aria-label="Ergebnis Aufgabe ${labelNum}"
    />
  `;
}

function answerControl(index, task, allowMinusInput, labelNum = index + 1) {
  const input = answerInput(index, task, allowMinusInput, labelNum);
  if (!task.answerLabel) {
    return input;
  }
  return `<div class="answer-wrap"><span class="answer-label">${escapeHtml(task.answerLabel)}</span>${input}</div>`;
}

function choiceHtml(task, index, labelNum = index + 1) {
  const options = task.choices
    .map(
      (choice) => `
        <label class="choice-chip">
          <input type="radio" name="c-${index}" value="${escapeAttr(choice.value)}" />
          <span>${choice.html || escapeHtml(choice.label)}</span>
        </label>`
    )
    .join("");
  return `<div class="answer-choices" role="radiogroup" aria-label="Antwort Aufgabe ${labelNum}">${options}</div>`;
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(text) {
  return escapeHtml(text);
}

function setNotesEnabled(on, rerender = true) {
  const snapshot = rerender ? snapshotTasks() : [];
  notesToggle.checked = on;
  worksheet.classList.toggle("has-notes", on);
  if (rerender && tasks.length) {
    renderTasks();
    applySnapshot(snapshot);
    if (!timerStarted) {
      setPracticeLocked(true);
    }
  }
}

notesToggle.addEventListener("change", () => {
  setNotesEnabled(notesToggle.checked);
  countdownMinutesDirty = false;
  syncCountdownPreset();
});

revealToggle?.addEventListener("change", () => {
  refreshAnswerReveal();
});

countdownToggle.addEventListener("change", () => {
  if (countdownToggle.checked) {
    countdownMinutesDirty = false;
    show(countdownSetup);
    syncCountdownPreset();
    return;
  }
  hide(countdownSetup);
  countdownMinutesDirty = false;
});

countdownMinutesInput.addEventListener("input", () => {
  countdownMinutesDirty = true;
});

negToggle.addEventListener("change", () => {
  countdownMinutesDirty = false;
  syncCountdownPreset();
});

createBtn.addEventListener("click", () => {
  activeSheetSeed = newSheetSeed();
  classLinkRenewed = false;
  if (!buildWorksheet()) {
    return;
  }
  scrollToNext(worksheet, "start");
});

function countCorrectTasks() {
  return document.querySelectorAll(".task.is-correct").length;
}

function updateProgress() {
  if (!tasks.length || !timerStarted) {
    hide(progressEl);
    progressEl.textContent = "";
    return;
  }
  const correct = countCorrectTasks();
  show(progressEl);
  progressEl.textContent = `${correct} von ${tasks.length} richtig`;
}

function buildWorksheet() {
  if (typeof window.clearExamDayCards === "function") {
    window.clearExamDayCards();
  }
  const selectedOps = selectedTopics();
  const count = selectedTaskCount();
  if (!count || !selectedTerm || !selectedOps.length) {
    return false;
  }
  if (!activeSheetSeed) {
    activeSheetSeed = newSheetSeed();
  }
  tasks = runWithSeed(activeSheetSeed, () =>
    generateTasksFromQuotas(selectedGrade, selectedTerm, selectedTopicQuotas(), negativesAllowed())
  );
  activeTopicIds = [...selectedOps];
  activeBlockMode = true;
  celebrated = false;
  setNotesEnabled(notesToggle.checked, false);
  renderTasks();
  statusEl.textContent = "Klicke auf Aufgaben beginnen, wenn du so weit bist.";
  armTimers();
  setPracticeLocked(true);
  hideAds();
  show(worksheet);
  show(startBtn);
  startBtn.disabled = false;
  show(checkBtn);
  show(pdfBtn);
  show(pdfSolutionsBtn);
  show(newSheetBtn);
  if (classMode && activeSheetSeed) {
    showClassLink(activeSheetSeed, classLinkRenewed);
    classLinkRenewed = false;
  } else if (activeSheetSeed) {
    hide(newSheetBtn);
    hide(document.getElementById("class-link-panel"));
  }
  hide(progressEl);
  progressEl.textContent = "";
  if (countdownActive) {
    show(countdownEl);
  } else {
    hide(countdownEl);
  }
  return true;
}

newSheetBtn.addEventListener("click", () => {
  stopFireworks();
  if (successDialog.open) {
    successDialog.close();
  }
  activeSheetSeed = newSheetSeed();
  classLinkRenewed = classMode;
  if (!buildWorksheet()) {
    return;
  }
  scrollToNext(worksheet, "start");
});

startBtn.addEventListener("click", () => {
  if (timerStarted) {
    return;
  }
  startTimer();
  setPracticeLocked(false);
  startBtn.disabled = true;
  if (statusEl.textContent === "Klicke auf Aufgaben beginnen, wenn du so weit bist.") {
    statusEl.textContent = "";
  }
  updateProgress();
});

function worksheetTopicLine() {
  if (timesRow >= 1 && timesRow <= 10) {
    return `Nur die ${timesRow}er-Reihe`;
  }
  if (activeBlockMode) {
    const counts = new Map();
    for (const task of tasks) {
      counts.set(task.type, (counts.get(task.type) || 0) + 1);
    }
    const parts = [...counts]
      .map(([id, n]) => {
        const label = topicSheetLabel(id);
        return label ? `${label} ${n}` : null;
      })
      .filter(Boolean);
    return parts.length ? `Themen: ${parts.join(", ")}` : "";
  }
  const topicNames = activeTopicIds.map((id) => topicSheetLabel(id)).filter(Boolean);
  return topicNames.length ? `Themen: ${topicNames.join(", ")}` : "";
}

function worksheetMeta() {
  if (timesRow >= 1 && timesRow <= 10) {
    return {
      title: "Einmaleins",
      line: `${timesRow}er-Reihe · ${tasks.length} Aufgaben`,
      topics: `Nur ${timesRow} × 1 bis ${timesRow} × 10`,
      fileName: `einmaleins-${timesRow}er-reihe.pdf`,
    };
  }
  return {
    title: "Mathematik Übungsaufgaben",
    line: `Klasse ${selectedGrade} · ${selectedTerm}. Halbjahr · ${tasks.length} Aufgaben`,
    topics: worksheetTopicLine(),
    fileName: `mathe-klasse-${selectedGrade}-${selectedTerm}hj-${tasks.length}-aufgaben.pdf`,
  };
}

function fillPrintHeader() {
  if (!printHeader) {
    return;
  }
  const meta = worksheetMeta();
  printHeader.innerHTML = `
    <p class="kicker">Klassen 1 bis 6</p>
    <h1>${escapeHtml(meta.title)}</h1>
    <p>${escapeHtml(meta.line)}</p>
    ${meta.topics ? `<p>${escapeHtml(meta.topics)}</p>` : ""}
    <p class="print-meta">Name: ______________________ &nbsp; Datum: ______________</p>
  `;
}

function isPictureTask(task) {
  return Boolean(task.visualHtml) || task.kind === "choice";
}

function taskLayoutGroup(task) {
  if (isPictureTask(task)) {
    return `visual:${task.type}`;
  }
  if (task.type === "word" || task.type === "word_times") {
    return `word:${task.type}`;
  }
  if (task.operation === "addition" || task.operation === "subtraction") {
    return "addsub";
  }
  return "compact";
}

function taskLayoutSlices(taskList) {
  const buckets = new Map();
  const order = [];
  taskList.forEach((task, index) => {
    const key = taskLayoutGroup(task);
    if (!buckets.has(key)) {
      buckets.set(key, []);
      order.push(key);
    }
    buckets.get(key).push({ task, index });
  });
  const slices = [];
  for (const key of order) {
    const items = buckets.get(key);
    for (let offset = 0; offset < items.length; offset += 10) {
      slices.push({
        key,
        family: key.startsWith("visual:") ? "visual" : key,
        items: items.slice(offset, offset + 10),
      });
    }
  }
  return slices;
}

function decomposeLabel(grade) {
  if (grade <= 1) {
    return "Zerlegen und Zehnerfreunde";
  }
  return "Zerlegen, Zehner- und Hunderterfreunde";
}

function topicSheetLabel(id) {
  if (id === "decompose") {
    return decomposeLabel(selectedGrade);
  }
  return getTopic(id)?.label;
}

function blockHeading(sliceTasks, startNum, endNum) {
  const range = `${startNum}–${endNum}`;
  const labels = [...new Set(sliceTasks.map((task) => topicSheetLabel(task.type)).filter(Boolean))];
  if (
    timesRow >= 1 &&
    timesRow <= 10 &&
    sliceTasks.every((task) => task.type === "multiplication")
  ) {
    return `${timesRow}er-Reihe · ${range}`;
  }
  if (labels.length === 1) {
    return `${labels[0]} · ${range}`;
  }
  if (labels.length === 2) {
    return `${labels.join(" · ")} · ${range}`;
  }
  return `Aufgaben ${range}`;
}

function usesWideSheet() {
  if (!tasks.length) {
    return false;
  }
  const slices = taskLayoutSlices(tasks);
  if (slices.some((slice) => slice.family === "visual")) {
    return false;
  }
  return slices.length <= 1;
}

function createTaskItem(task, index, displayNum, forPdf, allowMinusInput) {
  const row = document.createElement("div");
  row.className = "task";
  if (task.type === "solids") {
    row.classList.add("is-solid");
  }
  row.dataset.index = String(index);
  const item = document.createElement("div");
  item.className = "task-item";
  if (usesWrittenStack(task)) {
    const columns = stackColumns(task);
    const operands = taskOperands(task);
    const operandRows = operands
      .map((number, operandIndex) => {
        const isLast = operandIndex === operands.length - 1;
        const op =
          operandIndex === 0
            ? `<span class="sum-op-space"></span>`
            : `<span class="sum-op">${symbols[task.operation]}</span>`;
        return `
            <div class="sum-row${isLast && forPdf ? " sum-row-last" : ""}">
              ${op}
              ${operandDigitHtml(number, columns)}
            </div>`;
      })
      .join("");
    const carryRow = forPdf
      ? ""
      : `
            <div class="sum-row sum-row-carry sum-row-last">
              <span class="sum-carry-label" title="Überträge / Notizen" aria-hidden="true">Ü</span>
              ${carryDigitHtml(index, columns, displayNum)}
            </div>`;
    row.classList.add("is-stack");
    row.innerHTML = `
          <span class="task-num">${displayNum}.</span>
          <div class="sum-stack" style="--cols: ${columns}">
            ${operandRows}
            ${carryRow}
            <div class="sum-row sum-row-answer">
              <span class="sum-op-space"></span>
              ${answerDigitHtml(index, columns, displayNum)}
            </div>
          </div>
        `;
    item.append(row);
  } else if (task.kind === "remainder") {
    const operands = taskOperands(task);
    const equation = operands
      .map((number, operandIndex) => {
        if (operandIndex === 0) {
          return `<span>${formatOperand(number, false)}</span>`;
        }
        return `<span>${symbols[task.operation]}</span><span>${formatOperand(number, true)}</span>`;
      })
      .join("");
    row.classList.add("is-rest");
    row.innerHTML = `
          <span class="task-num">${displayNum}.</span>
          <span class="task-eq">
            ${equation}
            <span>=</span>
          </span>
          <span class="rest-answers">
            <input
              class="answer-input"
              data-part="q"
              type="text"
              inputmode="numeric"
              autocomplete="off"
              aria-label="Ergebnis Aufgabe ${displayNum}"
            />
            <span class="rest-label">Rest</span>
            <input
              class="answer-input"
              data-part="r"
              type="text"
              inputmode="numeric"
              autocomplete="off"
              aria-label="Rest Aufgabe ${displayNum}"
            />
          </span>
        `;
    item.append(row);
    if (forPdf && usesNotesField(task)) {
      appendPdfWorkSpace(item, task);
    } else if (!forPdf && usesNotesField(task)) {
      appendNotesField(item, displayNum);
    }
  } else if (isArithmeticTask(task)) {
    const operands = taskOperands(task);
    const equation =
      operands.length > 0
        ? operands
            .map((number, operandIndex) => {
              if (operandIndex === 0) {
                return `<span>${formatOperand(number, false)}</span>`;
              }
              return `<span>${symbols[task.operation]}</span><span>${formatOperand(number, true)}</span>`;
            })
            .join("")
        : "";
    row.innerHTML = `
          <span class="task-num">${displayNum}.</span>
          <span class="task-eq">
            ${equation}
            <span>=</span>
          </span>
          ${answerInput(index, task, allowMinusInput, displayNum)}
        `;
    item.append(row);
    if (forPdf && usesNotesField(task)) {
      appendPdfWorkSpace(item, task);
    } else if (!forPdf && usesNotesField(task)) {
      appendNotesField(item, displayNum);
    }
  } else if (task.type === "squares") {
    row.innerHTML = `
          <span class="task-num">${displayNum}.</span>
          <span class="task-eq">${escapeHtml(task.prompt)}</span>
          ${answerInput(index, task, false, displayNum)}
        `;
    item.append(row);
  } else {
    const prompt = task.promptHtml || escapeHtml(task.prompt);
    const visualHtml =
      task.kind === "number_wall"
        ? task.visualHtml.replace(
            "{{ANSWER}}",
            answerInput(index, task, Boolean(task.allowMinus), displayNum)
          )
        : task.visualHtml;
    const control =
      task.kind === "choice"
        ? choiceHtml(task, index, displayNum)
        : task.kind === "number_wall"
          ? ""
        : answerControl(index, task, Boolean(task.allowMinus), displayNum);
    if (task.kind === "number_wall") {
      row.classList.add("is-number-wall");
    }
    if (forPdf && task.kind === "choice" && !task.visualHtml) {
      row.classList.add("pdf-choice-row");
      row.innerHTML = `
          <span class="task-num">${displayNum}.</span>
          <div class="task-prompt">${prompt}</div>
          <div class="pdf-choice-cell">${control}</div>
        `;
    } else {
      row.innerHTML = `
          <span class="task-num">${displayNum}.</span>
          <div class="task-main">
            ${visualHtml ? `<div class="task-visual">${visualHtml}</div>` : ""}
            <div class="task-prompt">${prompt}</div>
            ${control}
          </div>
        `;
    }
    item.append(row);
    if (forPdf && usesNotesField(task)) {
      appendPdfWorkSpace(item, task);
    } else if (!forPdf && usesNotesField(task)) {
      appendNotesField(item, displayNum);
    }
  }
  return item;
}

function renderTasks(target = blocks, options = {}) {
  const forPdf = Boolean(options.forPdf);
  if (target === blocks) {
    fillPrintHeader();
    blocks.classList.toggle("is-wide", usesWideSheet());
  }
  target.innerHTML = "";
  const allowMinusInput = tasks.some((task) => {
    const operands = taskOperands(task);
    return task.answer < 0 || operands.some((number) => number < 0);
  });
  const slices = taskLayoutSlices(tasks);
  let displayNum = 1;

  for (const slice of slices) {
    const sliceTasks = slice.items.map((item) => item.task);
    const startNum = displayNum;
    const endNum = displayNum + slice.items.length - 1;
    const block = document.createElement("article");
    block.className = "block";
    if (slice.family === "visual") {
      block.classList.add("is-visual");
    } else if (slice.family === "addsub") {
      block.classList.add("is-addsub");
      if (slice.items.some((item) => usesWrittenStack(item.task))) {
        block.classList.add("is-written");
      }
    } else {
      block.classList.add("is-eq");
    }
    if (sliceTasks.every((task) => task.type === "word" || task.type === "word_times")) {
      block.classList.add("is-word");
    }
    if (sliceTasks.every((task) => task.kind === "remainder")) {
      block.classList.add("is-rest");
    }
    block.innerHTML = `<h3>${escapeHtml(blockHeading(sliceTasks, startNum, endNum))}</h3>`;

    for (const { task, index } of slice.items) {
      block.append(createTaskItem(task, index, displayNum, forPdf, allowMinusInput));
      displayNum += 1;
    }

    target.append(block);
  }
}

function loadScriptOnce(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[data-src="${src}"]`);
    if (existing) {
      if (existing.dataset.ready === "1") {
        resolve();
        return;
      }
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error(`Skript nicht geladen: ${src}`)), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.dataset.src = src;
    script.addEventListener("load", () => {
      script.dataset.ready = "1";
      resolve();
    }, { once: true });
    script.addEventListener("error", () => reject(new Error(`Skript nicht geladen: ${src}`)), { once: true });
    document.head.append(script);
  });
}

async function ensurePdfLibraries() {
  await loadScriptOnce("/vendor/html2canvas.min.js");
  await loadScriptOnce("/vendor/jspdf.umd.min.js");
  if (typeof window.html2canvas !== "function" || !window.jspdf?.jsPDF) {
    throw new Error("PDF-Bibliotheken nicht bereit");
  }
}

function clearPdfCloneInputs(root) {
  root.querySelectorAll("input").forEach((input) => {
    if (input.type === "radio" || input.type === "checkbox") {
      input.checked = false;
    } else {
      input.value = "";
    }
    input.disabled = false;
    input.removeAttribute("tabindex");
  });
  root.querySelectorAll("textarea").forEach((area) => {
    area.value = "";
    area.disabled = false;
  });
  root.querySelectorAll(".task").forEach((row) => {
    row.classList.remove("is-correct", "is-wrong", "is-late");
    row.querySelector(".task-answer-hint")?.remove();
    row.querySelectorAll(".choice-chip").forEach((chip) => {
      chip.classList.remove("is-picked", "is-solution");
    });
    row.removeAttribute("title");
  });
}

function formatSolutionAnswer(task) {
  let text;
  if (task.kind === "choice") {
    const match = task.choices?.find((item) => String(item.value) === String(task.answer));
    text = match?.label || String(task.answer);
  } else if (task.type === "angles" && typeof task.answer === "number") {
    text = `${formatDeNumber(task.answer)}°`;
  } else {
    text = formatAnswerHint(task);
  }
  if (task.answerLabel) {
    return `${task.answerLabel} ${text}`.replace(/\s+/g, " ").trim();
  }
  return text;
}

function pdfHeaderHtml({ solutions = false } = {}) {
  const meta = worksheetMeta();
  const qr =
    !solutions && pendingCheckQr
      ? `<div class="pdf-header-qr"><img src="${pendingCheckQr}" width="120" height="120" alt="" /><span>Prüf-Code</span></div>`
      : "";
  return `
    <header class="pdf-header${qr ? " pdf-header-with-qr" : ""}">
      <div class="pdf-header-copy">
        <p class="kicker">Klassen 1 bis 6</p>
        <h1>${escapeHtml(meta.title)}</h1>
        <p>${escapeHtml(meta.line)}</p>
        ${meta.topics ? `<p>${escapeHtml(meta.topics)}</p>` : ""}
        ${
          solutions
            ? `<p class="pdf-solutions-banner">Lösungsblatt · nicht für Kinder</p>`
            : `<p class="print-meta">Name: ______________________ &nbsp; Datum: ______________</p>`
        }
      </div>
      ${qr}
    </header>
  `;
}

function checkTaskParts(task) {
  const answer = formatSolutionAnswer(task);
  const operands = taskOperands(task);
  if ((isArithmeticTask(task) || task.kind === "remainder") && operands.length) {
    const left = operands
      .map((number, index) =>
        index === 0
          ? formatOperand(number, false)
          : `${symbols[task.operation]} ${formatOperand(number, true)}`
      )
      .join(" ");
    return { left, answer, sep: "=" };
  }
  const rawPrompt = String(task.prompt || "")
    .replace(/\s+/g, " ")
    .trim();
  if (task.type === "compare") {
    return { left: rawPrompt, answer, sep: "→" };
  }
  if (task.answerLabel) {
    return { left: rawPrompt.replace(/\s*=\s*$/, ""), answer, sep: "→" };
  }
  const hasTrailingEquals = /=\s*$/.test(rawPrompt);
  const prompt = rawPrompt.replace(/\s*=\s*$/, "");
  return { left: prompt, answer, sep: hasTrailingEquals ? "=" : "→" };
}

function showCheckSheet() {
  hide(document.querySelector(".setup"));
  hide(blocks);
  hide(printHeader);
  hide(startBtn);
  hide(checkBtn);
  hide(pdfBtn);
  hide(pdfSolutionsBtn);
  hide(newSheetBtn);
  hide(document.getElementById("class-link-panel"));
  hide(document.querySelector(".check-bar"));
  statusEl.textContent = "";
  document.getElementById("check-sheet")?.remove();
  const section = document.createElement("section");
  section.id = "check-sheet";
  section.className = "check-sheet";
  const slices = taskLayoutSlices(tasks);
  let displayNum = 1;
  const blockHtml = slices
    .map((slice) => {
      const sliceTasks = slice.items.map((item) => item.task);
      const startNum = displayNum;
      const endNum = displayNum + slice.items.length - 1;
      const items = slice.items
        .map(({ task }) => {
          const parts = checkTaskParts(task);
          const num = displayNum;
          displayNum += 1;
          const left = parts.left
            ? `<span class="check-sheet-prompt">${escapeHtml(parts.left)}</span> `
            : "";
          return `<li><span class="check-sheet-meta">${num}.</span> ${left}<span class="check-eq">${escapeHtml(parts.sep)}</span> <strong>${escapeHtml(parts.answer)}</strong></li>`;
        })
        .join("");
      return `<article class="check-block"><h3>${escapeHtml(
        blockHeading(sliceTasks, startNum, endNum)
      )}</h3><ol class="check-sheet-list" start="${startNum}">${items}</ol></article>`;
    })
    .join("");
  const subline = timesRow
    ? `${tasks.length} Aufgaben · ${timesRow}er-Reihe`
    : `${tasks.length} Aufgaben · Klasse ${selectedGrade}, ${selectedTerm}. Halbjahr`;
  section.innerHTML = `
    <h2>Prüf-Code · Lösungen</h2>
    <p class="check-sheet-lead">Lösungen zu diesem Arbeitsblatt (${escapeHtml(subline)}).</p>
    <div class="check-blocks">${blockHtml}</div>
  `;
  worksheet.append(section);
  show(worksheet);
  scrollToNext(section, "start");
}

async function checkQrDataUrl() {
  if (!activeSheetSeed) {
    return "";
  }
  await loadScriptOnce("/vendor/qrcode.min.js");
  if (typeof window.qrcode !== "function") {
    return "";
  }
  const qr = window.qrcode(0, "M");
  qr.addData(checkSheetUrl(activeSheetSeed));
  qr.make();
  return qr.createDataURL(6, 0);
}

function pdfFooterHtml(pageNum, pageCount) {
  return `
    <footer class="pdf-site-footer">
      <span class="pdf-site-footer-page">Seite ${pageNum} von ${pageCount}</span>
      <span class="pdf-site-footer-promo">
        <span class="pdf-site-footer-text">Weitere Aufgaben unter mathe-testen.de</span>
        <img
          class="pdf-site-footer-qr"
          src="/icons/qr-mathe-testen.png"
          width="52"
          height="52"
          alt=""
        />
      </span>
    </footer>
  `;
}

function preparePdfAnswerCells(root) {
  root.querySelectorAll(".task > .answer-input").forEach((input) => {
    const cell = document.createElement("span");
    cell.className = "pdf-answer-cell";
    input.replaceWith(cell);
    cell.append(input);
  });
  root.querySelectorAll(".task > .answer-wrap").forEach((wrap) => {
    wrap.classList.add("pdf-answer-cell");
  });
}

function pinPdfChoiceRows(root) {
  root.querySelectorAll(".pdf-choice-row").forEach((row) => {
    const num = row.querySelector(":scope > .task-num");
    const prompt = row.querySelector(":scope > .task-prompt");
    const cell = row.querySelector(":scope > .pdf-choice-cell");
    if (!num || !prompt || !cell) {
      return;
    }
    const choices = cell.querySelector(".answer-choices");
    row.style.setProperty("display", "block", "important");
    row.style.setProperty("width", "100%", "important");
    row.style.setProperty("white-space", "nowrap", "important");
    [num, prompt, cell].forEach((el) => {
      el.style.setProperty("display", "inline-block", "important");
      el.style.setProperty("vertical-align", "middle", "important");
      el.style.setProperty("position", "static", "important");
      el.style.setProperty("float", "none", "important");
      el.style.width = "";
    });
    if (choices) {
      choices.style.setProperty("display", "inline-block", "important");
      choices.style.setProperty("width", "auto", "important");
      choices.style.setProperty("margin", "0", "important");
      choices.style.setProperty("white-space", "nowrap", "important");
    }
    cell.querySelectorAll(".choice-chip").forEach((chip) => {
      chip.style.setProperty("display", "inline-block", "important");
      chip.style.marginLeft = "3px";
    });
    void row.offsetWidth;
    const rowW = row.clientWidth;
    if (!rowW) {
      return;
    }
    const numW = Math.ceil(num.getBoundingClientRect().width);
    let cellW = Math.ceil(cell.getBoundingClientRect().width);
    if (numW + cellW + 20 > rowW) {
      cell.querySelectorAll(".choice-chip span").forEach((span) => {
        span.style.padding = "0 3px";
        span.style.fontSize = "0.62rem";
      });
      void row.offsetWidth;
      cellW = Math.ceil(cell.getBoundingClientRect().width);
    }
    const promptW = Math.max(12, rowW - numW - cellW - 6);
    num.style.setProperty("width", `${numW}px`, "important");
    prompt.style.setProperty("width", `${promptW}px`, "important");
    prompt.style.setProperty("overflow", "hidden", "important");
    cell.style.setProperty("width", `${cellW}px`, "important");
    cell.style.setProperty("text-align", "right", "important");
  });
}

function pinPdfEqRows(root) {
  root.querySelectorAll(".pdf-page-eq-six .task, .pdf-page-eq-quad .task").forEach((row) => {
    const num = row.querySelector(":scope > .task-num");
    const eq = row.querySelector(":scope > .task-eq");
    const cell = row.querySelector(":scope > .pdf-answer-cell");
    if (!num || !eq || !cell) {
      return;
    }
    row.style.setProperty("display", "block", "important");
    row.style.setProperty("width", "100%", "important");
    row.style.setProperty("white-space", "nowrap", "important");
    row.style.setProperty("font-size", "0", "important");
    [num, eq, cell].forEach((el) => {
      el.style.setProperty("display", "inline-block", "important");
      el.style.setProperty("vertical-align", "middle", "important");
      el.style.setProperty("position", "static", "important");
      el.style.setProperty("float", "none", "important");
      el.style.setProperty("box-sizing", "border-box", "important");
      el.style.width = "";
    });
    void row.offsetWidth;
    const rowW = row.clientWidth;
    if (!rowW) {
      return;
    }
    const numW = Math.ceil(num.getBoundingClientRect().width);
    const cellW = Math.ceil(cell.getBoundingClientRect().width);
    const eqW = Math.max(12, rowW - numW - cellW);
    num.style.setProperty("width", `${numW}px`, "important");
    eq.style.setProperty("width", `${eqW}px`, "important");
    cell.style.setProperty("width", `${cellW}px`, "important");
    cell.style.setProperty("text-align", "right", "important");
  });
}

function pdfMaxCompactEqPerPage() {
  return selectedGrade <= 2 ? 6 : 4;
}

function pdfSharedSlot(kind) {
  if (kind === "eq" || kind === "rest") {
    return selectedGrade <= 2 ? { family: "six", cap: 6 } : { family: "quad", cap: 4 };
  }
  if (kind === "list" && !notesToggle.checked && selectedGrade >= 3) {
    return { family: "quad", cap: 4 };
  }
  return null;
}

function packSharedPdfGroups(groups) {
  const packed = [];
  let bucket = [];
  let family = null;
  let cap = 0;

  const flush = () => {
    if (!bucket.length) {
      return;
    }
    packed.push({ blocks: bucket, kind: family === "six" ? "eq" : "quad-mix" });
    bucket = [];
    family = null;
    cap = 0;
  };

  groups.forEach((group) => {
    const slot = pdfSharedSlot(group.kind);
    if (!slot || (family && slot.family !== family)) {
      flush();
      if (!slot) {
        packed.push(group);
        return;
      }
    }
    if (!family) {
      family = slot.family;
      cap = slot.cap;
    }
    group.blocks.forEach((block) => {
      if (bucket.length === cap) {
        const full = bucket;
        bucket = [];
        packed.push({ blocks: full, kind: family === "six" ? "eq" : "quad-mix" });
      }
      bucket.push(block);
    });
  });
  flush();
  return packed;
}

function pdfHalfPageLayout(group) {
  if (group.kind === "quad-mix") {
    return {
      gridClass: "pdf-blocks pdf-blocks-quad",
      pageClass: pdfMixedPageClass(group.blocks),
    };
  }
  if (group.kind === "eq" || group.kind === "rest") {
    const layout = pdfCompactEqLayout();
    return { gridClass: layout.gridClass, pageClass: layout.pageClass };
  }
  if (group.kind === "list" && !notesToggle.checked) {
    return { gridClass: "pdf-blocks pdf-blocks-quad", pageClass: "pdf-page-list" };
  }
  return null;
}

function pdfGroupHasFreeBottomHalf(group) {
  const layout = group ? pdfHalfPageLayout(group) : null;
  if (!layout || group.wall) {
    return false;
  }
  const columns = layout.gridClass.includes("pdf-blocks-six") ? 3 : 2;
  return group.blocks.length > 0 && group.blocks.length <= columns;
}

function isLoneSmallNumberWall(group) {
  return (
    group.kind === "visual" &&
    group.blocks.length === 1 &&
    pdfBlockIsSmallNumberWall(group.blocks[0])
  );
}

function attachLoneSmallWalls(pageGroups) {
  const packed = [];
  pageGroups.forEach((group) => {
    const previous = packed[packed.length - 1];
    if (isLoneSmallNumberWall(group) && pdfGroupHasFreeBottomHalf(previous)) {
      previous.wall = group.blocks[0];
      return;
    }
    packed.push(group);
  });
  return packed;
}

function renderSplitWallPage(group) {
  const layout = pdfHalfPageLayout(group);
  const split = document.createElement("div");
  split.className = "pdf-split";
  const top = document.createElement("div");
  top.className = `pdf-split-top ${layout.pageClass}`;
  const topGrid = document.createElement("div");
  topGrid.className = layout.gridClass;
  group.blocks.forEach((block) => topGrid.append(block));
  top.append(topGrid);
  const bottom = document.createElement("div");
  bottom.className =
    "pdf-split-bottom pdf-page-visual pdf-page-visual-fill pdf-page-small-wall-pair";
  const bottomGrid = document.createElement("div");
  bottomGrid.className = "pdf-blocks pdf-blocks-list";
  bottomGrid.append(group.wall);
  bottom.append(bottomGrid);
  split.append(top, bottom);
  return split;
}

function pdfMixedPageClass(blocks) {
  const hasShortEq = blocks.some((block) => pdfBlockIsCompactEq(block) || pdfBlockIsRest(block));
  const hasList = blocks.some((block) => !pdfBlockIsCompactEq(block) && !pdfBlockIsRest(block));
  const classes = [];
  if (hasShortEq) {
    classes.push(selectedGrade <= 2 ? "pdf-page-eq-six" : "pdf-page-eq-quad");
  }
  if (hasList) {
    classes.push("pdf-page-list");
  }
  return classes.join(" ");
}

function pdfBlockHasWorkNotes(block) {
  return Boolean(block.querySelector(".pdf-work-lines, .pdf-work-grid"));
}

function pdfBlockIsCompactEq(block) {
  if (block.classList.contains("is-rest") || pdfBlockHasWorkNotes(block)) {
    return false;
  }
  const rows = [...block.querySelectorAll(".task")];
  return (
    rows.length > 0 &&
    rows.every(
      (row) =>
        Boolean(row.querySelector(".task-eq")) &&
        !row.classList.contains("is-stack") &&
        !row.querySelector(".task-visual, .answer-choices")
    )
  );
}

function pdfCompactEqLayout() {
  if (selectedGrade <= 2) {
    return { gridClass: "pdf-blocks pdf-blocks-six", pageClass: "pdf-page-eq-six" };
  }
  return { gridClass: "pdf-blocks pdf-blocks-quad", pageClass: "pdf-page-eq-quad" };
}

function pdfBlockIsSolid(block) {
  const rows = [...block.querySelectorAll(".task")];
  return rows.length > 0 && rows.every((row) => row.classList.contains("is-solid"));
}

function pdfBlockIsVisual(block) {
  const rows = [...block.querySelectorAll(".task")];
  return rows.length > 0 && rows.every((row) => row.querySelector(".task-visual"));
}

function pdfBlockIsSmallNumberWall(block) {
  const rows = [...block.querySelectorAll(".task")];
  return (
    rows.length > 0 &&
    rows.every(
      (row) =>
        row.classList.contains("is-number-wall") &&
        Boolean(row.querySelector(".number-wall-small"))
    )
  );
}

function pdfMaxListPerPage() {
  return notesToggle.checked ? 2 : 4;
}

function pdfListLayout(blockCount) {
  if (notesToggle.checked) {
    return {
      gridClass: blockCount > 1 ? "pdf-blocks pdf-blocks-pair" : "pdf-blocks pdf-blocks-list",
      pageClass: "pdf-page-list pdf-page-notes",
    };
  }
  return { gridClass: "pdf-blocks pdf-blocks-quad", pageClass: "pdf-page-list" };
}

function pdfBlockIsWritten(block) {
  const rows = [...block.querySelectorAll(".task")];
  return rows.length > 0 && rows.every((row) => row.classList.contains("is-stack"));
}

function pdfBlockIsWord(block) {
  return block.classList.contains("is-word");
}

function pdfBlockIsRest(block) {
  return block.classList.contains("is-rest") && !pdfBlockHasWorkNotes(block);
}

function splitPdfVisualBlock(block, perPage = 10) {
  const items = [...block.querySelectorAll(":scope > .task-item")];
  if (items.length <= perPage) {
    return [block];
  }
  const heading = block.querySelector(":scope > h3")?.textContent || "";
  const base = heading.replace(/\s*·\s*\d+[–\-]\d+\s*$/, "").trim();
  const parts = [];
  for (let i = 0; i < items.length; i += perPage) {
    const slice = items.slice(i, i + perPage);
    const part = document.createElement("article");
    part.className = block.className;
    const headingEl = document.createElement("h3");
    const first = slice[0].querySelector(".task-num")?.textContent.replace(".", "").trim() || "";
    const last = slice[slice.length - 1].querySelector(".task-num")?.textContent.replace(".", "").trim() || "";
    headingEl.textContent = first && last ? `${base} · ${first}–${last}` : heading;
    part.append(headingEl);
    slice.forEach((item) => part.append(item));
    parts.push(part);
  }
  return parts;
}

function fitPdfVisualSvgs(root) {
  root.querySelectorAll("svg.geo-svg, .task-visual svg").forEach((svg) => {
    const box = svg.viewBox?.baseVal;
    const viewW = box && box.width ? box.width : Number(svg.getAttribute("width")) || 160;
    const viewH = box && box.height ? box.height : Number(svg.getAttribute("height")) || 120;
    const solid = Boolean(svg.closest(".is-solid"));
    const maxW = solid ? 72 : 156;
    const maxH = solid ? 56 : 96;
    const scale = Math.min(maxW / viewW, maxH / viewH, 1);
    const width = Math.max(solid ? 64 : 88, Math.round(viewW * scale));
    const height = Math.max(solid ? 48 : 64, Math.round(viewH * scale));
    svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    svg.setAttribute("width", String(width));
    svg.setAttribute("height", String(height));
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    const xml = new XMLSerializer().serializeToString(svg);
    const img = document.createElement("img");
    img.className = svg.getAttribute("class") || "geo-svg";
    img.alt = "";
    img.width = width;
    img.height = height;
    img.decoding = "sync";
    img.style.width = `${width}px`;
    img.style.height = `${height}px`;
    img.style.maxWidth = "100%";
    img.style.maxHeight = solid ? "56px" : "96px";
    img.style.display = "block";
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(xml)}`;
    svg.replaceWith(img);
  });
}

function makePdfPage(inner, pageNum, pageCount, extraClass, headerOptions) {
  const page = document.createElement("section");
  page.className = `pdf-page pdf-keep${extraClass ? ` ${extraClass}` : ""}`;
  if (pageNum === 1) {
    page.insertAdjacentHTML("afterbegin", pdfHeaderHtml(headerOptions));
  } else if (headerOptions?.solutions) {
    page.insertAdjacentHTML(
      "afterbegin",
      `<p class="pdf-solutions-banner pdf-solutions-banner-continued">Lösungsblatt · nicht für Kinder</p>`
    );
  }
  page.append(inner);
  page.insertAdjacentHTML("beforeend", pdfFooterHtml(pageNum, pageCount));
  return page;
}

async function buildPdfSheet() {
  pendingCheckQr = await checkQrDataUrl().catch(() => "");
  const sheet = document.createElement("div");
  sheet.className = "pdf-sheet";
  sheet.setAttribute("aria-hidden", "true");

  const staging = document.createElement("div");
  renderTasks(staging, { forPdf: true });
  const pages = [];

  const blockEls = [...staging.children];
  const groups = [];
  for (let i = 0; i < blockEls.length; ) {
    const block = blockEls[i];
    const next = blockEls[i + 1];
    if (pdfBlockIsWritten(block)) {
      if (next && pdfBlockIsWritten(next)) {
        groups.push({ blocks: [block, next], kind: "written" });
        i += 2;
      } else {
        groups.push({ blocks: [block], kind: "written" });
        i += 1;
      }
      continue;
    }
    if (pdfBlockIsSolid(block)) {
      groups.push({ blocks: [block], kind: "solids" });
      i += 1;
      continue;
    }
    if (pdfBlockIsSmallNumberWall(block)) {
      const run = [];
      while (i < blockEls.length && pdfBlockIsSmallNumberWall(blockEls[i])) {
        run.push(blockEls[i]);
        i += 1;
      }
      for (let offset = 0; offset < run.length; offset += 2) {
        const blocks = run.slice(offset, offset + 2);
        groups.push({
          blocks,
          kind: blocks.length === 2 ? "visual-small-wall-pair" : "visual",
        });
      }
      continue;
    }
    if (pdfBlockIsVisual(block)) {
      splitPdfVisualBlock(block, 10).forEach((part) => {
        groups.push({ blocks: [part], kind: "visual" });
      });
      i += 1;
      continue;
    }
    if (pdfBlockIsRest(block)) {
      const run = [];
      while (i < blockEls.length && pdfBlockIsRest(blockEls[i])) {
        run.push(blockEls[i]);
        i += 1;
      }
      const perPage = pdfMaxCompactEqPerPage();
      for (let offset = 0; offset < run.length; offset += perPage) {
        groups.push({ blocks: run.slice(offset, offset + perPage), kind: "rest" });
      }
      continue;
    }
    if (pdfBlockIsCompactEq(block)) {
      const run = [];
      while (i < blockEls.length && pdfBlockIsCompactEq(blockEls[i])) {
        run.push(blockEls[i]);
        i += 1;
      }
      const perPage = pdfMaxCompactEqPerPage();
      for (let offset = 0; offset < run.length; offset += perPage) {
        groups.push({ blocks: run.slice(offset, offset + perPage), kind: "eq" });
      }
      continue;
    }
    if (pdfBlockIsWord(block)) {
      const run = [];
      while (i < blockEls.length && pdfBlockIsWord(blockEls[i])) {
        run.push(blockEls[i]);
        i += 1;
      }
      for (let offset = 0; offset < run.length; offset += 2) {
        groups.push({ blocks: run.slice(offset, offset + 2), kind: "word" });
      }
      continue;
    }
    const run = [];
    while (
      i < blockEls.length &&
      !pdfBlockIsWritten(blockEls[i]) &&
      !pdfBlockIsSolid(blockEls[i]) &&
      !pdfBlockIsVisual(blockEls[i]) &&
      !pdfBlockIsCompactEq(blockEls[i]) &&
      !pdfBlockIsWord(blockEls[i]) &&
      !pdfBlockIsRest(blockEls[i])
    ) {
      run.push(blockEls[i]);
      i += 1;
    }
    const perPage = pdfMaxListPerPage();
    for (let offset = 0; offset < run.length; offset += perPage) {
      groups.push({ blocks: run.slice(offset, offset + perPage), kind: "list" });
    }
  }
  const pageGroups = attachLoneSmallWalls(packSharedPdfGroups(groups));
  pageGroups.forEach((group, index) => {
    if (group.wall) {
      pages.push(
        makePdfPage(renderSplitWallPage(group), index + 1, pageGroups.length, "pdf-page-split")
      );
      return;
    }
    const grid = document.createElement("div");
    let pageClass;
    if (group.kind === "quad-mix") {
      grid.className = "pdf-blocks pdf-blocks-quad";
      pageClass = pdfMixedPageClass(group.blocks);
    } else if (group.kind === "eq") {
      const layout = pdfCompactEqLayout();
      grid.className = layout.gridClass;
      pageClass = layout.pageClass;
    } else if (group.kind === "list") {
      const layout = pdfListLayout(group.blocks.length);
      grid.className = layout.gridClass;
      pageClass = layout.pageClass;
    } else if (group.kind === "word") {
      grid.className = "pdf-blocks pdf-blocks-pair";
      pageClass = notesToggle.checked ? "pdf-page-list pdf-page-notes" : "pdf-page-list";
    } else if (group.kind === "rest") {
      const layout = pdfCompactEqLayout();
      grid.className = layout.gridClass;
      pageClass = layout.pageClass;
    } else if (group.kind === "written") {
      grid.className =
        group.blocks.length > 1 ? "pdf-blocks pdf-blocks-pair" : "pdf-blocks pdf-blocks-list";
      pageClass = "pdf-page-written";
    } else if (group.kind === "solids") {
      grid.className = "pdf-blocks pdf-blocks-list";
      pageClass = "pdf-page-solids";
    } else if (group.kind === "visual-small-wall-pair") {
      grid.className = "pdf-blocks pdf-blocks-small-wall-pair";
      pageClass = "pdf-page-visual pdf-page-visual-fill pdf-page-small-wall-pair";
    } else {
      grid.className = "pdf-blocks pdf-blocks-list";
      pageClass = "pdf-page-visual pdf-page-visual-fill";
    }
    group.blocks.forEach((item) => grid.append(item));
    pages.push(makePdfPage(grid, index + 1, pageGroups.length, pageClass));
  });

  pages.forEach((page) => sheet.append(page));
  clearPdfCloneInputs(sheet);
  preparePdfAnswerCells(sheet);
  fitPdfVisualSvgs(sheet);
  document.body.append(sheet);
  pinPdfChoiceRows(sheet);
  pinPdfEqRows(sheet);
  await Promise.all(
    [...sheet.querySelectorAll("img")].map(
      (img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((resolve) => {
              img.addEventListener("load", resolve, { once: true });
              img.addEventListener("error", resolve, { once: true });
            })
    )
  );
  return sheet;
}

async function capturePdfPiece(element, widthPx, heightPx) {
  const previous = {
    position: element.style.position,
    left: element.style.left,
    top: element.style.top,
    zIndex: element.style.zIndex,
    opacity: element.style.opacity,
  };
  element.style.position = "fixed";
  element.style.left = "0";
  element.style.top = "0";
  element.style.zIndex = "2147483646";
  element.style.opacity = "1";
  try {
    const canvas = await window.html2canvas(element, {
      backgroundColor: "#ffffff",
      scale: 2,
      width: widthPx,
      height: heightPx,
      windowWidth: widthPx,
      windowHeight: heightPx,
      scrollX: 0,
      scrollY: 0,
      logging: false,
      useCORS: true,
      onclone: (_doc, cloned) => {
        cloned.style.position = "static";
        cloned.style.left = "0";
        cloned.style.top = "0";
        cloned.style.width = `${widthPx}px`;
        cloned.style.height = `${heightPx}px`;
        cloned.style.zIndex = "auto";
        cloned.style.opacity = "1";
        fitPdfVisualSvgs(cloned);
        pinPdfChoiceRows(cloned);
        pinPdfEqRows(cloned);
      },
    });
    return {
      dataUrl: canvas.toDataURL("image/jpeg", 0.86),
      width: canvas.width,
      height: canvas.height,
    };
  } finally {
    element.style.position = previous.position;
    element.style.left = previous.left;
    element.style.top = previous.top;
    element.style.zIndex = previous.zIndex;
    element.style.opacity = previous.opacity;
  }
}

async function waitForPdfImages(root) {
  await Promise.all(
    [...root.querySelectorAll("img")].map((img) =>
      img.complete
        ? Promise.resolve()
        : new Promise((resolve) => {
            img.addEventListener("load", resolve, { once: true });
            img.addEventListener("error", resolve, { once: true });
          })
    )
  );
}

function buildPdfSolutionsSheet() {
  const sheet = document.createElement("div");
  sheet.className = "pdf-sheet";
  sheet.setAttribute("aria-hidden", "true");
  const slices = taskLayoutSlices(tasks);
  const articles = [];
  let displayNum = 1;
  for (const slice of slices) {
    const sliceTasks = slice.items.map((item) => item.task);
    const startNum = displayNum;
    const endNum = displayNum + slice.items.length - 1;
    const article = document.createElement("article");
    article.className = "pdf-solutions-block";
    const heading = document.createElement("h3");
    heading.textContent = blockHeading(sliceTasks, startNum, endNum);
    article.append(heading);
    const list = document.createElement("ol");
    list.className = "pdf-solutions-list";
    list.start = startNum;
    for (const { task } of slice.items) {
      const parts = checkTaskParts(task);
      const item = document.createElement("li");
      const left = parts.left
        ? `<span class="pdf-sol-prompt">${escapeHtml(parts.left)}</span><span class="pdf-sol-eq">${escapeHtml(parts.sep)}</span>`
        : "";
      item.innerHTML = `<span class="pdf-sol-num">${displayNum}.</span>${left}<strong class="pdf-sol-ans">${escapeHtml(
        parts.answer
      )}</strong>`;
      list.append(item);
      displayNum += 1;
    }
    article.append(list);
    articles.push(article);
  }
  const perPage = 9;
  const pageCount = Math.max(1, Math.ceil(articles.length / perPage));
  for (let i = 0; i < pageCount; i += 1) {
    const pageBlocks = articles.slice(i * perPage, i * perPage + perPage);
    const pageInner = document.createElement("div");
    pageInner.className = "pdf-solutions-page";
    if (pageBlocks.length >= 7) {
      pageInner.classList.add("is-cols-3");
    } else {
      pageInner.classList.add("is-cols-2");
    }
    if (pageBlocks.length >= 5) {
      pageInner.classList.add("is-dense");
    }
    pageBlocks.forEach((block) => pageInner.append(block));
    sheet.append(
      makePdfPage(pageInner, i + 1, pageCount, "pdf-page-solutions", {
        solutions: true,
      })
    );
  }
  document.body.append(sheet);
  return sheet;
}

function revokeLastPdfUrl() {
  if (lastPdfUrl) {
    URL.revokeObjectURL(lastPdfUrl);
    lastPdfUrl = "";
  }
}

function offerPdfDownload(blob, fileName) {
  revokeLastPdfUrl();
  const url = URL.createObjectURL(blob);
  lastPdfUrl = url;
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.rel = "noopener";
  document.body.append(link);
  link.click();
  link.remove();
  if (statusEl) {
    const fallback = document.createElement("a");
    fallback.href = url;
    fallback.download = fileName;
    fallback.textContent = "PDF hier speichern";
    statusEl.replaceChildren("PDF ist fertig. Falls der Download nicht startet: ", fallback, ".");
  }
}

async function exportPdfSheet(sheet, fileName, onProgress) {
  const widthPx = 794;
  const heightPx = 1123;
  await waitForPdfImages(sheet);
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  const pieces = [...sheet.querySelectorAll(".pdf-keep")];
  if (!pieces.length) {
    throw new Error("Keine PDF-Seiten erzeugt");
  }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "mm", format: "a4", compress: true });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 8;
  const usableW = pageW - margin * 2;
  const usableH = pageH - margin * 2;
  for (let index = 0; index < pieces.length; index += 1) {
    onProgress?.(index + 1, pieces.length);
    const image = await capturePdfPiece(pieces[index], widthPx, heightPx);
    if (index > 0) {
      doc.addPage();
    }
    doc.addImage(image.dataUrl, "JPEG", margin, margin, usableW, usableH, undefined, "FAST");
  }
  offerPdfDownload(doc.output("blob"), fileName);
}

function pdfButtonSet() {
  return [pdfBtn, pdfSolutionsBtn].filter(Boolean);
}

async function downloadWorksheetPdf() {
  if (!tasks.length) {
    return;
  }
  const previousLabel = pdfBtn.textContent;
  pdfButtonSet().forEach((btn) => {
    btn.disabled = true;
  });
  pdfBtn.textContent = "PDF wird erstellt…";
  let sheet = null;
  try {
    await ensurePdfLibraries();
    await document.fonts?.ready;
    sheet = await buildPdfSheet();
    await exportPdfSheet(sheet, worksheetMeta().fileName, (page, total) => {
      pdfBtn.textContent = `PDF wird erstellt… ${page}/${total}`;
    });
  } catch (error) {
    console.error(error);
    if (statusEl) {
      statusEl.textContent = "Das PDF konnte nicht erstellt werden. Bitte noch einmal versuchen.";
    }
  } finally {
    sheet?.remove();
    pdfButtonSet().forEach((btn) => {
      btn.disabled = false;
    });
    pdfBtn.textContent = previousLabel;
  }
}

async function downloadSolutionsPdf() {
  if (!tasks.length) {
    return;
  }
  const previousLabel = pdfSolutionsBtn.textContent;
  pdfButtonSet().forEach((btn) => {
    btn.disabled = true;
  });
  pdfSolutionsBtn.textContent = "PDF wird erstellt…";
  let sheet = null;
  try {
    await ensurePdfLibraries();
    await document.fonts?.ready;
    sheet = buildPdfSolutionsSheet();
    await exportPdfSheet(
      sheet,
      `mathe-klasse-${selectedGrade}-${selectedTerm}hj-${tasks.length}-loesungen.pdf`,
      (page, total) => {
        pdfSolutionsBtn.textContent = `PDF wird erstellt… ${page}/${total}`;
      }
    );
  } catch (error) {
    console.error(error);
    statusEl.textContent = "Das Lösungsblatt konnte nicht erstellt werden.";
  } finally {
    sheet?.remove();
    pdfButtonSet().forEach((btn) => {
      btn.disabled = false;
    });
    pdfSolutionsBtn.textContent = previousLabel;
  }
}

pdfBtn.addEventListener("click", () => {
  downloadWorksheetPdf();
});

pdfSolutionsBtn?.addEventListener("click", () => {
  downloadSolutionsPdf();
});

checkBtn.addEventListener("click", () => {
  if (!timerStarted) {
    statusEl.textContent = "Klicke zuerst auf Aufgaben beginnen.";
    return;
  }

  const rows = [...blocks.querySelectorAll(".task")];
  let correct = 0;
  let checked = 0;

  rows.forEach((row) => {
    const value = readTaskAnswer(row);
    if (value === null) {
      clearTaskReview(row);
      return;
    }

    checked += 1;
    const index = Number(row.dataset.index);
    const isCorrect = isAnswerCorrect(tasks[index], value);

    if (isCorrect) {
      correct += 1;
      row.classList.remove("is-wrong");
      row.classList.add("is-correct");
      showCheckedAnswer(row, tasks[index], true);
      setTaskInputsDisabled(row, true);
      row.title = row.classList.contains("is-late")
        ? "Richtig, aber nach der Zeit eingetragen"
        : "";
    } else {
      row.classList.remove("is-correct");
      row.classList.add("is-wrong");
      showCheckedAnswer(row, tasks[index], false);
      setTaskInputsDisabled(row, false);
      row.title = row.classList.contains("is-late") ? "Nach der Zeit eingetragen" : "";
    }
  });

  if (checked === 0) {
    statusEl.textContent = "Bitte zuerst Ergebnisse eintragen.";
    return;
  }

  const lateCorrect = rows.filter(
    (row) => row.classList.contains("is-correct") && row.classList.contains("is-late")
  ).length;
  const lateHint =
    lateCorrect === 0
      ? ""
      : lateCorrect === 1
        ? " 1 davon nach der Zeit."
        : ` ${lateCorrect} davon nach der Zeit.`;

  if (correct === tasks.length) {
    statusEl.textContent = `Sehr gut! Alle Aufgaben sind richtig.${lateHint}`;
    freezeTimer();
    updateProgress();
    if (typeof window.onExamPlanCheckEvaluated === "function") {
      const handledModal = window.onExamPlanCheckEvaluated({
        rows,
        correct,
        checked,
        allSolved: true,
      });
      if (handledModal) {
        celebrated = true;
        return;
      }
    }
    if (!celebrated) {
      celebrated = true;
      openSuccess();
    }
    return;
  }

  if (typeof window.onExamPlanCheckEvaluated === "function") {
    window.onExamPlanCheckEvaluated({ rows, correct, checked, allSolved: false });
  } else {
    statusEl.textContent = `${correct} von ${tasks.length} richtig.${lateHint} Falsche oder leere Felder kannst du noch ausfüllen.`;
  }
  updateProgress();
});

function markLateIfNeeded(row, target) {
  if (!row || !countdownActive || !countdownExpired || target?.disabled) {
    return;
  }
  if (target instanceof HTMLTextAreaElement || target?.classList?.contains("sum-carry-input")) {
    return;
  }
  row.classList.add("is-late");
}

blocks.addEventListener("change", (event) => {
  if (!(event.target instanceof HTMLInputElement) || event.target.type !== "radio") {
    return;
  }
  const row = event.target.closest(".task");
  if (row && !event.target.disabled) {
    row.classList.remove("is-wrong");
    clearTaskReview(row);
    markLateIfNeeded(row, event.target);
  }
});

blocks.addEventListener("input", (event) => {
  if (!(event.target instanceof HTMLInputElement)) {
    return;
  }
  if (event.target.classList.contains("sum-carry-input")) {
    if (!event.target.disabled) {
      event.target.value = event.target.value.replace(/[^0-9+\-.,]/g, "").slice(0, 2);
    }
    return;
  }
  const row = event.target.closest(".task");
  if (row && !event.target.disabled) {
    row.classList.remove("is-wrong");
    clearTaskReview(row);
    markLateIfNeeded(row, event.target);
  }

  if (!event.target.classList.contains("sum-digit-input") || event.target.disabled) {
    return;
  }
  const digit = event.target.value.replace(/\D/g, "").slice(-1);
  event.target.value = digit;
  if (!digit) {
    return;
  }
  const digits = stackDigitInputs(row);
  const index = digits.indexOf(event.target);
  if (index > 0) {
    digits[index - 1].focus();
    digits[index - 1].select();
  }
});

blocks.addEventListener("keydown", (event) => {
  if (!(event.target instanceof HTMLInputElement)) {
    return;
  }

  const row = event.target.closest(".task");
  const stacked = event.target.classList.contains("sum-digit-input");
  const isCarry = event.target.classList.contains("sum-carry-input");

  if (isCarry) {
    const carries = stackCarryInputs(row);
    const digits = stackDigitInputs(row);
    const index = carries.indexOf(event.target);

    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      carries[index - 1].focus();
      carries[index - 1].select();
      return;
    }

    if (event.key === "ArrowRight" && index < carries.length - 1) {
      event.preventDefault();
      carries[index + 1].focus();
      carries[index + 1].select();
      return;
    }

    if (event.key === "ArrowDown" || event.key === "Enter") {
      event.preventDefault();
      const targetDigit = digits[index] || digits[digits.length - 1];
      targetDigit?.focus();
      targetDigit?.select?.();
      return;
    }
    return;
  }

  if (stacked) {
    const digits = stackDigitInputs(row);
    const carries = stackCarryInputs(row);
    const index = digits.indexOf(event.target);

    if (event.key === "ArrowUp" && carries[index]) {
      event.preventDefault();
      carries[index].focus();
      carries[index].select();
      return;
    }

    if (event.key === "Backspace") {
      event.preventDefault();
      if (event.target.value) {
        event.target.value = "";
      } else if (index < digits.length - 1) {
        digits[index + 1].focus();
        digits[index + 1].value = "";
      }
      return;
    }

    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      digits[index - 1].focus();
      return;
    }

    if (event.key === "ArrowRight" && index < digits.length - 1) {
      event.preventDefault();
      digits[index + 1].focus();
      return;
    }
  }

  if (event.key !== "Enter") {
    return;
  }
  if (event.target.dataset.part === "q") {
    const remainderInput = row?.querySelector('.answer-input[data-part="r"]');
    if (remainderInput) {
      event.preventDefault();
      remainderInput.focus();
      return;
    }
  }
  event.preventDefault();
  const tasksRows = [...blocks.querySelectorAll(".task")];
  const nextRow = tasksRows[tasksRows.indexOf(row) + 1];
  if (nextRow) {
    focusTaskEntry(nextRow);
  } else {
    checkBtn.click();
  }
});

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function pickSuccessMessage() {
  let index = randomInt(0, successMessages.length - 1);
  if (successMessages.length > 1 && index === lastSuccessIndex) {
    index = (index + 1) % successMessages.length;
  }
  lastSuccessIndex = index;
  return successMessages[index];
}

function formatClock(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSec / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function formatDurationText(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSec / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  const parts = [];
  if (hours) {
    parts.push(hours === 1 ? "1 Stunde" : `${hours} Stunden`);
  }
  if (minutes) {
    parts.push(minutes === 1 ? "1 Minute" : `${minutes} Minuten`);
  }
  if (seconds || parts.length === 0) {
    parts.push(seconds === 1 ? "1 Sekunde" : `${seconds} Sekunden`);
  }
  if (parts.length === 1) {
    return parts[0];
  }
  if (parts.length === 2) {
    return `${parts[0]} und ${parts[1]}`;
  }
  return `${parts[0]}, ${parts[1]} und ${parts[2]}`;
}

function timerNow() {
  if (!timerStarted) {
    return 0;
  }
  return timerFrozen ? timerElapsedMs : Date.now() - timerStartedAt;
}

function countdownRemaining() {
  if (!countdownActive) {
    return 0;
  }
  if (!timerStarted) {
    return countdownLimitMs;
  }
  const limitSec = Math.round(countdownLimitMs / 1000);
  const elapsedSec = Math.floor(timerNow() / 1000);
  return Math.max(0, limitSec - elapsedSec) * 1000;
}

function updateTimerDisplay() {
  timerEl.textContent = formatClock(timerNow());
  if (!countdownActive) {
    return;
  }
  const remaining = countdownRemaining();
  countdownEl.textContent = formatClock(remaining);
  countdownEl.classList.toggle("is-low", timerStarted && remaining > 0 && remaining <= 30000);
  countdownEl.classList.toggle("is-over", timerStarted && remaining === 0);
  if (timerStarted && remaining === 0 && !countdownExpired && !timerFrozen) {
    countdownExpired = true;
    worksheet.classList.add("is-overtime");
    if (!celebrated) {
      statusEl.textContent = "Die Zeit ist um. Du darfst trotzdem weiterrechnen.";
    }
  }
}

function clearTimerInterval() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = 0;
  }
}

function readCountdownMinutes() {
  return Math.min(90, Math.max(1, Number(countdownMinutesInput.value) || suggestedCountdownMinutes()));
}

function armTimers() {
  clearTimerInterval();
  timerStarted = false;
  timerFrozen = false;
  timerStartedAt = 0;
  timerElapsedMs = 0;
  countdownExpired = false;
  worksheet.classList.remove("is-overtime");
  const minutes = readCountdownMinutes();
  countdownMinutesInput.value = String(minutes);
  countdownActive = countdownToggle.checked && minutes >= 1;
  countdownLimitMs = countdownActive ? minutes * 60 * 1000 : 0;
  countdownEl.classList.remove("is-low", "is-over");
  updateTimerDisplay();
}

function startTimer() {
  clearTimerInterval();
  timerStarted = true;
  timerFrozen = false;
  timerStartedAt = Date.now();
  timerElapsedMs = 0;
  countdownExpired = false;
  updateTimerDisplay();
  timerInterval = setInterval(updateTimerDisplay, 200);
}

function freezeTimer() {
  if (!timerStarted || timerFrozen) {
    return;
  }
  timerElapsedMs = Date.now() - timerStartedAt;
  timerFrozen = true;
  clearTimerInterval();
  updateTimerDisplay();
}

function openSuccess() {
  const message = pickSuccessMessage();
  const count = tasks.length;
  const elapsed = timerNow();
  const taskText = count === 1 ? "die eine Aufgabe" : `die ${count} Aufgaben`;
  const best = recordBestTime(selectedGrade, selectedTerm, count, activeTopicIds, elapsed);
  const bestEl = document.getElementById("success-best");
  document.getElementById("success-title").textContent = message.title;
  document.getElementById("success-text").textContent = message.text;
  document.getElementById("success-time").textContent =
    `Für ${taskText} hast du ${formatDurationText(elapsed)} gebraucht.`;
  bestEl.textContent = bestTimeMessage(count, best);
  bestEl.classList.toggle("is-record", best.isNewBest);
  successDialog.showModal();
  if (!prefersReducedMotion()) {
    startFireworks();
  }
}

const BEST_TIMES_KEY = "mathe-bestzeiten-v1";

function bestTimeKey(grade, term, count, topicIds) {
  const mix = [...topicIds].sort().join("+");
  return `${grade}-${term}-${count}-${mix}`;
}

function loadBestTimes() {
  try {
    const raw = localStorage.getItem(BEST_TIMES_KEY);
    if (!raw) {
      return {};
    }
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveBestTimes(times) {
  try {
    localStorage.setItem(BEST_TIMES_KEY, JSON.stringify(times));
  } catch {
    /* Speicher voll oder blockiert – Bestzeit nur für diese Runde merken */
  }
}

function clearBestTimes() {
  try {
    localStorage.removeItem(BEST_TIMES_KEY);
  } catch {
    /* ignorieren */
  }
}

function timeScore(ms) {
  return Math.max(0, Math.floor(ms / 1000));
}

function recordBestTime(grade, term, count, topicIds, ms) {
  const times = loadBestTimes();
  const key = bestTimeKey(grade, term, count, topicIds);
  const previous = Number(times[key]);
  const hasPrevious = Number.isFinite(previous) && previous >= 0;
  const isNewBest = !hasPrevious || timeScore(ms) < timeScore(previous);
  if (isNewBest) {
    times[key] = ms;
    saveBestTimes(times);
  }
  return {
    hasPrevious,
    previous: hasPrevious ? previous : null,
    isNewBest,
  };
}

function bestTimeMessage(count, result) {
  const countText = count === 1 ? "1 Aufgabe" : `${count} Aufgaben`;
  if (!result.hasPrevious) {
    return `Für ${countText} ist das deine erste Bestzeit.`;
  }
  if (result.isNewBest) {
    return `Für ${countText} ist das eine neue Bestzeit! Vorher: ${formatDurationText(result.previous)}.`;
  }
  return `Deine Bestzeit für ${countText} ist ${formatDurationText(result.previous)}. Die knackst du bestimmt bald.`;
}

function closeSuccess() {
  stopFireworks();
  if (successDialog.open) {
    successDialog.close();
  }
}

successClose.addEventListener("click", closeSuccess);

successDialog.addEventListener("click", (event) => {
  if (event.target === successDialog) {
    closeSuccess();
  }
});

successDialog.addEventListener("close", stopFireworks);

const resetBestBtn = document.getElementById("reset-best-btn");
const resetBestDialog = document.getElementById("reset-best-dialog");
const resetBestCancel = document.getElementById("reset-best-cancel");
const resetBestConfirm = document.getElementById("reset-best-confirm");

function closeResetBestDialog() {
  if (resetBestDialog.open) {
    resetBestDialog.close();
  }
}

resetBestBtn.addEventListener("click", () => {
  resetBestDialog.showModal();
});

resetBestCancel.addEventListener("click", closeResetBestDialog);

resetBestConfirm.addEventListener("click", () => {
  clearBestTimes();
  closeResetBestDialog();
});

resetBestDialog.addEventListener("click", (event) => {
  if (event.target === resetBestDialog) {
    closeResetBestDialog();
  }
});

function startFireworks() {
  stopFireworks();
  const ctx = fireworksCanvas.getContext("2d");
  const particles = [];
  const burstsAt = [0, 180, 360, 560, 900, 1250, 1600, 2000, 2400, 2800, 3200, 3600];
  let started = 0;
  let last = performance.now();

  function resize() {
    fireworksCanvas.width = window.innerWidth;
    fireworksCanvas.height = window.innerHeight;
  }

  function burst() {
    const x = fireworksCanvas.width * (0.2 + Math.random() * 0.6);
    const y = fireworksCanvas.height * (0.18 + Math.random() * 0.28);
    const color = fireworkColors[randomInt(0, fireworkColors.length - 1)];
    for (let index = 0; index < 32; index += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.4 + Math.random() * 3.4;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        color,
        size: 1.4 + Math.random() * 2.2,
      });
    }
  }

  function frame(now) {
    const delta = Math.min(32, now - last);
    last = now;
    started += delta;
    ctx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);

    while (burstsAt.length && started >= burstsAt[0]) {
      burstsAt.shift();
      burst();
    }

    particles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += 0.05;
      particle.vx *= 0.985;
      particle.life -= 0.016;
      ctx.globalAlpha = Math.max(0, particle.life);
      ctx.fillStyle = particle.color;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.globalAlpha = 1;
    for (let index = particles.length - 1; index >= 0; index -= 1) {
      if (particles[index].life <= 0) {
        particles.splice(index, 1);
      }
    }

    if (started < 4800 || particles.length) {
      fireworksFrame = requestAnimationFrame(frame);
    } else {
      ctx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);
      fireworksFrame = 0;
    }
  }

  resize();
  fireworksFrame = requestAnimationFrame(frame);
}

function stopFireworks() {
  if (fireworksFrame) {
    cancelAnimationFrame(fireworksFrame);
    fireworksFrame = 0;
  }
  const ctx = fireworksCanvas.getContext("2d");
  ctx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);
}
