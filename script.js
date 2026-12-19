/* ===== إعدادات اللعبة ===== */
const WIN_SCORE = 10;       // أول واحد يوصل لـ 10 يكسب
const POINTS = 2;           // كل إجابة صح = نقطتين
const TIMER_SECONDS = 30;   // وقت السؤال

/* ===== الكروت: عدّل أو زوّد براحتك ===== */
const QUESTIONS = [
  { q: "ما هي عاصمة أستراليا؟", a: "كانبرا" },
  { q: "كم عدد أضلاع المسدس؟", a: "6" },
  { q: "ما هو أكبر كوكب في المجموعة الشمسية؟", a: "المشتري" },
  { q: "من هو مخترع المصباح الكهربائي؟", a: "توماس إديسون" },
  { q: "ما هو أطول نهر في أفريقيا؟", a: "نهر النيل" },
  { q: "كم عدد لاعبي فريق كرة القدم داخل الملعب؟", a: "11 لاعب" },
  { q: "ما هو أسرع حيوان بري؟", a: "الفهد" },
  { q: "في أي عام قامت ثورة يوليو في مصر؟", a: "1952" },
  { q: "ما هي أصغر قارة في العالم؟", a: "أستراليا" },
  { q: "ما هو العنصر الكيميائي الذي رمزه Au؟", a: "الذهب" },
  { q: "كم يوم في السنة الكبيسة؟", a: "366 يوم" },
  { q: "ما هو أكبر محيط في العالم؟", a: "المحيط الهادئ" },
  { q: "من رسم لوحة الموناليزا؟", a: "ليوناردو دا فينشي" },
  { q: "ما هي عاصمة اليابان؟", a: "طوكيو" },
  { q: "كم عدد ألوان قوس قزح؟", a: "7 ألوان" },
  { q: "ما هو الحيوان الملقب بسفينة الصحراء؟", a: "الجمل" },
  { q: "كم ثانية في الساعة الواحدة؟", a: "3600 ثانية" },
  { q: "أي دولة فازت بكأس العالم 2022؟", a: "الأرجنتين" },
  { q: "ما هو أكبر عضو في جسم الإنسان؟", a: "الجلد" },
  { q: "ما هو الغاز الذي نتنفسه ونحتاجه للحياة؟", a: "الأكسجين" },
  { q: "كم عدد سور القرآن الكريم؟", a: "114 سورة" },
  { q: "ما هي أصغر دولة في العالم مساحةً؟", a: "الفاتيكان" },
  { q: "من هو الملقب بأمير الشعراء؟", a: "أحمد شوقي" },
  { q: "كم ناتج 12 × 12؟", a: "144" },
  { q: "ما هو أعلى جبل في العالم؟", a: "إيفرست" },
  { q: "كم عدد عظام جسم الإنسان البالغ؟", a: "206 عظمة" },
  { q: "ما هي عاصمة المغرب؟", a: "الرباط" },
  { q: "ما هو أقرب كوكب إلى الشمس؟", a: "عطارد" },
  { q: "كم عدد قلوب الأخطبوط؟", a: "3 قلوب" }
];

const RIDDLES = [
  { q: "شيء كلما أخذت منه كبر، ما هو؟", a: "الحفرة" },
  { q: "له أسنان ولا يعض، ما هو؟", a: "المشط" },
  { q: "أمشي بلا أرجل وأبكي بلا عيون، ما أنا؟", a: "السحاب" },
  { q: "شيء يكتب ولا يقرأ، ما هو؟", a: "القلم" },
  { q: "ما الشيء الذي يسمع بلا أذن ويتكلم بلا لسان؟", a: "الصدى" },
  { q: "بيت ليس له أبواب ولا نوافذ، ما هو؟", a: "بيت الشعر" },
  { q: "ما هو الشيء الذي لا يمشي إلا بالضرب؟", a: "المسمار" },
  { q: "ما هو الشيء الذي له مفاتيح ولكنه لا يفتح أي باب؟", a: "البيانو أو لوحة المفاتيح" },
  { q: "ما هو الشيء الذي كلما جفّ ازداد بللًا؟", a: "المنشفة" },
  { q: "ما الشيء الذي يمكنك كسره دون أن تلمسه؟", a: "الوعد" },
  { q: "ما هو الشيء الذي له رقبة وليس له رأس؟", a: "الزجاجة" },
  { q: "ما هو الحرف الموجود في وسط كلمة باريس؟", a: "حرف الراء" },
  { q: "ما هو الشيء الذي يكون أمامك دائمًا ولا تستطيع رؤيته؟", a: "المستقبل" },
  { q: "عندي مدن بلا بيوت، وجبال بلا أشجار، وماء بلا أسماك، ما أنا؟", a: "الخريطة" },
  { q: "له أربع أرجل ولا يمشي، ما هو؟", a: "الكرسي أو الطاولة" },
  { q: "ما هو الشيء الذي يسافر حول العالم وهو ثابت في مكانه؟", a: "الطابع البريدي" },
  { q: "ما هو الشيء الذي كلما زاد نقص؟", a: "العمر" },
  { q: "ما هو الحرف الموجود في منتصف كلمة الشهر؟", a: "حرف الهاء" }
];

const HOKMS = [
  "قلّد صوت حيوان يختاره الفايز لمدة 10 ثواني.",
  "احكي موقف محرج حصل لك قبل كده.",
  "اتكلم بصوت طفل صغير لمدة دقيقة كاملة.",
  "اعمل 10 تمارين ضغط.",
  "مثّل مشهد درامي من فيلم، والباقي يخمّنوا اسم الفيلم.",
  "قلّد واحد من الموجودين، والباقي يخمّنوا مين.",
  "ارقص رقصة يختارها الفايز لمدة 20 ثانية.",
  "اتكلم بلهجة غير لهجتك لمدة 3 دقايق.",
  "قول حروف الأبجدية بالعكس من غير ما تغلط.",
  "اعمل إعلان تجاري لأي حاجة موجودة قدامك في 30 ثانية.",
  "مدح الفايز بقصيدة ارتجالية من 4 جمل.",
  "امشي زي البطريق لحد آخر الأوضة وارجع.",
  "قول 5 حاجات حلوة في الفايز.",
  "اتكلم 30 ثانية من غير ما تقول كلمة \"أنا\".",
  "اعمل تعليق رياضي على واحد وهو بيعمل حاجة عادية.",
  "كن خادم الفايز لمدة 3 دقايق (جيب له مية وخدمه).",
  "غنّي أغنية بصوت أوبرا.",
  "اعمل أغرب وش تقدر عليه وخلّي الكل يصوّره.",
  "قول اسم 10 دول تبدأ بحرف يختاره الفايز في 20 ثانية.",
  "اتكلم وإنت ماسك مناخيرك لمدة دقيقة."
];

/* ===== أدوات مساعدة ===== */
const $ = (id) => document.getElementById(id);

function h(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function show(id) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  $(id).classList.add("active");
  window.scrollTo(0, 0);
}

/* ===== حالة اللعبة ===== */
const state = {
  mode: "duel",     // duel = 1 ضد 1 ، teams = فرق
  names: [],
  units: [],        // كل عنصر: { label, members, score }
  deck: [],
  hokmDeck: [],
  timer: null
};

/* ===== شاشة الإعداد ===== */
function playerTotal() {
  return state.mode === "duel" ? 2 : parseInt($("playerCount").value, 10);
}

function renderNameInputs() {
  const box = $("nameInputs");
  const old = Array.from(box.querySelectorAll("input")).map((i) => i.value);
  box.replaceChildren();
  const total = playerTotal();
  for (let i = 0; i < total; i++) {
    const inp = h("input");
    inp.type = "text";
    inp.maxLength = 20;
    inp.placeholder = "اسم اللاعب " + (i + 1);
    inp.value = old[i] || "";
    box.appendChild(inp);
  }
}

document.querySelectorAll(".mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.mode = btn.dataset.mode;
    document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b === btn));
    $("countRow").classList.toggle("hidden", state.mode === "duel");
    $("setupError").textContent = "";
    renderNameInputs();
  });
});

$("playerCount").addEventListener("change", renderNameInputs);

$("startBtn").addEventListener("click", () => {
  const names = Array.from($("nameInputs").querySelectorAll("input")).map((i) => i.value.trim());
  if (names.some((n) => !n)) {
    $("setupError").textContent = "اكتب أسماء كل اللاعبين الأول.";
    return;
  }
  if (new Set(names).size !== names.length) {
    $("setupError").textContent = "في اسمين متكررين، غيّر واحد منهم.";
    return;
  }
  $("setupError").textContent = "";
  state.names = names;
  if (state.mode === "duel") {
    buildUnits();
    startGame();
  } else {
    buildUnits();
    renderDraw();
    show("screen-draw");
  }
});

/* بناء اللاعبين أو الفرق (القرعة العشوائية) */
function buildUnits() {
  if (state.mode === "duel") {
    state.units = state.names.map((n) => ({ label: n, members: [n], score: 0 }));
  } else {
    const mixed = shuffle(state.names);
    state.units = [];
    for (let i = 0; i < mixed.length; i += 2) {
      state.units.push({
        label: "فريق " + (i / 2 + 1),
        members: [mixed[i], mixed[i + 1]],
        score: 0
      });
    }
  }
}

/* ===== شاشة القرعة ===== */
function renderDraw() {
  const list = $("teamsList");
  list.replaceChildren();
  state.units.forEach((u, i) => {
    const c = h("div", "team-card");
    c.style.animationDelay = i * 0.18 + "s";
    c.appendChild(h("strong", "", u.label));
    c.appendChild(h("span", "", u.members.join("  +  ")));
    list.appendChild(c);
  });
}

$("redrawBtn").addEventListener("click", () => {
  buildUnits();
  renderDraw();
});

$("playBtn").addEventListener("click", startGame);

/* ===== اللعب ===== */
function startGame() {
  state.deck = [];
  renderScoreboard();
  renderIdle();
  show("screen-game");
}

function renderScoreboard() {
  const sb = $("scoreboard");
  sb.replaceChildren();
  state.units.forEach((u) => {
    const item = h("div", "score-item");
    const top = h("div", "score-top");
    const nameBox = h("div");
    nameBox.appendChild(h("div", "score-name", u.label));
    if (state.mode === "teams") nameBox.appendChild(h("div", "score-members", u.members.join(" + ")));
    top.appendChild(nameBox);
    top.appendChild(h("div", "score-num", String(u.score)));
    item.appendChild(top);
    const bar = h("div", "bar");
    const fill = h("span");
    fill.style.width = Math.min(100, (u.score / WIN_SCORE) * 100) + "%";
    bar.appendChild(fill);
    item.appendChild(bar);
    sb.appendChild(item);
  });
}

function nextCard() {
  if (state.deck.length === 0) {
    state.deck = shuffle([
      ...QUESTIONS.map((c) => ({ ...c, type: "سؤال", cls: "q" })),
      ...RIDDLES.map((c) => ({ ...c, type: "لغز", cls: "r" }))
    ]);
  }
  return state.deck.pop();
}

function stopTimer() {
  if (state.timer) {
    clearInterval(state.timer);
    state.timer = null;
  }
}

function renderIdle() {
  stopTimer();
  const area = $("cardArea");
  area.replaceChildren();
  area.appendChild(h("div", "card back", "🃏"));
  const btn = h("button", "primary", "اسحب كارت");
  btn.addEventListener("click", drawCard);
  area.appendChild(btn);
}

function drawCard() {
  const card = nextCard();
  const area = $("cardArea");
  area.replaceChildren();

  const face = h("div", "card flip");
  face.appendChild(h("span", "badge " + card.cls, card.type));
  face.appendChild(h("div", "card-text", card.q));
  const timerEl = h("div", "timer", String(TIMER_SECONDS));
  face.appendChild(timerEl);
  area.appendChild(face);

  startTimer(timerEl);

  const reveal = h("button", "primary", "اعرض الإجابة");
  reveal.addEventListener("click", () => revealAnswer(card, face, timerEl, reveal));
  area.appendChild(reveal);
}

function startTimer(el) {
  stopTimer();
  let t = TIMER_SECONDS;
  state.timer = setInterval(() => {
    t--;
    if (t <= 0) {
      stopTimer();
      el.textContent = "⏰ خلص الوقت";
      el.classList.add("late");
      if (navigator.vibrate) navigator.vibrate(300);
      return;
    }
    el.textContent = String(t);
    if (t <= 5) el.classList.add("late");
  }, 1000);
}

function revealAnswer(card, face, timerEl, revealBtn) {
  stopTimer();
  timerEl.remove();
  revealBtn.remove();
  face.appendChild(h("div", "answer", "الإجابة: " + card.a));

  const area = $("cardArea");
  area.appendChild(h("div", "award-title", "مين جاوب صح؟ (+" + POINTS + " نقطة)"));
  state.units.forEach((u, i) => {
    const b = h("button", "award-btn", u.label);
    if (state.mode === "teams") b.appendChild(h("small", "", u.members.join(" + ")));
    b.addEventListener("click", () => award(i));
    area.appendChild(b);
  });
  const none = h("button", "award-btn none", "محدش جاوب صح");
  none.addEventListener("click", renderIdle);
  area.appendChild(none);
}

function award(i) {
  state.units[i].score += POINTS;
  renderScoreboard();
  if (state.units[i].score >= WIN_SCORE) {
    endGame(i);
  } else {
    renderIdle();
  }
}

/* ===== الفوز والحكم ===== */
function nextHokm() {
  if (state.hokmDeck.length === 0) state.hokmDeck = shuffle(HOKMS);
  return state.hokmDeck.pop();
}

function endGame(winnerIdx) {
  stopTimer();
  const winner = state.units[winnerIdx];
  const box = $("winArea");
  box.replaceChildren();
  const wrap = h("div", "win-box");
  wrap.appendChild(h("div", "trophy", "🏆"));
  wrap.appendChild(h("div", "", "الفايز"));
  wrap.appendChild(h("div", "win-name", winner.label));
  if (state.mode === "teams") wrap.appendChild(h("div", "", winner.members.join(" + ")));
  box.appendChild(wrap);

  const others = state.units.map((u, i) => ({ u, i })).filter((x) => x.i !== winnerIdx);

  if (others.length === 1) {
    showHokm(box, others[0].u);
  } else {
    box.appendChild(h("div", "loser-line", "اختار مين اللي هينفذ الحكم:"));
    others.forEach(({ u }) => {
      const b = h("button", "pick-btn", u.label + (state.mode === "teams" ? " (" + u.members.join(" + ") + ")" : ""));
      b.addEventListener("click", () => {
        box.replaceChildren(wrap);
        showHokm(box, u);
      });
      box.appendChild(b);
    });
  }
  show("screen-win");
}

function showHokm(box, loser) {
  box.appendChild(h("div", "loser-line", "الحكم على: " + loser.label + (state.mode === "teams" ? " (" + loser.members.join(" + ") + ")" : "")));
  const card = h("div", "card flip");
  card.appendChild(h("span", "badge h", "كارت حكم"));
  card.appendChild(h("div", "card-text", nextHokm()));
  box.appendChild(card);

  const again = h("button", "secondary", "كارت حكم تاني");
  again.addEventListener("click", () => {
    card.querySelector(".card-text").textContent = nextHokm();
    card.classList.remove("flip");
    void card.offsetWidth;
    card.classList.add("flip");
  });
  box.appendChild(again);

  const row = h("div", "row");
  const same = h("button", "primary", "العب تاني بنفس الأسماء");
  same.addEventListener("click", () => {
    buildUnits();
    if (state.mode === "teams") {
      renderDraw();
      show("screen-draw");
    } else {
      startGame();
    }
  });
  const fresh = h("button", "secondary", "لعبة جديدة");
  fresh.addEventListener("click", () => show("screen-setup"));
  row.appendChild(same);
  row.appendChild(fresh);
  box.appendChild(row);
}

/* ===== بداية الصفحة ===== */
renderNameInputs();
