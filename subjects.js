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
};

window.openLectures = (gradeName, subjectName) => {
  const box = document.getElementById("gradePicked");
  if (!box) return;
  box.innerHTML =
    `<div style="color:#f5d87e;font-weight:800;margin-bottom:8px;">محاضرات ${subjectName} (${gradeName})</div>` +
    `<div style="color:#cbd5e1;font-size:13px;line-height:1.7;">هذا القسم جاهز لعرض فيديوهات المحاضرات (وتحميلها للمشاهدة أوفلاين لمدة 3 أيام) بمجرد ربط روابط الفيديو من Firebase.</div>`;
};

document.addEventListener("click", (e) => {
  const card = e.target.closest(".grade-card");
  if (!card) return;
  const gradeName = card.querySelector(".grade-name").textContent.trim();
  const list = gradeSubjects[gradeName] || sciList.slice(0, 4);

  setTimeout(() => {
    const box = document.getElementById("gradePicked");
    if (!box) return;
    box.classList.remove("hidden");
    box.innerHTML =
      `<div style="color:#f5d87e;font-weight:800;margin-bottom:10px;">مواد ${gradeName}:</div>` +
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
