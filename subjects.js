const sciList = [
  { name: "التربية الإسلامية", icon: "🕌" },
  { name: "اللغة العربية", icon: "📖" },
  { name: "اللغة الإنكليزية", icon: "🔤" },
  { name: "الرياضيات", icon: "📐" },
  { name: "الفيزياء", icon: "⚡" },
  { name: "الكيمياء", icon: "🧪" },
  { name: "الأحياء", icon: "🧬" }
];

const litList = [
  { name: "التربية الإسلامية", icon: "🕌" },
  { name: "اللغة العربية", icon: "📖" },
  { name: "اللغة الإنكليزية", icon: "🔤" },
  { name: "التاريخ", icon: "📜" },
  { name: "الجغرافية", icon: "🌍" },
  { name: "الاقتصاد", icon: "📊" },
  { name: "الرياضيات", icon: "📐" }
];

const gradeSubjects = {
  "الرابع العلمي": sciList,
  "الخامس العلمي": sciList,
  "السادس العلمي": sciList,
  "الرابع الأدبي": litList,
  "الخامس الأدبي": litList,
  "السادس الأدبي": litList
};window.backToGrades = () => {
  const grid = document.getElementById("gradesGrid");
  const pills = document.querySelector(".stage-pills");
  const heading = document.querySelector(".stage-heading");
  const box = document.getElementById("gradePicked");
  if (grid) grid.classList.remove("hidden");
  if (pills) pills.classList.remove("hidden");
  if (heading) heading.classList.remove("hidden");
  if (box) box.classList.add("hidden");
};

window.openLectures = (gradeName, subjectName) => {
  const box = document.getElementById("gradePicked");
  if (!box) return;
  box.innerHTML =
    `<button type="button" class="pill" style="margin-bottom:10px;padding:6px 12px;" onclick="backToGrades()">→ رجوع للصفوف</button>` +
    `<div style="color:#f5d87e;font-weight:800;margin-bottom:8px;">محاضرات ${subjectName} (${gradeName})</div>` +
    `<div style="color:#cbd5e1;font-size:13px;">جاري التحميل...</div>`;
};

document.addEventListener("click", (e) => {
  const card = e.target.closest(".grade-card");
  if (!card) return;
  const gradeName = card.querySelector(".grade-name").textContent.trim();
  const gradeIcon = card.querySelector(".grade-icon").textContent.trim();
  const list = gradeSubjects[gradeName] || sciList.slice(0, 4);

  setTimeout(() => {
    const grid = document.getElementById("gradesGrid");
    const pills = document.querySelector(".stage-pills");
    const heading = document.querySelector(".stage-heading");
    const box = document.getElementById("gradePicked");
    if (!box) return;
    if (grid) grid.classList.add("hidden");
    if (pills) pills.classList.add("hidden");
    if (heading) heading.classList.add("hidden");
    box.classList.remove("hidden");
    box.innerHTML =
      `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:12px;margin-bottom:10px;border-bottom:1px solid rgba(235,198,99,0.28);">` +
      `<div style="color:#f5d87e;font-size:17px;font-weight:900;">${gradeIcon} ${gradeName}</div>` +
      `<button type="button" class="pill" style="padding:6px 12px;font-size:11px;" onclick="backToGrades()">→ رجوع للصفوف</button>` +
      `</div>` +
      list.map((s) =>
        `<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:10px;margin-top:8px;border-radius:12px;background:#0c172e;border:1px solid rgba(235,198,99,0.22);">` +
        `<span style="font-weight:700;font-size:13px;">${s.icon} ${s.name}</span>` +
        `<span style="display:flex;gap:5px;">` +
        `<button type="button" class="pill" style="padding:5px 8px;font-size:11px;" onclick="openLectures('${gradeName}','${s.name}')">محاضرات</button>` +
        `<button type="button" class="pill" style="padding:5px 8px;font-size:11px;" onclick="switchTab('tabAi')">اختبار</button>` +
        `<button type="button" class="pill" style="padding:5px 8px;font-size:11px;" onclick="switchTab('tabOffline')">ملازم</button>` +
        `</span></div>`
      ).join("");
  }, 20);
});

