import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore, collection, getDocs, doc, getDoc, updateDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const app = initializeApp({
  apiKey: "AIzaSyDPGQuEjxFZQCzOPzzlr0P2W7dOUz2n4vo",
  authDomain: "mishkat-app-769d7.firebaseapp.com",
  projectId: "mishkat-app-769d7",
  storageBucket: "mishkat-app-769d7.firebasestorage.app",
  messagingSenderId: "813307875465",
  appId: "1:813307875465:web:3ef8f68d2bb21329f03658",
  measurementId: "G-13ZN26CFPQ"
});
const db = getFirestore(app);

window.backToSubjects = (gradeName) => {
  const card = Array.from(document.querySelectorAll(".grade-card")).find(
    (c) => c.querySelector(".grade-name")?.textContent.trim() === gradeName.trim()
  );
  if (card) card.click();
};
window.openLectures = async (gradeName, subjectName) => {
  const box = document.getElementById("gradePicked");
  if (!box) return;
  box.classList.remove("hidden");
  const backBtn = `<button type="button" class="pill" style="margin-bottom:10px;padding:6px 12px;font-size:11px;" onclick="backToSubjects('${gradeName}')">→ رجوع لمواد ${gradeName}</button>`;
  box.innerHTML = backBtn + `<div style="color:#f5d87e;font-weight:800;">جاري تحميل محاضرات ${subjectName}...</div>`;
  try {
    const snap = await getDocs(collection(db, "lectures"));
    const items = [];
    snap.forEach((d) => {
      const data = d.data();
      if ((data.grade || "").trim() === gradeName.trim() && (data.subject || "").trim() === subjectName.trim()) items.push(data);
    });
    box.innerHTML = backBtn +
      `<div style="color:#f5d87e;font-weight:800;margin-bottom:8px;">محاضرات ${subjectName} (${gradeName})</div>` +
      (items.length
        ? items.map((l) => `<div style="display:flex;align-items:center;justify-content:space-between;padding:10px;margin-top:8px;border-radius:12px;background:#0c172e;border:1px solid rgba(235,198,99,0.22);"><span style="font-weight:700;font-size:13px;">🎬 ${(l.title || "محاضرة").trim()}</span><a class="pill" style="padding:6px 10px;text-decoration:none;" href="${(l.url || "").trim()}" target="_blank" rel="noopener">مشاهدة</a></div>`).join("")
        : `<div style="color:#cbd5e1;font-size:13px;">لا توجد محاضرات مضافة بعد.</div>`);
  } catch (err) {
    box.innerHTML = backBtn + `<div style="color:#f87171;font-size:13px;direction:ltr;text-align:left;">${err.code || "err"}: ${err.message || err}</div>`;
  }
};

window.verifyCodeInFirestore = async (code) => {
  const deviceId = localStorage.getItem("mishkat_device_id") || "web-device";
  const ref = doc(db, "activationCodes", code);
  const snap = await getDoc(ref);
  if (!snap.exists()) return { ok: false, reason: "الكود غير موجود في قاعدة البيانات." };
  const data = snap.data();
  if (data.used && data.deviceId && data.deviceId !== deviceId) return { ok: false, reason: "هذا الكود مفعّل مسبقاً على جهاز آخر." };
  await updateDoc(ref, { used: true, deviceId });
  return { ok: true };
};
