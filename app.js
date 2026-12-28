const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;
const OFFLINE_KEY = "mishkat_offline_until";
const NOTES_KEY = "mishkat_smart_notes";

const tabLogin = document.getElementById("tabLogin");
const tabRegister = document.getElementById("tabRegister");
const submitBtn = document.getElementById("submitBtn");
const authTitle = document.getElementById("authTitle");
const authSubtitle = document.getElementById("authSubtitle");
const identityInput = document.getElementById("identityInput");
const passwordInput = document.getElementById("passwordInput");
const authMsg = document.getElementById("authMsg");
let mode = "login";

tabLogin.onclick = () => {
  mode = "login";
  tabLogin.classList.add("active");
  tabRegister.classList.remove("active");
  authTitle.textContent = "بوابة الدخول الآمنة";
  authSubtitle.textContent = "سجل دخولك لحفظ تقدمك، اختباراتك، واشتراكك";
  submitBtn.textContent = "دخول إلى المنصة 👑";
  authMsg.textContent = "";
};

tabRegister.onclick = () => {
  mode = "register";
  tabRegister.classList.add("active");
  tabLogin.classList.remove("active");
  authTitle.textContent = "إنشاء حساب جديد";
  authSubtitle.textContent = "أنشئ حسابك لحفظ تقدمك، اختباراتك، واشتراكك";
  submitBtn.textContent = "إنشاء الحساب 👑";
  authMsg.textContent = "";
};
const stageData = {
  prep: [
    { name: "الرابع العلمي", icon: "🔬" },
    { name: "الرابع الأدبي", icon: "⚖️" },
    { name: "الخامس العلمي", icon: "🧬" },
    { name: "الخامس الأدبي", icon: "📜" },
    { name: "السادس العلمي", icon: "👑", min: true },
    { name: "السادس الأدبي", icon: "🏛️", min: true }
  ],
  middle: [
    { name: "الأول المتوسط", icon: "📘" },
    { name: "الثاني المتوسط", icon: "📐" },
    { name: "الثالث المتوسط", icon: "👑", min: true }
  ],
  primary: [
    { name: "الأول الابتدائي", icon: "✏️" },
    { name: "الثاني الابتدائي", icon: "📖" },
    { name: "الثالث الابتدائي", icon: "🧮" },
    { name: "الرابع الابتدائي", icon: "🌍" },
    { name: "الخامس الابتدائي", icon: "🔬" },
    { name: "السادس الابتدائي", icon: "👑", min: true }
  ]
};

function drawGrades(stageKey) {
  const grid = document.getElementById("gradesGrid");
  grid.innerHTML = "";
  stageData[stageKey].forEach((g) => {
    const card = document.createElement("div");
    card.className = "grade-card" + (g.min ? " ministerial" : "");
    card.innerHTML = `${g.min ? '<span class="min-badge">مرحلة وزارية</span>' : ""}<span class="grade-icon">${g.icon}</span><div class="grade-name">${g.name}</div>`;
    card.onclick = () => {
      const box = document.getElementById("gradePicked");
      box.classList.remove("hidden");
      box.innerHTML = `تم اختيار <strong>${g.name}</strong> بنجاح.`;
    };
    grid.appendChild(card);
  });
}function switchTab(tabId) {
  ["tabGrades", "tabAi", "tabOffline", "tabVip"].forEach((id) => {
    document.getElementById(id).classList.toggle("hidden", id !== tabId);
  });
  document.querySelectorAll(".nav-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tabId);
  });
}
window.switchTab = switchTab;

function openApp(label) {
  document.getElementById("authCard").classList.add("hidden");
  document.body.classList.add("in-app");
  document.getElementById("appScreen").classList.remove("hidden");
  document.getElementById("bottomNav").classList.remove("hidden");
  document.getElementById("userStatusBox").textContent = `الحالة الحالية: ${label}`;
  drawGrades("prep");
  loadAiQuestion();
  refreshOffline();
  renderNotes();
}

document.getElementById("authForm").onsubmit = (e) => {
  e.preventDefault();
  const idVal = identityInput.value.trim();
  const passVal = passwordInput.value.trim();
  if (!idVal) { authMsg.textContent = "أدخل رقم الهاتف أو البريد الإلكتروني أولاً."; return; }
  if (passVal.length < 6) { authMsg.textContent = "كلمة المرور يجب أن تكون 6 أحرف أو أكثر."; return; }
  openApp(mode === "login" ? `مسجّل دخول: ${idVal}` : `حساب جديد: ${idVal}`);
};

document.getElementById("guestBtn").onclick = () => openApp("دخول كضيف (محدود)");

document.getElementById("logoutBtn").onclick = () => {
  document.body.classList.remove("in-app");
  document.getElementById("appScreen").classList.add("hidden");
  document.getElementById("bottomNav").classList.add("hidden");
  document.getElementById("authCard").classList.remove("hidden");
};

document.querySelectorAll(".pill").forEach((p) => {
  p.onclick = () => {
    document.querySelectorAll(".pill").forEach((x) => x.classList.remove("active"));
    p.classList.add("active");
    drawGrades(p.dataset.stage);
  };
});

document.querySelectorAll(".nav-btn").forEach((b) => {
  b.onclick = () => switchTab(b.dataset.tab);
});const aiBank = [
  { q: "ما مشتقة الدالة f(x) = x² بالنسبة إلى x؟", opts: ["2x", "x", "x²"], ans: "2x", keys: ["2x", "اثنين"], why: "نضرب بالأس (2) ونطرح من الأس واحداً فتصبح 2x." },
  { q: "ما وحدة قياس القوة في النظام الدولي (SI)؟", opts: ["النيوتن", "الجول", "الواط"], ans: "النيوتن", keys: ["نيوتن", "newton"], why: "وحدة القوة هي النيوتن (N)، بينما الجول للطاقة والواط للقدرة." },
  { q: "في أي عضية يحدث التنفس الخلوي وإنتاج ATP؟", opts: ["الميتوكوندريا", "الرايبوسوم", "جهاز كولجي"], ans: "الميتوكوندريا", keys: ["ميتوكوندريا", "ميتوكندريا"], why: "الميتوكوندريا مسؤولة عن إنتاج الطاقة على شكل ATP." }
];
let aiIdx = 0;

function showAiResult(ok, given, item) {
  const box = document.getElementById("aiReplyBox");
  box.classList.remove("hidden");
  box.style.borderColor = ok ? "rgba(16,185,129,0.5)" : "rgba(239,68,68,0.5)";
  box.innerHTML = ok
    ? `<strong style="color:#34d399;">إجابة صحيحة!</strong> (${given})<br>${item.why}`
    : `<strong style="color:#f87171;">إجابتك غير دقيقة:</strong> ${given}<br><strong>التصحيح:</strong> ${item.ans}<br>${item.why}`;
}

function loadAiQuestion() {
  const item = aiBank[aiIdx];
  document.getElementById("aiQText").textContent = item.q;
  document.getElementById("aiFreeInput").value = "";
  document.getElementById("aiReplyBox").classList.add("hidden");
  const wrap = document.getElementById("aiQOpts");
  wrap.innerHTML = "";
  item.opts.forEach((opt) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "pill";
    b.textContent = opt;
    b.onclick = () => showAiResult(opt === item.ans, opt, item);
    wrap.appendChild(b);
  });
}

document.getElementById("aiCheckBtn").onclick = () => {
  const val = document.getElementById("aiFreeInput").value.trim();
  if (!val) return;
  const item = aiBank[aiIdx];
  showAiResult(item.keys.some((k) => val.toLowerCase().includes(k)), val, item);
};

document.getElementById("aiNextBtn").onclick = () => {
  aiIdx = (aiIdx + 1) % aiBank.length;
  loadAiQuestion();
};
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

function refreshOffline() {
  const rem = Number(localStorage.getItem(OFFLINE_KEY) || 0) - Date.now();
  const box = document.getElementById("offlineBox");
  if (rem > 0) {
    const h = Math.floor(rem / 3600000);
    const m = Math.floor((rem % 3600000) / 60000);
    box.innerHTML = `الأوفلاين مفعّل. المتبقي: <strong>${h} ساعة و ${m} دقيقة</strong>.`;
  } else {
    box.textContent = "الأوفلاين غير مفعّل بعد.";
  }
}

document.getElementById("activateOfflineBtn").onclick = async () => {
  localStorage.setItem(OFFLINE_KEY, String(Date.now() + THREE_DAYS_MS));
  if ("caches" in window) {
    const cache = await caches.open("mishkat-offline-v1");
    await cache.addAll(["./", "./index.html", "./style.css", "./app.js", "./icon-192.png", "./manifest.json"]).catch(() => {});
  }
  refreshOffline();
};

function renderNotes() {
  const list = document.getElementById("notesList");
  const notes = JSON.parse(localStorage.getItem(NOTES_KEY) || "[]");
  if (!notes.length) {
    list.innerHTML = `<div class="inner-box">لا توجد ملازم محفوظة بعد.</div>`;
    return;
  }
  list.innerHTML = notes.map((n, i) => `<div class="inner-box"><strong style="color:#f3d26b;">${n.title}</strong><br>${n.body}<br><button type="button" class="ad-remove" onclick="deleteNote(${i})">حذف</button></div>`).join("");
}

window.deleteNote = (i) => {
  const notes = JSON.parse(localStorage.getItem(NOTES_KEY) || "[]");
  notes.splice(i, 1);
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  renderNotes();
};

document.getElementById("addNoteBtn").onclick = () => {
  const title = document.getElementById("noteTitle").value.trim();
  const body = document.getElementById("noteBody").value.trim();
  if (!title || !body) return;
  const notes = JSON.parse(localStorage.getItem(NOTES_KEY) || "[]");
  notes.unshift({ title, body });
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  document.getElementById("noteTitle").value = "";
  document.getElementById("noteBody").value = "";
  renderNotes();
};


