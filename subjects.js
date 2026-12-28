const gradeSubjects = {
  "السادس العلمي": [
    { name: "التربية الإسلامية", icon: "🕌" },
    { name: "اللغة العربية", icon: "📖" },
    { name: "اللغة الإنكليزية", icon: "🔤" },
    { name: "الرياضيات", icon: "📐" },
    { name: "الفيزياء", icon: "⚡" },
    { name: "الكيمياء", icon: "🧪" },
    { name: "الأحياء", icon: "🧬" }
  ],
  "السادس الأدبي": [
    { name: "التربية الإسلامية", icon: "🕌" },
    { name: "اللغة العربية", icon: "📖" },
    { name: "اللغة الإنكليزية", icon: "🔤" },
    { name: "التاريخ", icon: "📜" },
    { name: "الجغرافية", icon: "🌍" },
    { name: "الاقتصاد", icon: "📊" },
    { name: "الرياضيات", icon: "📐" }
  ]
};

document.addEventListener("click", (e) => {
  const card = e.target.closest(".grade-card");
  if (!card) return;
  const gradeName = card.querySelector(".grade-name").textContent.trim();
  const list = gradeSubjects[gradeName] || [
    { name: "التربية الإسلامية", icon: "🕌" },
    { name: "اللغة العربية", icon: "📖" },
    { name: "اللغة الإنكليزية", icon: "🔤" },
    { name: "الرياضيات", icon: "📐" }
  ];

  setTimeout(() => {
    const box = document.getElementById("gradePicked");
    if (!box) return;
    box.classList.remove("hidden");
    box.innerHTML =
      `<div style="color:#f5d87e;font-weight:800;margin-bottom:10px;">مواد ${gradeName}:</div>` +
      list.map((s) =>
        `<div style="display:flex;align-items:center;justify-content:space-between;padding:10px;margin-top:8px;border-radius:12px;background:#0c172e;border:1px solid rgba(235,198,99,0.22);">` +
        `<span style="font-weight:700;">${s.icon} ${s.name}</span>` +
        `<span style="display:flex;gap:6px;">` +
        `<button type="button" class="pill" style="padding:6px 10px;" onclick="switchTab('tabAi')">اختبار</button>` +
        `<button type="button" class="pill" style="padding:6px 10px;" onclick="switchTab('tabOffline')">ملازم</button>` +
        `</span></div>`
      ).join("");
  }, 20);
});
