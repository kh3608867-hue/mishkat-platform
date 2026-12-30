import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getFirestore,
  collection,
  query,
  where,
  getDocs,
  doc,
  getDoc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDPGQuEjxFZQCzOPzzlr0P2W7dOUz2n4vo",
  authDomain: "mishkat-app-769d7.firebaseapp.com",
  projectId: "mishkat-app-769d7",
  storageBucket: "mishkat-app-769d7.firebasestorage.app",
  messagingSenderId: "813307875465",
  appId: "1:813307875465:web:3ef8f68d2bb21329f03658",
  measurementId: "G-13ZN26CFPQ"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
window.openLectures = async (gradeName, subjectName) => {
  const box = document.getElementById("gradePicked");
  if (!box) return;
  box.classList.remove("hidden");
  box.innerHTML = `<div style="color:#f5d87e;font-weight:800;">جاري تحميل محاضرات ${subjectName}...</div>`;

  try {
    const q = query(
      collection(db, "lectures"),
          where("grade", "==", gradeName)

    );
    const snap = await getDocs(q);
    if (snap.empty) {
      box.innerHTML =
        `<div style="color:#f5d87e;font-weight:800;margin-bottom:6px;">محاضرات ${subjectName} (${gradeName})</div>` +
        `<div style="color:#cbd5e1;font-size:13px;">لا توجد محاضرات مضافة بعد في Firestore لهذه المادة.</div>`;
      return;
    }
    const items = [];
        snap.forEach((d) => {
      const data = d.data();
      if (data.subject === subjectName) items.push(data);
    });

    box.innerHTML =
      `<div style="color:#f5d87e;font-weight:800;margin-bottom:10px;">محاضرات ${subjectName} (${gradeName})</div>` +
      items.map((lec) =>
        `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px;margin-top:8px;border-radius:12px;background:#0c172e;border:1px solid rgba(235,198,99,0.22);">` +
        `<span style="font-weight:700;font-size:13px;">🎬 ${lec.title || "محاضرة"}</span>` +
        `<a class="pill" style="padding:6px 10px;text-decoration:none;" href="${lec.url}" target="_blank" rel="noopener">مشاهدة</a>` +
        `</div>`
      ).join("");
  } catch (err) {
        box.innerHTML = `<div style="color:#f87171;font-size:13px;direction:ltr;text-align:left;">${err.code || "err"}: ${err.message || err}</div>`;

  }
};

window.verifyCodeInFirestore = async (code) => {
  const deviceId = localStorage.getItem("mishkat_device_id") || "web-device";
  const ref = doc(db, "activationCodes", code);
  const snap = await getDoc(ref);
  if (!snap.exists()) return { ok: false, reason: "الكود غير موجود في قاعدة البيانات." };
  const data = snap.data();
  if (data.used && data.deviceId && data.deviceId !== deviceId) {
    return { ok: false, reason: "هذا الكود مفعّل مسبقاً على جهاز آخر." };
  }
  await updateDoc(ref, { used: true, deviceId });
  return { ok: true };
};
