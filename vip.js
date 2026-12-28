const VIP_KEY = "mishkat_vip_code";
const VIP_DEVICE_KEY = "mishkat_device_id";

function getDeviceToken() {
  let id = localStorage.getItem(VIP_DEVICE_KEY);
  if (!id) {
    const arr = new Uint8Array(8);
    crypto.getRandomValues(arr);
    id = Array.from(arr, (b) => b.toString(16).padStart(2, "0")).join("");
    localStorage.setItem(VIP_DEVICE_KEY, id);
  }
  return id;
}

function check12Digits(code) {
  if (!/^\d{12}$/.test(code) || /^(\d)\1{11}$/.test(code)) return false;
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    let d = Number(code[11 - i]);
    if (i % 2 === 1) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
  }
  return sum % 10 === 0;
}

function applyVipState() {
  const saved = localStorage.getItem(VIP_KEY);
  const adBar = document.querySelector(".ad-bar");
  const status = document.getElementById("vipCodeMsg");
  if (saved) {
    if (adBar) adBar.classList.add("hidden");
    if (status) {
      status.style.color = "#34d399";
      status.textContent = `عضوية VIP مفعّلة بالكود (${saved}) على هذا الجهاز.`;
    }
  }
}

const vipTab = document.getElementById("tabVip");
const logoutBtn = document.getElementById("logoutBtn");
if (vipTab && logoutBtn) {
  const box = document.createElement("div");
  box.className = "inner-box";
  box.innerHTML =
    `<div style="color:#f5d87e;font-weight:800;margin-bottom:8px;">تفعيل كود الطالب (12 رقماً)</div>` +
    `<input type="text" id="vipCodeInput" class="field" inputmode="numeric" maxlength="12" placeholder="000000000000" style="text-align:center;direction:ltr;letter-spacing:2px;">` +
    `<button type="button" class="submit-btn" id="vipActivateBtn" style="margin-top:0;">تفعيل عضوية VIP 👑</button>` +
    `<div id="vipCodeMsg" class="msg"></div>`;
  vipTab.insertBefore(box, logoutBtn);

  const inp = document.getElementById("vipCodeInput");
  const msg = document.getElementById("vipCodeMsg");
  inp.oninput = () => {
    inp.value = inp.value.replace(/\D/g, "").slice(0, 12);
  };

  document.getElementById("vipActivateBtn").onclick = () => {
    const code = inp.value.trim();
    if (!check12Digits(code)) {
      msg.style.color = "#f87171";
      msg.textContent = "أدخل كود تفعيل صحيحاً مكوّناً من 12 رقماً.";
      return;
    }
    const masked = `${code.slice(0, 3)}******${code.slice(-3)}`;
    getDeviceToken();
    localStorage.setItem(VIP_KEY, masked);
    inp.value = "";
    applyVipState();
  };

  applyVipState();
}
