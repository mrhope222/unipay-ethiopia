const translations = {
  en: {
    title: "UniPay Ethiopia",
    gnap: "🔒 GNAP Safe-Pay Active",
    formHeading: "Instant Campus & Community Checkout",
    subtitle: "Zero-noise, cross-wallet payments for students, cafés & farmers",
    role: "User Role",
    student: "Student",
    merchant: "Campus Merchant / Café",
    farmer: "Farmer / Community Member",
    wallet: "Recipient Payment Pointer",
    amount: "Amount (ETB)",
    voice: "🎤 Voice",
    listening: "🎙️ Listening...",
    btn: "Send Open Payment",
    success: "✅ Payment Verified via Interledger!",
    qrHeading: "Merchant Scan-to-Pay QR",
    txHeading: "Live Interledger Transaction Log",
    thRole: "Role",
    thTo: "Pointer",
    thAmt: "ETB",
    thSt: "Status",
    settled: "Settled",
    supportText: "Need help with GNAP consent or wallet link?",
    supportBtn: "Live Help",
    supportAlert: "UniPay Agent Support: Your GNAP grant token limits each campus checkout to the exact approved ETB amount.",
    msg: function(amt, ptr) { return "Sent " + amt + " ETB to " + ptr + " with instant Interledger settlement."; }
  },
  am: {
    title: "ዩኒፔ ኢትዮጵያ (UniPay)",
    gnap: "🔒 GNAP ደህንነቱ የተጠበቀ ክፍያ",
    formHeading: "ፈጣን የካምፓስ እና የማህበረሰብ ክፍያ",
    subtitle: "ያለ ስህተት እና ያለ ጫጫታ በተለያዩ ዋሌቶች መካከል የሚደረግ ክፍያ",
    role: "የተጠቃሚ አይነት",
    student: "ተማሪ",
    merchant: "ነጋዴ / ካፌ",
    farmer: "ገበሬ / ማህበረሰብ",
    wallet: "የተቀባይ የክፍያ አድራሻ (Payment Pointer)",
    amount: "የብር መጠን (ETB)",
    voice: "🎤 በድምጽ",
    listening: "🎙️ እያዳመጠ ነው...",
    btn: "ክፍያ ፈጽም",
    success: "✅ ክፍያው በOpen Payments ተረጋግጧል!",
    qrHeading: "የነጋዴ QR መክፈያ ኮድ",
    txHeading: "የቅርብ ጊዜ የክፍያ ዝርዝር (Transaction Log)",
    thRole: "ተጠቃሚ",
    thTo: "አድራሻ",
    thAmt: "ብር",
    thSt: "ሁኔታ",
    settled: "ተከፍሏል",
    supportText: "እገዛ ይፈልጋሉ? (GNAP / ዋሌት)",
    supportBtn: "ቀጥታ እገዛ",
    supportAlert: "የዩኒፔ ድጋፍ: በGNAP ፈቃድ የተፈቀደው ትክክለኛ የብር መጠን ብቻ ይከፈላል።",
    msg: function(amt, ptr) { return amt + " ብር ወደ " + ptr + " በፍጥነት እና በአስተማማኝ ሁኔታ ተልኳል።"; }
  },
  om: {
    title: "UniPay Itoophiyaa",
    gnap: "🔒 Nageenya GNAP Safe-Pay",
    formHeading: "Kaffaltii Saffisaa Mooraa fi Hawaasaa",
    subtitle: "Kaffaltii wal-jijjiirraa waaleetii adda addaa gidduutti saffisaan",
    role: "Gosa Fayyadamaa",
    student: "Barataa",
    merchant: "Daldalaa / Kaaffee",
    farmer: "Qonnaan Bulaa / Hawaasa",
    wallet: "Teessoo Kaffaltii (Payment Pointer)",
    amount: "Hanga Qarshii (ETB)",
    voice: "🎤 Sagaleedhaan",
    listening: "🎙️ Dhaggeeffachaa jira...",
    btn: "Amma Kaffali",
    success: "✅ Kaffaltiin Open Payments mirkanaa'eera!",
    qrHeading: "Koodii QR Daldalaa",
    txHeading: "Galmee Kaffaltii Interledger",
    thRole: "Gosa",
    thTo: "Teessoo",
    thAmt: "ETB",
    thSt: "Haala",
    settled: "Kaffalame",
    supportText: "Gargaarsa GNAP ykn waaleetii barbaadduu?",
    supportBtn: "Gargaarsa",
    supportAlert: "Deeggarsa UniPay: Hayyamni GNAP hanga qarshii mirkanaa'e qofa dabarsa.",
    msg: function(amt, ptr) { return "Qarshiin " + amt + " gara " + ptr + " saffisaan ergameera."; }
  }
};

let currentLang = "en";

document.querySelectorAll(".lang-btn").forEach(function(btn) {
  btn.addEventListener("click", function() {
    currentLang = btn.getAttribute("data-lang");
    document.querySelectorAll(".lang-btn").forEach(function(b) { b.classList.remove("active"); });
    btn.classList.add("active");
    const t = translations[currentLang];
    document.getElementById("title").textContent = t.title;
    document.getElementById("gnap-badge").textContent = t.gnap;
    document.getElementById("form-heading").textContent = t.formHeading;
    document.getElementById("subtitle").textContent = t.subtitle;
    document.getElementById("lbl-role").textContent = t.role;document.getElementById("opt-student").textContent = t.student;
    document.getElementById("opt-merchant").textContent = t.merchant;
    document.getElementById("opt-farmer").textContent = t.farmer;
    document.getElementById("lbl-wallet").textContent = t.wallet;
    document.getElementById("lbl-amount").textContent = t.amount;
    document.getElementById("voice-btn").textContent = t.voice;
    document.getElementById("btn-pay").textContent = t.btn;
    document.getElementById("qr-heading").textContent = t.qrHeading;
    document.getElementById("tx-heading").textContent = t.txHeading;
    document.getElementById("th-role").textContent = t.thRole;
    document.getElementById("th-to").textContent = t.thTo;
    document.getElementById("th-amt").textContent = t.thAmt;
    document.getElementById("th-st").textContent = t.thSt;
    document.getElementById("support-text").textContent = t.supportText;
    document.getElementById("support-btn").textContent = t.supportBtn;
    document.getElementById("receipt").style.display = "none";
  });
});

document.getElementById("pointer").addEventListener("input", function() {
  const ptr = this.value.trim() || "$ilp.unipay.et/jimma-cafe-01";
  document.getElementById("qr-label").textContent = ptr;
  document.getElementById("qr-img").src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + encodeURIComponent(ptr);
});

document.getElementById("btn-pay").addEventListener("click", function() {
  const amt = document.getElementById("amount").value || "0";
  const ptr = document.getElementById("pointer").value;
  const roleSelect = document.getElementById("role");
  const roleText = roleSelect.options[roleSelect.selectedIndex].text;
  const t = translations[currentLang];

  document.getElementById("rec-status").textContent = t.success;
  document.getElementById("rec-details").textContent = t.msg(amt, ptr);
  document.getElementById("receipt").style.display = "block";

  const row = document.createElement("tr");
  row.innerHTML = "<td>" + roleText + "</td><td>" + ptr + "</td><td>" + amt + "</td><td><span class='status-pill'>" + t.settled + "</span></td>";
  const tbody = document.getElementById("tx-body");
  tbody.insertBefore(row, tbody.firstChild);
});

document.getElementById("support-btn").addEventListener("click", function() {
  alert(translations[currentLang].supportAlert);
});

document.getElementById("voice-btn").addEventListener("click", function() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const voiceBtn = document.getElementById("voice-btn");
  if (!SpeechRec) {
    alert("Speech Recognition works in Chrome or Edge.");
    return;
  }
  const rec = new SpeechRec();
  rec.lang = "en-US";
  rec.interimResults = false;
  rec.onstart = function() { voiceBtn.textContent = translations[currentLang].listening; };
  rec.onresult = function(e) {
    const raw = e.results[0][0].transcript;
    const digits = raw.replace(/\D/g, "");
    if (digits) {
      document.getElementById("amount").value = digits;
    } else {
      alert("Heard: " + raw + ". Try saying a number like 250.");
    }
  };
  rec.onerror = function(e) {
    alert("Mic error: " + e.error + ". Allow microphone permission in Chrome.");
  };
  rec.onend = function() { voiceBtn.textContent = translations[currentLang].voice; };
  rec.start();
});
