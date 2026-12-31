const sci = ["🕌 التربية الإسلامية", "📖 اللغة العربية", "🔤 اللغة الإنكليزية", "📐 الرياضيات", "⚡ الفيزياء", "🧪 الكيمياء", "🧬 الأحياء"];
const lit = ["🕌 التربية الإسلامية", "📖 اللغة العربية", "🔤 اللغة الإنكليزية", "📜 التاريخ", "🌍 الجغرافية", "📊 الاقتصاد", "📐 الرياضيات"];
const map = { "الرابع العلمي": sci, "الخامس العلمي": sci, "السادس العلمي": sci, "الرابع الأدبي": lit, "الخامس الأدبي": lit, "السادس الأدبي": lit };

window.backToGrades = () => {
  ["gradesGrid", ".stage-pills", ".stage-heading"].forEach((s) => {
    const el = s.startsWith(".") ? document.querySelector(s) : document.getElementById(s);
    if (el) el.classList.remove("hidden");
  });
  document.getElementById("gradePicked")?.classList.add("hidden");
};
document.addEventListener("click", (e) => {
  const card = e.target.closest(".grade-card");
  if (!card) return;
  const g = card.querySelector(".grade-name").textContent.trim();
  const ic = card.querySelector(".grade-icon").textContent.trim();
  const list = map[g] || sci.slice(0, 4);
  setTimeout(() => {
    ["gradesGrid", ".stage-pills", ".stage-heading"].forEach((s) => {
      const el = s.startsWith(".") ? document.querySelector(s) : document.getElementById(s);
      if (el) el.classList.add("hidden");
    });
    const box = document.getElementById("gradePicked");
    if (!box) return;
    box.classList.remove("hidden");
    box.innerHTML =
      `<div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:10px;border-bottom:1px solid rgba(235,198,99,0.28);">` +
      `<b style="color:#f5d87e;font-size:16px;">${ic} ${g}</b>` +
      `<button type="button" class="pill" style="padding:5px 10px;font-size:11px;" onclick="backToGrades()">→ رجوع للصفوف</button></div>` +
      list.map((item) => {
        const name = item.slice(item.indexOf(" ") + 1);
        return `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:9px;margin-top:8px;border-radius:12px;background:#0c172e;border:1px solid rgba(235,198,99,0.22);">` +
          `<span style="font-size:13px;font-weight:700;">${item}</span>` +
          `<span style="display:flex;gap:4px;">` +
          `<button type="button" class="pill" style="padding:5px 8px;font-size:11px;" onclick="openLectures('${g}','${name}')">محاضرات</button>` +
          `<button type="button" class="pill" style="padding:5px 8px;font-size:11px;" onclick="switchTab('tabAi')">اختبار</button>` +
          `<button type="button" class="pill" style="padding:5px 8px;font-size:11px;" onclick="switchTab('tabOffline')">ملازم</button>` +
          `</span></div>`;
      }).join("");
  }, 25);
});
