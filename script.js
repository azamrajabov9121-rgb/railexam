

// ===== 150+ SAVOLLAR (har yo'nalish 10-15 ta) =====
// Sub-directions for all directions
const SUBDIRS = {
  "Yo'l xo'jaligi": [
    "Yo'l ta'mirlovchi",
    "Nuqson izlovchi",
    "Temir yo'l kesishmasi navbatchisi",
    "Suniy inshoat ta'mirlovchisi"
  ],
  "Elektr ta'minoti xo'jaligi": [
    "Kontakt tarmoqlari elektromexaniki",
    "Kontakt tarmoqlari elektromontyor",
    "LEP-10 KW elektromexaniki",
    "LEP-10 KW elektromontyor",
    "TPS elektromexaniki",
    "TPS elektromontyor"
  ],
  "Signallashtirish va aloqa xo'jaligi": [
    "SMR elektromexaniki",
    "SMR elektromontyor",
    "Aloqa elektromexaniki",
    "Aloqa elektromontyor",
    "KTSM (DISK) elektromexaniki",
    "KTSM (DISK) elektromontyor",
    "KIP SMB elektromexaniki",
    "KIP SMB elektromontyor"
  ],
  "Tashish va bekatlar ishlari xo'jaligi": [
    "DSP va manyovr dispetcher (DSS)",
    "Saralash tepaligi navbatchisi (DSPG), saralash tepaligi operatori, MES operatori, saralash tepaligi signalisti",
    "Poyezd tuzuvchisi, poyezd tuzuvchisi yordamchisi, bosh konduktor",
    "Signalist, vagonlar tezligini me'yorlovchisi (RSDV)",
    "Tashish xujjatlarini qayta ishlash operatori, EVM operatori",
    "Situator, vaziyatchi operator",
    "Bekat navbatchisi oldi operatori"
  ],
  "Mehnat muxofazasi va texnika xavfsizligi xo'jaligi": [
    "Muhandis xodimlar",
    "Ishchi xodimlar"
  ],
  "Lokomotiv xo'jaligi": [
    "Xodavik chilangar",
    "Dizilist chilangar",
    "Elektrik chilangar"
  ],
  "Vagon xo'jaligi": [
    "Chilangar",
    "Texnik ko'rik nuqtasi vagon ko'ruvchi-ta'mirlovchi"
  ]
};

// Yangi qo'shilgan yo'nalishlarni yuklash
try {
  const customDirs = JSON.parse(localStorage.getItem('railexam_custom_dirs') || '{}');
  for (const [dept, subs] of Object.entries(customDirs)) {
    if (!SUBDIRS[dept]) SUBDIRS[dept] = [];
    subs.forEach(s => { if (!SUBDIRS[dept].includes(s)) SUBDIRS[dept].push(s); });
  }
} catch (e) {
  console.error("Yangi yo'nalishlarni yuklashda xato:", e);
}
// Legacy alias
const TASHISH_SUBDIRS = SUBDIRS["Tashish va bekatlar ishlari xo'jaligi"];
// Toifalar only for Yo'l ta'mirlovchi
const YOL_TAMIRLOVCHI_TOIFALAR = ["3-toifa", "4-toifa"];

// ===== TRANSLATIONS & TRANSLITERATION =====
const DIR_TRANSLATIONS = {
  uzb: {
    "Yo'l xo'jaligi": "Йўл хўжалиги",
    "Elektr ta'minoti xo'jaligi": "Электр таъминоти хўжалиги",
    "Signallashtirish va aloqa xo'jaligi": "Сигналлаштириш ва алоқа хўжалиги",
    "Tashish va bekatlar ishlari xo'jaligi": "Ташиш ва bekatлар ишлари хўжалиги",
    "Mehnat muxofazasi va texnika xavfsizligi xo'jaligi": "Меҳнат муҳофазаси ва техника хавфсизлиги хўжалиги",
    "Lokomotiv xo'jaligi": "Локомотив хўжалиги",
    "Vagon xo'jaligi": "Вагон хўжалиги",
    "Yo'l ta'mirlovchi": "Йўл таъмирловчи",
    "Nuqson izlovchi": "Нуқсон изловchi",
    "Temir yo'l kesishmasi navbatchisi": "Темир йўл кесишмаси навбатчиси",
    "Suniy inshoat ta'mirlovchisi": "Суний иншоат таъмирловчиси",
    "Kontakt tarmoqlari elektromexaniki": "Контакт тармоқлари электромеханики",
    "Kontakt tarmoqlari elektromontyor": "Контакт тармоқлари электромонтёр",
    "LEP-10 KW elektromexaniki": "ЛЭП-10 КВт электромеханики",
    "LEP-10 KW elektromontyor": "ЛЭП-10 КВт электромонтёр",
    "TPS elektromexaniki": "ТПС электромеханики",
    "TPS elektromontyor": "ТПС электромонтёр",
    "SMR elektromexaniki": "СМР электромеханики",
    "SMR elektromontyor": "СМР электромонтёр",
    "Aloqa elektromexaniki": "Алоқа электромеханики",
    "Aloqa elektromontyor": "Алоқа электромонтёр",
    "KTSM (DISK) elektromexaniki": "КТСМ (ДИСК) электромеханики",
    "KTSM (DISK) elektromontyor": "КТСМ (ДИСК) электромонтёр",
    "KIP SMB elektromexaniki": "КИП СМБ электромеханики",
    "KIP SMB elektromontyor": "КИП СМБ электромонтёр",
    "DSP va manyovr dispetcher (DSS)": "ДСП ва манёвр диспетчер (ДСС)",
    "Saralash tepaligi navbatchisi (DSPG), saralash tepaligi operatori, MES operatori, saralash tepaligi signalisti": "Саралаш тепалиги навбатчиси (ДСПГ), саралаш тепалиги оператори, МЕС оператори, саралаш тепалиги сигналисти",
    "Poyezd tuzuvchisi, poyezd tuzuvchisi yordamchisi, bosh konduktor": "Поезд тузувчиси, поезд тузувчиси ёрдамчиси, бош кондуктор",
    "Signalist, vagonlar tezligini me'yorlovchisi (RSDV)": "Сигналист, вагонlar тезлигини меъёрловчиси (РСДВ)",
    "Tashish xujjatlarini qayta ishlash operatori, EVM operatori": "Ташиш ҳужжатларини qayta ishlash оператори, ЭВМ оператори",
    "Situator, vaziyatchi operator": "Ситуатор, вазиятчи оператори",
    "Bekat navbatchisi oldi operatori": "Бекат навбатчиси олди оператори",
    "Muhandis xodimlar": "Муҳандис ходимлар",
    "Ishchi xodimlar": "Ишчи ходимлар",
    "Xodavik chilangar": "Ходавик чилангар",
    "Dizilist chilangar": "Дизилист чилангар",
    "Elektrik chilangar": "Электрик чилангар",
    "Chilangar": "Чилангар",
    "Texnik ko'rik nuqtasi vagon ko'ruvchi-ta'mirlovchi": "Техник кўрик нуқтаси вагон кўрувчи-таъмирловчи"
  },
  ru: {
    "Yo'l xo'jaligi": "Путевое хозяйство",
    "Elektr ta'minoti xo'jaligi": "Хозяйство электроснабжения",
    "Signallashtirish va aloqa xo'jaligi": "Хозяйство сигнализации и связи",
    "Tashish va bekatlar ishlari xo'jaligi": "Хозяйство перевозок и станционной работы",
    "Mehnat muxofazasi va texnika xavfsizligi xo'jaligi": "Хозяйство охраны труда и техники безопасности",
    "Lokomotiv xo'jaligi": "Локомотивное хозяйство",
    "Vagon xo'jaligi": "Вагонное хозяйство",
    "Yo'l ta'mirlovchi": "Монтер пути",
    "Nuqson izlovchi": "Оператор дефектоскопной тележки",
    "Temir yo'l kesishmasi navbatchisi": "Дежурный по железнодорожному переезду",
    "Suniy inshoat ta'mirlovchisi": "Ремонтник искусственных сооружений",
    "Kontakt tarmoqlari elektromexaniki": "Электромеханик контактной сети",
    "Kontakt tarmoqlari elektromontyor": "Электромонтер контактной сети",
    "LEP-10 KW elektromexaniki": "Электромеханик ЛЭП-10 кВ",
    "LEP-10 KW elektromontyor": "Электромонтер ЛЭП-10 кВ",
    "TPS elektromexaniki": "Электромеханик тяговой подстанции",
    "TPS elektromontyor": "Электромонтер тяговой подстанции",
    "SMR elektromexaniki": "Электромеханик СЦБ",
    "SMR elektromontyor": "Электромонтер СЦБ",
    "Aloqa elektromexaniki": "Электромеханик связи",
    "Aloqa elektromontyor": "Электромонтер связи",
    "KTSM (DISK) elektromexaniki": "Электромеханик КТСМ (ДИСК)",
    "KTSM (DISK) elektromontyor": "Электромонтер КТСМ (ДИСК)",
    "KIP SMB elektromexaniki": "Электромеханик КИП СЦБ",
    "KIP SMB elektromontyor": "Электромонтер КИП СЦБ",
    "DSP va manyovr dispetcher (DSS)": "ДСП и маневровый диспетчер",
    "Saralash tepaligi navbatchisi (DSPG), saralash tepaligi operatori, MES operatori, saralash tepaligi signalisti": "Дежурный по сортировочной горке (ДСПГ), оператор сортировочной горки, оператор поста централизации, сигналист",
    "Poyezd tuzuvchisi, poyezd tuzuvchisi yordamchisi, bosh konduktor": "Составитель поездов, помощник составителя поездов, главный кондуктор",
    "Signalist, vagonlar tezligini me'yorlovchisi (RSDV)": "Сигналист, регулировщик скорости движения вагонов",
    "Tashish xujjatlarini qayta ishlash operatori, EVM operatori": "Оператор по обработке перевозочных документов, оператор ЭВМ",
    "Situator, vaziyatchi operator": "Ситуационный оператор",
    "Bekat navbatchisi oldi operatori": "Оператор при дежурном по станции",
    "Muhandis xodimlar": "Инженерно-технические работники",
    "Ishchi xodimlar": "Рабочий персонал",
    "Xodavik chilangar": "Слесарь по ходовой части",
    "Dizilist chilangar": "Слесарь-дизелист",
    "Elektrik chilangar": "Слесарь-электрик",
    "Chilangar": "Слесарь",
    "Texnik ko'rik nuqtasi vagon ko'ruvchi-ta'mirlovchi": "Осмотрщик-ремонтник вагонов ПТО"
  }
};

function toCyrillic(text) {
  if (typeof text !== 'string') return text;
  let res = text;

  res = res.replace(/yo['‘`’]/gi, m => m[0] === 'y' ? 'йў' : 'Йў');
  res = res.replace(/Yo['‘`’]/g, 'Йў');
  res = res.replace(/YO['‘`’]/g, 'ЙЎ');

  res = res.replace(/o['‘`’]/gi, m => m === 'o' ? 'ў' : 'Ў');
  res = res.replace(/g['‘`’]/gi, m => m === 'g' ? 'ғ' : 'Ғ');

  res = res.replace(/sh/g, 'ш').replace(/Sh/g, 'Ш').replace(/SH/g, 'Ш');
  res = res.replace(/ch/g, 'ч').replace(/Ch/g, 'Ч').replace(/CH/g, 'Ч');

  res = res.replace(/yo/g, 'ё').replace(/Yo/g, 'Ё').replace(/YO/g, 'Ё');
  res = res.replace(/yu/g, 'ю').replace(/Yu/g, 'Ю').replace(/YU/g, 'Ю');
  res = res.replace(/ya/g, 'я').replace(/Ya/g, 'Я').replace(/YA/g, 'Я');
  res = res.replace(/ye/g, 'е').replace(/Ye/g, 'Е').replace(/YE/g, 'Е');

  res = res.replace(/ts/g, 'ц').replace(/Ts/g, 'Ц').replace(/TS/g, 'Ц');

  res = res.replace(/\b([eE])/g, (m, p1) => p1 === 'e' ? 'э' : 'Э');

  res = res.replace(/([a-zA-Zа-яА-ЯёЁўЎғҒҳҲ])['‘`’]([a-zA-Zа-яА-ЯёЁўЎғҒҳҲ])/g, '$1ъ$2');

  const latCyr = {
    'a': 'а', 'A': 'А', 'b': 'б', 'B': 'Б', 'd': 'д', 'D': 'Д',
    'e': 'е', 'E': 'Е', 'f': 'ф', 'F': 'Ф', 'g': 'г', 'G': 'Г',
    'h': 'ҳ', 'H': 'Ҳ', 'i': 'и', 'I': 'И', 'j': 'ж', 'J': 'Ж',
    'k': 'к', 'K': 'К', 'l': 'л', 'L': 'Л', 'm': 'м', 'M': 'М',
    'n': 'н', 'N': 'Н', 'o': 'о', 'O': 'О', 'p': 'п', 'P': 'П',
    'q': 'қ', 'Q': 'Қ', 'r': 'р', 'R': 'Р', 's': 'с', 'S': 'С',
    't': 'т', 'T': 'Т', 'u': 'у', 'U': 'У', 'v': 'в', 'V': 'В',
    'x': 'х', 'X': 'Х', 'y': 'й', 'Y': 'Й', 'z': 'з', 'Z': 'З'
  };

  let finalRes = '';
  for (let i = 0; i < res.length; i++) {
    const char = res[i];
    finalRes += latCyr[char] !== undefined ? latCyr[char] : char;
  }
  return finalRes;
}

// Xodim uchun JSHSHIR ga asoslangan deterministik 6 raqamli ID
function empDisplayId(jshir) {
  const s = String(jshir || '0');
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) & 0x7fffffff;
  return String(100000 + (h % 900000));
}

// ===== XODIM URINISHLARI =====
// Xodim ID — odamning doimiy raqami (JSHSHIR'dan). Imtihon raqami — har bir urinishning
// bazadagi o'z raqami. Urinish tartibi xodimning barcha natijalari sanasi bo'yicha hisoblanadi.
function personKey(r) {
  const j = String(r.jshir || '').replace(/\D/g, '');
  return j ? 'j:' + j : 'n:' + String(r.name || '').trim().toLowerCase().replace(/\s+/g, ' ');
}
const resTime = r => (r.iso && Date.parse(r.iso)) || (r.id > 1e12 ? r.id : 0);
let _attCache = { src: null, len: -1, map: null };
function attemptsIndex() {
  const rs = S.results || [];
  if (_attCache.src === rs && _attCache.len === rs.length && _attCache.map) return _attCache.map;
  const groups = new Map();
  rs.forEach(r => { const k = personKey(r); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(r); });
  const map = new Map();
  groups.forEach(list => {
    list.sort((a, b) => resTime(a) - resTime(b) || a.id - b.id);
    const last = list[list.length - 1];
    list.forEach((r, i) => map.set(r.id, { n: i + 1, of: list.length, list, prev: list[i - 1] || null, last }));
  });
  _attCache = { src: rs, len: rs.length, map };
  return map;
}
function attemptOf(r) { return attemptsIndex().get(r.id) || { n: 1, of: 1, list: [r], prev: null, last: r }; }
// Bazadagi natija raqami (yangi, hali bazadan qayta o'qilmagan natijada raqam yo'q)
function examNo(r) { return r && r.id && r.id < 1e11 ? String(r.id).padStart(5, '0') : null; }
function attemptBadge(r) {
  const a = attemptOf(r);
  if (a.of < 2) return '';
  const re = a.n > 1;
  const tip = re ? `Qayta topshirish: ${a.n}-urinish (jami ${a.of} ta). Oldingisi: ${a.prev.pct}% — ${a.prev.passed ? "o'tgan" : 'yiqilgan'}` : `Birinchi urinish (jami ${a.of} ta)`;
  return `<button type="button" class="att-badge${re ? ' re' : ''}" title="${tip}" onclick="event.stopPropagation();showEmpHistory(${r.id})">${icon('refresh', 11)}${a.n}/${a.of}</button>`;
}
function showEmpHistory(id) {
  const r = S.results.find(x => x.id === id); if (!r) return;
  const a = attemptOf(r), last = a.last;
  const el = document.createElement('div'); el.className = 'modal-overlay';
  el.innerHTML = `<div class="modal att-modal">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
      <h3 style="font-family:'Syne',sans-serif;font-weight:700;">${icon('users', 18)} Xodim urinishlari</h3>
      <button onclick="this.closest('.modal-overlay').remove()" style="background:none;border:none;color:var(--text3);font-size:20px;cursor:pointer;">${icon('x', 18)}</button>
    </div>
    <div class="att-head">
      ${last.photo ? `<img src="${last.photo}" alt="">` : `<div class="att-av">${escHtml((last.name || '?')[0])}</div>`}
      <div style="min-width:0;">
        <div style="font-weight:700;font-size:15px;">${escHtml(last.name || '—')}</div>
        <div style="color:var(--text3);font-size:12px;">Xodim ID: <b class="att-id">${empDisplayId(last.jshir)}</b> · JSHSHIR: ${escHtml(last.jshir || '—')}</div>
        <div style="color:var(--text3);font-size:12px;">${escHtml(last.pos || '—')} · Tel: ${escHtml(last.phone || '—')}</div>
      </div>
      <div class="att-final ${last.passed ? 'ok' : 'bad'}"><span>Yakuniy holat</span><b>${last.passed ? "O'tdi" : 'Yiqildi'}</b><em>oxirgi urinish: ${last.pct}%</em></div>
    </div>
    <div class="att-list">${a.list.map((x, i) => `
      <div class="att-row${x.id === id ? ' cur' : ''}" onclick="this.closest('.modal-overlay').remove();showDetail(${x.id})" title="Batafsil">
        <span class="att-n">${i + 1}</span>
        <div style="min-width:0;flex:1;">
          <div style="font-weight:600;">${i + 1}-urinish ${examNo(x) ? `<span class="att-no">Imtihon № ${examNo(x)}</span>` : ''}</div>
          <div style="color:var(--text3);font-size:11.5px;">${escHtml(x.date || '—')} · ${escHtml(x.dir || '—')}</div>
        </div>
        <span class="badge ${x.passed ? 'badge-green' : 'badge-red'}">${x.pct}% · ${x.passed ? "O'tdi" : 'Yiqildi'}</span>
      </div>`).join('')}
    </div>
  </div>`;
  el.onclick = e => { if (e.target === el) el.remove(); };
  document.body.appendChild(el);
}

// Yo'nalish (dir) bo'yicha uning ota-xo'jaligini topadi
// 2-bosqich (kanvertli og'zaki imtihon) faqat shu xo'jaliklarning barcha yo'nalishlari
// uchun o'tkaziladi. Qolgan xo'jaliklarda imtihon bitta bosqichdan — testdan iborat.
const PHASE2_DEPTS = ["Tashish va bekatlar ishlari xo'jaligi", "Yuk va tijorat ishlari xo'jaligi"];
const normDeptName = d => (d || '').replace(/[ʻʼ‘’`]/g, "'").trim().toLowerCase();
function isPhase2Dept(dept) {
  return PHASE2_DEPTS.some(d => normDeptName(d) === normDeptName(dept));
}
// Natija yoki xodim 2-bosqichga tegishlimi (dir ba'zan xo'jalik, ba'zan uning yo'nalishi)
function hasPhase2(dir) {
  return isPhase2Dept(findDeptForDir(dir) || dir);
}

// Matnni HTML ichiga xavfsiz qo'yish (qo'shtirnoq yoki < belgisi maydonni buzmasin)
function escHtml(v) {
  return String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function findDeptForDir(dir) {
  for (const [dept, subs] of Object.entries(SUBDIRS)) {
    if (subs && subs.includes(dir)) return dept;
  }
  return null; // dir o'zi top-level xo'jalik
}

function translateDirection(d) {
  if (!d) return '';
  const lang = S.lang;
  if (DIR_TRANSLATIONS[lang] && DIR_TRANSLATIONS[lang][d]) {
    return DIR_TRANSLATIONS[lang][d];
  }
  if (lang === 'uzb') {
    return toCyrillic(d);
  }
  return d;
}

const QUESTIONS = [];
// ===== LOCALES =====
const L = {
  uz: {
    lang: "O'zbek tili", flag: "🇺🇿", sub: "Lotin", back: "Tilni o'zgartirish", reg: "Ro'yxatdan o'tish", name: "F.I.Sh (To'liq ism)", pos: "Lavozim", jshir: "JSHSHIR (14 raqam)", phone: "Telefon", camT: "Kamera", camD: "Imtihon uchun rasm oling", capture: "Rasm olish", retakeCam: "Qayta", camOk: "Tasdiqlash", skipCam: "Kamerasiz davom etish →", dirT: "Yo'nalishni tanlang", dirD: "Imtihon yo'nalishini belgilang", start: "Imtihonni boshlash", cont: "Davom etish", prev: "Oldingi", next: "Keyingisi", finish: "Tugatish", fin2: "Imtihonni tugatish", ansgiven: "javob", finQ: "Imtihonni tugatishni tasdiqlaysizmi?", cancel: "Bekor qilish", yesF: "Ha, tugatish", retake: "Qayta topshirish", home: "Bosh sahifa", tabW: "Boshqa tabga o'tdingiz! Bu qayd etildi.", passed: "O'TDINGIZ!", failed: "YIQILDINGIZ", passedMsg: "Tabriklaymiz! Imtihondan muvaffaqiyatli o'tdingiz.", failedMsg: "Afsuski, o'ta olmadingiz. Qayta urinib ko'ring.", correct: "To'g'ri javoblar", wrong: "Noto'g'ri javoblar", total: "Jami savollar", passScore: "O'tish bali: 71%",
    errFill: "Barcha maydonlarni to'ldiring!", errJshir: "JSHSHIR 14 ta raqam bo'lishi kerak!", errPhone: "Telefon raqamni to'liq kiriting: +998 XX XXX XX XX", errPhoneCode: "Operator kodi noto'g'ri (masalan: 90, 91, 93, 94, 97, 99, 33, 88)", errDir: "Yo'nalishni tanlang!", errSub: "Mutaxassislikni tanlang!", errToifa: "Toifani tanlang (3-toifa yoki 4-toifa)!", errNoQ: "Bu yo'nalish uchun hali savollar qo'shilmagan!",
    tabDesc: "Bu holat qayd etildi.", tabBtn: "Imtihonga qaytish", saveSaving: "Natija bazaga yuborilmoqda...", saveOk: "Natija bazaga saqlandi", saveFail: "Natija bazaga yuborilmadi. U shu kompyuterda saqlab qo'yildi va sayt qayta ochilganda avtomatik yuboriladi. Iltimos, mas'ul xodimga xabar bering.", saveLost: "Natija bazaga yuborilmadi. Sahifani yopmang va mas'ul xodimni chaqiring.", saveRetry: "Qayta yuborish", fsOff: "Imtihon to'liq ekran rejimida o'tkaziladi. Chiqish qayd etiladi.", fsBack: "To'liq ekranga o'tish", blocked: "Bu amal imtihon paytida taqiqlangan va qayd etildi", warnLeft: "ta savol javobsiz!", warnAll: "Barcha savollarga javob berildi.",
    detailTitle: "Savol-javoblar", yourAnsLbl: "Siz:", corrAnsLbl: "To'g'ri:",
    langHint: "Maslahat: Tilni klaviaturadagi 1–3 tugmalari bilan tanlab, Enter bosishingiz mumkin",
    examHint: "Klaviatura: A–D javobni belgilaydi, ← → savollar orasida yuradi",
    reqField: "Bu maydon to'ldirilishi shart"
  },
  uzb: {
    lang: "Ўзбек тили", flag: "🇺🇿", sub: "Кирилл", back: "Тилни ўзгартириш", reg: "Рўйхатдан ўтиш", name: "Ф.И.Ш (Тўлиқ исм)", pos: "Лавозим", jshir: "ЖШШИР (14 рақам)", phone: "Телефон", camT: "Камера", camD: "Имтиҳон учун расм олинг", capture: "Расм олиш", retakeCam: "Қайта", camOk: "Тасдиқлаш", skipCam: "Камерасиз давом этиш →", dirT: "Йўналишни танланг", dirD: "Имтиҳон йўналишини белгиланг", start: "Имтиҳонни бошлаш", cont: "Давом этиш", prev: "Олдинги", next: "Кейингиси", finish: "Тугатиш", fin2: "Имтиҳонни тугатиш", ansgiven: "жавоб", finQ: "Имтиҳонни тугатишни тасдиқлайсизми?", cancel: "Бекор қилиш", yesF: "Ҳа, тугатиш", retake: "Қайта топшириш", home: "Бош саҳифа", tabW: "Бошқа табга ўтдингиз! Бу қайд этилди.", passed: "ЎТДИНГИЗ!", failed: "ЙИҚИЛДИНГИЗ", passedMsg: "Табриклаймиз! Имтиҳондан муваффақиятли ўтдингиз.", failedMsg: "Афсуски, ўта олмадингиз. Қайта уриниб кўринг.", correct: "Тўғри жавоблар", wrong: "Нотўғри жавоблар", total: "Жами саволлар", passScore: "Ўтиш бали: 71%",
    errFill: "Барча майдонларни тўлдиринг!", errJshir: "ЖШШИР 14 та рақам бўлиши керак!", errPhone: "Телефон рақамни тўлиқ киритинг: +998 XX XXX XX XX", errPhoneCode: "Оператор коди нотўғри (масалан: 90, 91, 93, 94, 97, 99, 33, 88)", errDir: "Йўналишни танланг!", errSub: "Мутахассисликни танланг!", errToifa: "Тоифани танланг (3-тоифа ёки 4-тоифа)!", errNoQ: "Бу йўналиш учун ҳали саволлар қўшилмаган!",
    tabDesc: "Бу ҳолат қайд этилди.", tabBtn: "Имтиҳонга қайтиш", saveSaving: "Натижа базага юборилмоқда...", saveOk: "Натижа базага сақланди", saveFail: "Натижа базага юборилмади. У шу компьютерда сақлаб қўйилди ва сайт қайта очилганда автоматик юборилади. Илтимос, масъул ходимга хабар беринг.", saveLost: "Натижа базага юборилмади. Саҳифани ёпманг ва масъул ходимни чақиринг.", saveRetry: "Қайта юбориш", fsOff: "Имтиҳон тўлиқ экран режимида ўтказилади. Чиқиш қайд этилади.", fsBack: "Тўлиқ экранга ўтиш", blocked: "Бу амал имтиҳон пайтида тақиқланган ва қайд этилди", warnLeft: "та савол жавобсиз!", warnAll: "Барча саволларга жавоб берилди.",
    detailTitle: "Савол-жавоблар", yourAnsLbl: "Сиз:", corrAnsLbl: "Тўғри:",
    langHint: "Маслаҳат: тилни 1–3 рақамлари билан танлаб, Enter босишингиз мумкин",
    examHint: "Клавиатура: A–D жавобни белгилайди, ← → саволлар орасида юради",
    reqField: "Бу майдон тўлдирилиши шарт"
  },
  ru: {
    lang: "Русский язык", flag: "🇷🇺", sub: "Кириллица", back: "Сменить язык", reg: "Регистрация", name: "ФИО (Полное имя)", pos: "Должность", jshir: "ПИНФЛ (14 цифр)", phone: "Телефон", camT: "Камера", camD: "Сделайте фото для экзамена", capture: "Сделать фото", retakeCam: "Переснять", camOk: "Подтвердить", skipCam: "Продолжить без камеры →", dirT: "Выберите направление", dirD: "Укажите направление экзамена", start: "Начать экзамен", cont: "Продолжить", prev: "Предыдущий", next: "Следующий", finish: "Завершить", fin2: "Завершить экзамен", ansgiven: "ответов", finQ: "Вы уверены, что хотите завершить?", cancel: "Отмена", yesF: "Да, завершить", retake: "Пересдать", home: "На главную", tabW: "Вы переключили вкладку! Это зафиксировано.", passed: "СДАЛИ!", failed: "НЕ СДАЛИ", passedMsg: "Поздравляем! Вы успешно сдали экзамен.", failedMsg: "К сожалению, вы не сдали. Попробуйте ещё раз.", correct: "Правильных ответов", wrong: "Неправильных ответов", total: "Всего вопросов", passScore: "Проходной балл: 71%",
    errFill: "Заполните все поля!", errJshir: "ПИНФЛ должен состоять из 14 цифр!", errPhone: "Введите номер полностью: +998 XX XXX XX XX", errPhoneCode: "Неверный код оператора (например: 90, 91, 93, 94, 97, 99, 33, 88)", errDir: "Выберите направление!", errSub: "Выберите специальность!", errToifa: "Выберите категорию (3-я или 4-я категория)!", errNoQ: "Для этого направления вопросы еще не добавлены!",
    tabDesc: "Это было зафиксировано.", tabBtn: "Вернуться к экзамену", saveSaving: "Результат отправляется в базу...", saveOk: "Результат сохранён в базе", saveFail: "Результат не отправлен в базу. Он сохранён на этом компьютере и будет отправлен автоматически при следующем открытии сайта. Пожалуйста, сообщите ответственному сотруднику.", saveLost: "Результат не отправлен в базу. Не закрывайте страницу и позовите ответственного сотрудника.", saveRetry: "Отправить снова", fsOff: "Экзамен проходит в полноэкранном режиме. Выход фиксируется.", fsBack: "Включить полноэкранный режим", blocked: "Это действие запрещено во время экзамена и зафиксировано", warnLeft: "вопросов осталось без ответа!", warnAll: "На все вопросы даны ответы.",
    detailTitle: "Вопросы и ответы", yourAnsLbl: "Вы:", corrAnsLbl: "Правильно:",
    langHint: "Подсказка: язык можно выбрать клавишами 1–3 и нажать Enter",
    examHint: "Клавиатура: A–D выбирает ответ, ← → переход между вопросами",
    reqField: "Обязательное поле"
  }
};
// ===== STATE =====
window.S = {
  lang: localStorage.getItem('re_lang') || 'uz',
  step: 1,
  userPhoto: '',
  userName: '',
  userPos: '',
  userJshir: '',
  userPhone: '',
  direction: '',
  subDirection: '',
  toifa: '',
  examQuestions: [],
  answers: {},
  currentQ: 0,
  timeLeft: 40 * 60,
  timerInterval: null,
  tabSwitches: 0,
  violations: null,
  startTime: null,
  examDone: false,
  // Natijalar faqat Supabase'dan olinadi. results.js dagi eski sinov yozuvlari
  // admin panelda haqiqiy natijalar o'rnida ko'rinib qolardi.
  results: [],
  resultsLoaded: false,
  questions: (window.DB_QUESTIONS && window.DB_QUESTIONS.length ? window.DB_QUESTIONS : []),
  phase2Questions: [],
  phase2Results: JSON.parse(localStorage.getItem('re_phase2_results') || '[]'),
  phase2Answers: [],
  phase2EnvelopeIndex: null,
  phase2TimeLeft: 40 * 60,
  phase2TimerInterval: null,
  adminSection: 'dash', charts: {}, filterDir: '', filterDept: '', filterStatus: '', filterViol: '', resultsSort: '', qPage: 1, qFilterDir: '',
  phase2ResultsList: [], p2FilterDept: '', p2FilterStatus: ''
};
let S = window.S;

// 2-bosqich savollari faqat Supabase'dan olinadi. Eski brauzerlarda qolgan nusxa
// Supabase'dagi savollar bilan qo'shilib, har biletda savol sonini ikkilantirardi.
localStorage.removeItem('re_phase2_questions');
// Eski versiya barcha natijalarni (rasmlari bilan) brauzer xotirasiga yozardi. Xotira
// to'lgach imtihonni tugatish tugmasi ishlamay qolardi — o'sha eski nusxa tozalanadi.
localStorage.removeItem('re_results');

// ===== THEME INIT =====
const savedTheme = localStorage.getItem('re_theme');
if (savedTheme === 'light') document.documentElement.setAttribute('data-theme', 'light');

// Tugma keyingi holatni ko'rsatadi: qorong'i temada quyosh ("yorug'ga o'tish")
function applyThemeButton(theme) {
  const isLight = theme === 'light';
  document.querySelectorAll('.js-theme-icon').forEach(i => i.setAttribute('href', isLight ? '#ic-moon' : '#ic-sun'));
  document.querySelectorAll('.js-theme-label').forEach(l => { l.textContent = isLight ? 'Qorong\'i tema' : 'Yorug\' tema'; });
}

function toggleTheme() {
  const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('re_theme', next);
  applyThemeButton(next);
}

// Global functions
const t = k => L[S.lang][k] || k;
function $(id) { return document.getElementById(id); }

// Ikon chizadi. Rangni ota elementdan meros oladi (currentColor).
function icon(name, size) {
  const s = size ? ` style="width:${size}px;height:${size}px"` : '';
  return `<svg class="ic"${s} viewBox="0 0 24 24" aria-hidden="true"><use href="#ic-${name}"/></svg>`;
}
let toastTimer = null;
function toast(msg, color) {
  const e = $('toast');
  e.textContent = msg;
  e.style.borderColor = color || 'var(--border2)';
  e.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => e.classList.remove('show'), 3000);
}
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const p = $(id);
  if (p) p.classList.add('active');
  window.scrollTo(0, 0);
  setAdminMode(id === 'pg-admin' || id === 'pg-admin-login');
  // Imtihon sahifasidan har qanday yo'l bilan chiqilganda kuzatuv to'xtaydi
  if (id !== 'pg-exam') stopExamGuard();
  if (id !== 'pg-exam' && id !== 'pg-phase2-exam' && id !== 'pg-result' && id !== 'pg-phase2-finish' && id !== 'pg-phase2-envelopes') {
    localStorage.setItem('re_current_page', id);
  }
}
function closeModal(id) { $(id).style.display = 'none'; }
// Fisher-Yates — har bir tartib teng ehtimollik bilan chiqadi.
// (sort(() => Math.random() - .5) noto'g'ri natija beradi: ba'zi savollar
// boshqalariga qaraganda ancha tez-tez tushib qoladi.)
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ===== TIL SAHIFASI =====
function getFlagSVG(code) {
  if (code === 'uz' || code === 'uzb') {
    return `
      <svg width="28" height="18" viewBox="0 0 28 18">
        <rect width="28" height="6" fill="#0099B5"/>
        <rect y="6" width="28" height="6" fill="#FFFFFF"/>
        <rect y="12" width="28" height="6" fill="#1EB53A"/>
        <rect y="5.5" width="28" height="1" fill="#CE1126"/>
        <rect y="11.5" width="28" height="1" fill="#CE1126"/>
      </svg>
    `;
  }

  if (code === 'ru') {
    return `
      <svg width="28" height="18" viewBox="0 0 28 18">
        <rect width="28" height="6" fill="#FFFFFF"/>
        <rect y="6" width="28" height="6" fill="#0039A6"/>
        <rect y="12" width="28" height="6" fill="#D52B1E"/>
      </svg>
    `;
  }

  return '';
}
const LANG_CODE = { uz: 'UZ', uzb: 'ЎЗ', ru: 'RU' };
function initLangPage() {
  const check = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
  $('langList').innerHTML = Object.entries(L).map(([c, l], i) => `
    <button class="lp-card ${S.lang === c ? 'sel' : ''}" onclick="selectLang('${c}')" role="radio" aria-checked="${S.lang === c}" title="${i + 1}">
      <span class="lp-key" aria-hidden="true">${i + 1}</span>
      <span class="lp-flag" aria-hidden="true">${getFlagSVG(c)}</span>
      <span class="lp-txt"><span class="lp-name">${l.lang}</span><span class="lp-lsub">${l.sub}</span></span>
      <span class="lp-radio" aria-hidden="true">${check}</span>
    </button>`).join('');
  mountSharedHeaders();
  const items = Object.entries(L).map(([c, l]) => `<button role="menuitem" class="${S.lang === c ? 'on' : ''}" onclick="pickLang('${c}')">${getFlagSVG(c)}<span>${l.lang}</span>${S.lang === c ? '<span class="lp-mk">✓</span>' : ''}</button>`).join('');
  document.querySelectorAll('.lp-lang-menu').forEach(m => { m.innerHTML = items; });
  document.querySelectorAll('.js-lang-code').forEach(el => { el.textContent = LANG_CODE[S.lang] || S.lang.toUpperCase(); });
  const cont = $('txt-lang-continue'); if (cont) cont.textContent = t('cont');
  const hint = $('txt-lang-hint'); if (hint) hint.textContent = t('langHint');
}

// Yuqori panel bosh sahifada yoziladi, ro'yxatdan o'tish sahifasiga nusxa olinadi —
// ikkala sahifada bir xil ko'rinadi va bir xil ishlaydi.
function mountSharedHeaders() {
  const src = document.querySelector('#pg-lang .lp-head');
  document.querySelectorAll('.lp-head-slot').forEach(slot => {
    if (!src || slot.firstChild) return;
    const h = src.cloneNode(true);
    h.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
    slot.appendChild(h);
  });
}

// Panel orqali til almashtirilsa, kiritilgan ma'lumotlar o'chmaydi
function pickLang(c) {
  selectLang(c);
  toggleLangMenu(null, false);
  if ($('pg-register') && $('pg-register').classList.contains('active')) { translateRegister(); updateStepBar(S.step || 1); }
  if ($('pg-result') && $('pg-result').classList.contains('active')) renderResultView(false);
}

function toggleLangMenu(e, force) {
  if (e) e.stopPropagation();
  const dd = e && e.currentTarget && e.currentTarget.closest ? e.currentTarget.closest('.lp-lang-dd') : null;
  document.querySelectorAll('.lp-lang-dd').forEach(d => {
    const m = d.querySelector('.lp-lang-menu'), b = d.querySelector('.lp-btn');
    const open = d === dd ? (typeof force === 'boolean' ? force : !m.classList.contains('open')) : false;
    m.classList.toggle('open', open);
    if (b) b.setAttribute('aria-expanded', String(open));
  });
}
document.addEventListener('click', e => {
  if (!e.target.closest('.lp-lang-dd') && document.querySelector('.lp-lang-menu.open')) toggleLangMenu(null, false);
});

// Bosh sahifa fonida yengil parallaks (faqat sichqoncha bilan, harakat kamaytirilmagan bo'lsa)
(function () {
  if (!window.matchMedia || !matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let raf = 0;
  document.addEventListener('mousemove', e => {
    const p = document.getElementById('pg-lang');
    if (!p || !p.classList.contains('active') || raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      p.style.setProperty('--mx', ((e.clientX / innerWidth) * 2 - 1).toFixed(3));
      p.style.setProperty('--my', ((e.clientY / innerHeight) * 2 - 1).toFixed(3));
    });
  });
})();

// Til tanlanadi, lekin sahifa o'zi almashmaydi — foydalanuvchi "Davom etish" ni bosadi.
// Shunda adashib bosilgan tanlov darhol keyingi bosqichga olib o'tmaydi.
function selectLang(c) {
  S.lang = c;
  localStorage.setItem('re_lang', c);
  initLangPage();
}

function goToRegister() {
  showPage('pg-register');
  initRegister();
}

// Til sahifasida klaviatura bilan ishlash: 1-3 tilni tanlaydi, Enter davom ettiradi
document.addEventListener('keydown', e => {
  const page = $('pg-lang');
  if (!page || !page.classList.contains('active')) return;
  if (e.target.closest('input, textarea, select')) return;

  if (e.key === 'Escape') { toggleLangMenu(null, false); return; }
  const codes = Object.keys(L);
  const n = parseInt(e.key, 10);
  if (n >= 1 && n <= codes.length) {
    selectLang(codes[n - 1]);
    e.preventDefault();
  } else if (e.key === 'Enter' && !e.target.closest('button')) {
    goToRegister();
    e.preventDefault();
  }
});

// ===== RO'YXATDAN O'TISH =====
function initRegister() {
  translateRegister();
  resetRegisterForm();
}
function translateRegister() {
  $('txt-back-lang').textContent = t('back');
  $('txt-register-title').textContent = t('reg');
  $('lbl-name').textContent = t('name');
  $('lbl-pos').textContent = t('pos');
  $('lbl-jshir').textContent = t('jshir');
  $('lbl-phone').textContent = t('phone');
  $('txt-cam-title').textContent = '2. ' + t('camT');
  $('txt-cam-desc').textContent = t('camD');
  translateCamera();
  $('txt-skip-cam').textContent = t('skipCam');
  $('txt-dir-title').textContent = '3. ' + t('dirT');
  $('txt-dir-desc').textContent = t('dirD');
  $('txt-start-btn').textContent = t('cont');
  $('txt-continue').textContent = t('cont');
  const s1 = $('txt-step1-title'); if (s1) s1.textContent = '1. ' + ({ uz: "Shaxsiy ma'lumotlar", uzb: "Шахсий маълумотлар", ru: 'Личные данные' }[S.lang] || "Shaxsiy ma'lumotlar");
  // "Ortga" tugmalari
  document.querySelectorAll('#pg-register .rg-back').forEach(btn => {
    btn.textContent = '← ' + (S.lang === 'ru' ? 'Назад' : (S.lang === 'uzb' ? 'Ортга' : 'Ortga'));
  });
  const toifaH4 = document.querySelector('#toifaSection h4');
  if (toifaH4) toifaH4.textContent = S.lang === 'ru' ? 'Выберите категорию' : (S.lang === 'uzb' ? 'Тоифани танланг' : 'Toifani tanlang');
}
function resetRegisterForm() {
  // Yangi ro'yxat = yangi xodim. Oldingi xodimdan hech narsa qolmasligi kerak:
  // uning surati keyingisi kamerani o'tkazib yuborsa, natijasiga yopishib qolardi.
  S.userName = ''; S.userPos = ''; S.userJshir = ''; S.userPhone = ''; S.userPhoto = ''; camMeta = null;
  S.direction = ''; S.subDirection = ''; S.toifa = '';
  ['inp-name', 'inp-pos', 'inp-jshir', 'inp-phone'].forEach(id => {
    const el = $(id); if (el) { el.value = ''; el.classList.remove('err'); }
    const box = $('err-' + id.replace('inp-', ''));
    if (box) { box.innerHTML = ''; box.classList.remove('show'); }
  });
  const jc = $('jshir-cnt'); if (jc) jc.textContent = '0/14';
  refreshStep1State();   // maydonlar tozalangandan KEYIN — aks holda tugma faol qolardi

  showStep(1); initDirList(); updateStepBar(1);
}
function showStep(n) {
  S.step = n;
  [1, 2, 3, 4].forEach(i => {
    const el = $('step' + i);
    if (el) el.style.display = i === n ? 'block' : 'none';
  });
  updateStepBar(n);
  if (n === 2) camEnter();
  const pr = $('pg-register'); if (pr) pr.classList.toggle('rg-wide', n === 2);
  else stopCamera();   // kamera qadamidan chiqilganda (masalan "Ortga") kamera o'chsin
  if (n === 4) initSubDirList();
}
function updateStepBar(a) {
  const showFour = S.direction === "Tashish va bekatlar ishlari xo'jaligi" || a >= 4;
  const total = showFour ? 4 : 3;
  $('stepBar').innerHTML = Array.from({ length: total }, (_, i) => i + 1).map(s => `
    <div class="rg-step ${a === s ? 'on' : a > s ? 'done' : ''}" ${a === s ? 'aria-current="step"' : ''}>${s}</div>
    ${s < total ? `<div class="rg-line ${a > s ? 'done' : ''}"></div>` : ''}`).join('');
}
// ===== 1-QADAM: MAYDONLARNI TEKSHIRISH =====
// ===== TELEFON RAQAM =====
// Faqat O'zbekiston raqami: +998 va 9 xonali raqam. Mobil operatorlar va
// shahar (statsionar) kodlari qabul qilinadi, boshqasi xato hisoblanadi.
const UZ_PHONE_CODES = ['20', '33', '50', '55', '77', '88', '90', '91', '93', '94', '95', '97', '98', '99',
  '61', '62', '65', '66', '67', '69', '71', '72', '73', '74', '75', '76', '79'];

// Kiritilgan matndan +998 dan keyingi 9 ta raqamni ajratadi
function phoneLocalDigits(value) {
  let d = (value || '').replace(/\D/g, '');
  if (d.startsWith('998')) d = d.slice(3);
  return d.slice(0, 9);
}

function formatUzPhone(local) {
  const parts = [local.slice(0, 2), local.slice(2, 5), local.slice(5, 7), local.slice(7, 9)].filter(Boolean);
  return '+998 ' + parts.join(' ');
}

// Yozish paytida raqamni o'zi formatlaydi: faqat raqam, +998 doim boshida
function formatPhoneInput(el) {
  el.value = formatUzPhone(phoneLocalDigits(el.value)).trimEnd();
}

function phoneError(value) {
  const d = phoneLocalDigits(value);
  if (!d) return t('reqField');
  if (d.length < 9) return t('errPhone');
  if (!UZ_PHONE_CODES.includes(d.slice(0, 2))) return t('errPhoneCode');
  if (/^(\d)\1+$/.test(d.slice(2))) return t('errPhone'); // 90 000 00 00 kabi soxta raqam
  return '';
}

const STEP1_FIELDS = {
  name: v => v ? '' : t('reqField'),
  pos: v => v ? '' : t('reqField'),
  jshir: v => !v ? t('reqField') : (v.length !== 14 ? t('errJshir') : ''),
  phone: v => phoneError(v)
};

function step1FieldError(id) {
  const el = $('inp-' + id);
  return el ? STEP1_FIELDS[id](el.value.trim()) : '';
}

// Xatoni maydonning o'zida ko'rsatadi (hoshiya qizil + tagida izoh)
function paintStep1Field(id) {
  const el = $('inp-' + id), box = $('err-' + id);
  if (!el || !box) return;
  const msg = step1FieldError(id);
  el.classList.toggle('err', !!msg);
  box.innerHTML = msg ? icon('alert', 13) + ' ' + msg : '';
  box.classList.toggle('show', !!msg);
}

function step1Valid() {
  return Object.keys(STEP1_FIELDS).every(id => !step1FieldError(id));
}

// Yozish davomida: tuzatilgan xato darhol yo'qoladi, tugma holati yangilanadi
function refreshStep1State() {
  Object.keys(STEP1_FIELDS).forEach(id => {
    const box = $('err-' + id);
    if (box && box.classList.contains('show') && !step1FieldError(id)) paintStep1Field(id);
  });
  const btn = $('btn-step1');
  if (btn) btn.disabled = !step1Valid();
}

function initStep1Validation() {
  Object.keys(STEP1_FIELDS).forEach(id => {
    const el = $('inp-' + id);
    if (!el) return;
    el.addEventListener('input', refreshStep1State);
    el.addEventListener('blur', () => paintStep1Field(id));
  });
  refreshStep1State();
}

function goStep2() {
  if (!step1Valid()) {
    Object.keys(STEP1_FIELDS).forEach(paintStep1Field);
    toast(t('errFill'), 'var(--red)');
    return;
  }
  S.userName = $('inp-name').value.trim();
  S.userPos = $('inp-pos').value.trim();
  S.userJshir = $('inp-jshir').value.trim();
  S.userPhone = formatUzPhone(phoneLocalDigits($('inp-phone').value));
  showStep(2);
}
function goStep3() { stopCamera(); showStep(3); }
function goStep4() {
  if (!S.direction) { toast(t('errDir'), 'var(--amber)'); return; }
  if (SUBDIRS[S.direction] && SUBDIRS[S.direction].length > 0) {
    showStep(4);
  } else {
    startExam();
  }
}
// ===== SUB-DIR LIST =====
function initSubDirList() {
  const subdirs = SUBDIRS[S.direction] || [];
  S.subDirection = '';   // boshqa xo'jalikdan qolgan tanlov imtihonni noto'g'ri yo'nalishda boshlab yubormasin
  $('subDirList').innerHTML = subdirs.map(d => rgOpt(subDirIcon(d, S.direction), translateDirection(d), false,
    `selectSubDir(this,'${d.replace(/'/g, "\\'")}')`)).join('');
  // Toifa bo'limini yashirish
  const ts = $('toifaSection');
  if (ts) ts.style.display = 'none';
  S.toifa = '';
}
function selectSubDir(btn, d) {
  S.subDirection = d;
  S.toifa = '';
  rgMark('#subDirList', btn);
  // Faqat "Yo'l ta'mirlovchi" uchun toifa bo'limini ko'rsatish
  const ts = $('toifaSection');
  if (ts) {
    if (d === "Yo'l ta'mirlovchi") {
      ts.style.display = 'block';
      initToifaList();
    } else {
      ts.style.display = 'none';
    }
  }
}
function initToifaList() {
  $('toifaList').innerHTML = YOL_TAMIRLOVCHI_TOIFALAR.map((toifa, i) => {
    const displayName = S.lang === 'uzb' ? toCyrillic(toifa) : (S.lang === 'ru' ? (toifa === '3-toifa' ? '3-я категория' : '4-я категория') : toifa);
    return rgOpt('layers', displayName, false, `selectToifa(this,'${toifa}')`);
  }).join('');
}
function selectToifa(btn, toifa) {
  S.toifa = toifa;
  rgMark('#toifaList', btn);
}

// ===== KAMERA (MOBIL FIX) =====
let camStream = null;
// ===== 2-QADAM: KAMERA / FAYL =====
const CAM_TXT = {
  uz: { drop: 'Rasm oling yoki faylni bu yerga sudrab tashlang', formats: 'JPG, PNG, WEBP • Maksimal hajm: 5 MB', take: 'Kameradan rasm olish', file: 'Fayl tanlash', replace: 'Rasmni almashtirish', del: "O'chirish", back: 'Orqaga', tip1: "Yuz aniq ko'rinsin", tip2: "Yaxshi yoritilgan bo'lsin", tip3: "Rasm 3×4 formatda bo'lsin", desc: "Iltimos, imtihon uchun o'z rasmingizni oling yoki yuklang.", loading: 'Kamera yuklanmoqda...', noSupport: "Kamera qo'llab-quvvatlanmaydi. Fayl tanlashingiz mumkin.", denied: 'Kameraga ruxsat berilmadi. Fayl tanlashingiz mumkin.', notFound: 'Kamera topilmadi. Fayl tanlashingiz mumkin.', other: 'Kamera ishga tushmadi. Fayl tanlashingiz mumkin.', errType: 'Faqat JPG, PNG yoki WEBP rasm tanlang', errSize: 'Fayl hajmi 5 MB dan oshmasligi kerak', errRead: "Rasmni o'qib bo'lmadi", camName: 'Kamera surati' },
  uzb: { drop: 'Расм олинг ёки файлни бу ерга судраб ташланг', formats: 'JPG, PNG, WEBP • Максимал ҳажм: 5 MB', take: 'Камерадан расм олиш', file: 'Файл танлаш', replace: 'Расмни алмаштириш', del: 'Ўчириш', back: 'Орқага', tip1: 'Юз аниқ кўринсин', tip2: 'Яхши ёритилган бўлсин', tip3: 'Расм 3×4 форматда бўлсин', desc: 'Илтимос, имтиҳон учун ўз расмингизни олинг ёки юкланг.', loading: 'Камера юкланмоқда...', noSupport: 'Камера қўллаб-қувватланмайди. Файл танлашингиз мумкин.', denied: 'Камерага рухсат берилмади. Файл танлашингиз мумкин.', notFound: 'Камера топилмади. Файл танлашингиз мумкин.', other: 'Камера ишга тушмади. Файл танлашингиз мумкин.', errType: 'Фақат JPG, PNG ёки WEBP расм танланг', errSize: 'Файл ҳажми 5 MB дан ошмаслиги керак', errRead: 'Расмни ўқиб бўлмади', camName: 'Камера сурати' },
  ru: { drop: 'Сделайте фото или перетащите файл сюда', formats: 'JPG, PNG, WEBP • Максимальный размер: 5 МБ', take: 'Сделать фото с камеры', file: 'Выбрать файл', replace: 'Заменить фото', del: 'Удалить', back: 'Назад', tip1: 'Лицо хорошо видно', tip2: 'Хорошее освещение', tip3: 'Формат фото 3×4', desc: 'Пожалуйста, сделайте или загрузите своё фото для экзамена.', loading: 'Камера загружается...', noSupport: 'Камера не поддерживается. Можно выбрать файл.', denied: 'Доступ к камере запрещён. Можно выбрать файл.', notFound: 'Камера не найдена. Можно выбрать файл.', other: 'Камера не запустилась. Можно выбрать файл.', errType: 'Выберите изображение JPG, PNG или WEBP', errSize: 'Размер файла не должен превышать 5 МБ', errRead: 'Не удалось прочитать изображение', camName: 'Снимок с камеры' }
};
const camT = k => (CAM_TXT[S.lang] || CAM_TXT.uz)[k];
const CAM_MAX_BYTES = 5 * 1024 * 1024, CAM_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
let camMeta = null;   // { name, bytes, w, h, src: 'camera' | 'file' }

function translateCamera() {
  const set = (id, k) => { const e = $(id); if (e) e.textContent = camT(k); };
  set('txt-cam-desc', 'desc'); set('txt-cam-drop', 'drop'); set('txt-cam-formats', 'formats');
  set('txt-capture', 'take'); set('txt-cam-file', 'file'); set('txt-retake-cam', 'replace'); set('txt-cam-del', 'del');
  set('txt-cam-back', 'back'); set('txt-tip1', 'tip1'); set('txt-tip2', 'tip2'); set('txt-tip3', 'tip3');
  const ok = $('txt-cam-ok'); if (ok) ok.textContent = t('cont');
  if (S.step === 2 && !camStream && !S.userPhoto) { const l = $('txt-cam-loading'); if (l && l.dataset.k) l.textContent = camT(l.dataset.k); }
}
function camStatus(k) { const l = $('txt-cam-loading'); if (l) { l.dataset.k = k || ''; l.textContent = k ? camT(k) : ''; } }

// Qadamga kirilganda: surat bo'lsa ko'rsatiladi, bo'lmasa kamera yoqiladi
function camEnter() {
  translateCamera();
  if (S.userPhoto) { stopCamera(); camShowPhoto(); }
  else initCamera();
}

function camRender() {
  const has = !!S.userPhoto, live = !!camStream && $('camVideo').style.display === 'block';
  $('camPhoto').style.display = has ? 'flex' : 'none';
  $('camOverlay').style.display = live ? 'none' : 'flex';
  $('camVideo').style.display = live ? 'block' : 'none';
  $('camDrop').classList.toggle('live', live);
  $('btn-cam-ok').disabled = !has;
}

function initCamera() {
  stopCamera();       // oldingi oqim yopilmasa kamera band bo'lib, chirog'i yonib qoladi
  $('camVideo').style.display = 'none';
  $('camCanvas').style.display = 'none';
  camRender();
  camStatus('loading');
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { camStatus('noSupport'); return; }
  // Mobil uchun optimal constraints
  const constraints = { video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } } };
  navigator.mediaDevices.getUserMedia(constraints).then(stream => {
    if (S.step !== 2 || S.userPhoto) { stream.getTracks().forEach(tr => tr.stop()); return; }  // bu orada qadamdan chiqilgan
    camStream = stream;
    const v = $('camVideo');
    v.srcObject = stream;
    v.setAttribute('playsinline', 'true');
    v.muted = true;
    const tryShow = () => { if (!camStream) return; v.style.display = 'block'; camStatus(''); camRender(); };
    v.onloadedmetadata = () => { v.play().then(tryShow).catch(tryShow); };
    setTimeout(() => { if (v.readyState >= 1) tryShow(); }, 2500);
  }).catch(err => {
    camStatus(err.name === 'NotAllowedError' ? 'denied' : err.name === 'NotFoundError' ? 'notFound' : 'other');
  });
}
function stopCamera() { if (camStream) { camStream.getTracks().forEach(t => t.stop()); camStream = null; } }

// "Kameradan rasm olish": kamera ishlayotgan bo'lsa suratga oladi, aks holda qayta yoqadi
function camPrimary() {
  if (S.userPhoto) { camDelete(); return; }   // yangi surat olish
  if (camStream && $('camVideo').style.display === 'block') capturePhoto();
  else initCamera();
}
function camDropClick() {
  if (camStream && $('camVideo').style.display === 'block') capturePhoto();
  else $('camFile').click();
}
function capturePhoto() {
  const v = $('camVideo'), c = $('camCanvas');
  c.width = v.videoWidth || 320; c.height = v.videoHeight || 240;
  c.getContext('2d').drawImage(v, 0, 0);
  S.userPhoto = c.toDataURL('image/jpeg', 0.7);
  camMeta = { name: camT('camName') + '.jpg', bytes: Math.round((S.userPhoto.length - 23) * 3 / 4), w: c.width, h: c.height, src: 'camera' };
  stopCamera();
  camShowPhoto();
}

// Fayldan rasm: turi va hajmi tekshiriladi, kamera surati bilan bir xil o'lchamga keltiriladi
function camHandleFile(file) {
  if (!file) return;
  if (!CAM_TYPES.includes(file.type)) { toast(camT('errType'), 'var(--red)'); return; }
  if (file.size > CAM_MAX_BYTES) { toast(camT('errSize'), 'var(--red)'); return; }
  const url = URL.createObjectURL(file), img = new Image();
  img.onload = () => {
    const w = img.naturalWidth, h = img.naturalHeight, k = Math.min(1, 640 / Math.max(w, h));
    const c = $('camCanvas');
    c.width = Math.round(w * k); c.height = Math.round(h * k);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);   // shaffof PNG qora bo'lib qolmasin
    ctx.drawImage(img, 0, 0, c.width, c.height);
    URL.revokeObjectURL(url);
    S.userPhoto = c.toDataURL('image/jpeg', 0.7);
    camMeta = { name: file.name, bytes: file.size, w, h, src: 'file' };
    stopCamera();
    camShowPhoto();
  };
  img.onerror = () => { URL.revokeObjectURL(url); toast(camT('errRead'), 'var(--red)'); };
  img.src = url;
}

function camFmtBytes(n) { return n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }
function camShowPhoto() {
  $('camThumb').src = S.userPhoto;
  const m = camMeta || { name: camT('camName') + '.jpg', bytes: Math.round((S.userPhoto.length - 23) * 3 / 4), w: 0, h: 0 };
  $('camName').textContent = m.name;
  $('camMeta').textContent = camFmtBytes(m.bytes) + (m.w ? ' • ' + m.w + ' × ' + m.h : '');
  camStatus('');
  camRender();
}
function camReplace() {
  if (camMeta && camMeta.src === 'file') { $('camFile').click(); return; }
  camDelete();
}
function retakePhoto() { camDelete(); }
function camDelete() {
  S.userPhoto = ''; camMeta = null;
  $('camThumb').removeAttribute('src');
  initCamera();
}

// ===== YO'NALISH RO'YXATI (TO'LIQ TANLANISH) =====
function initDirList() {
  // Yo'nalishlar SUBDIRS dan olinadi (savollar bazasiga bog'liq emas)
  const dirs = Object.keys(SUBDIRS);
  $('dirList').innerHTML = dirs.map(d => rgOpt(dirIcon(d), translateDirection(d), S.direction === d,
    `selectDir(this,'${d.replace(/'/g, "\\'")}')`)).join('');
}
// 3-4 qadam: tanlanadigan kartalar
function rgOpt(ic, label, sel, onclick) {
  return `<button class="rg-opt ${sel ? 'selected' : ''}" role="radio" aria-checked="${sel}" onclick="${onclick}">
    <span class="rg-opt-ic">${icon(ic, 20)}</span>
    <span class="rg-opt-txt">${label}</span>
    <span class="rg-opt-radio" aria-hidden="true">${icon('check')}</span>
  </button>`;
}
function rgMark(list, btn) {
  document.querySelectorAll(list + ' .rg-opt').forEach(b => { b.classList.remove('selected'); b.setAttribute('aria-checked', 'false'); });
  btn.classList.add('selected'); btn.setAttribute('aria-checked', 'true');
}
const DIR_ICONS = {
  "Yo'l xo'jaligi": 'route', "Elektr ta'minoti xo'jaligi": 'bolt', "Signallashtirish va aloqa xo'jaligi": 'signal',
  "Tashish va bekatlar ishlari xo'jaligi": 'train', "Mehnat muxofazasi va texnika xavfsizligi xo'jaligi": 'shield',
  "Lokomotiv xo'jaligi": 'gear', "Vagon xo'jaligi": 'wagon'
};
function dirIcon(d) { return DIR_ICONS[d] || 'folders'; }
// Mutaxassislik nomidagi kalit so'zga qarab ikonka; topilmasa xo'jalik ikonkasi
function subDirIcon(name, dir) {
  const n = String(name).toLowerCase();
  const rules = [[/saralash/, 'layers'], [/dispet|navbatchi/, 'headset'], [/poyezd|konduktor/, 'train'], [/signal|smr|ktsm|kip|aloqa/, 'signal'],
    [/elektr|tps|lep/, 'bolt'], [/chilangar|ta.mir/, 'wrench'], [/muhandis/, 'briefcase'], [/ishchi/, 'user'], [/vagon/, 'wagon'],
    [/nuqson/, 'eye'], [/kesishma/, 'alert']];
  const r = rules.find(([re]) => re.test(n));
  return r ? r[1] : dirIcon(dir);
}

function selectDir(btn, d) {
  S.direction = d;
  rgMark('#dirList', btn);
}


// ===== IMTIHON BOSHLASH (36 ta random) =====
async function startExam() {
  if (!S.direction) { toast(t('errDir'), 'var(--amber)'); return; }
  const hasSubDirs = SUBDIRS[S.direction] && SUBDIRS[S.direction].length > 0;
  if (hasSubDirs && !S.subDirection) {
    toast(t('errSub'), 'var(--amber)'); return;
  }
  if (S.subDirection === "Yo'l ta'mirlovchi" && !S.toifa) {
    toast(t('errToifa'), 'var(--amber)'); return;
  }

  // Savollar hali orqa fonda yuklanayotgan bo'lsa, tayyor bo'lishini kutamiz
  if (S.questions.length === 0 && window.loadQuestionsFromSupabase) {
    toast('Savollar yuklanmoqda, bir lahza...', 'var(--blue-light)');
    try {
      const qData = await loadQuestionsFromSupabase();
      if (qData.success && qData.data.length > 0) {
        S.questions = qData.data;
        window.DB_QUESTIONS = qData.data;
      }
    } catch(e) { console.warn('Savollarni yuklashda xato:', e); }
    if (S.questions.length === 0) { toast(t('errNoQ'), 'var(--amber)'); return; }
  }

  // ===== ESKI IMTIHON QOLDIQLARINI TOZALASH =====
  // Oldingi imtihon kuzatuvi (listenerlar, to'liq ekran) to'xtatiladi
  stopExamGuard();
  // Eski taymer to'xtatiladi
  if (S.timerInterval) { clearInterval(S.timerInterval); S.timerInterval = null; }
  // Tab ogohlantirish yashiriladi
  const twb = $('tab-warn-badge'); if (twb) twb.style.display = 'none';
  // Eski modallar yopiladi
  const finM = $('finishModal'); if (finM) finM.style.display = 'none';
  const tabM = $('tabModal'); if (tabM) tabM.style.display = 'none';
  // Natija kartasi tozalanadi
  const rc = $('resultCard'); if (rc) rc.innerHTML = '';
  // =============================================

  console.log('S.subDirection:', S.subDirection);
  console.log('S.questions count:', S.questions.length);
  // Faqat tanlangan yo'nalish bo'yicha qat'iy filter
  let pool;
  if (S.subDirection) {
    // Sub-yo'nalish tanlangan: FAQAT shu yo'nalish savollari
    pool = S.questions.filter(q => q.dir === S.subDirection);
  } else {
    // Sub-yo'nalish yo'q: xo'jalik nomi bo'yicha filter
    pool = S.questions.filter(q => q.dir === S.direction);
  }
  // Bazada bitta savol bir necha marta saqlangan bo'lishi mumkin (har xil id, bir xil matn).
  // Bitta imtihonda u takror tushmasligi uchun matn bo'yicha yagonalashtiramiz.
  const seenText = new Set();
  pool = pool.filter(q => {
    const key = (q.q || '').replace(/\s+/g, ' ').trim().toLowerCase();
    if (seenText.has(key)) return false;
    seenText.add(key);
    return true;
  });

  // Pool bo'sh bo'lsa ogohlantirish, aks holda faqat shu pool dan olamiz
  if (pool.length === 0) {
    toast(t('errNoQ'), 'var(--amber)');
    return;
  }
  // Savollar takrorlanmasligi uchun faqat boridan (ko'pi bilan 36 ta) random tanlab olinadi
  const picked = shuffle(pool).slice(0, Math.min(36, pool.length));

  // Ba'zi savollarning javob matnida boshqa harflarga ishora bo'ladi (masalan "A va B javoblar").
  // Bunday savollarda variantlar aralashtirilsa, matndagi harf ishorasi noto'g'ri bo'lib qoladi —
  // shuning uchun shu savollar uchun original A/B/C/D tartibi saqlanadi.
  const hasLetterReference = q => ['A', 'B', 'C', 'D'].some(k => {
    const txt = q.opts[k] || '';
    return /\b[A-D]\b/.test(txt) && /javob/i.test(txt);
  });

  S.examQuestions = picked.map(q => {
    const keys = hasLetterReference(q) ? ['A', 'B', 'C', 'D'] : shuffle(['A', 'B', 'C', 'D']);
    const newOpts = {}, keyMap = {};

    keys.forEach((ok, i) => {
      const nk = ['A', 'B', 'C', 'D'][i];
      const rawOpt = q.opts[ok];
      // Faqat uzb uchun toCyrillic, ru uchun keyinroq tarjima
      newOpts[nk] = S.lang === 'uzb' ? toCyrillic(rawOpt) : rawOpt;
      keyMap[ok] = nk;
    });

    const rawQText = q.q;
    return {
      ...q,
      q: S.lang === 'uzb' ? toCyrillic(rawQText) : rawQText,
      opts: newOpts,
      correctMapped: keyMap[q.ans],
      dir: q.dir
    };
  });

  S.answers = {};
  S.flags = {};
  S.currentQ = 0;
  S.timeLeft = 40 * 60;
  S.tabSwitches = 0;
  S.startTime = Date.now();
  S.examDone = false;

  showPage('pg-exam');
  initExam();

  // 🇷🇺 Rus tili uchun: darhol imtihon boshlanadi, tarjima fonda ishlaydi
  if (S.lang === 'ru') {
    translateInBackground();
  }
}

// Fonda tarjima — imtihonni kutdirmaydi, 2 ta savol birdaniga tarjima qilinadi
async function translateInBackground() {
  const SEP = ' ||||| ';
  const BATCH = 10; // 10 matn = 2 ta savol
  // Qaysi imtihon uchun ishlayotganimizni eslab qolamiz: agar bu orada boshqa
  // xodim yangi imtihon boshlasa, eski tarjima uning savollariga yozilmasligi kerak.
  const qs = S.examQuestions;
  const stale = () => S.examDone || S.examQuestions !== qs;
  const total = qs.length * 5;

  for (let i = 0; i < total; i += BATCH) {
    if (stale()) break;

    const batch = [];
    for (let j = i; j < Math.min(i + BATCH, total); j++) {
      const qIdx = Math.floor(j / 5);
      const fIdx = j % 5;
      const q = qs[qIdx];
      if (!q) { batch.push(''); continue; }
      if (fIdx === 0) batch.push(q.q || '');
      else batch.push(q.opts[['A', 'B', 'C', 'D'][fIdx - 1]] || '');
    }

    try {
      const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=uz&tl=ru&dt=t&q=' + encodeURIComponent(batch.join(SEP));
      const resp = await fetch(url);
      const data = await resp.json();
      const joined = data[0].map(x => x[0]).join('');
      const parts = joined.split(/\s*\|\|\|\|\|\s*/);

      // Tarmoqni kutgan paytda imtihon almashgan bo'lishi mumkin
      if (stale()) break;

      // Tarjimani savollarga joylashtirish
      for (let j = 0; j < batch.length; j++) {
        const globalIdx = i + j;
        const qIdx = Math.floor(globalIdx / 5);
        const fIdx = globalIdx % 5;
        if (!qs[qIdx]) continue;
        const txt = parts[j] || batch[j];
        if (fIdx === 0) qs[qIdx].q = txt;
        else qs[qIdx].opts[['A', 'B', 'C', 'D'][fIdx - 1]] = txt;
      }

      // Hozirgi savol tarjima qilingan bo'lsa — ekranni yangilash
      const bStart = Math.floor(i / 5);
      const bEnd = Math.floor((i + BATCH - 1) / 5);
      if (!stale() && S.currentQ >= bStart && S.currentQ <= bEnd) {
        renderQ();
      }
    } catch (e) {
      console.error('Tarjima xatosi (batch ' + i + '):', e);
    }
  }
}


// ===== IMTIHON =====
function setText(id, text) { const el = $(id); if (el) el.textContent = text; }

function initExam() {
  // Avval imtihonning o'zi: savol, navigatsiya va taymer. Yorliqlar keyin —
  // bitta yorliq topilmasa ham imtihon to'xtab qolmasligi kerak.
  buildQNav();
  renderQ();
  startTimer();
  startExamGuard();

  // "Keyingisi" tugmasini renderQ o'zi to'liq chizadi (txt-next ichida)
  setText('txt-prev', t('prev'));
  setText('txt-fin2', t('fin2'));
  setText('txt-finish-mid', t('finish'));
  setText('txt-ans-given', t('ansgiven'));
  setText('txt-finish-q', t('finQ'));
  setText('txt-cancel-btn', t('cancel'));
  setText('txt-yes-finish', t('yesF'));

  const tabDesc = document.querySelector('#tabModal p');
  if (tabDesc) tabDesc.textContent = t('tabDesc');
  const tabBtn = document.querySelector('#tabModal button');
  if (tabBtn) tabBtn.textContent = t('tabBtn');
}



// ===== NAV =====
function buildQNav() {
  $('qnav').innerHTML = S.examQuestions.map((_, i) => `
    <button class="qnum ${S.answers[i] !== undefined ? 'answered' : ''} ${i === S.currentQ ? 'current' : ''} ${S.flags && S.flags[i] ? 'flagged' : ''}" onclick="jumpToQ(${i})" aria-label="${i + 1}">${i + 1}</button>
  `).join('');
}


// ===== RENDER =====
function renderQ() {
  // 🔥 Xavfsizlik tekshiruvi
  if (!$('qText') || !$('optGrid')) return;
  if (!S.examQuestions || S.examQuestions.length === 0) return;

  const q = S.examQuestions[S.currentQ];

  // 🔥 crash oldini olamiz
  if (!q) {
    // Agar savol topilmasa, 0-indexga qaytish
    if (S.currentQ > 0 && S.currentQ >= S.examQuestions.length) {
      S.currentQ = 0;
      renderQ();
    }
    return;
  }

  const total = S.examQuestions.length;
  const answered = Object.keys(S.answers).length;

  $('qNumBadge').textContent = String(S.currentQ + 1).padStart(2, '0');
  $('qDirLabel').textContent = translateDirection(q.dir);
  $('exam-q-label').textContent = `${S.currentQ + 1}/${total}`;
  $('exam-ans-count').textContent = `${answered}/${total}`;
  $('bot-ans').textContent = answered;
  $('bot-total').textContent = total;
  $('examPbar').style.width = (answered / total * 100) + '%';

  $('qText').textContent = q.q;
  examHeaderInfo();
  const fb = $('btn-flag');
  if (fb) { const f = !!(S.flags && S.flags[S.currentQ]); fb.classList.toggle('on', f); fb.setAttribute('aria-pressed', String(f)); fb.title = exT(f ? 'unflag' : 'flag'); }

  // Rasm bo'lsa chiqarish
  let imgEl = document.getElementById('q-current-img');
  if (!imgEl) {
    imgEl = document.createElement('img');
    imgEl.id = 'q-current-img';
    imgEl.style.cssText = 'max-width:100%; max-height:250px; border-radius:8px; margin-bottom:15px; display:block;';
    $('qText').parentNode.insertBefore(imgEl, $('qText'));
  }
  if (q.image) {
    imgEl.src = q.image;
    imgEl.style.display = 'block';
  } else {
    imgEl.style.display = 'none';
  }

  const myAns = S.answers[S.currentQ];

  $('optGrid').innerHTML = ['A', 'B', 'C', 'D']
    .filter(k => q.opts && q.opts[k])
    .map(k => `
      <button class="opt ${myAns === k ? 'selected' : ''}" onclick="selectAnswer('${k}')">
        <span class="opt-key">${k}</span>
        <span class="opt-txt"></span>
        <span class="opt-check" aria-hidden="true">${icon('check')}</span>
      </button>
    `).join('');

  $('optGrid').querySelectorAll('.opt').forEach((b, i) => {
    const k = ['A', 'B', 'C', 'D'].filter(x => q.opts && q.opts[x])[i];
    b.querySelector('.opt-txt').textContent = q.opts[k];
  });

  $('btn-prev').disabled = S.currentQ === 0;
  // Tugma ichi to'liq qayta yoziladi — txt-next har safar qayta yaratiladi,
  // aks holda keyingi xodimning imtihoni boshlanishida u topilmay qolardi.
  $('btn-next').innerHTML = S.currentQ === total - 1
    ? `${icon('flag')} <span>${t('finish')}</span>`
    : `<span id="txt-next">${t('next')}</span> →`;

  const hint = $('exam-kbd-hint'); if (hint) hint.textContent = t('examHint');

  buildQNav();
  qtOnRender();
}

// Imtihonda klaviatura: A-D javobni belgilaydi, ← → savollar orasida yuradi
document.addEventListener('keydown', e => {
  const page = $('pg-exam');
  if (!page || !page.classList.contains('active')) return;
  if (e.target.closest('input, textarea, select')) return;
  if (document.querySelector('.modal-overlay') || $('finishModal')?.style.display === 'flex') return;

  const key = e.key.toUpperCase();
  if (['A', 'B', 'C', 'D'].includes(key)) {
    const q = S.examQuestions[S.currentQ];
    if (q && q.opts && q.opts[key]) { selectAnswer(key); e.preventDefault(); }
  } else if (e.key === 'ArrowRight') {
    nextQ(); e.preventDefault();
  } else if (e.key === 'ArrowLeft') {
    prevQ(); e.preventDefault();
  }
});

// ===== ACTIONS =====
function selectAnswer(k) {
  if (S.answers[S.currentQ] !== undefined) return; // Prevent changing answer once selected
  S.answers[S.currentQ] = k;
  if (guardActive) {
    qtFlush();
    S.ansTime[S.currentQ] = round1(S.qTime[S.currentQ] || 0);
    if (lastReturn) {
      lastReturn.ev.ra = { q: S.currentQ + 1, s: round1((Date.now() - lastReturn.at) / 1000), k };
      lastReturn = null;
    }
  }
  renderQ();

  // Kutish davomida imtihon tugagan, almashgan yoki xodim o'zi boshqa savolga
  // o'tgan bo'lsa — avtomatik o'tish bekor qilinadi
  const qs = S.examQuestions, at = S.currentQ;
  setTimeout(() => {
    if (S.examDone || S.examQuestions !== qs || S.currentQ !== at) return;
    if (S.currentQ < S.examQuestions.length - 1) nextQ();
  }, 380);
}

function nextQ() {
  if (S.currentQ < S.examQuestions.length - 1) {
    S.currentQ++;
    renderQ();
  } else {
    showFinishModal();
  }
}

function prevQ() {
  if (S.currentQ > 0) {
    S.currentQ--;
    renderQ();
  }
}

// Savolni keyinroq qaytish uchun belgilash — faqat ko'rinish uchun, baholashga ta'sir qilmaydi
const EX_TXT = {
  uz: { exam: 'Imtihon', user: 'Ishtirokchi', q: 'savol', flag: 'Savolni belgilash', unflag: 'Belgini olib tashlash' },
  uzb: { exam: 'Имтиҳон', user: 'Иштирокчи', q: 'савол', flag: 'Саволни белгилаш', unflag: 'Белгини олиб ташлаш' },
  ru: { exam: 'Экзамен', user: 'Участник', q: 'вопросов', flag: 'Отметить вопрос', unflag: 'Снять отметку' }
};
const exT = k => (EX_TXT[S.lang] || EX_TXT.uz)[k];
function examHeaderInfo() {
  const set = (id, v) => { const e = $(id); if (e) e.textContent = v; };
  set('ex-exam-lbl', exT('exam') + ':'); set('ex-user-lbl', exT('user') + ':'); set('ex-savol-lbl', exT('q'));
  const dir = S.subDirection || S.direction || '';
  set('ex-exam-name', dir ? translateDirection(dir) : '—');
  set('ex-user-name', S.userName || '—');
}
function toggleFlag() {
  if (!S.flags) S.flags = {};
  if (S.flags[S.currentQ]) delete S.flags[S.currentQ]; else S.flags[S.currentQ] = true;
  renderQ();
}

function jumpToQ(i) {
  S.currentQ = i;
  renderQ();
}

// ===== TAYMER =====
let examInterval;

function startTimer() {
  // 🔥 Avvalgi intervalni tozalash
  if (S.timerInterval) {
    clearInterval(S.timerInterval);
  }

  // Taymer elementini yangilash
  updateTimer();

  S.timerInterval = setInterval(() => {
    if (S.timeLeft <= 0 || S.examDone) {
      if (S.timerInterval) {
        clearInterval(S.timerInterval);
        S.timerInterval = null;
      }
      if (S.timeLeft <= 0 && !S.examDone) {
        updateTimer();
        submitExam();
      }
      return;
    }

    S.timeLeft--;
    updateTimer();
  }, 1000);
}
function updateTimer() {
  const m = Math.floor(Math.max(0, S.timeLeft) / 60);
  const s = Math.max(0, S.timeLeft) % 60;

  const el = $('examTimer');
  if (!el) return;

  el.textContent =
    String(m).padStart(2, '0') + ':' +
    String(s).padStart(2, '0');

  // Xavfli zonada (5 daqiqadan kam)
  if (S.timeLeft < 300) {
    el.classList.add('warn');
  } else {
    el.classList.remove('warn');
  }
}
// ===== ANTI-CHEAT =====
// Har bir chiqish alohida yoziladi: turi, imtihon boshidan necha soniyada bo'lgani (s),
// davomiyligi (d) va qaysi savolda bo'lgani (q). Admin faqat sonni emas, to'liq
// manzarani ko'radi. 2 soniyadan qisqa chiqishlar "qisqa" deb belgilanadi — tizim
// bildirishnomasi kabi tasodifiy holatlar xodimga qarshi ishlatilmasin.
const SHORT_AWAY_SEC = 2;
const MAX_VIOLATION_EVENTS = 200;
let guardActive = false, awayEvent = null, fsEvent = null, fsWasActive = false, lastBlocked = {};
// Oxirgi qaytish: undan keyingi birinchi javob shu chiqishga bog'lanadi
let lastReturn = null;

// Har bir savolda sahifada bo'lgan (tashqarida emas) vaqt, soniyada.
// S.qView — hozir ko'rilayotgan savol va qachondan beri (tashqarida bo'lsa since = null)
function qtFlush() {
  const v = S.qView;
  if (!v || v.idx == null || !v.since) return;
  const now = Date.now();
  S.qTime[v.idx] = (S.qTime[v.idx] || 0) + (now - v.since) / 1000;
  v.since = now;
}
function qtOnRender() {
  if (!guardActive || !S.qView) return;
  if (S.qView.idx === S.currentQ) return;
  qtFlush();
  S.qView = { idx: S.currentQ, since: awayEvent ? null : Date.now() };
}
const round1 = x => Math.round(x * 10) / 10;

function examSec() { return Math.round((Date.now() - S.startTime) / 100) / 10; }

function pushViolation(ev) {
  if (S.violations.events.length < MAX_VIOLATION_EVENTS) S.violations.events.push(ev);
  else S.violations.dropped = (S.violations.dropped || 0) + 1;
  return ev;
}

function closeViolation(ev) {
  ev.d = Math.max(0, Math.round((examSec() - ev.s) * 10) / 10);
  return ev;
}

// Sahifadan chiqish: boshqa tab / oynani yashirish (document.hidden) yoki brauzer oynasi
// ko'rinib tursa ham fokus boshqa dasturda (Alt+Tab, ikkinchi monitor, ekranni bo'lish)
function setAway(away) {
  if (!guardActive || S.examDone) return;
  if (away && !awayEvent) {
    qtFlush();
    if (S.qView) S.qView.since = null;
    lastReturn = null;
    awayEvent = pushViolation({
      t: document.hidden ? 'tab' : 'win', s: examSec(), q: S.currentQ + 1,
      qs: round1(S.qTime[S.currentQ] || 0),          // chiqishdan oldin shu savolda o'tirgan vaqt
      ans: S.answers[S.currentQ] !== undefined       // savolga allaqachon javob berganmi
    });
    S.tabSwitches++;
    $('tab-warn-badge').style.display = 'flex';
    $('tab-count-txt').textContent = S.tabSwitches;
  } else if (away && awayEvent && document.hidden) {
    awayEvent.t = 'tab'; // avval fokus ketdi, keyin tab ham yashirildi
  } else if (!away && awayEvent) {
    const ev = closeViolation(awayEvent);
    awayEvent = null;
    if (S.qView) S.qView.since = Date.now();
    lastReturn = { ev, at: Date.now() };
    if (ev.d < SHORT_AWAY_SEC) {
      ev.short = true;
    } else {
      $('tab-modal-txt').textContent = t('tabW');
      $('tabModal').style.display = 'flex';
    }
  }
}
function onGuardBlur() { setAway(true); }
function onGuardFocus() { setAway(document.hidden); }
function onGuardVisibility() { setAway(document.hidden || !document.hasFocus()); }

function enterExamFullscreen() {
  const el = document.documentElement;
  if (!el.requestFullscreen || document.fullscreenElement) return;
  el.requestFullscreen().catch(() => showFsBanner(true));
}
function showFsBanner(show) {
  const b = $('fs-banner'); if (!b) return;
  if (show) {
    setText('fs-banner-txt', t('fsOff'));
    setText('fs-banner-btn', t('fsBack'));
  }
  b.style.display = show ? 'flex' : 'none';
}
function onGuardFullscreen() {
  if (!guardActive || S.examDone) return;
  if (document.fullscreenElement) {
    fsWasActive = true;
    if (fsEvent) { closeViolation(fsEvent); fsEvent = null; }
    showFsBanner(false);
  } else {
    if (fsWasActive && !fsEvent) fsEvent = pushViolation({ t: 'fs', s: examSec(), q: S.currentQ + 1 });
    showFsBanner(true);
  }
}

// Nusxalash, qo'yish, o'ng tugma va ba'zi tugmalar bloklanadi va urinish yoziladi
function logBlocked(type) {
  const now = Date.now();
  if (now - (lastBlocked[type] || 0) < 1000) return; // tugmani bosib turish bitta urinish
  lastBlocked[type] = now;
  pushViolation({ t: type, s: examSec(), q: S.currentQ + 1 });
  toast(t('blocked'), 'var(--amber)');
}
function onGuardBlockedEvent(e) {
  if (!guardActive || S.examDone) return;
  e.preventDefault();
  logBlocked(e.type === 'contextmenu' ? 'menu' : e.type);
}
function onGuardKey(e) {
  if (!guardActive || S.examDone) return;
  const k = (e.key || '').toLowerCase(), ctrl = e.ctrlKey || e.metaKey;
  let type = null;
  if (k === 'printscreen') type = 'screenshot';
  else if (k === 'f12' || (ctrl && e.shiftKey && ['i', 'j', 'c'].includes(k)) || (ctrl && k === 'u')) type = 'devtools';
  else if (ctrl && k === 'p') type = 'print';
  else if (ctrl && k === 's') type = 'save';
  if (!type) return;
  e.preventDefault();
  logBlocked(type);
}

const GUARD_LISTENERS = [
  [window, 'blur', onGuardBlur], [window, 'focus', onGuardFocus],
  [document, 'visibilitychange', onGuardVisibility], [document, 'fullscreenchange', onGuardFullscreen],
  [document, 'copy', onGuardBlockedEvent], [document, 'cut', onGuardBlockedEvent],
  [document, 'paste', onGuardBlockedEvent], [document, 'contextmenu', onGuardBlockedEvent],
  [document, 'keydown', onGuardKey], [document, 'keyup', onGuardKey]
];

function startExamGuard() {
  stopExamGuard();
  S.violations = {
    v: 1,
    start: new Date(S.startTime).toISOString(),
    // Ikkinchi monitor ulanganmi (faqat Chrome/Edge biladi, boshqalarda null)
    ext: typeof screen.isExtended === 'boolean' ? screen.isExtended : null,
    events: []
  };
  awayEvent = null; fsEvent = null; lastBlocked = {}; lastReturn = null;
  S.qTime = []; S.ansTime = [];
  S.qView = { idx: S.currentQ, since: Date.now() };
  fsWasActive = !!document.fullscreenElement;
  guardActive = true;
  GUARD_LISTENERS.forEach(([target, type, fn]) => target.addEventListener(type, fn));
  document.body.classList.add('exam-locked');
  enterExamFullscreen();
}

function stopExamGuard() {
  if (!guardActive) return;
  guardActive = false;
  GUARD_LISTENERS.forEach(([target, type, fn]) => target.removeEventListener(type, fn));
  // Vaqt tugaganda xodim hali tashqarida bo'lsa ham chiqish davomiyligi yoziladi
  if (awayEvent) { const ev = closeViolation(awayEvent); if (ev.d < SHORT_AWAY_SEC) ev.short = true; awayEvent = null; }
  if (fsEvent) { closeViolation(fsEvent); fsEvent = null; }
  qtFlush();
  lastReturn = null;
  document.body.classList.remove('exam-locked');
  showFsBanner(false);
  if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
}

// ===== QOIDABUZARLIK HISOBOTI (admin) =====
const VIOL_LABELS = {
  tab: "Boshqa tabga o'tdi yoki oynani yashirdi",
  win: "Oynadan chiqdi (boshqa dastur, Alt+Tab)",
  fs: "To'liq ekran rejimidan chiqdi",
  copy: 'Nusxalashga urindi', cut: 'Kesib olishga urindi', paste: "Matn qo'yishga urindi",
  menu: "O'ng tugmani bosdi", print: 'Chop etishga urindi', save: 'Sahifani saqlashga urindi',
  screenshot: 'Ekran rasmini olishga urindi (PrintScreen)', devtools: 'Dasturchi vositalarini ochishga urindi'
};
const isAwayType = type => type === 'tab' || type === 'win';

function fmtSec(sec) {
  sec = Math.round(sec || 0);
  return sec < 60 ? sec + 's' : Math.floor(sec / 60) + 'd ' + sec % 60 + 's';
}
// Hodisa davomiyligi: qisqa chiqishlar o'nli kasr bilan (1.6s), aks holda "2s qisqa" chalkash ko'rinadi
const fmtEventDur = e => e.short ? (e.d || 0).toFixed(1) + 's' : fmtSec(e.d);

// Imtihon oxirida chiqishlarga javob natijasi va xodimning odatdagi javob vaqti qo'shiladi
function finalizeViolations(detailed) {
  const v = S.violations;
  if (!v || !Array.isArray(v.events)) return;
  v.events.forEach(e => {
    if (e.ra && detailed[e.ra.q - 1]) e.ra.ok = !!detailed[e.ra.q - 1].ok;
  });
  const times = (S.ansTime || []).filter(x => typeof x === 'number').sort((a, b) => a - b);
  if (times.length) v.med = round1(times[Math.floor(times.length / 2)]);
}

const QUICK_ANSWER_SEC = 15;   // qaytgach shu vaqt ichida javob — "tez"
const LONG_AWAY_SEC = 30;

// Bitta chiqishning tahlili: { level: 'red' | 'amber' | null, reason }
function analyzeAway(e) {
  if (!isAwayType(e.t) || e.short) return { level: null };
  const ra = e.ra;
  const sameQ = ra && ra.q === e.q, quick = ra && ra.s <= QUICK_ANSWER_SEC;
  if (sameQ && !e.ans && quick && ra.ok === true)
    return { level: 'red', reason: `Savolga javob bermay chiqib ketdi, qaytgach ${ra.s.toFixed(1)}s ichida to'g'ri javobni belgiladi` };
  if (sameQ && !e.ans && quick)
    return { level: 'amber', reason: `Savolga javob bermay chiqib ketdi, qaytgach ${ra.s.toFixed(1)}s ichida javob belgiladi (noto'g'ri)` };
  if ((e.d || 0) >= LONG_AWAY_SEC)
    return { level: 'amber', reason: `Uzoq vaqt tashqarida bo'ldi (${fmtSec(e.d)})` };
  return { level: null };
}

// green — toza; amber — bir oz chiqish yoki urinish bor; red — shubhali
function violationSummary(r) {
  const v = r && r.violations;
  if (!v || !Array.isArray(v.events)) {
    // Eski natijalar: faqat chiqishlar soni saqlangan
    const n = (r && r.tabs) || 0;
    return { legacy: true, leaves: n, away: n, short: 0, awaySec: 0, longest: 0, fs: 0, blocked: 0, ext: null, dropped: 0, level: n >= 3 ? 'red' : n > 0 ? 'amber' : 'green' };
  }
  const s = { legacy: false, leaves: 0, away: 0, short: 0, awaySec: 0, longest: 0, fs: 0, blocked: 0, ext: v.ext, dropped: v.dropped || 0, suspicious: 0 };
  v.events.forEach(e => {
    if (isAwayType(e.t)) {
      if (analyzeAway(e).level === 'red') s.suspicious++;
      s.leaves++;
      if (e.short) s.short++; else s.away++;
      s.awaySec += e.d || 0;
      s.longest = Math.max(s.longest, e.d || 0);
    } else if (e.t === 'fs') s.fs++;
    else s.blocked++;
  });
  s.level = (s.suspicious || s.away >= 3 || s.awaySec >= 60) ? 'red'
    : (s.leaves || s.fs || s.blocked || s.ext || s.dropped) ? 'amber' : 'green';
  return s;
}

const VIOL_COLORS = { red: ['var(--red)', 'rgba(239,68,68,.12)', 'rgba(239,68,68,.35)'], amber: ['var(--amber)', 'rgba(245,158,11,.12)', 'rgba(245,158,11,.35)'] };

function violationBadge(r) {
  const s = violationSummary(r);
  if (s.level === 'green') return s.legacy ? '<span style="color:var(--text3);">—</span>' : `<span title="Qoidabuzarlik yo'q" style="color:var(--green);">${icon('check')}</span>`;
  const [fg, bg, bd] = VIOL_COLORS[s.level];
  const label = s.away ? `${s.away}×${s.legacy ? '' : ' · ' + fmtSec(s.awaySec)}`
    : s.short ? `${s.short} qisqa` : `${s.fs + s.blocked} urinish`;
  return `<button onclick="showViolations(${r.id})" title="Batafsil" style="display:inline-flex;align-items:center;gap:4px;white-space:nowrap;font-size:11px;font-weight:700;color:${fg};background:${bg};border:1px solid ${bd};border-radius:6px;padding:3px 8px;cursor:pointer;">${icon('alert', 13)}${label}</button>`;
}

function violationClock(v, sec) {
  const d = new Date(new Date(v.start).getTime() + sec * 1000);
  return [d.getHours(), d.getMinutes(), d.getSeconds()].map(n => String(n).padStart(2, '0')).join(':');
}

function violationReportHTML(r) {
  const s = violationSummary(r);
  const v = r.violations;
  if (s.legacy) {
    return `<p style="font-size:12px;color:var(--text3);padding:10px 12px;background:var(--surface2);border-radius:9px;">${s.leaves ? `Sahifadan ${s.leaves} marta chiqilgan.` : "Sahifadan chiqilmagan."} Bu natija eski usulda saqlangan — vaqti va davomiyligi ma'lum emas.</p>`;
  }
  const tiles = [
    ['Shubhali holat', s.suspicious, s.suspicious ? 'var(--red)' : 'var(--text)'],
    ['Chiqishlar', s.away, s.away ? 'var(--red)' : 'var(--text)'],
    ['Qisqa (<2s)', s.short, 'var(--text2)'],
    ['Tashqarida jami', fmtSec(s.awaySec), s.awaySec >= 60 ? 'var(--red)' : 'var(--text)'],
    ['Eng uzuni', fmtSec(s.longest), 'var(--text)'],
    ["To'liq ekrandan chiqish", s.fs, s.fs ? 'var(--amber)' : 'var(--text)'],
    ['Taqiqlangan urinish', s.blocked, s.blocked ? 'var(--amber)' : 'var(--text)']
  ].map(([l, n, c]) => `<div style="text-align:center;padding:9px 6px;background:var(--surface2);border-radius:9px;"><div style="font-size:17px;font-weight:800;color:${c};">${n}</div><div style="font-size:10.5px;color:var(--text3);margin-top:2px;">${l}</div></div>`).join('');
  const notes = [
    v.med != null ? `${icon('clock', 13)} Xodim odatda bitta savolga <b>${v.med.toFixed(1)}s</b> sarflagan (o'rtacha qiymat) — chiqishdan keyingi javob vaqtini shu bilan solishtiring.` : '',
    s.ext ? `${icon('alert', 13)} Imtihon boshida kompyuterga ikkinchi monitor ulangan edi.` : '',
    s.dropped ? `${icon('alert', 13)} Yana ${s.dropped} ta hodisa yozilmay qoldi (chegara ${MAX_VIOLATION_EVENTS} ta).` : ''
  ].filter(Boolean).map(n => `<div style="font-size:12px;color:${n.includes('odatda') ? 'var(--text2)' : 'var(--amber)'};margin-top:6px;">${n}</div>`).join('');
  const rows = v.events.map(e => {
    const an = analyzeAway(e);
    const color = an.level === 'red' ? 'var(--red)' : an.level === 'amber' ? 'var(--amber)'
      : isAwayType(e.t) ? (e.short ? 'var(--text3)' : 'var(--red)') : 'var(--amber)';
    const dur = e.d != null ? `<span style="font-weight:700;color:${color};">${fmtEventDur(e)}</span>${e.short ? ' <span style="font-size:10px;color:var(--text3);">qisqa</span>' : ''}` : '';
    return `<div class="vrow ${an.level ? 'vrow-' + an.level : ''}" style="${e.short ? 'opacity:.65;' : ''}">
      <div class="vrow-main">
        <span class="vrow-dot" style="background:${color};"></span>
        <span style="font-family:monospace;color:var(--text2);">${violationClock(v, e.s)}</span>
        <span style="flex:1;min-width:0;">${VIOL_LABELS[e.t] || e.t}</span>
        <span style="color:var(--text3);white-space:nowrap;">${e.q}-savol</span>
        <span style="min-width:62px;text-align:right;white-space:nowrap;">${dur}</span>
      </div>
      ${violationDetailHTML(e, r, an)}
    </div>`;
  }).join('');
  return `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:7px;">${tiles}</div>${notes}
    ${v.events.length ? `<div style="margin-top:10px;max-height:min(460px,55vh);overflow-y:auto;border:1px solid var(--border);border-radius:10px;">${rows}</div>`
      : `<p style="font-size:12px;color:var(--green);margin-top:10px;">${icon('checkCircle', 14)} Imtihon davomida qoidabuzarlik qayd etilmadi.</p>`}`;
}

// Chiqish qatori ostidagi tahlil: savol matni, chiqishdan oldingi va qaytgandan keyingi holat
function violationDetailHTML(e, r, an) {
  if (!isAwayType(e.t) || e.short) return '';
  const lines = [];
  const qText = r.detailed && r.detailed[e.q - 1] ? r.detailed[e.q - 1].q : '';
  if (qText) lines.push(`<span class="vd-k">Savol:</span> ${escHtml(qText.length > 140 ? qText.slice(0, 140) + '…' : qText)}`);
  if (e.qs != null) {
    lines.push(`<span class="vd-k">Chiqishdan oldin:</span> shu savolda ${e.qs.toFixed(1)}s o'tirgan, ${e.ans ? 'javob <b>bergan</b> edi' : 'javob <b>bermagan</b> edi'}`);
  }
  if (e.ra) {
    const res = e.ra.ok === true ? `<span style="color:var(--green);font-weight:700;">✓ to'g'ri</span>`
      : e.ra.ok === false ? `<span style="color:var(--red);font-weight:700;">✗ noto'g'ri</span>` : '';
    lines.push(`<span class="vd-k">Qaytgach:</span> ${e.ra.s.toFixed(1)}s dan keyin ${e.ra.q === e.q ? '<b>shu savolga</b>' : e.ra.q + '-savolga'} «${e.ra.k}» javobini belgiladi ${res}`);
  } else if (e.qs != null) {
    lines.push(`<span class="vd-k">Qaytgach:</span> keyingi chiqishgacha javob belgilamadi`);
  }
  if (!lines.length && !an.level) return '';
  return `<div class="vrow-detail">
    ${an.level ? `<div class="vd-verdict vd-${an.level}">${icon('alert', 13)} ${an.reason}</div>` : ''}
    ${lines.map(l => `<div>${l}</div>`).join('')}
  </div>`;
}

async function showViolations(id) {
  const r = S.results.find(x => x.id === id); if (!r) return;
  // Savol matnlari (detailed) ro'yxatda yuklanmaydi — tahlil uchun to'liq natijani olamiz
  if ((!r.detailed || r.detailed.length === 0) && window.loadFullResultFromSupabase) {
    const full = await loadFullResultFromSupabase(id);
    if (full.success) Object.assign(r, full.data);
  }
  const el = document.createElement('div'); el.className = 'modal-overlay';
  el.innerHTML = `<div class="modal" style="max-width:820px;width:94%;max-height:92vh;overflow-y:auto;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
      <h3 style="font-family:'Syne',sans-serif;font-weight:700;">${icon('alert')} Qoidabuzarliklar</h3>
      <button onclick="this.closest('.modal-overlay').remove()" style="background:none;border:none;color:var(--text3);font-size:20px;cursor:pointer;">${icon('x', 18)}</button>
    </div>
    <p style="font-size:13px;color:var(--text2);margin-bottom:12px;">${r.name || '—'} · ${r.date}</p>
    ${violationReportHTML(r)}
  </div>`;
  el.onclick = e => { if (e.target === el) el.remove(); };
  document.body.appendChild(el);
}


// ===== TUGATISH =====
function showFinishModal() {
  const total = S.examQuestions.length, answered = Object.keys(S.answers).length, left = total - answered;
  let warnMsg = '';
  if (left > 0) {
    warnMsg = `${icon('alert')} ${left} ${t('warnLeft')}`;
  } else {
    warnMsg = `${icon('checkCircle')} ${t('warnAll')}`;
  }
  $('unanswered-warn').innerHTML = warnMsg;
  $('finishModal').style.display = 'flex';
}
async function submitExam() {
  // Ikki marta bosish yoki taymer bilan bir vaqtda — natija ikki marta saqlanmasin
  if (S.examDone) return;
  S.examDone = true;
  closeModal('finishModal');
  clearInterval(S.timerInterval); S.timerInterval = null;
  stopExamGuard();
  let correct = 0;
  const detailed = S.examQuestions.map((q, i) => {
    const ua = S.answers[i] || null; const ok = ua === q.correctMapped; if (ok) correct++;
    return { q: q.q, userAns: ua, correctAns: q.correctMapped, opts: q.opts, ok, dir: q.dir };
  });
  finalizeViolations(detailed);
  const total = S.examQuestions.length, pct = Math.round(correct / total * 100), passed = pct >= 71; // o'tish bali: 71% (savollar soni turlicha bo'lsa ham adolatli)
  const elapsed = Math.round((Date.now() - S.startTime) / 1000);
  const randomUserId = Math.floor(100000 + Math.random() * 900000);
  const r = { id: Date.now(), userId: randomUserId, name: S.userName, pos: S.userPos, jshir: S.userJshir, phone: S.userPhone, photo: S.userPhoto, dir: S.direction, sub: S.subDirection, lang: S.lang, total, correct, wrong: total - correct, pct, passed, tabs: S.tabSwitches, violations: S.violations, duration: elapsed, date: new Date().toLocaleString('uz-UZ'), detailed };

  S.results.unshift(r);
  showResult(r);
  // Natija ekranda darhol ko'rinadi, bazaga yuborish orqa fonda — holati natija kartasida
  sendResult(r);
}

function sendResult(r) {
  setSaveStatus('saving');
  saveResultReliably(r).then(ok => {
    if (ok) { setSaveStatus('saved'); return; }
    // Navbatga ham yozib bo'lmasa (brauzer xotirasi to'la) — sahifada qayta yuborish tugmasi
    if (addPendingResult(r)) setSaveStatus('failed');
    else setSaveStatus('lost', () => sendResult(r));
  });
}

// ===== NATIJANI BAZAGA ISHONCHLI SAQLASH =====
// Natija hech qachon jim yo'qolmasligi kerak: Supabase xato qaytarsa yoki internet
// uzilsa bir necha marta qayta uriniladi, bo'lmasa natija shu brauzerda navbatga
// qo'yiladi va sayt keyingi safar ochilganda qayta yuboriladi.
const PENDING_RESULTS_KEY = 're_pending_results';

async function saveResultReliably(r) {
  if (!window.saveExamResultToSupabase) return false;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await saveExamResultToSupabase(r);
      if (res && res.success) return true;
      console.warn(`⚠️ Natija saqlanmadi (${attempt}-urinish):`, res && res.error);
    } catch (e) {
      console.error(`❌ Natija saqlanmadi (${attempt}-urinish):`, e);
    }
    if (attempt < 3) await new Promise(ok => setTimeout(ok, attempt * 2000));
  }
  return false;
}

function readPendingResults() {
  try { return JSON.parse(localStorage.getItem(PENDING_RESULTS_KEY) || '[]'); } catch (e) { return []; }
}
function writePendingResults(list) {
  try {
    if (list.length) localStorage.setItem(PENDING_RESULTS_KEY, JSON.stringify(list));
    else localStorage.removeItem(PENDING_RESULTS_KEY);
    return true;
  } catch (e) { console.error('❌ Kutilayotgan natijalar brauzerga yozilmadi:', e); return false; }
}
function addPendingResult(r) { return writePendingResults([...readPendingResults(), r]); }

async function flushPendingResults() {
  const list = readPendingResults();
  if (!list.length) return;
  const left = [];
  for (const r of list) if (!(await saveResultReliably(r))) left.push(r);
  writePendingResults(left);
  console.log(`ℹ️ Kutilayotgan natijalar: ${list.length - left.length} ta yuborildi, ${left.length} ta qoldi`);
}

function setSaveStatus(state, retry) {
  const card = $('resSaveSlot') || $('resultCard'); if (!card) return;
  S._saveSt = [state, retry];
  let el = $('save-status');
  if (!el) {
    el = document.createElement('div'); el.id = 'save-status';
    el.style.cssText = 'margin-top:11px;padding:10px 13px;border-radius:10px;font-size:13px;display:flex;gap:8px;align-items:center;';
    card.appendChild(el);
  }
  const look = {
    saving: ['clock', 'var(--text2)', 'var(--surface)', 'var(--border)'],
    saved: ['checkCircle', 'var(--green)', 'rgba(34,197,94,.08)', 'rgba(34,197,94,.3)'],
    failed: ['alert', 'var(--red)', 'rgba(239,68,68,.08)', 'rgba(239,68,68,.35)'],
    lost: ['alert', 'var(--red)', 'rgba(239,68,68,.08)', 'rgba(239,68,68,.35)']
  }[state];
  el.style.color = look[1]; el.style.background = look[2]; el.style.border = '1px solid ' + look[3];
  el.innerHTML = `${icon(look[0], 16)}<span style="flex:1;">${t({ saving: 'saveSaving', saved: 'saveOk', failed: 'saveFail', lost: 'saveLost' }[state])}</span>`;
  if (retry) {
    const btn = document.createElement('button');
    btn.className = 'btn btn-red btn-sm'; btn.textContent = t('saveRetry'); btn.onclick = retry;
    el.appendChild(btn);
  }
}

// ===== NATIJA =====
function launchConfetti() {
  const colors = ['#2563eb', '#60a5fa', '#10b981', '#f59e0b', '#f472b6'];
  for (let i = 0; i < 60; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    const size = 6 + Math.random() * 6;
    el.style.left = Math.random() * 100 + 'vw';
    el.style.width = size + 'px';
    el.style.height = size * (Math.random() > .5 ? 1 : 2.2) + 'px';
    el.style.background = colors[Math.floor(Math.random() * colors.length)];
    el.style.setProperty('--dx', (Math.random() * 200 - 100) + 'px');
    el.style.setProperty('--rot', (360 + Math.random() * 360) + 'deg');
    el.style.animationDuration = (2.2 + Math.random() * 1.6) + 's';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 4000);
  }
}

// Natija sahifasi matnlari (ball, formula va o'tish chegarasi bu yerda o'zgarmaydi — faqat ko'rinish)
const RES_TXT = {
  uz: { passedTitle: "TABRIKLAYMIZ! SIZ O'TDINGIZ", score: 'Sizning natijangiz', passMark: "O'tish bali", status: 'Holat', stPassed: "O'tdi", stFailed: 'Yiqildi',
    correct: "To'g'ri", wrong: "Noto'g'ri", total: 'Jami savollar', of: 'dan', candT: "Nomzod ma'lumotlari", examT: "Imtihon ma'lumotlari",
    name: 'F.I.Sh', jshir: 'JSHSHIR', dept: "Xo'jalik", dir: "Yo'nalish", spec: 'Mutaxassislik', pos: 'Lavozim', phone: 'Telefon',
    date: 'Sana va vaqt', dur: 'Davomiyligi', tabs: 'Tabdan chiqish', min: 'daq', sec: 's', pdf: 'Natijani yuklab olish (PDF)',
    fAll: 'Barchasi', fOk: "To'g'ri", fBad: "Noto'g'ri", fNone: 'Javob berilmagan', noAns: 'Javob berilmagan', empty: "Bu bo'limda savol yo'q", p2: "2-Etapga o'tish" },
  uzb: { passedTitle: 'ТАБРИКЛАЙМИЗ! СИЗ ЎТДИНГИЗ', score: 'Сизнинг натижангиз', passMark: 'Ўтиш бали', status: 'Ҳолат', stPassed: 'Ўтди', stFailed: 'Йиқилди',
    correct: 'Тўғри', wrong: 'Нотўғри', total: 'Жами саволлар', of: 'дан', candT: 'Номзод маълумотлари', examT: 'Имтиҳон маълумотлари',
    name: 'Ф.И.Ш', jshir: 'ЖШШИР', dept: 'Хўжалик', dir: 'Йўналиш', spec: 'Мутахассислик', pos: 'Лавозим', phone: 'Телефон',
    date: 'Сана ва вақт', dur: 'Давомийлиги', tabs: 'Табдан чиқиш', min: 'дақ', sec: 'с', pdf: 'Натижани юклаб олиш (PDF)',
    fAll: 'Барчаси', fOk: 'Тўғри', fBad: 'Нотўғри', fNone: 'Жавоб берилмаган', noAns: 'Жавоб берилмаган', empty: 'Бу бўлимда савол йўқ', p2: '2-Этапга ўтиш' },
  ru: { passedTitle: 'ПОЗДРАВЛЯЕМ! ВЫ СДАЛИ', score: 'Ваш результат', passMark: 'Проходной балл', status: 'Статус', stPassed: 'Сдал', stFailed: 'Не сдал',
    correct: 'Правильно', wrong: 'Неправильно', total: 'Всего вопросов', of: 'из', candT: 'Данные кандидата', examT: 'Данные экзамена',
    name: 'ФИО', jshir: 'ПИНФЛ', dept: 'Хозяйство', dir: 'Направление', spec: 'Специальность', pos: 'Должность', phone: 'Телефон',
    date: 'Дата и время', dur: 'Длительность', tabs: 'Выход из вкладки', min: 'мин', sec: 'с', pdf: 'Скачать результат (PDF)',
    fAll: 'Все', fOk: 'Правильные', fBad: 'Неправильные', fNone: 'Без ответа', noAns: 'Нет ответа', empty: 'В этом разделе нет вопросов', p2: 'Перейти ко 2-этапу' }
};
function rsT(k) { return (RES_TXT[S.lang] || RES_TXT.uz)[k]; }
// Savol holati: ok — to'g'ri, none — javob berilmagan, bad — noto'g'ri javob
function rsState(d) { return d.ok ? 'ok' : (d.userAns ? 'bad' : 'none'); }

function showResult(r) {
  S.lastResult = r;
  S.resFilter = 'all';
  S._saveSt = null;
  if ($('resSaveSlot')) $('resSaveSlot').innerHTML = '';
  showPage('pg-result');
  mountSharedHeaders();
  if (r.passed) setTimeout(launchConfetti, 250);
  renderResultView(true);
}

function renderResultView(animate) {
  const r = S.lastResult; if (!r) return;
  if ($('txt-home')) $('txt-home').textContent = t('home');
  if ($('txt-phase2-go')) $('txt-phase2-go').textContent = rsT('p2');
  const pass = !!r.passed;
  const R = 70, circ = 2 * Math.PI * R, target = circ - (Math.max(0, Math.min(100, r.pct)) / 100) * circ;
  const det = r.detailed || [];
  const cnt = { all: det.length, ok: 0, bad: 0, none: 0 };
  det.forEach(d => cnt[rsState(d)]++);
  const pd = findDeptForDir(r.dir);
  const dept = pd || translateDirection(r.dir) || r.dir;
  const dirName = pd ? (translateDirection(r.dir) || r.dir) : '';
  const spec = r.sub && r.sub !== r.dir ? (translateDirection(r.sub) || r.sub) : '';
  const dur = Math.floor((r.duration || 0) / 60) + ' ' + rsT('min') + ' ' + ((r.duration || 0) % 60) + ' ' + rsT('sec');
  const row = (ic, k, v, cls) => `<div class="rs-row"><span class="rs-row-ic">${icon(ic, 16)}</span><span class="rs-row-k">${rsT(k)}</span><span class="rs-row-v${cls ? ' ' + cls : ''}">${escHtml(v || '—')}</span></div>`;
  const filters = [['all', 'fAll'], ['ok', 'fOk'], ['bad', 'fBad'], ['none', 'fNone']];

  $('resultCard').innerHTML = `
    <section class="rs-hero ${pass ? 'pass' : 'fail'}">
      <div class="rs-ring" role="img" aria-label="${rsT('score')}: ${r.pct}%">
        <svg viewBox="0 0 160 160" width="160" height="160" aria-hidden="true">
          <circle class="rs-ring-bg" cx="80" cy="80" r="${R}"/>
          <circle class="rs-ring-fg" id="rsRing" cx="80" cy="80" r="${R}" stroke-dasharray="${circ.toFixed(2)}" stroke-dashoffset="${animate ? circ.toFixed(2) : target.toFixed(2)}" transform="rotate(-90 80 80)"/>
        </svg>
        <div class="rs-ring-in"><b id="rsPct">${animate ? 0 : r.pct}%</b><span>${r.correct} / ${r.total}</span></div>
      </div>
      <div class="rs-hero-txt">
        <div class="rs-badge">${icon(pass ? 'checkCircle' : 'xCircle', 22)}<span>${pass ? rsT('stPassed') : rsT('stFailed')}</span></div>
        <h2 class="rs-title">${pass ? rsT('passedTitle') : t('failed')}</h2>
        <p class="rs-msg">${t(pass ? 'passedMsg' : 'failedMsg')}</p>
        <div class="rs-meta">
          <span>${rsT('score')}: <b>${r.pct}%</b></span>
          <span>${rsT('passMark')}: <b>71%</b></span>
        </div>
      </div>
    </section>

    <section class="rs-stats">
      <div class="rs-stat ok"><span class="rs-stat-ic">${icon('check', 20)}</span><div><b>${r.correct}</b><span>${rsT('correct')}</span></div></div>
      <div class="rs-stat bad"><span class="rs-stat-ic">${icon('x', 20)}</span><div><b>${r.wrong}</b><span>${rsT('wrong')}</span></div></div>
      <div class="rs-stat tot"><span class="rs-stat-ic">${icon('clipboard', 20)}</span><div><b>${r.total}</b><span>${rsT('total')}</span></div></div>
    </section>

    <section class="rs-info">
      <div class="rs-col">
        <h3>${icon('user', 17)} ${rsT('candT')}</h3>
        ${row('user', 'name', r.name)}
        ${row('idcard', 'jshir', r.jshir, 'mono')}
        ${row('building', 'dept', dept)}
        ${dirName ? row('target', 'dir', dirName) : ''}
        ${spec ? row('route', 'spec', spec) : ''}
        ${row('briefcase', 'pos', r.pos)}
        ${r.phone ? row('phone', 'phone', r.phone) : ''}
      </div>
      <div class="rs-col">
        <h3>${icon('clipboard', 17)} ${rsT('examT')}</h3>
        ${row('calendar', 'date', r.date)}
        ${row('clock', 'dur', dur)}
        ${row('alert', 'tabs', String(r.tabs || 0))}
        <div class="rs-row"><span class="rs-row-ic">${icon(pass ? 'checkCircle' : 'xCircle', 16)}</span><span class="rs-row-k">${rsT('status')}</span><span class="rs-row-v"><span class="rs-pill ${pass ? 'ok' : 'bad'}">${pass ? rsT('stPassed') : rsT('stFailed')}</span></span></div>
        <button class="rg-btn-o rs-pdf" onclick="downloadMyResultPDF()">${icon('download', 18)} <span>${rsT('pdf')}</span></button>
      </div>
    </section>

    <details class="rs-acc" id="rsAcc">
      <summary><span class="rs-acc-ic">${icon('fileText', 18)}</span><span class="rs-acc-t">${t('detailTitle')} (${det.length})</span><span class="rs-chev">${icon('chevDown', 18)}</span></summary>
      <div class="rs-acc-body">
        <div class="rs-filters" role="tablist">
          ${filters.map(([k, l]) => `<button type="button" role="tab" class="rs-filter${S.resFilter === k ? ' on' : ''}" data-f="${k}" aria-selected="${S.resFilter === k}" onclick="setResFilter('${k}')">${rsT(l)} <span>${cnt[k]}</span></button>`).join('')}
        </div>
        <div class="rs-qlist" id="rsQList"></div>
      </div>
    </details>`;

  renderResQuestions();
  const p2c = $('phase2-btn-container');
  if (p2c) p2c.style.display = pass && hasPhase2(r.dir) ? 'block' : 'none';
  if (S._saveSt) setSaveStatus(S._saveSt[0], S._saveSt[1]);
  if (animate) animateResultRing(target, r.pct);
}

function animateResultRing(target, pct) {
  const ring = $('rsRing'), num = $('rsPct'); if (!ring || !num) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) {
    ring.style.strokeDashoffset = target; num.textContent = pct + '%'; return;
  }
  requestAnimationFrame(() => requestAnimationFrame(() => { ring.style.strokeDashoffset = target; }));
  const t0 = performance.now(), D = 1200;
  const step = now => {
    const k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3);
    num.textContent = Math.round(pct * e) + '%';
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function setResFilter(f) {
  S.resFilter = f;
  document.querySelectorAll('#pg-result .rs-filter').forEach(b => {
    const on = b.dataset.f === f; b.classList.toggle('on', on); b.setAttribute('aria-selected', on);
  });
  renderResQuestions();
}

function renderResQuestions() {
  const r = S.lastResult, list = $('rsQList'); if (!r || !list) return;
  const f = S.resFilter || 'all';
  const items = (r.detailed || []).map((d, i) => ({ d, i, st: rsState(d) })).filter(x => f === 'all' || x.st === f);
  if (!items.length) { list.innerHTML = `<div class="rs-empty">${rsT('empty')}</div>`; return; }
  const optTxt = (d, k) => d.opts && k && d.opts[k] ? ' — ' + escHtml(d.opts[k]) : '';
  list.innerHTML = items.map(({ d, i, st }) => {
    const ic = st === 'ok' ? 'check' : st === 'bad' ? 'x' : 'help';
    const keys = d.opts ? Object.keys(d.opts).filter(k => d.opts[k] != null && d.opts[k] !== '') : [];
    return `<div class="rs-q ${st}">
      <button type="button" class="rs-q-head" onclick="this.parentNode.classList.toggle('open')" aria-expanded="false">
        <span class="rs-q-num">${i + 1}</span>
        <span class="rs-q-main">
          <span class="rs-q-text">${escHtml(d.q)}</span>
          <span class="rs-q-tags">
            <span class="rs-tag ${st === 'ok' ? 'ok' : st === 'bad' ? 'bad' : 'none'}">${t('yourAnsLbl')} <b>${d.userAns ? escHtml(d.userAns) : rsT('noAns')}</b></span>
            ${st !== 'ok' ? `<span class="rs-tag ok">${t('corrAnsLbl')} <b>${escHtml(d.correctAns)}</b></span>` : ''}
          </span>
        </span>
        <span class="rs-q-st">${icon(ic, 16)}</span>
        <span class="rs-chev">${icon('chevDown', 16)}</span>
      </button>
      <div class="rs-q-body">
        ${keys.length ? `<div class="rs-opts">${keys.map(k => {
          const isC = k === d.correctAns, isU = k === d.userAns;
          return `<div class="rs-opt${isC ? ' correct' : ''}${isU && !isC ? ' chosen' : ''}"><span class="rs-opt-l">${escHtml(k)}</span><span class="rs-opt-t">${escHtml(d.opts[k])}</span>${isC ? `<span class="rs-opt-m">${icon('check', 15)}</span>` : isU ? `<span class="rs-opt-m">${icon('x', 15)}</span>` : ''}</div>`;
        }).join('')}</div>` : `<div class="rs-opts-plain"><span>${t('yourAnsLbl')} ${d.userAns ? escHtml(d.userAns) + optTxt(d, d.userAns) : rsT('noAns')}</span>${st !== 'ok' ? `<span>${t('corrAnsLbl')} ${escHtml(d.correctAns)}${optTxt(d, d.correctAns)}</span>` : ''}</div>`}
      </div>
    </div>`;
  }).join('');
  list.querySelectorAll('.rs-q-head').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-expanded', b.parentNode.classList.contains('open'))));
}

// Imtihon topshiruvchining o'z natijasi — admin paneldagi bilan bir xil PDF (qoidabuzarlik tahlilisiz)
function downloadMyResultPDF() {
  if (S.lastResult) openResultPDF(S.lastResult, { examinee: true });
}

// ===== ADMIN =====
// Admin login va parolini Supabase Auth tekshiradi — kodda hech qanday parol yo'q.
// Ma'lumotlarni himoyalash esa bazadagi RLS qoidalarida (supabase_security.sql).
function showAdminLoginError(msg) {
  const el = $('admin-login-err');
  el.style.display = msg ? 'block' : 'none';
  el.textContent = msg || '';
}

async function adminLogin() {
  const email = $('admin-email').value.trim(), pass = $('admin-pass').value;
  if (!email || !pass) { showAdminLoginError('Email va parolni kiriting'); return; }
  if (!window.DB) { showAdminLoginError("Bazaga ulanib bo'lmadi. Internetni tekshiring."); return; }
  const btn = $('admin-login-btn');
  if (btn) btn.disabled = true;
  showAdminLoginError('');
  try {
    const res = await DB.adminSignIn(email, pass);
    if (!res.success) {
      showAdminLoginError(res.error === 'not_admin' ? "Bu foydalanuvchida admin huquqi yo'q"
        : /invalid login credentials/i.test(res.error) ? "Login yoki parol noto'g'ri!"
        : 'Kirishda xato: ' + res.error);
      return;
    }
    $('admin-pass').value = '';
    hideAdminPassword(); // keyingi safar parol ochiq ko'rinib qolmasin
    S.resultsLoaded = false; // natijalar endi admin huquqi bilan qayta yuklanadi
    showPage('pg-admin');
    adminTab('dash');
  } catch (e) {
    showAdminLoginError("Bazaga ulanib bo'lmadi. Internetni tekshiring.");
  } finally {
    if (btn) btn.disabled = false;
  }
}

// Parol maydonidagi ko'z: parolni ko'rsatish / yashirish
function togglePasswordVisibility(inputId, btn) {
  const inp = $(inputId);
  const show = inp.type === 'password';
  inp.type = show ? 'text' : 'password';
  const label = show ? "Parolni yashirish" : "Parolni ko'rsatish";
  btn.title = label;
  btn.setAttribute('aria-label', label);
  btn.setAttribute('aria-pressed', String(show));
  btn.querySelector('use').setAttribute('href', show ? '#ic-eyeOff' : '#ic-eye');
  inp.focus();
}

function hideAdminPassword() {
  const inp = $('admin-pass'), btn = $('admin-pass-eye');
  if (inp && inp.type === 'text' && btn) togglePasswordVisibility('admin-pass', btn);
}

// "Admin panel" tugmasi: sessiya ochiq bo'lsa to'g'ridan-to'g'ri panelga
async function openAdmin() {
  if (window.DB && await DB.hasAdminSession().catch(() => false)) {
    showPage('pg-admin');
    adminTab('dash');
  } else {
    showPage('pg-admin-login');
  }
}

async function adminLogout() {
  if (window.DB) await DB.adminSignOut();
  localStorage.removeItem('re_current_page');
  localStorage.removeItem('re_admin_tab');
  // Admin ko'rgan ma'lumotlar brauzerda qolmasin
  S.results = []; S.resultsLoaded = false; S.phase2ResultsList = [];
  showPage('pg-admin-login');
}

function showAdminLoader(msg) {
  $('adminContent').innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:60px 20px;gap:16px;">
      <div style="width:44px;height:44px;border:3px solid var(--border);border-top-color:var(--blue-light);border-radius:50%;animation:spin .7s linear infinite;"></div>
      <p style="color:var(--text3);font-size:13px;">${msg || 'Yuklanmoqda...'}</p>
    </div>`;
}

// Telefonda menyu bo'lim tanlangach yoki fonga bosilganda yopiladi
function closeAdminSidebar() {
  if (window.innerWidth <= 900) { const sb = $('adminSidebar'); if (sb) sb.classList.remove('open'); }
}

async function adminTab(tab) {
  // Panelga faqat Supabase Auth orqali kirgan admin (konsoldan showPage chaqirilsa ham)
  if (!window.DB || !(await DB.hasAdminSession().catch(() => false))) {
    showPage('pg-admin-login');
    showAdminLoginError('Avval tizimga kiring');
    return;
  }
  S.adminSection = tab;
  closeAdminSidebar();
  localStorage.setItem('re_admin_tab', tab);
  ['dash', 'results', 'phase2-results', 'questions', 'phase2', 'report'].forEach(x => { const n = $('nav-' + x); if (n) n.classList.remove('active'); });
  const a = $('nav-' + tab); if (a) a.classList.add('active');
  $('admin-page-title').textContent = {
    dash: 'Dashboard',
    results: 'Birinchi bosqich natijalari',
    'phase2-results': 'Ikkinchi bosqich natijalari',
    questions: '1-Bosqich Savollari',
    phase2: '2-Bosqich Savollar',
    report: 'Hisobot (Word)'
  }[tab];
  if ($('admin-page-sub')) $('admin-page-sub').textContent = ADMIN_SUBS[tab] || '';

  window.scrollTo(0, 0);
  // Darhol skeleton ko'rsat
  showAdminLoader('Ma\'lumotlar yuklanmoqda...');

  // Ma'lumotlarni orqa fonda yuklaymiz (faqat hali yuklanmagan bo'lsa)
  if (tab === 'dash' || tab === 'results') {
    try {
      if (window.loadResultsFromSupabase && !S.resultsLoaded) {
        const resultsData = await loadResultsFromSupabase();
        if (resultsData && resultsData.success && resultsData.data) {
          S.results = resultsData.data;
          S.resultsLoaded = true;
          console.log(`✅ Admin: ${resultsData.data.length} ta natija yuklandi`);
        }
      }
    } catch (err) {
      console.warn("Supabase natijalari yuklanmadi:", err);
    }
    if (!S.resultsLoaded) toast("Natijalar bazadan yuklanmadi. Internetni tekshirib, sahifani yangilang.", 'var(--red)');
  }

  if (tab === 'phase2-results') {
    try {
      if (window.loadResultsFromSupabase && !S.resultsLoaded) {
        const resultsData = await loadResultsFromSupabase();
        if (resultsData && resultsData.success && resultsData.data) {
          S.results = resultsData.data;
          S.resultsLoaded = true;
        }
      }
    } catch (err) {
      console.warn("Supabase birinchi bosqich natijalari yuklanmadi:", err);
    }
    try {
      if (window.loadPhase2ResultsFromSupabase) {
        const p2Data = await loadPhase2ResultsFromSupabase();
        if (p2Data && p2Data.success && p2Data.data) {
          S.phase2ResultsList = p2Data.data;
          console.log(`✅ Admin: ${p2Data.data.length} ta 2-bosqich natijasi yuklandi`);
        }
      }
    } catch (err) {
      console.warn("2-bosqich natijalari yuklanmadi:", err);
    }
  }

  if (tab === 'questions') {
    try {
      if (window.loadQuestionsFromSupabase && S.questions.length === 0) {
        const questionsData = await loadQuestionsFromSupabase();
        if (questionsData && questionsData.success && questionsData.data && questionsData.data.length > 0) {
          S.questions = questionsData.data;
          console.log(`✅ Admin: ${questionsData.data.length} ta savol yuklandi`);
        }
      }
    } catch (err) {
      console.warn("Supabase savollari yuklanmadi, lokal o'zgaruvchilardan foydalaniladi:", err);
    }
  }

  if (tab === 'phase2') {
    try {
      if (window.loadPhase2QuestionsFromSupabase && (S.phase2Questions || []).length === 0) {
        const p2QData = await loadPhase2QuestionsFromSupabase();
        if (p2QData && p2QData.success && p2QData.data && p2QData.data.length > 0) {
          S.phase2Questions = p2QData.data;
          if (typeof SUBDIRS !== 'undefined') {
            p2QData.data.forEach(q => {
              if (!q.dept || !q.dir) return;
              if (!SUBDIRS[q.dept]) SUBDIRS[q.dept] = [];
              if (!SUBDIRS[q.dept].includes(q.dir)) SUBDIRS[q.dept].push(q.dir);
            });
          }
          console.log(`✅ Admin: ${p2QData.data.length} ta 2-bosqich savoli yuklandi`);
        }
      }
    } catch (err) {
      console.warn("2-bosqich savollari yuklanmadi:", err);
    }
  }

  if (tab === 'report') {
    try { await repEnsureData(); } catch (err) { console.warn('Hisobot uchun ma\'lumot yuklanmadi:', err); }
  }

  if (tab === 'dash') renderDash();
  else if (tab === 'results') renderResults();
  else if (tab === 'phase2-results') renderPhase2Results();
  else if (tab === 'questions') renderQuestions();
  else if (tab === 'phase2') renderAdminPhase2();
  else if (tab === 'report') renderReport();
}

// Dashboard kartalari natijalar bo'limini tegishli filtr bilan ochadi
function openResultsFiltered(status, sort) {
  S.filterDir = ''; S.filterDept = ''; S.filterViol = '';
  S.filterStatus = status || '';
  S.resultsSort = sort || '';
  adminTab('results');
}

function renderDash() {
  const rs = S.results, total = rs.length, passed = rs.filter(r => r.passed).length, failed = total - passed;
  const avg = total ? Math.round(rs.reduce((s, r) => s + r.pct, 0) / total) : 0;
  const pctOf = n => total ? Math.round(n * 100 / total) : 0;

  // Oxirgi 30 kun va undan oldingi 30 kun — faqat bazadagi sanalar bo'yicha
  const dayMs = 86400000, now = new Date(); now.setHours(0, 0, 0, 0);
  const t0 = now.getTime() + dayMs, t30 = t0 - 30 * dayMs, t60 = t0 - 60 * dayMs;
  const dts = rs.map(r => { const k = repDayKey(r); return k ? new Date(k + 'T00:00:00').getTime() : NaN; });
  const cur = rs.filter((r, i) => dts[i] >= t30 && dts[i] < t0), prev = rs.filter((r, i) => dts[i] >= t60 && dts[i] < t30);
  const cnt = (a, f) => f ? a.filter(f).length : a.length;
  const avgOf = a => a.length ? Math.round(a.reduce((s, r) => s + r.pct, 0) / a.length) : null;
  const delta = (c, p, unit) => {
    if (c === null || p === null || (!unit && p === 0)) return `<span class="a-delta flat">—</span><span>oldingi 30 kunda ma'lumot yo'q</span>`;
    const d = unit ? c - p : Math.round((c - p) * 100 / p);
    const cls = d > 0 ? 'up' : d < 0 ? 'down' : 'flat';
    return `<span class="a-delta ${cls}">${d > 0 ? icon('trendUp', 12) : d < 0 ? icon('trendDown', 12) : ''}${d > 0 ? '+' : ''}${d}${unit || '%'}</span><span>oldingi 30 kunga nisbatan</span>`;
  };
  const people = new Set(rs.map(personKey)).size;
  const kpis = [
    { ic: 'fileText', l: 'Jami imtihonlar', v: total, sub: total ? people + ' xodim' : '', c: '#1685FF', args: "''", foot: delta(cnt(cur), cnt(prev)) },
    { ic: 'checkCircle', l: "O'tdi", v: passed, sub: pctOf(passed) + '%', c: '#10D99A', args: "'passed'", foot: delta(cnt(cur, r => r.passed), cnt(prev, r => r.passed)) },
    { ic: 'xCircle', l: 'Yiqildi', v: failed, sub: pctOf(failed) + '%', c: '#FF5265', args: "'failed'", foot: delta(cnt(cur, r => !r.passed), cnt(prev, r => !r.passed)) },
    { ic: 'target', bic: 'chart', l: "O'rtacha ball", v: avg + '%', sub: '', c: '#22C6E8', args: "'', 'pct-desc'", foot: delta(avgOf(cur), avgOf(prev), ' ball') }
  ];

  const byDir = {}; rs.forEach(r => { const d = r.dir || 'Boshqa'; if (!byDir[d]) byDir[d] = { t: 0, p: 0 }; byDir[d].t++; if (r.passed) byDir[d].p++; });
  const dirs = Object.entries(byDir).sort((a, b) => b[1].t - a[1].t);
  const best10 = [...rs].sort((a, b) => b.pct - a.pct || b.correct - a.correct).slice(0, 10);
  const worst10 = [...rs].sort((a, b) => a.pct - b.pct || a.correct - b.correct).slice(0, 10);
  const empty = (ic, txt) => `<div class="a-empty">${icon(ic, 34)}<div>${txt}</div></div>`;
  const topTbl = (list, good) => list.length === 0 ? empty('inbox', "Hali natija yo'q") : `
    <div class="a-scroll"><table class="tbl"><thead><tr><th style="width:48px;">#</th><th>Xodim</th><th style="width:80px;">Ball</th><th style="width:96px;">Sana</th></tr></thead><tbody>
    ${list.map((r, i) => `<tr style="cursor:pointer;" onclick="showDetail(${r.id})" title="Batafsil">
      <td><span class="a-rank ${good && i < 3 ? 'g' + (i + 1) : ''}">${i + 1}</span></td>
      <td style="min-width:0;"><div style="font-weight:600;">${r.name || '—'}</div><div style="color:var(--text2);font-size:11.5px;margin-top:2px;">${[r.pos, r.dir].filter(Boolean).join(' · ') || '—'}</div></td>
      <td><span class="a-pill ${good ? 'g' : 'r'}">${r.pct}%</span></td>
      <td style="color:var(--text2);font-size:12px;white-space:nowrap;">${String(r.date || '').split(',')[0]}</td>
    </tr>`).join('')}</tbody></table></div>`;

  if (!S.dashRange && S.dashRange !== 0) S.dashRange = 6;
  if (!S.dashMetric) S.dashMetric = 'count';
  const seg = (key, val, label, fn) => `<button class="${S[key] === val ? 'on' : ''}" onclick="S.${key}=${typeof val === 'string' ? `'${val}'` : val};${fn}">${label}</button>`;

  $('adminContent').innerHTML = `
    <div class="a-kpis dash-stats">
      ${kpis.map(k => `
        <div class="a-kpi" style="--c:${k.c};" role="button" tabindex="0" title="Natijalarni ko'rish"
          onclick="openResultsFiltered(${k.args})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openResultsFiltered(${k.args});}">
          <div class="a-kpi-top"><span class="a-kpi-sic">${icon(k.ic, 18)}</span><span class="a-kpi-label">${k.l}</span></div>
          <div class="a-kpi-val">${k.v}${k.sub ? `<small>${k.sub}</small>` : ''}</div>
          <div class="a-kpi-foot">${k.foot}</div>
          <span class="a-kpi-ic a-kpi-big" aria-hidden="true">${icon(k.bic || k.ic, 30)}</span>
        </div>`).join('')}
    </div>

    <div class="a-grid a-grid-2-1">
      <div class="card">
        <div class="a-card-head">
          <div><div class="a-card-title">${icon('chart', 18)} Natijalar dinamikasi</div><div class="a-card-sub">Oylar kesimida, bazadagi imtihonlar bo'yicha</div></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <div class="a-seg" id="dashMetricSeg">${seg('dashMetric', 'count', 'Soni', 'renderDash()')}${seg('dashMetric', 'avg', "O'rtacha ball", 'renderDash()')}</div>
            <div class="a-seg" id="dashRangeSeg">${seg('dashRange', 6, '6 oy', 'renderDash()')}${seg('dashRange', 12, '12 oy', 'renderDash()')}${seg('dashRange', 0, 'Hammasi', 'renderDash()')}</div>
          </div>
        </div>
        ${total ? `<div style="display:flex;gap:16px;flex-wrap:wrap;font-size:12px;color:var(--text2);margin:-4px 0 10px;">${(S.dashMetric === 'avg' ? [["O'rtacha ball", '#22C6E8'], ["O'tish chegarasi (71%)", '#D8AE48']] : [['Jami', '#1685FF'], ["O'tdi", '#10D99A'], ['Yiqildi', '#FF5265']]).map(([l, c]) => `<span style="display:inline-flex;align-items:center;gap:6px;"><i style="width:8px;height:8px;border-radius:50%;background:${c};display:inline-block;"></i>${l}</span>`).join('')}</div><div class="a-chart"><canvas id="lineChart"></canvas></div>` : empty('chart', "Grafik uchun hali natija yo'q")}
      </div>
      <div class="card">
        <div class="a-card-head"><div><div class="a-card-title">${icon('target', 18)} O'tish nisbati</div><div class="a-card-sub">Barcha 1-bosqich imtihonlari</div></div></div>
        ${total ? `<div class="a-donut"><canvas id="pieChart"></canvas><div class="a-donut-center"><b>${total}</b><span>jami</span></div></div>` : empty('inbox', "Ma'lumot yo'q")}
        <div class="a-legend">
          <div class="a-legend-row"><span><i style="background:#10D99A;"></i>O'tdi</span><span><b>${passed}</b><em>${pctOf(passed)}%</em></span></div>
          <div class="a-legend-row"><span><i style="background:#FF5265;"></i>Yiqildi</span><span><b>${failed}</b><em>${pctOf(failed)}%</em></span></div>
        </div>
      </div>
    </div>

    <div class="card" style="margin-bottom:18px;">
      <div class="a-card-head">
        <div><div class="a-card-title">${icon('building', 18)} Yo'nalishlar bo'yicha natijalar</div><div class="a-card-sub">Har bir xo'jalikda o'tganlar va yiqilganlar ulushi</div></div>
        <div style="display:flex;gap:14px;font-size:12px;color:var(--text2);align-items:center;">
          <span style="display:flex;align-items:center;gap:6px;"><i style="width:10px;height:10px;border-radius:3px;background:#10D99A;display:inline-block;"></i>O'tdi</span>
          <span style="display:flex;align-items:center;gap:6px;"><i style="width:10px;height:10px;border-radius:3px;background:#FF5265;display:inline-block;"></i>Yiqildi</span>
        </div>
      </div>
      ${dirs.length === 0 ? empty('folders', "Ma'lumot yo'q") : `<div class="a-dirs">
        ${dirs.map(([d, st]) => {
          const pp = Math.round(st.p * 100 / st.t);
          return `<div class="a-dir">
            <span class="a-dir-ic">${icon(dirIcon(findDeptForDir(d) || d), 20)}</span>
            <div class="a-dir-body">
              <div class="a-dir-top"><span class="a-dir-name">${escHtml(d)}</span>
                <span class="a-dir-nums" title="Jami / o'tdi / yiqildi / o'tish foizi"><b>${st.t}</b> ta · <span style="color:var(--green);">${st.p}</span> / <span style="color:var(--red);">${st.t - st.p}</span> · <b style="color:${pp >= REP_PASS ? 'var(--green)' : 'var(--gold)'};">${pp}%</b></span></div>
              <div class="a-bar"><span class="p" style="width:${pp}%;"></span><span class="f" style="width:${100 - pp}%;"></span></div>
            </div>
          </div>`;
        }).join('')}
      </div>`}
    </div>

    <div class="a-grid a-grid-1-1 dash-row">
      <div class="card"><div class="a-card-head"><div><div class="a-card-title" style="color:var(--green);">${icon('trophy', 18)} Top 10 eng yaxshi</div><div class="a-card-sub">Eng yuqori ball olganlar</div></div></div>${topTbl(best10, true)}</div>
      <div class="card"><div class="a-card-head"><div><div class="a-card-title" style="color:var(--red);">${icon('trendDown', 18)} Top 10 eng past</div><div class="a-card-sub">Eng past ball olganlar</div></div></div>${topTbl(worst10, false)}</div>
    </div>`;

  requestAnimationFrame(() => {
    const font = { family: "'Inter', system-ui, sans-serif", size: 11 };
    const tip = { backgroundColor: '#102440', borderColor: 'rgba(65,139,220,.3)', borderWidth: 1, titleColor: '#F3F7FF', bodyColor: '#C9D6EA', padding: { x: 12, y: 10 }, cornerRadius: 10, caretSize: 5, displayColors: true, boxWidth: 8, boxHeight: 8, titleFont: { ...font, size: 12, weight: '700' }, bodyFont: font, usePointStyle: true, boxPadding: 4 };
    const pc = $('pieChart');
    if (S.charts.pie) { S.charts.pie.destroy(); S.charts.pie = null; }
    if (pc) {
      S.charts.pie = new Chart(pc, { type: 'doughnut', data: { labels: ["O'tdi", 'Yiqildi'], datasets: [{ data: [passed, failed], backgroundColor: ['#10D99A', '#FF5265'], borderColor: '#0B1C35', borderWidth: 3, hoverOffset: 4, borderRadius: 4, spacing: 1 }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { ...tip, callbacks: { label: c => ` ${c.label}: ${c.raw} ta (${pctOf(c.raw)}%)` } } }, cutout: '74%' } });
    }
    const lc = $('lineChart');
    if (S.charts.line) { S.charts.line.destroy(); S.charts.line = null; }
    if (lc) {
      const MON = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];
      const byM = {};
      rs.forEach(r => { const k = repDayKey(r); if (!k) return; const m = k.slice(0, 7); if (!byM[m]) byM[m] = []; byM[m].push(r); });
      let months = [];
      if (S.dashRange) {
        const d = new Date(now.getFullYear(), now.getMonth(), 1);
        for (let i = S.dashRange - 1; i >= 0; i--) { const x = new Date(d.getFullYear(), d.getMonth() - i, 1); months.push(`${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}`); }
      } else {
        const ks = Object.keys(byM).sort();
        if (ks.length) { let [y, m] = ks[0].split('-').map(Number); const [y2, m2] = ks[ks.length - 1].split('-').map(Number); while (y < y2 || (y === y2 && m <= m2)) { months.push(`${y}-${String(m).padStart(2, '0')}`); m++; if (m > 12) { m = 1; y++; } } }
      }
      const labels = months.map(m => { const [y, mm] = m.split('-'); return `${MON[+mm - 1]} ${y.slice(2)}`; });
      const grad = (ctx, c) => { const g = ctx.createLinearGradient(0, 0, 0, 280); g.addColorStop(0, c + '3A'); g.addColorStop(1, c + '00'); return g; };
      const ctx = lc.getContext('2d');
      const line = (label, data, c, fill) => ({ label, data, borderColor: c, backgroundColor: fill ? grad(ctx, c) : c, fill: !!fill, tension: .4, borderWidth: 2, pointRadius: 2.5, pointHoverRadius: 5, pointHoverBorderWidth: 2, pointBackgroundColor: c, pointBorderColor: '#0B1C35', pointBorderWidth: 2, spanGaps: true });
      const ds = S.dashMetric === 'avg'
        ? [line("O'rtacha ball", months.map(m => byM[m] ? Math.round(byM[m].reduce((s, r) => s + r.pct, 0) / byM[m].length) : null), '#22C6E8', true),
           { label: "O'tish chegarasi (71%)", data: months.map(() => REP_PASS), borderColor: '#D8AE48', borderDash: [6, 5], borderWidth: 1.5, pointRadius: 0, fill: false }]
        : [line('Jami', months.map(m => (byM[m] || []).length), '#1685FF', true),
           line("O'tdi", months.map(m => (byM[m] || []).filter(r => r.passed).length), '#10D99A'),
           line('Yiqildi', months.map(m => (byM[m] || []).filter(r => !r.passed).length), '#FF5265')];
      S.charts.line = new Chart(lc, {
        type: 'line', data: { labels, datasets: ds },
        options: {
          responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: { display: false },
            tooltip: { ...tip, callbacks: { label: c => c.raw === null ? ` ${c.dataset.label}: —` : ` ${c.dataset.label}: ${c.raw}${S.dashMetric === 'avg' ? '%' : ' ta'}` } }
          },
          scales: {
            x: { grid: { display: false }, border: { color: 'rgba(65,139,220,.22)' }, ticks: { color: '#91A6C2', font, padding: 6 } },
            y: { beginAtZero: true, suggestedMax: S.dashMetric === 'avg' ? 100 : undefined, grid: { color: 'rgba(65,139,220,.10)', drawTicks: false }, border: { display: false, dash: [3, 4] }, ticks: { color: '#91A6C2', font, padding: 8, precision: 0, callback: v => S.dashMetric === 'avg' ? v + '%' : v } }
          }
        }
      });
    }
  });
}

function renderResults() {
  const activeId = document.activeElement ? document.activeElement.id : null;
  const cursorStart = document.activeElement ? document.activeElement.selectionStart : null;
  let rs = [...S.results];
  if (S.filterDir) rs = rs.filter(r => r.dir === S.filterDir);
  if (S.filterDept) rs = rs.filter(r => r.name && r.name.toLowerCase().includes(S.filterDept.toLowerCase()));
  if (S.filterStatus === 'passed') rs = rs.filter(r => r.passed);
  if (S.filterStatus === 'failed') rs = rs.filter(r => !r.passed);
  if (S.resultsSort === 'pct-desc') rs.sort((a, b) => b.pct - a.pct || b.correct - a.correct);
  if (S.resultsSort === 'pct-asc') rs.sort((a, b) => a.pct - b.pct || a.correct - b.correct);
  if (S.filterAtt === 'last') rs = rs.filter(r => attemptOf(r).last === r);
  if (S.filterAtt === 'retake') rs = rs.filter(r => attemptOf(r).n > 1);
  if (S.filterViol) rs = rs.filter(r => {
    const level = violationSummary(r).level;
    return S.filterViol === 'red' ? level === 'red' : S.filterViol === 'any' ? level !== 'green' : level === 'green';
  });

  // Yo'nalishlar ro'yxatini natijalardan olish (Supabase dan)
  const dirs = [...new Set(S.results.map(r => r.dir))].filter(d => d);

  // Filtr o'zgarsa birinchi sahifaga qaytiladi
  const sig = [S.filterDir, S.filterDept, S.filterStatus, S.filterViol, S.filterAtt, S.resultsSort].join('|');
  if (sig !== S.rSig) { S.rSig = sig; S.rPage = 1; }
  const PER = 50, pages = Math.max(1, Math.ceil(rs.length / PER));
  S.rPage = Math.min(Math.max(1, S.rPage || 1), pages);
  const off = (S.rPage - 1) * PER, rsPage = rs.slice(off, off + PER);
  const fPassed = rs.filter(r => r.passed).length;
  const fAvg = rs.length ? Math.round(rs.reduce((x, r) => x + r.pct, 0) / rs.length) : 0;
  const fSusp = rs.filter(r => violationSummary(r).level === 'red').length;
  const fPeople = new Set(rs.map(personKey)).size;
  const fRetake = rs.filter(r => attemptOf(r).n > 1).length;

  $('adminContent').innerHTML = `
    <div class="a-chips">
      ${aChip('fileText', '#1685FF', rs.length, 'Jami natijalar')}
      ${aChip('checkCircle', '#10D99A', fPassed, "O'tdi")}
      ${aChip('xCircle', '#FF5265', rs.length - fPassed, 'Yiqildi')}
      ${aChip('target', '#22C6E8', fAvg + '%', "O'rtacha ball")}
      ${aChip('alert', '#D8AE48', fSusp, 'Shubhali')}
      ${aChip('users', '#36A3FF', fPeople, `Xodim · ${fRetake} ta qayta topshirish`)}
    </div>
    <div class="card" style="margin-bottom:13px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:9px;margin-bottom:11px;">
        <span style="color:var(--text3);font-size:13px;">Jami: <strong style="color:var(--text);">${rs.length}</strong> (Supabase dan)</span>
        <div style="display:flex;gap:7px;flex-wrap:wrap;">
          <button class="btn btn-secondary btn-sm" onclick="exportCSV()">${icon('download')} Excel</button>
          <button class="btn btn-primary btn-sm" onclick="refreshResults()">${icon('refresh')} Yangilash</button>
        </div>
      </div>
      <div style="display:flex;gap:7px;flex-wrap:wrap;">
        <select class="filter-inp" onchange="S.filterDir=this.value;renderResults()">
          <option value="">— Yo'nalish —</option>
          ${dirs.map(d => `<option value="${d}" ${S.filterDir === d ? 'selected' : ''}>${d}</option>`).join('')}
        </select>
        <input id="filterNameP1" class="filter-inp" type="text" placeholder="F.I.Sh qidirish..." value="${S.filterDept}" oninput="S.filterDept=this.value;renderResults()"/>
        <select class="filter-inp" onchange="S.filterStatus=this.value;renderResults()">
          <option value="">— Holat —</option>
          <option value="passed" ${S.filterStatus === 'passed' ? 'selected' : ''}>O'tdi</option>
          <option value="failed" ${S.filterStatus === 'failed' ? 'selected' : ''}>Yiqildi</option>
        </select>
        <select class="filter-inp" onchange="S.filterViol=this.value;renderResults()">
          <option value="">— Qoidabuzarlik —</option>
          <option value="red" ${S.filterViol === 'red' ? 'selected' : ''}>Shubhali</option>
          <option value="any" ${S.filterViol === 'any' ? 'selected' : ''}>Har qanday</option>
          <option value="clean" ${S.filterViol === 'clean' ? 'selected' : ''}>Toza</option>
        </select>
        <select class="filter-inp" onchange="S.filterAtt=this.value;renderResults()">
          <option value="">— Urinish —</option>
          <option value="last" ${S.filterAtt === 'last' ? 'selected' : ''}>Har xodimning oxirgisi</option>
          <option value="retake" ${S.filterAtt === 'retake' ? 'selected' : ''}>Qayta topshirganlar</option>
        </select>
        <select class="filter-inp" onchange="S.resultsSort=this.value;renderResults()">
          <option value="">Tartib: sana bo'yicha</option>
          <option value="pct-desc" ${S.resultsSort === 'pct-desc' ? 'selected' : ''}>Ball: yuqoridan pastga</option>
          <option value="pct-asc" ${S.resultsSort === 'pct-asc' ? 'selected' : ''}>Ball: pastdan yuqoriga</option>
        </select>
        <button class="btn btn-secondary btn-sm" onclick="S.filterDir='';S.filterDept='';S.filterStatus='';S.filterViol='';S.filterAtt='';S.resultsSort='';renderResults()">${icon('x',18)}</button>
      </div>
    </div>
    ${rs.length === 0 ? `<div class="card" style="text-align:center;padding:44px;"><div style="font-size:44px;margin-bottom:11px;">${icon('inbox',44)}</div><p style="color:var(--text3);">Natijalar topilmadi</p></div>` : `
    <div class="a-res-table" style="background:var(--surface);border:1px solid var(--border);border-radius:14px;overflow:hidden;scroll-margin-top:84px;">
      <div style="overflow:auto;max-height:calc(100vh - 170px);">
        <table class="tbl"><thead><tr><th>#</th><th>F.I.Sh</th><th style="color:var(--blue-light);white-space:nowrap;">${icon('idcard')} Xodim ID</th><th>JSHSHIR</th><th>Lavozim</th><th>Yo'nalish</th><th>Ball</th><th>Holat</th><th>Qoidabuzarlik</th><th>Sana</th><th></th></tr></thead>
        <tbody>${rsPage.map((r, i) => {
    const empId = empDisplayId(r.jshir);
    return `<tr>
          <td style="color:var(--text3);">${off + i + 1}</td>
          <td><div style="display:flex;align-items:center;gap:7px;">
            ${r.photo ? `<img src="${r.photo}" onclick="showPhotoModal('${r.photo}','${(r.name || '').replace(/'/g, '\\&apos;')}')" style="width:30px;height:30px;border-radius:50%;object-fit:cover;cursor:pointer;border:2px solid var(--blue-light);transition:transform .2s,box-shadow .2s;" onmouseover="this.style.transform='scale(1.15)';this.style.boxShadow='0 0 10px rgba(96,165,250,.7)'" onmouseout="this.style.transform='scale(1)';this.style.boxShadow='none'">` : `<div style="width:30px;height:30px;border-radius:50%;background:#1e4d8c;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;cursor:pointer;" onclick="showPhotoModal('','${(r.name || '').replace(/'/g, '\\&apos;')}')"><span>${r.name?.[0] || '?'}</span></div>`}
            <span style="font-weight:500;">${r.name || '—'}</span>${attemptBadge(r)}</div></td>
          <td><span style="font-family:monospace;font-size:12px;font-weight:700;color:var(--blue-light);background:rgba(96,165,250,.1);border:1px solid rgba(96,165,250,.25);border-radius:6px;padding:2px 8px;letter-spacing:1px;">${empId}</span>${examNo(r) ? `<div class="att-no" title="Shu imtihonning raqami">Imtihon № ${examNo(r)}</div>` : ''}</td>
          <td style="color:var(--text3);font-size:11px;">${r.jshir || '—'}</td>
          <td style="color:var(--text2);">${r.pos || '—'}</td>
          <td><span style="font-size:11px;background:rgba(30,111,192,.1);color:var(--blue-light);padding:2px 7px;border-radius:5px;">${r.dir || '—'}</span></td>
          <td><strong style="color:${r.passed ? 'var(--green)' : 'var(--red)'};">${r.pct}%</strong><div style="font-size:11px;color:var(--text3);">${r.correct}/${r.total}</div></td>
          <td><span class="badge ${r.passed ? 'badge-green' : 'badge-red'}">${r.passed ? `${icon("check")} O'tdi` : `${icon("x")} Yiqildi`}</span></td>
          <td>${violationBadge(r)}</td>
          <td style="color:var(--text3);font-size:11px;white-space:nowrap;">${r.date}</td>
          <td style="white-space:nowrap;"><button class="btn btn-secondary btn-sm" onclick="showDetail(${r.id})" style="padding:4px 9px;font-size:11px;">${icon('eye')}</button> <button class="btn btn-sm" onclick="downloadPDF(${r.id})" style="padding:4px 9px;font-size:11px;background:rgba(30,111,192,.1);color:var(--blue-light);border:1px solid rgba(30,111,192,.3);">${icon('printer')}</button> <button class="btn btn-sm" onclick="deleteResult(${r.id})" style="padding:4px 9px;font-size:11px;background:rgba(239,68,68,.1);color:var(--red);border:1px solid rgba(239,68,68,.3);margin-left:4px;">${icon('trash')}</button></td>
        </tr>`;
  }).join('')}</tbody></table>
      </div>
    </div>
    ${aPager(S.rPage, pages, rs.length, PER, 'resultsGoPage')}`}`;

  if (activeId) {
    setTimeout(() => {
      const el = document.getElementById(activeId);
      if (el) {
        el.focus();
        if (typeof cursorStart === 'number' && el.setSelectionRange) {
          el.setSelectionRange(cursorStart, cursorStart);
        }
      }
    }, 10);
  }
}

// ===== RASM KATTA KO'RISH MODALI =====
function showPhotoModal(src, name) {
  const el = document.createElement('div');
  el.className = 'modal-overlay';
  el.style.cssText = 'display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.85);backdrop-filter:blur(12px);z-index:9999;';
  el.innerHTML = `
    <div style="position:relative;display:flex;flex-direction:column;align-items:center;gap:14px;animation:fadeUp .25s ease;">
      <button onclick="this.closest('.modal-overlay').remove()" style="position:absolute;top:-44px;right:-12px;background:rgba(255,255,255,.1);border:1.5px solid rgba(255,255,255,.2);color:#fff;font-size:20px;cursor:pointer;border-radius:50%;width:38px;height:38px;display:flex;align-items:center;justify-content:center;transition:background .2s;" onmouseover="this.style.background='rgba(239,68,68,.4)'" onmouseout="this.style.background='rgba(255,255,255,.1)'">${icon('x',18)}</button>
      ${src ? `<img src="${src}" style="max-width:88vw;max-height:78vh;border-radius:16px;object-fit:contain;box-shadow:0 20px 60px rgba(0,0,0,.7);border:2px solid rgba(96,165,250,.4);">` : `<div style="width:180px;height:180px;border-radius:50%;background:linear-gradient(135deg,#1e4d8c,#2563eb);display:flex;align-items:center;justify-content:center;font-size:72px;font-weight:700;color:#fff;box-shadow:0 20px 60px rgba(0,0,0,.7);">${(name || '?')[0]}</div>`}
      ${name ? `<div style="color:#fff;font-family:'Syne',sans-serif;font-size:15px;font-weight:600;text-shadow:0 1px 6px rgba(0,0,0,.5);">${icon('user')} ${name}</div>` : ''}
    </div>`;
  el.onclick = e => { if (e.target === el) el.remove(); };
  document.body.appendChild(el);
}

// Natijalarni yangilash funksiyasi
async function refreshResults() {
  toast('Yangilanmoqda...', 'var(--blue)');
  const resultsData = await loadResultsFromSupabase();
  if (resultsData.success && resultsData.data.length > 0) {
    S.results = resultsData.data;
    renderResults();
    toast(`${resultsData.data.length} ta natija yangilandi`, 'var(--green)');
  } else {
    toast('Natijalar topilmadi', 'var(--amber)');
  }
}

// ===== PHASE 2 RESULTS ADMIN PANEL =====
function renderPhase2Results() {
  const activeId = document.activeElement ? document.activeElement.id : null;
  const cursorStart = document.activeElement ? document.activeElement.selectionStart : null;
  const passedEmployees = S.results.filter(r => r.passed && hasPhase2(r.dir));

  let rs = [...passedEmployees];
  if (S.p2FilterDept) rs = rs.filter(r => r.name && r.name.toLowerCase().includes(S.p2FilterDept.toLowerCase()));

  if (S.p2FilterStatus === 'completed') {
    rs = rs.filter(emp => S.phase2ResultsList.some(p2 => p2.first_stage_result_id === emp.id));
  } else if (S.p2FilterStatus === 'pending') {
    rs = rs.filter(emp => !S.phase2ResultsList.some(p2 => p2.first_stage_result_id === emp.id));
  }

  // Yuqoridagi statistika — barcha 2-bosqichga kirish huquqi bor xodimlar bo'yicha
  const p2Graded = passedEmployees.map(e => S.phase2ResultsList.find(p => p.first_stage_result_id === e.id)).filter(Boolean);
  const p2Avg = p2Graded.length ? Math.round(p2Graded.reduce((x, p) => x + (Number(p.percentage) || 0), 0) / p2Graded.length) : 0;
  const p2Pass = p2Graded.filter(p => p.passed).length;

  $('adminContent').innerHTML = `
    <div class="a-chips">
      ${aChip('users', '#1685FF', passedEmployees.length, 'Jami ishtirokchilar')}
      ${aChip('checkCircle', '#10D99A', p2Graded.length, 'Topshirganlar')}
      ${aChip('clock', '#D8AE48', passedEmployees.length - p2Graded.length, 'Topshirmaganlar')}
      ${aChip('target', '#22C6E8', p2Graded.length ? p2Avg + '%' : '—', "O'rtacha ball")}
      ${aChip('trophy', '#10D99A', p2Pass, "2-bosqichdan o'tdi")}
    </div>
    <div class="card" style="margin-bottom:13px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:9px;margin-bottom:11px;">
        <span style="color:var(--text3);font-size:13px;">Jami: <strong style="color:var(--text);">${rs.length}</strong> (1-Etapdan o'tgan xodimlar)</span>
        <div style="display:flex;gap:7px;flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" onclick="refreshPhase2Results()">${icon('refresh')} Yangilash</button>
        </div>
      </div>
      <div style="display:flex;gap:7px;flex-wrap:wrap;">
        <input id="filterNameP2" class="filter-inp" type="text" placeholder="F.I.Sh qidirish..." value="${S.p2FilterDept}" oninput="S.p2FilterDept=this.value;renderPhase2Results()"/>
        <select class="filter-inp" onchange="S.p2FilterStatus=this.value;renderPhase2Results()">
          <option value="">— Barchasi —</option>
          <option value="completed" ${S.p2FilterStatus === 'completed' ? 'selected' : ''}>Natijasi kiritilganlar</option>
          <option value="pending" ${S.p2FilterStatus === 'pending' ? 'selected' : ''}>⏳ Natijasi kiritilmaganlar</option>
        </select>
        <button class="btn btn-secondary btn-sm" onclick="S.p2FilterDept='';S.p2FilterStatus='';renderPhase2Results()">${icon('x',18)}</button>
      </div>
    </div>
    ${rs.length === 0 ? `<div class="card" style="text-align:center;padding:44px;"><div style="font-size:44px;margin-bottom:11px;">${icon('inbox',44)}</div><p style="color:var(--text3);">Natijalar topilmadi</p></div>` : `
    <div style="background:var(--surface);border:1px solid var(--border);border-radius:14px;overflow:hidden;">
      <div style="overflow-x:auto;">
        <table class="tbl"><thead><tr><th>#</th><th>F.I.Sh</th><th style="color:var(--blue-light);white-space:nowrap;">${icon('idcard')} ID</th><th>JSHSHIR</th><th style="min-width:80px;">${icon('ticket')} Bilet</th><th style="min-width:110px;">Ball (Foizda)</th><th>Holat</th><th style="min-width:180px;">Qog'ozdagi javob varag'i (Rasm/PDF)</th><th style="min-width:100px;">Sana</th><th style="min-width:100px;">Amal</th></tr></thead>
        <tbody>${rs.map((r, i) => {
    const empId = empDisplayId(r.jshir);

    const p2 = S.phase2ResultsList.find(p => p.first_stage_result_id === r.id);

    if (p2) {
      // Already graded
      return `<tr>
              <td style="color:var(--text3);">${i + 1}</td>
              <td><span style="font-weight:600;color:var(--text);">${r.name || '—'}</span>${attemptBadge(r)}</td>
              <td><span style="font-family:monospace;font-size:12px;font-weight:700;color:var(--blue-light);background:rgba(96,165,250,.1);border:1px solid rgba(96,165,250,.25);border-radius:6px;padding:2px 8px;letter-spacing:1px;">${empId}</span></td>
              <td style="color:var(--text3);font-size:11px;">${r.jshir || '—'}</td>
              <td>${p2.envelope ? `<span class="badge" style="background:rgba(96,165,250,.15);color:#60a5fa;border:1px solid rgba(96,165,250,.3);">№${p2.envelope}</span>` : '—'}</td>
              <td><strong style="font-size:15px;color:${p2.passed ? 'var(--green)' : 'var(--red)'};">${p2.percentage}%</strong></td>
              <td><span class="badge ${p2.passed ? 'badge-green' : 'badge-red'}">${p2.passed ? `${icon("check")} O'tdi` : `${icon("x")} O'tmadi`}</span></td>
              <td style="color:var(--text3);font-size:12px;text-overflow:ellipsis;overflow:hidden;white-space:nowrap;max-width:180px;" title="${p2.attachment_name || ''}">${icon('fileText')} ${p2.attachment_name || 'Fayl biriktirilgan'}</td>
              <td style="color:var(--text3);font-size:11px;white-space:nowrap;">${p2.date.split(',')[0]}</td>
              <td style="white-space:nowrap;">
                <button class="btn btn-secondary btn-sm" onclick="showPhase2Detail(${p2.id})" style="padding:4px 9px;font-size:11px;" title="Ko'rish">${icon('eye')} Ko'rish</button> 
              </td>
            </tr>`;
    } else {
      // Not graded yet (Inline Inputs)
      return `<tr>
              <td style="color:var(--text3);">${i + 1}</td>
              <td><span style="font-weight:500;">${r.name || '—'}</span></td>
              <td><span style="font-family:monospace;font-size:12px;font-weight:700;color:var(--blue-light);background:rgba(96,165,250,.1);border:1px solid rgba(96,165,250,.25);border-radius:6px;padding:2px 8px;letter-spacing:1px;">${empId}</span></td>
              <td style="color:var(--text3);font-size:11px;">${r.jshir || '—'}</td>
              <td>
                <input type="number" id="p2-env-${r.id}" class="filter-inp" placeholder="№" min="1" max="20" style="width:54px;background:var(--surface);border-color:var(--border);padding:4px 6px;text-align:center;font-weight:700;" title="Xodim tanlagan kanvert/bilet raqami" />
              </td>
              <td>
                <input type="number" id="p2-score-${r.id}" class="filter-inp" placeholder="0-100" min="0" max="100" style="width:74px;background:var(--surface);border-color:var(--border);padding:4px 6px;text-align:center;font-weight:700;" oninput="updateRowStatusDisplay(${r.id})" />
              </td>
              <td>
                <span id="p2-status-lbl-${r.id}" style="color:var(--text3);font-size:12px;font-weight:600;">—</span>
              </td>
              <td style="max-width:180px;">
                <label for="p2-file-${r.id}" class="btn btn-secondary btn-sm" style="padding:5px 9px; font-size:11px; cursor:pointer; max-width:170px; display:inline-block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin:0;" title="Fayl tanlash">${icon('folders')} Fayl tanlash</label>
                <input type="file" id="p2-file-${r.id}" style="display:none;" accept="image/*,application/pdf" onchange="const lbl=this.previousElementSibling; if(this.files[0]) { lbl.textContent=this.files[0].name; lbl.classList.add('btn-primary'); lbl.classList.remove('btn-secondary'); } else { lbl.textContent='Fayl tanlash'; lbl.classList.remove('btn-primary'); lbl.classList.add('btn-secondary'); }" />
              </td>
              <td style="color:var(--text3);font-size:11px;">—</td>
              <td>
                <button class="btn btn-green btn-sm" onclick="saveRowPhase2Result(${r.id})" style="padding:5px 12px;font-size:11px;font-weight:600;">${icon('download')} Saqlash</button>
              </td>
            </tr>`;
    }
  }).join('')}</tbody></table>
      </div>
    </div>`}`;

  requestAnimationFrame(() => {
    if (activeId) {
      setTimeout(() => {
        const el = document.getElementById(activeId);
        if (el) {
          el.focus();
          if (typeof cursorStart === 'number' && el.setSelectionRange) {
            el.setSelectionRange(cursorStart, cursorStart);
          }
        }
      }, 10);
    }
  });
}

function updateRowStatusDisplay(empId) {
  const input = $('p2-score-' + empId);
  const lbl = $('p2-status-lbl-' + empId);
  if (!input || !lbl) return;
  const val = parseInt(input.value);
  if (!isNaN(val) && val >= 0 && val <= 100) {
    if (val >= 71) {
      lbl.textContent = "O'tdi";
      lbl.style.color = "var(--green)";
    } else {
      lbl.textContent = "O'tmadi";
      lbl.style.color = "var(--red)";
    }
  } else {
    lbl.textContent = "—";
    lbl.style.color = "var(--text3)";
  }
}

async function saveRowPhase2Result(empId) {
  const scoreInput = $('p2-score-' + empId);
  const fileInput = $('p2-file-' + empId);
  const envInput = $('p2-env-' + empId);

  if (!scoreInput || !fileInput) return;

  const pct = parseInt(scoreInput.value);
  if (isNaN(pct) || pct < 0 || pct > 100) {
    alert("Natija foizini kiritishingiz shart (0 dan 100 gacha)!");
    return;
  }

  const file = fileInput.files[0];
  if (!file) {
    alert("Javob varag'i faylini (Rasm yoki PDF) tanlashingiz shart!");
    return;
  }

  const emp = S.results.find(r => r.id === empId);
  if (!emp) return;

  const saveBtn = scoreInput.closest('tr').querySelector('button');
  const originalHTML = saveBtn.innerHTML;
  saveBtn.disabled = true;
  saveBtn.innerHTML = `Kutilmoqda...`;

  try {
    const fileBase64 = await fileToBase64(file);
    const passed = pct >= 71;
    const envVal = parseInt(envInput?.value);

    const resultData = {
      name: emp.name,
      jshir: emp.jshir,
      user_id: emp.user_id || null,
      first_stage_result_id: emp.id,
      percentage: pct,
      passed: passed,
      attachment_data: fileBase64,
      attachment_name: file.name,
      envelope: !isNaN(envVal) ? envVal : null
    };

    if (window.savePhase2ResultToSupabase) {
      const res = await savePhase2ResultToSupabase(resultData);
      if (res.success && res.data) {
        toast("2-bosqich natijasi saqlandi", "var(--green)");

        if (window.loadPhase2ResultsFromSupabase) {
          const p2Res = await loadPhase2ResultsFromSupabase();
          if (p2Res.success && p2Res.data) {
            S.phase2ResultsList = p2Res.data;
            renderPhase2Results();
          }
        }
      } else {
        alert("Saqlashda xato yuz berdi: " + (res.error || "noma'lum xato"));
        saveBtn.disabled = false;
        saveBtn.innerHTML = originalHTML;
      }
    }
  } catch (err) {
    console.error(err);
    alert("Faylni o'qishda xato: " + err.message);
    saveBtn.disabled = false;
    saveBtn.innerHTML = originalHTML;
  }
}

async function refreshPhase2Results() {
  toast('Yangilanmoqda...', 'var(--blue)');
  const p2Data = await loadPhase2ResultsFromSupabase();
  if (p2Data.success && p2Data.data) {
    S.phase2ResultsList = p2Data.data;
    renderPhase2Results();
    toast(`${p2Data.data.length} ta natija yangilandi`, 'var(--green)');
  } else {
    toast('Natijalar topilmadi', 'var(--amber)');
  }
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
  });
}

function showPhase2Detail(id) {
  const r = S.phase2ResultsList.find(x => x.id === id);
  if (!r) return;

  const seed = Number(r.first_stage_result_id) || 0;
  let x = Math.sin(seed) * 10000;
  let randomFract = x - Math.floor(x);
  const empId = String(Math.floor(100000 + randomFract * 900000));

  const el = document.createElement('div');
  el.className = 'modal-overlay';
  el.style.cssText = 'display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.85);backdrop-filter:blur(12px);z-index:9999;';

  let attachmentHTML = '';
  if (r.attachment_data) {
    const isImage = r.attachment_data.startsWith('data:image/');
    if (isImage) {
      attachmentHTML = `
        <div style="margin-top:15px;text-align:center;">
          <div style="color:var(--text3);font-size:12px;margin-bottom:8px;">Javob varag'i (Rasm):</div>
          <img src="${r.attachment_data}" style="max-width:100%;max-height:350px;border-radius:10px;border:1px solid var(--border);cursor:pointer;object-fit:contain;" onclick="showPhotoModal('${r.attachment_data}','${(r.name || '').replace(/'/g, '\\&apos;')}')" />
          <div style="margin-top:10px;">
            <a href="${r.attachment_data}" download="${r.attachment_name || 'javob_varaq.jpg'}" class="btn btn-secondary btn-sm" style="display:inline-flex;align-items:center;gap:6px;text-decoration:none;">${icon('download')} Yuklab olish</a>
          </div>
        </div>
      `;
    } else {
      attachmentHTML = `
        <div style="margin-top:20px;padding:15px;background:var(--surface);border:1px solid var(--border);border-radius:10px;text-align:center;">
          <div style="font-size:36px;margin-bottom:10px;">${icon('fileText',36)}</div>
          <div style="font-size:14px;font-weight:600;color:var(--text);margin-bottom:4px;">Javob varag'i (PDF)</div>
          <div style="font-size:12px;color:var(--text3);margin-bottom:15px;">Fayl nomi: ${r.attachment_name || 'javob_varaq.pdf'}</div>
          <div>
            <a href="${r.attachment_data}" download="${r.attachment_name || 'javob_varaq.pdf'}" class="btn btn-primary" style="display:inline-flex;align-items:center;gap:8px;text-decoration:none;padding:8px 16px;">${icon('download')} PDF Faylni Yuklab Olish</a>
          </div>
        </div>
      `;
    }
  } else {
    attachmentHTML = `<div style="margin-top:15px;color:var(--text3);font-size:13px;text-align:center;padding:15px;">Javob varag'i biriktirilmagan.</div>`;
  }

  el.innerHTML = `
    <div class="modal" style="max-width:600px;width:92%;max-height:90vh;overflow-y:auto;background:var(--surface2);border:1px solid var(--border);border-radius:18px;padding:24px;box-shadow:0 20px 50px rgba(0,0,0,.6);animation:fadeUp .25s ease;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;border-bottom:1px solid var(--border);padding-bottom:12px;">
        <h3 style="font-family:'Syne',sans-serif;font-weight:700;font-size:18px;margin:0;">2-Bosqich Natija Batafsil</h3>
        <button onclick="this.closest('.modal-overlay').remove()" style="background:none;border:none;color:var(--text3);font-size:22px;cursor:pointer;">${icon('x',18)}</button>
      </div>
      
      <div style="padding:15px;background:var(--surface);border-radius:12px;border:1px solid var(--border);margin-bottom:15px;display:flex;flex-direction:column;gap:8px;">
        <div style="font-size:15px;font-weight:700;color:var(--text);">${icon('user')} ${r.name}</div>
        <div style="font-size:13px;color:var(--text2);">${icon('idcard')} ID raqam: <strong style="color:var(--blue-light);font-family:monospace;">${empId}</strong></div>
        <div style="font-size:13px;color:var(--text2);">${icon('idcard')} JSHSHIR: ${r.jshir || '—'}</div>
        ${r.envelope ? `<div style="font-size:13px;color:var(--text2);">${icon('ticket')} Bilet/Kanvert: <strong style="color:#60a5fa;">№${r.envelope}</strong></div>` : ''}
        <div style="font-size:13px;color:var(--text2);">${icon('calendar')} Sana: ${r.date}</div>
        <div style="margin-top:5px;display:flex;align-items:center;gap:10px;">
          <span style="font-size:14px;font-weight:600;color:var(--text);">Natija: <strong style="color:${r.passed ? 'var(--green)' : 'var(--red)'};">${r.percentage}%</strong></span>
          <span class="badge ${r.passed ? 'badge-green' : 'badge-red'}">${r.passed ? "O'tdi" : "O'tmadi"}</span>
        </div>
      </div>
      
      ${attachmentHTML}
    </div>
  `;
  el.onclick = e => { if (e.target === el) el.remove(); };
  document.body.appendChild(el);
}

async function deletePhase2Result(id) {
  if (await aConfirm("Ushbu 2-bosqich natijasini o'chirishni tasdiqlaysizmi?")) {
    toast("O'chirilmoqda...", "var(--blue)");
    if (window.deletePhase2ResultFromSupabase) {
      const res = await deletePhase2ResultFromSupabase(id);
      if (res.success) {
        toast("Natija o'chirildi", "var(--green)");
        S.phase2ResultsList = S.phase2ResultsList.filter(r => r.id !== id);
        renderPhase2Results();
      } else {
        alert("O'chirishda xatolik yuz berdi: " + (res.error || "noma'lum xato"));
      }
    }
  }
}

async function showDetail(id) {
  let r = S.results.find(x => x.id === id); if (!r) return;
  // Agar batafsil ma'lumot (photo, detailed) yuklanmagan bo'lsa — hozir yuklaymiz
  if ((!r.detailed || r.detailed.length === 0) && window.loadFullResultFromSupabase) {
    const full = await loadFullResultFromSupabase(id);
    if (full.success) {
      Object.assign(r, full.data); // keshni yangilash
    }
  }
  const el = document.createElement('div'); el.className = 'modal-overlay';
  el.innerHTML = `<div class="modal" style="max-width:850px;width:92%;max-height:90vh;overflow-y:auto;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
      <h3 style="font-family:'Syne',sans-serif;font-weight:700;">Natija tafsiloti</h3>
      <button onclick="this.closest('.modal-overlay').remove()" style="background:none;border:none;color:var(--text3);font-size:20px;cursor:pointer;">${icon('x',18)}</button>
    </div>
    <div style="display:flex;gap:13px;margin-bottom:14px;padding:13px;background:var(--surface2);border-radius:11px;">
      ${r.photo ? `<img src="${r.photo}" style="width:58px;height:58px;border-radius:10px;object-fit:cover;">` : `<div style="width:58px;height:58px;border-radius:10px;background:#1e4d8c;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:700;">${r.name?.[0] || '?'}</div>`}
      <div><div style="font-family:'Syne',sans-serif;font-size:15px;font-weight:700;">${r.name}</div>
      <div style="color:var(--text2);font-size:13px;">${r.pos}</div>
      <div style="font-size:12px;color:var(--text3);">JSHSHIR: ${r.jshir || '—'} | Tel: ${r.phone}</div>
      <div style="font-size:12px;color:var(--text3);">Xodim ID: <b style="color:var(--blue-light);">${empDisplayId(r.jshir)}</b>${examNo(r) ? ` | Imtihon № ${examNo(r)}` : ''}${attemptOf(r).of > 1 ? ` | <a href="#" onclick="event.preventDefault();this.closest('.modal-overlay').remove();showEmpHistory(${r.id})" style="color:var(--blue-light);">${attemptOf(r).n}-urinish (jami ${attemptOf(r).of}) — tarix</a>` : ''}</div>
      <span class="badge ${r.passed ? 'badge-green' : 'badge-red'}" style="margin-top:5px;">${r.pct}% · ${r.passed ? "O'tdi" : 'Yiqildi'}</span></div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:13px;">
      <div style="text-align:center;padding:10px;background:rgba(34,197,94,.08);border-radius:9px;"><div style="font-size:20px;font-weight:800;color:var(--green);">${r.correct}</div><div style="font-size:11px;color:var(--text3);">To'g'ri</div></div>
      <div style="text-align:center;padding:10px;background:rgba(239,68,68,.08);border-radius:9px;"><div style="font-size:20px;font-weight:800;color:var(--red);">${r.wrong}</div><div style="font-size:11px;color:var(--text3);">Noto'g'ri</div></div>
      <div style="text-align:center;padding:10px;background:rgba(30,111,192,.08);border-radius:9px;"><div style="font-size:20px;font-weight:800;color:var(--blue-light);">${r.total}</div><div style="font-size:11px;color:var(--text3);">Jami</div></div>
    </div>
    <div style="margin-bottom:13px;">
      <div style="font-size:13px;font-weight:700;margin-bottom:8px;">${icon('alert')} Qoidabuzarliklar</div>
      ${violationReportHTML(r)}
    </div>
    <div style="max-height:480px;overflow-y:auto;border:1px solid var(--border);border-radius:10px;">
      ${r.detailed.map((d, i) => {
    const userText = d.opts && d.userAns && d.opts[d.userAns] ? `) ${d.opts[d.userAns]}` : '';
    const correctText = d.opts && d.correctAns && d.opts[d.correctAns] ? `) ${d.opts[d.correctAns]}` : '';
    return `<div style="padding:12px 14px;border-bottom:1px solid var(--border);display:flex;gap:10px;align-items:start;">
          <span style="width:20px;height:20px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;flex-shrink:0;background:${d.ok ? 'rgba(34,197,94,.15)' : 'rgba(239,68,68,.15)'};color:${d.ok ? 'var(--green)' : 'var(--red)'};">${d.ok ? icon('check',13) : icon('x',13)}</span>
          <div style="font-size:12px;flex:1;min-width:0;">
            <p style="margin-bottom:6px;font-weight:500;line-height:1.4;">${i + 1}. ${d.q}</p>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <div style="padding:5px 10px;border-radius:6px;background:${d.ok ? 'rgba(34,197,94,.08)' : 'rgba(239,68,68,.08)'};color:${d.ok ? 'var(--green)' : 'var(--red)'};font-size:12px;line-height:1.4;">
                Siz: <strong>${d.userAns || '—'}</strong>${userText}
              </div>
              ${!d.ok ? `
              <div style="padding:5px 10px;border-radius:6px;background:rgba(34,197,94,.08);color:var(--green);font-size:12px;line-height:1.4;">
                To'g'ri: <strong>${d.correctAns}</strong>${correctText}
              </div>` : ''}
            </div>
          </div>
        </div>`;
  }).join('')}
    </div>
    <div style="margin-top:13px;">
      <button class="btn btn-primary" onclick="downloadPDF(${r.id})" style="width:100%;font-size:14px;padding:11px;display:flex;align-items:center;justify-content:center;gap:8px;">${icon('printer')} PDF Yuklab olish (A4)</button>
    </div>
  </div>`;
  el.onclick = e => { if (e.target === el) el.remove(); };
  document.body.appendChild(el);
}

// ===== PDF GENERATSIYA (A4) =====
async function downloadPDF(id) {
  let r = S.results.find(x => x.id === id); if (!r) return;
  if ((!r.detailed || r.detailed.length === 0) && window.loadFullResultFromSupabase) {
    const full = await loadFullResultFromSupabase(id);
    if (full.success) Object.assign(r, full.data);
  }
  openResultPDF(r);
}

// opts.examinee — imtihon topshiruvchiga: qoidabuzarlik jurnali va chiqishlar tahlili ko'rsatilmaydi
function openResultPDF(r, opts) {
  opts = opts || {};
  const win = window.open('', '_blank', 'width=900,height=700');
  if (!win) { toast('Popup bloklangan! Ruxsat bering.', 'var(--red)'); return; }
  const sc = r.passed ? '#16a34a' : '#dc2626';
  const sb = r.passed ? '#dcfce7' : '#fee2e2';
  const st = r.passed ? "O'TGAN" : "YIQILGAN";
  const ph = r.photo
    ? `<img src="${r.photo}" style="width:72px;height:72px;border-radius:8px;object-fit:cover;border:2px solid #e5e7eb;">`
    : `<div style="width:72px;height:72px;border-radius:8px;background:#dbeafe;border:2px solid #bfdbfe;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:700;color:#1e40af;">${(r.name || '?')[0]}</div>`;
  // Bir ustunli, to'liq matnli savol ro'yxati (ekrandagi "Natija tafsiloti" bilan bir xil ko'rinish)
  let qRows = '';
  r.detailed.forEach((d, i) => {
    const ok = d.ok; const ic = ok ? '#16a34a' : '#dc2626'; const bg = ok ? '#f0fdf4' : '#fff1f2';
    const userText = d.opts && d.userAns && d.opts[d.userAns] ? `) ${d.opts[d.userAns]}` : '';
    const correctText = d.opts && d.correctAns && d.opts[d.correctAns] ? `) ${d.opts[d.correctAns]}` : '';
    qRows += `<tr><td style="border:1px solid #e5e7eb;padding:5px 8px;background:${bg};vertical-align:top;font-size:9.5px;line-height:1.4;">
      <span style="color:${ic};font-weight:700;">${ok ? '✓' : '✗'}</span> <b>${i + 1}.</b> ${d.q || ''}<br>
      <span style="color:${ok ? '#16a34a' : '#dc2626'};">Siz: <b>${d.userAns || '—'}</b>${userText}</span>
      ${!ok ? `<br><span style="color:#16a34a;">To'g'ri: <b>${d.correctAns}</b>${correctText}</span>` : ''}
    </td></tr>`;
  });
  const vs = violationSummary(r);
  const vCell = 'border:1px solid #e5e7eb;padding:3px 7px;font-size:9px;';
  const vRows = vs.legacy || opts.examinee ? '' : r.violations.events.map(e => `<tr style="${e.short ? 'color:#9ca3af;' : ''}">
    <td style="${vCell}width:60px;font-family:monospace;">${violationClock(r.violations, e.s)}</td>
    <td style="${vCell}">${VIOL_LABELS[e.t] || e.t}${(() => {
      const an = analyzeAway(e);
      const ra = e.ra ? `<br><span style="color:#6b7280;">Qaytgach ${e.ra.s.toFixed(1)}s da ${e.ra.q === e.q ? 'shu savolga' : e.ra.q + '-savolga'} «${e.ra.k}» javobi${e.ra.ok === true ? ' — to\'g\'ri' : e.ra.ok === false ? ' — noto\'g\'ri' : ''}</span>` : '';
      return ra + (an.level ? `<br><b style="color:${an.level === 'red' ? '#dc2626' : '#d97706'};">⚠ ${an.reason}</b>` : '');
    })()}</td>
    <td style="${vCell}width:55px;">${e.q}-savol</td>
    <td style="${vCell}width:70px;text-align:right;">${e.d != null ? fmtEventDur(e) + (e.short ? ' (qisqa)' : '') : ''}</td>
  </tr>`).join('');
  const html = `<!DOCTYPE html><html lang="uz"><head><meta charset="UTF-8">
<title>RailExam - ${r.name}</title><style>
*{margin:0;padding:0;box-sizing:border-box;}
body{font-family:Arial,sans-serif;font-size:10px;color:#111827;background:#fff;position:relative;}
@page{size:A4 portrait;margin:8mm 10mm;}
@media print{body{-webkit-print-color-adjust:exact;print-color-adjust:exact;}.no-print{display:none!important;}}
.watermark{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%) rotate(-32deg);font-size:62px;font-weight:900;color:rgba(30,58,138,.05);letter-spacing:4px;white-space:nowrap;z-index:0;font-family:Arial,sans-serif;pointer-events:none;}
.sheet{position:relative;z-index:1;}
.hdr{display:flex;align-items:center;justify-content:space-between;padding-bottom:8px;margin-bottom:8px;position:relative;}
.hdr::after{content:'';position:absolute;bottom:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#1e3a8a,#3b82f6,#93c5fd);border-radius:2px;}
.logo{width:40px;height:40px;background:linear-gradient(135deg,#1e3a8a,#2563eb);border-radius:9px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:18px;font-weight:900;box-shadow:0 3px 8px rgba(30,58,138,.35);}
.info{display:flex;gap:9px;align-items:flex-start;padding:6px 9px;border:1.5px solid #e5e7eb;border-radius:8px;background:#f9fafb;margin-bottom:7px;}
.itbl{flex:1;border-collapse:collapse;}
.itbl td{padding:1.5px 4px;font-size:9.5px;}
.lbl{color:#6b7280;width:85px;}
.val{font-weight:600;}
.badge{display:inline-block;padding:4px 12px;border-radius:20px;font-size:10px;font-weight:700;color:${sc};background:${sb};border:1.5px solid ${sc};box-shadow:0 2px 6px rgba(0,0,0,.08);}
.stats{display:flex;gap:5px;margin-bottom:7px;}
.sbox{flex:1;text-align:center;padding:4px 3px;border-radius:6px;border:1px solid #e5e7eb;}
.snum{font-size:16px;font-weight:800;}
.slbl{font-size:7.5px;color:#6b7280;margin-top:1px;}
.stit{font-size:9.5px;font-weight:700;color:#1e3a8a;margin-bottom:3px;padding:2px 7px;background:#eff6ff;border-left:3px solid #1e3a8a;}
.qt{width:100%;border-collapse:collapse;}
.signs{display:flex;justify-content:space-between;margin-top:9px;}
.sbox2{text-align:center;font-size:8.5px;color:#374151;}
.sln{width:110px;border-top:1px solid #374151;margin:16px auto 2px;}
.ftr{margin-top:7px;padding-top:5px;border-top:1px solid #e5e7eb;display:flex;justify-content:space-between;font-size:7.5px;color:#9ca3af;}
.pbtn{position:fixed;bottom:18px;right:18px;background:#1e3a8a;color:#fff;border:none;padding:9px 18px;border-radius:8px;font-size:13px;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.3);}
</style></head><body>
<div class="watermark">O'ZBEKISTON TEMIR YO'LLARI</div>
<button class="pbtn no-print" onclick="window.print()">🖨️ Chop etish</button>
<div class="sheet">
<div class="hdr">
  <div style="display:flex;align-items:center;gap:8px;">
    <div class="logo">🚄</div>
    <div><div style="font-size:12px;font-weight:700;color:#1e3a8a;">O'ZBEKISTON TEMIR YO'LLARI</div>
    <div style="font-size:8.5px;color:#6b7280;">RailExam — Bilimlarni Baholash Tizimi</div></div>
  </div>
  <div style="text-align:right;font-size:8.5px;color:#6b7280;">
    <div style="font-weight:700;font-size:10.5px;color:#1e3a8a;">IMTIHON NATIJASI</div>
    <div>Sana: ${r.date}</div><div>Xodim ID: ${empDisplayId(r.jshir)}</div>${examNo(r) ? `<div>Imtihon №: ${examNo(r)}</div>` : ''}${!opts.examinee && attemptOf(r).of > 1 ? `<div>Urinish: ${attemptOf(r).n}-chi (jami ${attemptOf(r).of})</div>` : ''}
  </div>
</div>
<div class="info">
  ${ph}
  <table class="itbl">${(() => {
    const parentDept = findDeptForDir(r.dir);
    const xojalik = parentDept || translateDirection(r.dir) || r.dir || '—';
    const yonalish = parentDept ? (translateDirection(r.dir) || r.dir) : null;
    return `
    <tr><td class="lbl">F.I.Sh:</td><td class="val" style="font-size:11px;">${r.name || '—'}</td></tr>
    <tr><td class="lbl">Lavozim:</td><td class="val">${r.pos || '—'}<div style="font-size:8px;color:#9ca3af;">(hozirda ishlab turgan lavozimi)</div></td></tr>
    <tr><td class="lbl">JSHSHIR:</td><td class="val" style="letter-spacing:1px;">${r.jshir || '—'}</td></tr>
    <tr><td class="lbl">Telefon:</td><td class="val">${r.phone || '—'}</td></tr>
    <tr><td class="lbl">Xo'jalik:</td><td class="val">${xojalik}</td></tr>
    ${yonalish ? `<tr><td class="lbl">Yo'nalish:</td><td class="val">${yonalish}<div style="font-size:8px;color:#9ca3af;">(imtihon topshiradigan yo'nalish)</div></td></tr>` : ''}
    ${r.sub ? `<tr><td class="lbl">Mutaxassislik:</td><td class="val">${translateDirection(r.sub) || r.sub}</td></tr>` : ''}`;
  })()}</table>
  <div style="text-align:center;min-width:75px;">
    <div class="badge">${st}</div>
    <div style="margin-top:5px;font-size:20px;font-weight:800;color:${sc};">${r.pct}%</div>
    <div style="font-size:7.5px;color:#6b7280;">o'tish: 71%</div>
  </div>
</div>
<div class="stats">
  <div class="sbox" style="border-color:#bbf7d0;background:#f0fdf4;"><div class="snum" style="color:#16a34a;">${r.correct}</div><div class="slbl">✓ To'g'ri</div></div>
  <div class="sbox" style="border-color:#fecaca;background:#fff1f2;"><div class="snum" style="color:#dc2626;">${r.wrong}</div><div class="slbl">✗ Noto'g'ri</div></div>
  <div class="sbox" style="border-color:#bfdbfe;background:#eff6ff;"><div class="snum" style="color:#1e3a8a;">${r.total}</div><div class="slbl">Jami</div></div>
  <div class="sbox" style="border-color:#e5e7eb;background:#f9fafb;"><div class="snum" style="color:#374151;">${Math.floor(r.duration / 60)}m${r.duration % 60}s</div><div class="slbl">⏱ Vaqt</div></div>
  ${vs.level !== 'green' && !opts.examinee ? `<div class="sbox" style="border-color:#fed7aa;background:#fff7ed;"><div class="snum" style="color:#ea580c;">${vs.away}</div><div class="slbl">⚠️ Chiqish${vs.legacy ? '' : ' · ' + fmtSec(vs.awaySec)}</div></div>` : ''}
</div>
${vRows ? `<div class="stit" style="border-left-color:#ea580c;color:#9a3412;background:#fff7ed;">QOIDABUZARLIKLAR JURNALI (${r.violations.events.length} ta${vs.ext ? ' · ikkinchi monitor ulangan' : ''})</div>
<table class="qt" style="margin-bottom:7px;"><tbody>${vRows}</tbody></table>` : ''}
<div class="stit">SAVOL VA JAVOBLAR (${r.detailed.length} ta savol · ✓ To'g'ri · ✗ Noto'g'ri → To'g'ri javob)</div>
<table class="qt"><tbody>${qRows}</tbody></table>
<div class="signs">
  <div class="sbox2"><div class="sln"></div>Imtihon topshiruvchi</div>
  <div class="sbox2"><div class="sln"></div>Mas'ul xodim</div>
  <div class="sbox2"><div class="sln"></div>Muhr / Print</div>
</div>
<div class="ftr">
  <span>RailExam © O'zbekiston Temir Yo'llari</span>
  <span>Avtomatik yaratilgan: ${new Date().toLocaleString('uz-UZ')}</span>
</div>
</div>
</body></html>`;
  win.document.write(html);
  win.document.close();
  win.focus();
  setTimeout(() => win.print(), 700);
}

async function clearResults() {
  if (await aConfirm('Barcha natijalarni o\'chirish? Bu amalni bekor qilib bo\'lmaydi!')) {
    S.results = [];
    syncResultsToFile();
    renderResults(); toast("O'chirildi", 'var(--red)');
  }
}

async function deleteResult(id) {
  if (await aConfirm("Ushbu natijani o'chirishni xohlaysizmi?")) {
    // LocalStorage dan o'chirish
    S.results = S.results.filter(r => r.id !== id);

    // Supabase dan o'chirish
    if (window.deleteResultFromSupabase) {
      try {
        const result = await deleteResultFromSupabase(id);
        if (result.success) {
          console.log('✅ Natija Supabase dan o\'chirildi');
        }
      } catch (error) {
        console.error('❌ Supabase dan o\'chirishda xato:', error);
      }
    }

    syncResultsToFile();
    renderResults();
    toast("Natija o'chirildi", 'var(--red)');
  }
}

function renderQuestions() {
  let qs = [...S.questions];
  if (S.qFilterDir) qs = qs.filter(q => q.dir === S.qFilterDir);
  const qSearch = qSearchNorm(S.qSearch);
  if (qSearch) qs = qs.filter(q => qSearchNorm([q.q, ...Object.values(q.opts || {})].join(' ')).includes(qSearch));
  const dirs = [...new Set(S.questions.map(q => q.dir))];
  const perPage = 15, total = qs.length, pages = Math.ceil(total / perPage);
  const paged = qs.slice((S.qPage - 1) * perPage, S.qPage * perPage);
  const dupCount = findDuplicateQuestions().reduce((s, g) => s + g.length - 1, 0);
  $('adminContent').innerHTML = `
    ${dupCount > 0 ? `
    <div style="display:flex;align-items:center;gap:var(--sp-3);flex-wrap:wrap;padding:var(--sp-3) var(--sp-4);margin-bottom:13px;
                border:1px solid rgba(245,158,11,.35);background:rgba(245,158,11,.08);border-radius:var(--r-md);">
      <span style="color:var(--amber);">${icon('alert')}</span>
      <span style="font-size:13px;color:var(--text2);flex:1;min-width:200px;">
        Bazada <strong style="color:var(--amber);">${dupCount} ta</strong> takroriy savol bor —
        bir xil savol bir necha marta saqlangan.
      </span>
      <button class="btn btn-secondary btn-sm" onclick="showDuplicatesModal()">Ko'rib chiqish</button>
    </div>` : ''}
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:9px;margin-bottom:13px;">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <select class="filter-inp" onchange="S.qFilterDir=this.value;S.qPage=1;renderQuestions()">
          <option value="">— Barcha yo'nalishlar —</option>
          ${dirs.map(d => `<option value="${d}" ${S.qFilterDir === d ? 'selected' : ''}>${d}</option>`).join('')}
        </select>
        <span style="color:var(--text3);font-size:13px;">Jami: <strong style="color:var(--text);">${total}</strong></span>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-secondary btn-sm" onclick="showManageDirections()">${icon('folders')} Yo'nalishlar</button>
        <button class="btn btn-secondary btn-sm" onclick="showAddDirection()">+ Yo'nalish qo'shish</button>
        <button class="btn btn-primary btn-sm" onclick="showAddQ(null)">+ Savol qo'shish</button>
      </div>
    </div>
    <div class="q-search">
      ${icon('help', 16)}
      <input id="q-search" type="search" placeholder="Savolni qidirish — savol yoki javob matnidan bir qismini yozing..." value="${escHtml(S.qSearch || '')}"
        oninput="onQSearch(this)" autocomplete="off">
      ${S.qSearch ? `<span class="q-search-count">${total} ta topildi</span><button class="q-search-clear" onclick="S.qSearch='';S.qPage=1;renderQuestions();" title="Tozalash">${icon('x', 14)}</button>` : ''}
    </div>
    <div style="background:var(--surface);border:1px solid var(--border);border-radius:13px;overflow:hidden;margin-bottom:13px;">
      <div style="overflow-x:auto;">
        <table class="tbl"><thead><tr><th>#</th><th>Yo'nalish</th><th>Savol</th><th>To'g'ri</th><th>Amal</th></tr></thead>
        <tbody>${paged.map((q, i) => `<tr>
          <td style="color:var(--text3);">${(S.qPage - 1) * perPage + i + 1}</td>
          <td><span style="font-size:11px;background:rgba(30,111,192,.1);color:var(--blue-light);padding:2px 7px;border-radius:5px;white-space:nowrap;">${q.dir}</span></td>
          <td style="max-width:${qSearch ? 520 : 230}px;"><p style="font-size:12px;${qSearch ? 'white-space:normal;line-height:1.5;' : 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;'}">${qSearch ? qSearchMark(q.q, S.qSearch) + (qSearchNorm(q.q).includes(qSearch) ? '' : ' <span style="color:var(--text3);font-size:11px;white-space:nowrap;">· javob variantida topildi</span>') : q.q}</p></td>
          <td><span style="width:27px;height:27px;background:rgba(34,197,94,.1);border-radius:7px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;color:var(--green);">${q.ans}</span></td>
          <td><div style="display:flex;gap:4px;">
            <button class="btn btn-secondary btn-sm" onclick="showAddQ(${q.id})" style="padding:4px 8px;font-size:11px;">${icon('pencil')}</button>
            <button class="btn btn-sm" onclick="deleteQ(${q.id})" style="padding:4px 8px;font-size:11px;background:rgba(239,68,68,.1);color:var(--red);border:1px solid rgba(239,68,68,.2);">${icon('trash')}</button>
          </div></td>
        </tr>`).join('')}</tbody></table>
      </div>
    </div>
    ${total ? aPager(S.qPage, pages, total, perPage, 'questionsGoPage') : ''}`;
}

// Qidiruv: katta-kichik harf, turli tutuq belgilari (o' o‘ oʻ) va ortiqcha bo'shliqlar farq qilmaydi
const Q_APOS = /[\u2018\u2019\u02bb\u02bc`´]/g;
function qSearchNorm(v) {
  return String(v || '').toLowerCase().replace(Q_APOS, "'").replace(/\s+/g, ' ').trim();
}
function qSearchMark(text, query) {
  const src = String(text || ''), nq = qSearchNorm(query);
  if (!nq) return escHtml(src);
  // Asl matndagi har bir belgini normallashtirib, topilgan joyning asl matndagi o'rnini aniqlaymiz
  const map = [], chars = [];
  for (let i = 0; i < src.length; i++) {
    let c = src[i].toLowerCase().replace(Q_APOS, "'");
    if (/\s/.test(c)) { if (!chars.length || chars[chars.length - 1] === ' ') continue; c = ' '; }
    chars.push(c); map.push(i);
  }
  const at = chars.join('').indexOf(nq);
  if (at < 0) return escHtml(src);
  const start = map[at], end = map[at + nq.length - 1] + 1;
  return escHtml(src.slice(0, start)) + '<mark class="q-hit">' + escHtml(src.slice(start, end)) + '</mark>' + escHtml(src.slice(end));
}
let qSearchTimer;
function onQSearch(inp) {
  const val = inp.value, pos = inp.selectionStart;
  clearTimeout(qSearchTimer);
  qSearchTimer = setTimeout(() => {
    S.qSearch = val; S.qPage = 1;
    renderQuestions();
    const el = $('q-search');
    if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch (e) {} }
  }, 200);
}

function showAddQ(editId) {
  const q = editId ? S.questions.find(x => x.id === editId) : null;
  // Build the department list from SUBDIRS keys
  const deptKeys = Object.keys(SUBDIRS);
  // Also collect any custom dirs from questions that are not in SUBDIRS
  const existingDirs = [...new Set(S.questions.map(q => q.dir))];
  const customDirs = existingDirs.filter(d => !deptKeys.includes(d) && !Object.values(SUBDIRS).flat().includes(d));

  // Determine current selection for edit mode
  const curDir = q ? q.dir : '';
  // Check if curDir is a sub-direction or a dept-level dir
  let curDept = '', curSubdir = '';
  for (const [dept, subs] of Object.entries(SUBDIRS)) {
    if (dept === curDir) { curDept = dept; curSubdir = ''; break; }
    if (subs.includes(curDir)) { curDept = dept; curSubdir = curDir; break; }
  }
  if (!curDept && customDirs.includes(curDir)) curDept = '__custom__';

  const el = document.createElement('div'); el.className = 'modal-overlay';
  const ans = q?.ans || 'A', dif = q?.dif || 'medium';
  el.innerHTML = `<div class="modal qmodal">
    <div class="qm-head">
      <h3 style="font-family:'Syne',sans-serif;font-weight:700;">${q ? 'Tahrirlash' : 'Yangi savol'}</h3>
      <button onclick="this.closest('.modal-overlay').remove()" style="background:none;border:none;color:var(--text3);font-size:20px;cursor:pointer;">${icon('x',18)}</button>
    </div>
    <div class="qm-grid">
      <div class="qm-col">
        <div>
          <label class="lbl">Xo'jalik (Bo'lim) *</label>
          <select class="inp" id="qd-dept" onchange="adminUpdateSubdirList(this.value,'${curSubdir}')">
            <option value="">— Xo'jalikni tanlang —</option>
            ${deptKeys.map(d => `<option value="${escHtml(d)}" ${curDept === d ? 'selected' : ''}>${escHtml(d)}</option>`).join('')}
            ${customDirs.map(d => `<option value="__custom__:${escHtml(d)}" ${curDept === '__custom__' && curDir === d ? 'selected' : ''}>${escHtml(d)}</option>`).join('')}
            <option value="__new__">+ Yangi xo'jalik/yo'nalish</option>
          </select>
        </div>
        <div id="qd-subdir-wrap" style="display:${curDept && SUBDIRS[curDept] && SUBDIRS[curDept].length > 0 ? 'block' : 'none'}">
          <label class="lbl">Yo'nalish (Mutaxassislik) *</label>
          <select class="inp" id="qd-subdir">
            <option value="">— Yo'nalishni tanlang —</option>
            ${curDept && SUBDIRS[curDept] ? SUBDIRS[curDept].map(s => `<option value="${escHtml(s)}" ${curSubdir === s ? 'selected' : ''}>${escHtml(s)}</option>`).join('') : ''}
          </select>
        </div>
        <div id="ndw" style="display:${curDept === '' ? 'none' : (deptKeys.includes(curDept) ? 'none' : 'block')}">
          <label class="lbl">Yangi yo'nalish nomi *</label>
          <input class="inp" id="qd-newdir" placeholder="Yangi yo'nalish nomi..." value="${curDept === '__custom__' ? escHtml(curDir) : ''}"/>
        </div>
        <div><label class="lbl">Savol matni *</label><textarea class="inp qm-qtext" id="qd-q" rows="4">${escHtml(q?.q)}</textarea></div>
        <div>
          <label class="lbl">Rasm (ixtiyoriy)</label>
          <input type="file" id="qd-image" accept="image/*" onchange="handleImageUpload(event)" hidden>
          <div class="qm-img-box" id="qd-img-box">
            <img id="qd-img-preview" src="${q?.image || ''}" alt="" style="display:${q?.image ? 'block' : 'none'};">
            <label for="qd-image" class="qm-img-empty" id="qd-img-empty" style="display:${q?.image ? 'none' : 'flex'};">${icon('camera', 22)}<span>Rasm tanlash</span></label>
          </div>
          <div class="qm-img-actions" id="qd-img-actions" style="display:${q?.image ? 'flex' : 'none'};">
            <label for="qd-image" class="btn btn-secondary btn-sm">${icon('refresh', 15)} Almashtirish</label>
            <button type="button" class="btn btn-secondary btn-sm" onclick="removeImage()" id="qd-img-remove" style="color:var(--red);">${icon('trash', 15)} O'chirish</button>
          </div>
        </div>
      </div>
      <div class="qm-col">
        <div>
          <label class="lbl">Javob variantlari * <span style="color:var(--text3);font-weight:400;">— to'g'ri javobning harfini bosing</span></label>
          <input type="hidden" id="qd-ans" value="${ans}">
          <div class="qv-list">
            ${['A', 'B', 'C', 'D'].map(k => `<div class="qv-card ${ans === k ? 'correct' : ''}" data-k="${k}">
              <button type="button" class="qv-letter" onclick="setCorrectVariant('${k}')" title="${k} — to'g'ri javob">${k}</button>
              <textarea class="inp qv-text" id="qd-${k}" rows="2" placeholder="${k} variant matni">${escHtml(q?.opts?.[k])}</textarea>
              <span class="qv-badge">${icon('check', 13)} To'g'ri</span>
            </div>`).join('')}
          </div>
        </div>
        <div>
          <label class="lbl">Qiyinlik</label>
          <input type="hidden" id="qd-dif" value="${dif}">
          <div class="qm-seg">
            ${[['easy', 'Oson'], ['medium', "O'rta"], ['hard', 'Qiyin']].map(([v, l]) => `<button type="button" data-v="${v}" class="${dif === v ? 'active' : ''}" onclick="setQDifficulty('${v}')">${l}</button>`).join('')}
          </div>
        </div>
      </div>
    </div>
    <div class="qm-foot">
      <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Bekor qilish</button>
      <button class="btn btn-primary" onclick="saveQ(${editId || 'null'})">${icon('download')} ${q ? 'Saqlash' : "Qo'shish"}</button>
    </div>
  </div>`;
  el.onclick = e => { if (e.target === el) el.remove(); };
  document.body.appendChild(el);
  // Trigger subdir list if dept already selected
  if (curDept && SUBDIRS[curDept]) adminUpdateSubdirList(curDept, curSubdir);
}

// Savol oynasi: to'g'ri javob variant harfini bosib belgilanadi
function setCorrectVariant(k) {
  $('qd-ans').value = k;
  document.querySelectorAll('.qv-card').forEach(c => c.classList.toggle('correct', c.dataset.k === k));
}

function setQDifficulty(v) {
  $('qd-dif').value = v;
  document.querySelectorAll('.qm-seg button').forEach(b => b.classList.toggle('active', b.dataset.v === v));
}

function adminUpdateSubdirList(dept, preselect) {
  const subWrap = document.getElementById('qd-subdir-wrap');
  const subSel = document.getElementById('qd-subdir');
  const ndw = document.getElementById('ndw');
  if (!subWrap || !subSel) return;
  if (dept === '__new__') {
    subWrap.style.display = 'none';
    if (ndw) ndw.style.display = 'block';
    return;
  }
  if (ndw) ndw.style.display = dept.startsWith('__custom__') ? 'block' : 'none';
  const subs = SUBDIRS[dept] || [];
  if (subs.length > 0) {
    subWrap.style.display = 'block';
    subSel.innerHTML = '<option value="">— Yo\'nalishni tanlang —</option>' +
      subs.map(s => `<option value="${s}" ${preselect === s ? 'selected' : ''}>${s}</option>`).join('');
  } else {
    subWrap.style.display = 'none';
    subSel.innerHTML = '';
  }
}
async function saveQ(editId) {
  const deptVal = $('qd-dept') ? $('qd-dept').value : '';
  const subVal = $('qd-subdir') ? $('qd-subdir').value : '';
  let dir = '';
  if (deptVal === '__new__') {
    dir = ($('qd-newdir') || {}).value?.trim() || '';
  } else if (deptVal.startsWith('__custom__:')) {
    dir = ($('qd-newdir') || {}).value?.trim() || deptVal.replace('__custom__:', '');
  } else if (subVal) {
    dir = subVal; // Use sub-direction as the question category
  } else {
    dir = deptVal; // Use dept if no sub-dir
  }
  const q = $('qd-q').value.trim(), A = $('qd-A').value.trim(), B = $('qd-B').value.trim(), C = $('qd-C').value.trim(), D = $('qd-D').value.trim(), ans = $('qd-ans').value, dif = $('qd-dif').value;
  if (!dir || !q || !A || !B || !C || !D) { toast('Barcha maydonlarni to\'ldiring!', 'var(--red)'); return; }

  const b64 = $('qd-image')?.dataset.b64;
  const existingImage = editId ? S.questions.find(x => x.id === editId)?.image : null;
  let image = existingImage;
  if (b64 === 'removed') image = null;
  else if (b64) image = b64;

  const questionData = { id: editId || Date.now(), dir, q, opts: { A, B, C, D }, ans, dif: dif || 'medium' };
  questionData.image = image;

  // LocalStorage ga saqlash
  if (editId) {
    const idx = S.questions.findIndex(x => x.id === editId);
    if (idx >= 0) S.questions[idx] = questionData;
  } else {
    S.questions.push(questionData);
  }

  // Supabase ga saqlash
  if (window.addQuestionToSupabase || window.updateQuestionInSupabase) {
    try {
      if (editId) {
        const result = await updateQuestionInSupabase(editId, questionData);
        if (result.success) {
          console.log('✅ Savol Supabase da yangilandi');
        }
      } else {
        const result = await addQuestionToSupabase(questionData);
        if (result.success) {
          console.log('✅ Savol Supabase ga qo\'shildi');
        }
      }
    } catch (error) {
      console.error('❌ Supabase ga saqlashda xato:', error);
    }
  }

  syncQuestionsToFile();
  document.querySelector('.modal-overlay')?.remove();
  toast(editId ? 'Yangilandi' : "Qo'shildi", 'var(--green)'); renderQuestions();
}
// ===== TAKRORIY SAVOLLARNI TOPISH =====
// Bir xil yo'nalishda bir xil matnli savollarni guruhlaydi.
// Matn solishtirishdan oldin ortiqcha bo'shliqlar va harf registri tenglashtiriladi.
function findDuplicateQuestions() {
  const groups = {};
  S.questions.forEach(q => {
    const key = q.dir + '||' + (q.q || '').replace(/\s+/g, ' ').trim().toLowerCase();
    (groups[key] = groups[key] || []).push(q);
  });
  return Object.values(groups)
    .filter(g => g.length > 1)
    // Guruh ichida eng kichik id (eng avval qo'shilgani) birinchi turadi —
    // saqlanadigan nusxa aynan shu bo'ladi.
    .map(g => g.slice().sort((a, b) => Number(a.id) - Number(b.id)))
    .sort((a, b) => b.length - a.length || a[0].dir.localeCompare(b[0].dir));
}

function showDuplicatesModal() {
  const dups = findDuplicateQuestions();
  const extra = dups.reduce((s, g) => s + g.length - 1, 0);

  const body = dups.length === 0
    ? `<div style="text-align:center;padding:40px;color:var(--text3);">
         <div style="color:var(--green);margin-bottom:12px;">${icon('checkCircle', 44)}</div>
         Takroriy savol topilmadi.
       </div>`
    : dups.map(g => `
      <div style="border:1px solid var(--border);border-radius:var(--r-md);padding:var(--sp-4);margin-bottom:var(--sp-3);background:var(--surface2);">
        <div style="font-size:11px;color:var(--blue-light);margin-bottom:6px;">${g[0].dir}</div>
        <p style="font-size:13px;line-height:1.5;margin-bottom:var(--sp-3);">${g[0].q}</p>
        <div style="display:flex;flex-direction:column;gap:6px;">
          ${g.map((q, i) => `
            <div style="display:flex;align-items:center;gap:var(--sp-3);padding:7px 10px;border-radius:var(--r-sm);background:var(--surface);">
              <span class="badge" style="background:${i === 0 ? 'rgba(34,197,94,.15)' : 'rgba(239,68,68,.12)'};color:${i === 0 ? 'var(--green)' : 'var(--red)'};">
                ${i === 0 ? 'saqlanadi' : 'ortiqcha'}
              </span>
              <span style="font-size:12px;color:var(--text3);">id: ${q.id}</span>
              <span style="font-size:12px;color:var(--text3);">javob: <strong style="color:var(--text2);">${q.ans}</strong></span>
              <span style="flex:1;"></span>
              ${i === 0 ? '' : `<button class="btn btn-sm" onclick="deleteDuplicate(${q.id}, this)"
                style="background:rgba(239,68,68,.12);color:var(--red);border:1px solid rgba(239,68,68,.25);">
                ${icon('trash')} O'chirish</button>`}
            </div>`).join('')}
        </div>
      </div>`).join('');

  const el = document.createElement('div');
  el.className = 'modal-overlay';
  el.innerHTML = `
    <div class="modal" style="max-width:780px;width:94%;max-height:88vh;display:flex;flex-direction:column;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--sp-4);">
        <div>
          <h3 style="font-family:'Syne',sans-serif;font-weight:700;font-size:18px;">Takroriy savollar</h3>
          <p id="dupCount" style="color:var(--text3);font-size:12px;margin-top:3px;">
            ${dups.length} ta guruh · ${extra} ta ortiqcha nusxa
          </p>
        </div>
        <button onclick="this.closest('.modal-overlay').remove()"
          style="background:none;border:none;color:var(--text3);cursor:pointer;">${icon('x', 20)}</button>
      </div>
      <div id="dupList" style="overflow-y:auto;flex:1;padding-right:4px;">${body}</div>
      ${extra > 0 ? `<div id="dupBulk" style="margin-top:var(--sp-4);padding-top:var(--sp-4);border-top:1px solid var(--border);">
        <button class="btn btn-sm" onclick="deleteAllDuplicates()"
          style="width:100%;background:rgba(239,68,68,.12);color:var(--red);border:1px solid rgba(239,68,68,.25);">
          ${icon('trash')} Barcha ortiqcha nusxalarni o'chirish (<span id="dupBulkCount">${extra}</span> ta)</button>
        <p style="color:var(--text3);font-size:11px;text-align:center;margin-top:8px;">
          Har bir guruhdan eng eskisi saqlanadi</p>
      </div>` : ''}
    </div>`;
  el.onclick = e => { if (e.target === el) el.remove(); };
  document.body.appendChild(el);
}

// Modaldan bitta nusxani o'chiradi (tasdiq so'ramaydi — foydalanuvchi allaqachon ko'rib turibdi)
async function deleteDuplicate(id, btn) {
  if (btn) { btn.disabled = true; btn.textContent = '...'; }
  S.questions = S.questions.filter(q => q.id !== id);
  if (window.deleteQuestionFromSupabase) {
    try { await deleteQuestionFromSupabase(id); } catch (e) { console.error(e); }
  }
  const row = btn && btn.parentElement;
  if (row) row.remove();
  toast("O'chirildi", 'var(--red)');

  // Ostidagi ro'yxat va ogohlantirish paneli ham yangilansin
  renderQuestions();
  refreshDuplicatesHeader();
}

// Modal sarlavhasidagi sanoqni qayta hisoblaydi
function refreshDuplicatesHeader() {
  const dups = findDuplicateQuestions();
  const extra = dups.reduce((s, g) => s + g.length - 1, 0);
  const cnt = document.getElementById('dupCount');
  if (cnt) cnt.textContent = `${dups.length} ta guruh · ${extra} ta ortiqcha nusxa`;
  const bulkCount = document.getElementById('dupBulkCount');
  if (bulkCount) bulkCount.textContent = extra;
  const bulk = document.getElementById('dupBulk');
  if (bulk && extra === 0) bulk.remove();
}

async function deleteAllDuplicates() {
  const dups = findDuplicateQuestions();
  const ids = dups.flatMap(g => g.slice(1).map(q => q.id));
  if (!ids.length) return;
  if (!await aConfirm(`${ids.length} ta ortiqcha nusxa o'chiriladi.\nHar bir guruhdan eng eskisi saqlanadi.\n\nDavom etamizmi?`)) return;

  toast(`${ids.length} ta savol o'chirilmoqda...`, 'var(--blue)');
  S.questions = S.questions.filter(q => !ids.includes(q.id));
  for (const id of ids) {
    if (window.deleteQuestionFromSupabase) {
      try { await deleteQuestionFromSupabase(id); } catch (e) { console.error(e); }
    }
  }
  toast(`${ids.length} ta ortiqcha nusxa o'chirildi`, 'var(--green)');
  document.querySelector('.modal-overlay')?.remove();
  renderQuestions();
}

async function deleteQ(id) {
  if (await aConfirm('Savolni o\'chirish?')) {
    // LocalStorage dan o'chirish
    S.questions = S.questions.filter(q => q.id !== id);

    // Supabase dan o'chirish
    if (window.deleteQuestionFromSupabase) {
      try {
        const result = await deleteQuestionFromSupabase(id);
        if (result.success) {
          console.log('✅ Savol Supabase dan o\'chirildi');
        }
      } catch (error) {
        console.error('❌ Supabase dan o\'chirishda xato:', error);
      }
    }

    syncQuestionsToFile();
    toast("O'chirildi", 'var(--red)'); renderQuestions();
  }
}
// Natijalarni results.js fayliga saqlaydigan funksiya (DEPRECATED - Supabase ishlatiladi)
function syncResultsToFile() {
  // Bu funksiya endi ishlatilmaydi, chunki Supabase ishlatilmoqda
  console.log('ℹ️ syncResultsToFile: Supabase ishlatilmoqda, backend API kerak emas');
}
// Savollarni questions.js fayliga saqlaydigan funksiya (DEPRECATED - Supabase ishlatiladi)
function syncQuestionsToFile() {
  // Bu funksiya endi ishlatilmaydi, chunki Supabase ishlatilmoqda
  console.log('ℹ️ syncQuestionsToFile: Supabase ishlatilmoqda, backend API kerak emas');
}
// ===== EXCEL (.xlsx) EKSPORT =====
// Tashqi kutubxonasiz haqiqiy .xlsx: ustunlar to'g'ri ajraladi, JSHSHIR matn sifatida (5.15E+13 bo'lib qolmaydi),
// foiz raqam sifatida, sarlavha qalin va muzlatilgan, filtr qo'yilgan.
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; }
  return t;
})();
function crc32(bytes) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}
function zipStore(files) { // files: [{name, data:string}] -> Uint8Array (siqilmagan ZIP)
  const enc = new TextEncoder(), parts = [], central = [];
  let offset = 0;
  const u16 = v => [v & 255, (v >>> 8) & 255], u32 = v => [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255];
  for (const f of files) {
    const name = enc.encode(f.name), data = enc.encode(f.data), crc = crc32(data);
    const common = [...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(crc), ...u32(data.length), ...u32(data.length), ...u16(name.length), ...u16(0)];
    const local = new Uint8Array([...u32(0x04034b50), ...common]);
    parts.push(local, name, data);
    central.push(new Uint8Array([...u32(0x02014b50), ...u16(20), ...common, ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(offset)]), name);
    offset += local.length + name.length + data.length;
  }
  const cdSize = central.reduce((s, p) => s + p.length, 0);
  const end = new Uint8Array([...u32(0x06054b50), ...u16(0), ...u16(0), ...u16(files.length), ...u16(files.length), ...u32(cdSize), ...u32(offset), ...u16(0)]);
  const all = [...parts, ...central, end], out = new Uint8Array(all.reduce((s, p) => s + p.length, 0));
  let pos = 0; for (const p of all) { out.set(p, pos); pos += p.length; }
  return out;
}
function xlsxEsc(v) {
  return String(v).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function xlsxCol(i) { let s = ''; i++; while (i) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = (i - m - 1) / 26; } return s; }
// rows: massiv; katak = qiymat yoki {v, s}. Raqam -> raqamli katak, qolgani matn. s — uslub raqami (styles.xml).
function buildXlsx(rows, widths, sheetName) {
  const sheetRows = rows.map((row, ri) => `<row r="${ri + 1}">` + row.map((cell, ci) => {
    const c = cell && typeof cell === 'object' ? cell : { v: cell };
    const ref = xlsxCol(ci) + (ri + 1), st = ri === 0 ? 1 : (c.s || 0);
    if (c.v === null || c.v === undefined || c.v === '') return `<c r="${ref}" s="${st}"/>`;
    if (typeof c.v === 'number' && isFinite(c.v)) return `<c r="${ref}" s="${st}"><v>${c.v}</v></c>`;
    return `<c r="${ref}" s="${st}" t="inlineStr"><is><t xml:space="preserve">${xlsxEsc(c.v)}</t></is></c>`;
  }).join('') + '</row>').join('');
  const lastCol = xlsxCol(rows[0].length - 1);
  const sheet = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>
<sheetFormatPr defaultRowHeight="15"/>
<cols>${widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('')}</cols>
<sheetData>${sheetRows}</sheetData>
<autoFilter ref="A1:${lastCol}${rows.length}"/>
</worksheet>`;
  const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
<fonts count="4"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FF15803D"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFDC2626"/><name val="Calibri"/></font></fonts>
<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF1E3A5F"/><bgColor indexed="64"/></patternFill></fill></fills>
<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFD1D5DB"/></left><right style="thin"><color rgb="FFD1D5DB"/></right><top style="thin"><color rgb="FFD1D5DB"/></top><bottom style="thin"><color rgb="FFD1D5DB"/></bottom><diagonal/></border></borders>
<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="5">
<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1"/>
<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
<xf numFmtId="9" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/>
<xf numFmtId="0" fontId="2" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1"/>
<xf numFmtId="0" fontId="3" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1"/>
</cellXfs>
<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`;
  const name = xlsxEsc(sheetName).slice(0, 31);
  return zipStore([
    { name: '[Content_Types].xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>` },
    { name: '_rels/.rels', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>` },
    { name: 'xl/workbook.xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${name}" sheetId="1" r:id="rId1"/></sheets><definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">'${name}'!$A$1:$${lastCol}$${rows.length}</definedName></definedNames></workbook>` },
    { name: 'xl/_rels/workbook.xml.rels', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>` },
    { name: 'xl/worksheets/sheet1.xml', data: sheet },
    { name: 'xl/styles.xml', data: styles }
  ]);
}
function exportCSV() {
  if (!S.results.length) { toast('Natijalar yo\'q!', 'var(--amber)'); return; }
  const levelText = { green: 'Toza', amber: 'Ogohlantirish', red: 'Shubhali' };
  const NA = "ma'lum emas";
  const head = ['#', 'F.I.Sh', 'Xodim ID', 'Imtihon №', 'Urinish', 'JSHSHIR', 'Lavozim', "Yo'nalish", "To'g'ri", "Noto'g'ri", 'Jami', 'Foiz', 'Natija', 'Chiqishlar', 'Qisqa (<2s)', 'Tashqarida jami', 'Eng uzun chiqish', "To'liq ekrandan chiqish", 'Taqiqlangan urinish', 'Shubhali holat', 'Ikkinchi monitor', 'Qoidabuzarlik darajasi', 'Davomiylik', 'Sana'];
  const num = v => { const n = Number(v); return v === '' || v === null || v === undefined || isNaN(n) ? (v ?? '') : n; };
  const rows = [head, ...S.results.map((r, i) => {
    const vs = violationSummary(r);
    const L = vs.legacy;
    const dur = Number(r.duration) || 0;
    const at = attemptOf(r);
    return [i + 1, String(r.name || '').replace(/\s+/g, ' ').trim(), empDisplayId(r.jshir), examNo(r) || '', at.of > 1 ? `${at.n} / ${at.of}` : '1', String(r.jshir || ''), String(r.pos || '').replace(/\s+/g, ' ').trim(), r.dir || '',
      num(r.correct), num(r.wrong), num(r.total), { v: (Number(r.pct) || 0) / 100, s: 2 },
      { v: r.passed ? "O'tdi" : 'Yiqildi', s: r.passed ? 3 : 4 },
      vs.away, L ? NA : vs.short, L ? NA : fmtSec(vs.awaySec), L ? NA : fmtSec(vs.longest), L ? NA : vs.fs, L ? NA : vs.blocked, L ? NA : (vs.suspicious || 0),
      vs.ext ? 'Ha' : vs.ext === false ? "Yo'q" : NA,
      { v: levelText[vs.level], s: vs.level === 'red' ? 4 : 0 },
      Math.floor(dur / 60) + 'm ' + (dur % 60) + 's', r.date || ''];
  })];
  const widths = [5, 34, 11, 11, 9, 17, 40, 40, 8, 10, 7, 8, 10, 11, 11, 15, 16, 16, 14, 13, 13, 18, 12, 19];
  const bytes = buildXlsx(rows, widths, 'Natijalar');
  const blob = new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = `railexam_${new Date().toISOString().slice(0, 10)}.xlsx`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast('Excel fayli yuklandi!', 'var(--green)');
}

// Yangi yo'nalish qo'shish funksiyalari
function showManageDirections() {
  const custom = JSON.parse(localStorage.getItem('railexam_custom_dirs') || '{}');
  const rows = [];

  // Hardcoded SUBDIRS ni olish (script.js da aniqlangan, o'chirish mumkin emas)
  const hardcodedKeys = new Set(Object.keys(SUBDIRS).filter(k => !custom[k]));

  // Barcha yo'nalishlarni ko'rsatish: avval hardcoded, keyin custom
  Object.keys(SUBDIRS).forEach(dept => {
    const isCustom = !!custom[dept];
    const subs = SUBDIRS[dept] || [];
    if (subs.length === 0) {
      rows.push({ dept, sub: null, isCustom });
    } else {
      subs.forEach(sub => rows.push({ dept, sub, isCustom: isCustom || (custom[dept] && custom[dept].includes(sub)) }));
    }
  });

  const el = document.createElement('div'); el.className = 'modal-overlay';
  el.innerHTML = `<div class="modal" style="max-width:680px;width:95%;max-height:85vh;overflow-y:auto;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
      <h3 style="font-family:'Syne',sans-serif;font-weight:700;">${icon('folders')} Yo'nalishlarni boshqarish</h3>
      <button onclick="this.closest('.modal-overlay').remove()" style="background:none;border:none;color:var(--text3);font-size:20px;cursor:pointer;">${icon('x',18)}</button>
    </div>
    <p style="font-size:12px;color:var(--text3);margin-bottom:12px;">${icon('lock')} Tizim yo'nalishlari o'chirib bo'lmaydi. Faqat admin qo'shgan yo'nalishlar o'chirilishi mumkin.</p>
    <div style="display:flex;flex-direction:column;gap:6px;">
      ${rows.map((r, i) => `
        <div style="display:flex;align-items:center;justify-content:space-between;padding:9px 13px;background:var(--surface2);border:1px solid var(--border);border-radius:10px;gap:10px;">
          <div style="flex:1;min-width:0;">
            <div style="font-size:13px;font-weight:600;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${r.dept}</div>
            ${r.sub ? `<div style="font-size:11px;color:var(--text3);">↳ ${r.sub}</div>` : ''}
          </div>
          <div style="display:flex;align-items:center;gap:7px;flex-shrink:0;">
            ${r.isCustom
              ? `<button onclick="deleteDirection('${r.dept.replace(/'/g,"\\'")}', ${r.sub ? `'${r.sub.replace(/'/g,"\\'")}' ` : 'null'}, this)" class="btn btn-red btn-sm" style="padding:4px 10px;font-size:11px;">${icon('trash')} O'chirish</button>`
              : `<span style="font-size:10px;color:var(--text3);padding:4px 10px;border:1px solid var(--border);border-radius:7px;">Tizim</span>`}
          </div>
        </div>`).join('')}
    </div>
    <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border);">
      <button class="btn btn-secondary btn-sm" onclick="this.closest('.modal-overlay').remove();showAddDirection()">+ Yangi yo'nalish qo'shish</button>
    </div>
  </div>`;
  el.onclick = e => { if (e.target === el) el.remove(); };
  document.body.appendChild(el);
}

async function deleteDirection(dept, sub, btn) {
  if (!await aConfirm(`"${dept}${sub ? ' → ' + sub : ''}" yo'nalishini o'chirasizmi?\nBu yo'nalish uchun qo'shilgan savollar o'chib ketmaydi.`)) return;

  btn.disabled = true; btn.textContent = '...';

  // SUBDIRS dan o'chirish
  if (sub) {
    if (SUBDIRS[dept]) SUBDIRS[dept] = SUBDIRS[dept].filter(s => s !== sub);
    if (SUBDIRS[dept] && SUBDIRS[dept].length === 0) delete SUBDIRS[dept];
  } else {
    delete SUBDIRS[dept];
  }

  // LocalStorage dan o'chirish
  const custom = JSON.parse(localStorage.getItem('railexam_custom_dirs') || '{}');
  if (sub && custom[dept]) {
    custom[dept] = custom[dept].filter(s => s !== sub);
    if (custom[dept].length === 0) delete custom[dept];
  } else {
    delete custom[dept];
  }
  localStorage.setItem('railexam_custom_dirs', JSON.stringify(custom));

  // Supabase dan o'chirish
  if (window.deleteCustomDirectionFromSupabase) {
    await deleteCustomDirectionFromSupabase(dept, sub || null);
  }

  toast(`"${dept}${sub ? ' → ' + sub : ''}" o'chirildi`, 'var(--green)');
  document.querySelector('.modal-overlay')?.remove();
  renderQuestions();
}

function showAddDirection() {
  const el = document.createElement('div'); el.className = 'modal-overlay';
  el.innerHTML = `<div class="modal" style="max-width:400px;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
      <h3 style="font-family:'Syne',sans-serif;font-weight:700;">Yangi yo'nalish qo'shish</h3>
      <button onclick="this.closest('.modal-overlay').remove()" style="background:none;border:none;color:var(--text3);font-size:20px;cursor:pointer;">${icon('x',18)}</button>
    </div>
    <div style="display:flex;flex-direction:column;gap:11px;">
      <div>
        <label class="lbl">Asosiy yo'nalish (Xo'jalik nomi) *</label>
        <input class="inp" id="nd-dept" placeholder="Masalan: Maxsus yo'nalish"/>
      </div>
      <div>
        <label class="lbl">Mutaxassislik (ixtiyoriy, agar kerak bo'lsa)</label>
        <input class="inp" id="nd-sub" placeholder="Masalan: Texnik xodim"/>
      </div>
      <button class="btn btn-primary" style="margin-top:10px;" onclick="saveDirection()">Saqlash</button>
    </div>
  </div>`;
  el.onclick = e => { if (e.target === el) el.remove(); };
  document.body.appendChild(el);
}

function saveDirection() {
  const dept = $('nd-dept').value.trim();
  const sub = $('nd-sub').value.trim();
  if (!dept) { toast("Asosiy yo'nalish nomini kiriting!", "var(--red)"); return; }

  if (!SUBDIRS[dept]) {
    SUBDIRS[dept] = [];
  }
  if (sub && !SUBDIRS[dept].includes(sub)) {
    SUBDIRS[dept].push(sub);
  }

  // LocalStorage ga saqlash
  const custom = JSON.parse(localStorage.getItem('railexam_custom_dirs') || '{}');
  if (!custom[dept]) custom[dept] = [];
  if (sub && !custom[dept].includes(sub)) custom[dept].push(sub);
  localStorage.setItem('railexam_custom_dirs', JSON.stringify(custom));

  // Supabase ga ham saqlash — boshqa kompyuterlarda ham ko'rinishi uchun
  if (window.saveCustomDirectionToSupabase) {
    saveCustomDirectionToSupabase(dept, sub || null);
  }

  document.querySelector('.modal-overlay')?.remove();
  toast("Yo'nalish muvaffaqiyatli qo'shildi!", "var(--green)");

  // Joriy admin bo'limni yangilash
  if (S.adminSection === 'questions') {
    renderQuestions();
  } else if (S.adminSection === 'phase2') {
    S.phase2AdminDept = dept;
    S.phase2AdminDir = sub || (SUBDIRS[dept] && SUBDIRS[dept].length > 0 ? SUBDIRS[dept][0] : '');
    renderAdminPhase2();
  }
}

function handleImageUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (evt) {
    const img = new Image();
    img.onload = function () {
      const canvas = document.createElement('canvas');
      const MAX_WIDTH = 600;
      let width = img.width;
      let height = img.height;
      if (width > MAX_WIDTH) {
        height *= MAX_WIDTH / width;
        width = MAX_WIDTH;
      }
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
      const input = document.getElementById('qd-image');
      if (input) input.dataset.b64 = dataUrl;
      const preview = document.getElementById('qd-img-preview');
      if (preview) { preview.src = dataUrl; preview.style.display = 'block'; }
      setQImageState(true);
    };
    img.src = evt.target.result;
  };
  reader.readAsDataURL(file);
}

function removeImage() {
  const input = document.getElementById('qd-image');
  if (input) { input.value = ''; input.dataset.b64 = 'removed'; }
  const preview = document.getElementById('qd-img-preview');
  if (preview) { preview.src = ''; preview.style.display = 'none'; }
  setQImageState(false);
}

function setQImageState(hasImage) {
  const empty = document.getElementById('qd-img-empty'), actions = document.getElementById('qd-img-actions');
  if (empty) empty.style.display = hasImage ? 'none' : 'flex';
  if (actions) actions.style.display = hasImage ? 'flex' : 'none';
}

// ===== 2-BOSQICH (PHASE 2) ADMIN =====
function renderAdminPhase2() {
  const depts = Object.keys(SUBDIRS).filter(isPhase2Dept);
  if ((!S.phase2AdminDept || !depts.includes(S.phase2AdminDept)) && depts.length > 0) { S.phase2AdminDept = depts[0]; S.phase2AdminDir = ''; }
  const dirs = S.phase2AdminDept && SUBDIRS[S.phase2AdminDept] ? SUBDIRS[S.phase2AdminDept] : [];
  if (S.phase2AdminDept && !S.phase2AdminDir && dirs.length > 0) S.phase2AdminDir = dirs[0];
  if (S.phase2AdminDir && !dirs.includes(S.phase2AdminDir) && dirs.length > 0) S.phase2AdminDir = dirs[0];

  const qList = (S.phase2Questions || []).filter(q => q.dept === S.phase2AdminDept && q.dir === S.phase2AdminDir);

  let envs = {};
  for (let i = 1; i <= 20; i++) envs[i] = [];
  qList.forEach(q => {
    if (envs[q.env]) envs[q.env].push(q);
  });

  let envHtml = '';
  if (S.phase2AdminDept && S.phase2AdminDir) {
    for (let i = 1; i <= 20; i++) {
      const qCount = envs[i].length;
      let items = envs[i].map((q, idx) => `
        <div style="display:flex;justify-content:space-between;padding:8px;border-bottom:1px solid var(--border);font-size:12px;">
          <div><strong>${idx + 1}.</strong> ${q.text}</div>
          <button onclick="deletePhase2Question('${q.id}')" style="background:none;border:none;color:var(--red);cursor:pointer;font-size:14px;">${icon('trash')}</button>
        </div>
      `).join('');
      if (qCount === 0) items = `<div style="padding:8px;font-size:12px;color:var(--text3);">Savollar yo'q</div>`;

      envHtml += `
        <div class="card" style="margin-bottom:15px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <h3 style="font-size:16px;font-weight:700;">Kanvert ${i} <span class="badge" style="background:rgba(96,165,250,.15);color:#60a5fa;border:1px solid rgba(96,165,250,.3);">${icon('ticket')} Bilet №${i}</span> <span class="badge" style="background:var(--surface2);color:var(--text2);">${qCount}/7</span></h3>
            ${qCount < 7 ? `<button class="btn btn-primary" style="padding:4px 10px;font-size:11px;" onclick="openPhase2Modal(${i})">+ Qo'shish</button>` : `<span style="font-size:11px;color:var(--green);font-weight:700;">To'ldi</span>`}
          </div>
          <div style="background:var(--surface2);border-radius:8px;">${items}</div>
        </div>
      `;
    }
  } else {
    envHtml = `<div style="padding:20px;text-align:center;color:var(--text3);grid-column:1/-1;">Iltimos, avval xo'jalik va yo'nalishni tanlang</div>`;
  }

  $('adminContent').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:15px;margin-bottom:10px;">
      <h2 style="font-family:'Syne',sans-serif;font-size:20px;font-weight:800;">${icon('ticket')} 2-Etap Savollari (Kanvertlar)</h2>
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
        <select class="filter-inp" onchange="S.phase2AdminDept=this.value; S.phase2AdminDir=''; renderAdminPhase2()">
          <option value="">— Xo'jalikni tanlang —</option>
          ${depts.map(d => `<option value="${d}" ${S.phase2AdminDept === d ? 'selected' : ''}>${translateDirection(d)}</option>`).join('')}
        </select>
        <select class="filter-inp" onchange="S.phase2AdminDir=this.value; renderAdminPhase2()">
          <option value="">— Yo'nalishni tanlang —</option>
          ${dirs.map(d => `<option value="${d}" ${S.phase2AdminDir === d ? 'selected' : ''}>${translateDirection(d)}</option>`).join('')}
        </select>
        <button class="btn btn-secondary btn-sm" onclick="showAddDirection()">+ Yangi qo'shish</button>
      </div>
    </div>
    <div style="font-size:12px;color:var(--text3);margin-bottom:20px;">Kanvertga kirish uchun "Qo'shish" ni bosing. (Maksimal 7 ta/kanvert)</div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(min(300px, 100%), 1fr));gap:15px;">
      ${envHtml}
    </div>
  `;
}

function openPhase2Modal(envIndex) {
  const el = document.createElement('div');
  el.className = 'modal-overlay';
  el.innerHTML = `
  <div class="modal">
    <h3 style="font-family:'Syne',sans-serif;font-size:18px;font-weight:700;margin-bottom:15px;">Kanvert ${envIndex} ga savol qo'shish</h3>
    <div style="margin-bottom:15px;">
      <label class="lbl">Savol matni (Ochiq savol)</label>
      <textarea id="p2q-text" class="inp" style="width:100%;height:100px;resize:vertical;" placeholder="Savolni kiriting..."></textarea>
    </div>
    <div style="display:flex;gap:10px;">
      <button class="btn btn-secondary" style="flex:1;" onclick="this.closest('.modal-overlay').remove()">Bekor qilish</button>
      <button class="btn btn-primary" style="flex:1;" onclick="savePhase2Question(${envIndex})">Saqlash</button>
    </div>
  </div>`;
  el.onclick = e => { if (e.target === el) el.remove(); };
  document.body.appendChild(el);
}

async function savePhase2Question(envIndex) {
  const text = $('p2q-text').value.trim();
  if (!text) { toast("Savol matnini kiriting!", "var(--red)"); return; }

  if (!S.phase2AdminDept || !S.phase2AdminDir) {
    toast("Avval xo'jalik va yo'nalishni tanlang!", "var(--amber)");
    return;
  }

  const btn = document.querySelector('.modal-overlay .btn-primary');
  if (btn) { btn.disabled = true; btn.textContent = 'Saqlanmoqda...'; }

  const payload = { env: envIndex, dept: S.phase2AdminDept, dir: S.phase2AdminDir, text: text };
  let q = null;

  if (window.addPhase2QuestionToSupabase) {
    const result = await addPhase2QuestionToSupabase(payload);
    if (result.success && result.data) {
      q = { id: result.data.id, env: result.data.envelope, dept: result.data.department, dir: result.data.direction, text: result.data.question_text };
    } else {
      // Supabase xatosi — modal yopilmaydi, xato ko'rsatiladi
      if (btn) { btn.disabled = false; btn.textContent = 'Saqlash'; }
      const errMsg = result.error || 'Noma\'lum xato';
      alert(`SUPABASE XATOSI — savol saqlanmadi!\n\nXato: ${errMsg}\n\nInternet ulanishini tekshiring va qayta urinib ko'ring.`);
      return;
    }
  } else {
    // Supabase ulanmagan — lokal saqlash (faqat shu qurilmada)
    q = { id: 'p2_' + Date.now(), ...payload };
    toast("Ogohlantirish: Supabase ulanmagan, faqat shu qurilmada saqlanadi!", "var(--amber)");
  }

  if (!S.phase2Questions) S.phase2Questions = [];
  S.phase2Questions.push(q);

  document.querySelector('.modal-overlay')?.remove();
  toast("Savol Supabase ga saqlandi!", "var(--green)");
  renderAdminPhase2();
}

async function deletePhase2Question(id) {
  if (!await aConfirm("Savolni o'chirasizmi?")) return;
  S.phase2Questions = S.phase2Questions.filter(q => String(q.id) !== String(id));

  // Supabase'da ham o'chiramiz (faqat Supabase'dan kelgan, raqamli id'lar uchun - lokal id'lar 'p2_' bilan boshlanadi)
  if (window.deletePhase2QuestionFromSupabase && !String(id).startsWith('p2_')) {
    await deletePhase2QuestionFromSupabase(Number(id));
  }

  toast("O'chirildi", "var(--green)");
  renderAdminPhase2();
}

// ===== 2-BOSQICH (PHASE 2) STUDENT =====
async function startPhase2Envelopes() {
  if (!hasPhase2(S.direction)) {
    toast("Bu xo'jalikda imtihon faqat test bosqichidan iborat", "var(--amber)");
    return;
  }
  // Savollar hali yuklanmagan bo'lsa (masalan sahifa yangi ochilgan), Supabase'dan olamiz
  if ((S.phase2Questions || []).length === 0 && window.loadPhase2QuestionsFromSupabase) {
    toast('Savollar yuklanmoqda, bir lahza...', 'var(--blue-light)');
    const p2QData = await loadPhase2QuestionsFromSupabase();
    if (p2QData && p2QData.success && p2QData.data) S.phase2Questions = p2QData.data;
  }

  // Check if phase 2 questions exist for the student's direction
  const myQs = (S.phase2Questions || []).filter(q => q.dept === S.direction && q.dir === S.subDirection);
  if (myQs.length === 0) {
    toast("Sizning yo'nalishingiz uchun 2-bosqich savollari tayyor emas!", "var(--amber)");
    return;
  }

  // Reset state for new attempt
  S.phase2EnvelopeIndex = null;
  S.phase2VisualEnvelope = null;
  S.phase2Answers = [];
  if (S.phase2TimerInterval) {
    clearInterval(S.phase2TimerInterval);
    S.phase2TimerInterval = null;
  }

  // Randomize actual envelope content mapped to visual positions
  let actualEnvelopes = [];
  for (let i = 1; i <= 20; i++) actualEnvelopes.push(i);
  actualEnvelopes = shuffle(actualEnvelopes);
  S.phase2EnvelopeMapping = actualEnvelopes;

  const grid = $('phase2-envelope-grid');
  grid.innerHTML = actualEnvelopes.map((actualNum, idx) => {
    let visualNum = idx + 1;
    return `
    <div class="envelope-card" style="--i:${idx}" onclick="openEnvelope(this, ${visualNum}, ${actualNum})">
      <div class="env-flap"></div>
      <div class="env-body"></div>
      <div class="env-number">${visualNum}</div>
    </div>
  `}).join('');

  showPage('pg-phase2-envelopes');
}

function openEnvelope(cardEl, visualNum, actualNum) {
  // Agar oldin tanlangan bo'lsa, qayta bosilmasligi uchun
  if (S.phase2EnvelopeIndex !== null) return;

  cardEl.classList.add('opening');
  S.phase2EnvelopeIndex = actualNum;
  S.phase2VisualEnvelope = visualNum;
  S.phase2Answers = []; // Tozalash

  // Extract questions for this actual envelope for the user's specific direction
  const myQs = (S.phase2Questions || []).filter(q => q.dept === S.direction && q.dir === S.subDirection);
  const envQuestions = myQs.filter(q => q.env === actualNum);

  setTimeout(() => {
    if (envQuestions.length === 0) {
      toast("Bu biletda savollar yo'q!", "var(--amber)");
      S.phase2EnvelopeIndex = null;
      cardEl.classList.remove('opening');
      return;
    }
    renderPhase2Exam(envQuestions, visualNum);
  }, 800);
}

function renderPhase2Exam(questions, visualNum) {
  const container = $('phase2-questions-container');
  // Bilet (haqiqiy kanvert) raqamini ko'rsatish - admin panelidagi Kanvert raqamiga mos keladi
  const biletBadge = $('phase2-bilet-badge');
  if (biletBadge) biletBadge.textContent = `Bilet №${S.phase2EnvelopeIndex}`;

  container.innerHTML = questions.map((q, i) => `
    <div class="phase2-q-card" data-num="${String(i + 1).padStart(2, '0')}">
      <div class="phase2-q-badge">
        <span class="num-dot">${i + 1}</span>
        <span class="num-label">Savol</span>
      </div>
      <div class="phase2-q-text" style="font-size:19px;color:var(--text);line-height:1.65;font-weight:500;">${q.text}</div>
    </div>
  `).join('');

  S.phase2TimeLeft = 40 * 60; // 40 minutes
  S.phase2Done = false;
  startPhase2Timer();
  showPage('pg-phase2-exam');
}

function startPhase2Timer() {
  if (S.phase2TimerInterval) clearInterval(S.phase2TimerInterval);

  const updateT = () => {
    const m = Math.floor(Math.max(0, S.phase2TimeLeft) / 60);
    const s = Math.max(0, S.phase2TimeLeft) % 60;
    const el = $('phase2Timer');
    if (el) el.textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  };

  updateT();
  S.phase2TimerInterval = setInterval(() => {
    if (S.phase2TimeLeft <= 0) {
      clearInterval(S.phase2TimerInterval);
      toast("Vaqt tugadi!", "var(--amber)");
      submitPhase2();
      return;
    }
    S.phase2TimeLeft--;
    updateT();
  }, 1000);
}

function submitPhase2() {
  // Ikki marta bosish yoki taymer bilan bir vaqtda — natija ikki marta yozilmasin
  if (S.phase2Done) return;
  S.phase2Done = true;
  if (S.phase2TimerInterval) { clearInterval(S.phase2TimerInterval); S.phase2TimerInterval = null; }

  const envQuestions = S.phase2Questions.filter(q =>
    q.env === S.phase2EnvelopeIndex && q.dept === S.direction && q.dir === S.subDirection);
  const result = {
    id: 'p2res_' + Date.now(),
    userId: S.userJshir,
    name: S.userName,
    pos: S.userPos,
    envelope: S.phase2EnvelopeIndex,
    date: new Date().toLocaleString('uz-UZ'),
    answers: envQuestions.map((q, i) => ({
      qId: q.id,
      qText: q.text,
      answer: S.phase2Answers[i] || ''
    }))
  };

  S.phase2Results.unshift(result);
  localStorage.setItem('re_phase2_results', JSON.stringify(S.phase2Results));

  showPage('pg-phase2-finish');
}

window.addEventListener('resize', () => {
  if (window.innerWidth >= 900) { const sb = $('adminSidebar'); if (sb) sb.classList.remove('open'); }
});

function restorePageState() {
  const savedLang = localStorage.getItem('re_lang') || 'uz';
  S.lang = savedLang;

  // Foydalanuvchi talabiga binoan: sahifa yangilanganda har doim bosh sahifaga (pg-lang) qaytadi
  showPage('pg-lang');
}

function dismissTestBanner() {
  const b = $('testBanner');
  if (b) b.hidden = true;
  document.body.classList.remove('has-banner');
  localStorage.setItem('re_test_banner_hidden', '1');
}

function initTestBanner() {
  if (localStorage.getItem('re_test_banner_hidden') === '1') return;
  const b = $('testBanner');
  if (!b) return;
  b.hidden = false;
  document.body.classList.add('has-banner');
}

document.addEventListener('DOMContentLoaded', () => {
  initTestBanner();
  initStep1Validation();
  applyThemeButton(document.documentElement.getAttribute('data-theme') || 'dark');
  // Sahifani DARHOL ko'rsatamiz — Supabase yuklanishini kutmaymiz.
  // Ma'lumotlar orqa fonda yuklanadi: foydalanuvchi forma to'ldirish paytida
  // savollar allaqachon tayyor bo'ladi.
  setTimeout(() => { $('loader').classList.add('hide'); initLangPage(); restorePageState(); }, 600);

  if (window.initializeSupabaseData) {
    initializeSupabaseData()
      .then(() => {
        flushPendingResults();
        // custom_directions va phase2_questions yuklangach admin panelni qayta render qilamiz
        if (window.S && window.S.adminSection === 'phase2') renderAdminPhase2();
        if (window.S && window.S.adminSection === 'questions') renderQuestions();
      })
      .catch(err => console.warn('Supabase:', err));
  }
});

// ===== HISOBOT (WORD) =====
// Admin imtihon kunlarini kiritadi (majburiy); qolgan tahlil — urinishlar soni, 2-bosqich, komissiya
// xulosasi, kelmaganlar, umumiy ko'rsatkichlar — avtomatik hisoblanadi va .docx faylga chiqariladi.
const REP_CFG_KEY = 're_report_cfg', REP_EDITS_KEY = 're_report_edits', REP_ABSENT_KEY = 're_report_absent';
const REP_PASS = 71;
const REP_MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'];
const REP_BASIS = ["qayta bilim sinovi", "kasbga o‘tish uchun"];
const REP_REASONS = ['Kelmadi', 'Kasal bo‘lgan', 'Mehnat ta’tilida', 'Xizmat safarida', 'Ishda (Vaxta)'];
const REP_DEFAULT_TITLE = "Buxoro MTU filiali Kadrlar malakasini oshirish va qayta tayyorlash o‘quv markaziga bilim sinovini topshirish uchun kelishi kerak bo‘lgan xodimlarning bilim sinovi natijalari";

function repLoad(key, def) { try { const v = JSON.parse(localStorage.getItem(key)); return v == null ? def : v; } catch (e) { return def; } }
function repSave(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { toast("Sozlamani saqlab bo'lmadi", 'var(--amber)'); } }
function repCfg() {
  if (!S.repCfg) S.repCfg = Object.assign({
    dates: [], dept: '', title: REP_DEFAULT_TITLE, short: true,
    signPos: "Kadrlar malakasini oshirish va qayta tayyorlash o‘quv markazi boshlig‘i", signName: ''
  }, repLoad(REP_CFG_KEY, {}));
  return S.repCfg;
}
function repSaveCfg() { repSave(REP_CFG_KEY, S.repCfg); }

// Natija sanasi -> 'YYYY-MM-DD' (mahalliy vaqt bo'yicha)
function repDayKey(r) {
  let d = r.iso ? new Date(r.iso) : null;
  if (!d || isNaN(d)) {
    const s = String(r.date || '');
    let m = s.match(/(\d{4})-(\d{2})-(\d{2})/);
    if (m) return `${m[1]}-${m[2]}-${m[3]}`;
    m = s.match(/(\d{1,2})[./](\d{1,2})[./](\d{4})/);
    if (m) return `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
    return '';
  }
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function repTime(r) { const d = r.iso ? new Date(r.iso) : null; return d && !isNaN(d) ? d.getTime() : 0; }
function repDateText(key, withYear) {
  const [y, m, d] = key.split('-').map(Number);
  return `${d}-${REP_MONTHS[m - 1]}` + (withYear ? ` ${y}-yil` : '');
}
function repDatesPhrase(dates) {
  const ds = [...dates].sort(), years = [...new Set(ds.map(k => k.slice(0, 4)))];
  const one = years.length === 1;
  const parts = ds.map(k => repDateText(k, !one));
  const list = parts.length > 1 ? parts.slice(0, -1).join(', ') + ' va ' + parts[parts.length - 1] : parts[0];
  return (one ? `${years[0]}-yilning ` : '') + list + (ds.length > 1 ? ' kunlari' : ' kuni');
}

// "Keldiyorov Yusufbek Shuhrat o'g'li" -> "Yu.Keldiyorov"
function repShortName(full) {
  const p = String(full || '').replace(/\s+/g, ' ').trim().split(' ');
  if (p.length < 2) return p[0] || '—';
  const fn = p[1];
  const two = /^(sh|ch|yu|ya|yo|ng)/i.test(fn) ? 2 : /^[og]['‘’`ʻ]/i.test(fn) ? 2 : 1;
  let ini = fn.slice(0, two).replace(/['`’ʻ]/, '‘');
  ini = ini.charAt(0).toUpperCase() + ini.slice(1).toLowerCase();
  return `${ini}.${p[0]}`;
}
// "Qiziltepo bekati poyezd tuzuvchisi" -> ["Qiziltepo", "poyezd tuzuvchisi"]
function repSplitPos(pos) {
  const s = String(pos || '').replace(/\s+/g, ' ').trim();
  const m = s.match(/^(.+?)\s+(bekati|stansiyasi|stantsiyasi|станцияси|бекати|станции)\s*(.*)$/i);
  if (m) return [m[1].trim(), m[3].trim() || s];
  return ['', s];
}
function repNormJ(j) { return String(j || '').replace(/\D/g, ''); }

// Hisobot qatorlari va tahlil
function repBuild() {
  const cfg = repCfg();
  const dates = new Set(cfg.dates);
  const edits = repLoad(REP_EDITS_KEY, {});
  const p2map = {};
  (S.phase2ResultsList || []).forEach(p => { if (p.first_stage_result_id != null) p2map[p.first_stage_result_id] = p; });
  // Urinishlar soni: shu xodimning shu natijagacha bo'lgan barcha 1-bosqich imtihonlari
  const byJ = {};
  S.results.forEach(r => { const j = repNormJ(r.jshir) || ('n:' + r.name); (byJ[j] = byJ[j] || []).push(r); });
  Object.values(byJ).forEach(list => list.sort((a, b) => repTime(a) - repTime(b) || a.id - b.id).forEach((r, i) => { r._attempt = i + 1; }));

  const rows = S.results
    .filter(r => dates.has(repDayKey(r)) && (!cfg.dept || normDeptName(r.dir) === normDeptName(cfg.dept)))
    .sort((a, b) => repDayKey(a).localeCompare(repDayKey(b)) || repTime(a) - repTime(b) || a.id - b.id)
    .map(r => {
      const e = edits[r.id] || {};
      const [st, ps] = repSplitPos(r.pos);
      const p2 = p2map[r.id];
      const needP2 = hasPhase2(r.dir);
      let verdict, vcls;
      if (!r.passed) { verdict = 'O‘ta olmadi'; vcls = 'red'; }
      else if (!needP2) { verdict = 'Topshirdi'; vcls = 'green'; }
      else if (!p2) { verdict = '2-bosqich kutilmoqda'; vcls = 'wait'; }
      else if (p2.passed) { verdict = 'Topshirdi'; vcls = 'green'; }
      else { verdict = 'Topshira olmadi'; vcls = 'blue'; }
      const vs = violationSummary(r);
      return {
        id: r.id, day: repDayKey(r), r, absent: false,
        name: cfg.short ? repShortName(r.name) : String(r.name || '').replace(/\s+/g, ' ').trim(),
        fullName: r.name,
        st: e.st != null ? e.st : st, pos: e.pos != null ? e.pos : ps,
        basis: e.basis || REP_BASIS[0], izoh: e.izoh || '',
        attempt: r._attempt, p1: r.pct, needP2,
        bilet: r.passed && p2 && p2.envelope ? p2.envelope : null,
        p2: r.passed && p2 ? p2.percentage : null,
        verdict, vcls, viol: vs.level
      };
    });
  const absent = repLoad(REP_ABSENT_KEY, []).map((a, idx) => ({ ...a, idx })).filter(a => dates.has(a.day)).map(a => ({
    id: 'a' + a.idx, idx: a.idx, day: a.day, absent: true,
    name: cfg.short ? repShortName(a.name) : a.name, fullName: a.name,
    st: a.st || '', pos: a.pos || '', basis: a.basis || REP_BASIS[0], izoh: a.reason || 'Kelmadi',
    verdict: '-', vcls: 'none'
  }));
  const all = [...rows, ...absent].sort((a, b) => a.day.localeCompare(b.day) || (a.absent - b.absent));

  const came = rows.length;
  const f1 = rows.filter(x => x.vcls === 'red').length;
  const f2 = rows.filter(x => x.vcls === 'blue').length;
  const ok = rows.filter(x => x.vcls === 'green').length;
  const wait = rows.filter(x => x.vcls === 'wait').length;
  const avg = list => list.length ? Math.round(list.reduce((s, v) => s + v, 0) / list.length) : null;
  const stats = {
    expected: came + absent.length, came, absent: absent.length, f1, f2, ok, wait,
    avg1: avg(rows.map(x => x.p1)), avg2: avg(rows.filter(x => x.p2 != null).map(x => x.p2)),
    p1pass: rows.filter(x => x.r.passed).length,
    passRate: came ? Math.round(ok / came * 100) : 0,
    repeaters: Object.values(rows.filter(x => x.attempt >= 3).reduce((m, x) => { const k = repNormJ(x.r.jshir) || x.name; if (!m[k] || m[k].attempt < x.attempt) m[k] = x; return m; }, {})),
    suspicious: rows.filter(x => x.viol === 'red'),
    byDay: [...dates].sort().map(d => {
      const rs = rows.filter(x => x.day === d), ab = absent.filter(x => x.day === d);
      return { day: d, expected: rs.length + ab.length, came: rs.length, absent: ab.length,
        f1: rs.filter(x => x.vcls === 'red').length, f2: rs.filter(x => x.vcls === 'blue').length,
        ok: rs.filter(x => x.vcls === 'green').length, wait: rs.filter(x => x.vcls === 'wait').length, avg1: avg(rs.map(x => x.p1)) };
    }),
    byDept: Object.entries(rows.reduce((m, x) => { const k = x.r.dir || '—'; (m[k] = m[k] || []).push(x); return m; }, {})).map(([k, rs]) => ({
      dept: k, came: rs.length, f1: rs.filter(x => x.vcls === 'red').length, f2: rs.filter(x => x.vcls === 'blue').length,
      ok: rs.filter(x => x.vcls === 'green').length, wait: rs.filter(x => x.vcls === 'wait').length, avg1: avg(rs.map(x => x.p1))
    })).sort((a, b) => b.came - a.came)
  };
  return { cfg, all, rows, absent, stats };
}

async function repEnsureData() {
  if (window.loadResultsFromSupabase && !S.resultsLoaded) {
    const d = await loadResultsFromSupabase();
    if (d && d.success && d.data) { S.results = d.data; S.resultsLoaded = true; }
  }
  if (window.loadPhase2ResultsFromSupabase) {
    const p = await loadPhase2ResultsFromSupabase();
    if (p && p.success && p.data) S.phase2ResultsList = p.data;
  }
}

function renderReport() {
  const { cfg, all, stats } = repBuild();
  const depts = [...new Set(S.results.map(r => r.dir).filter(Boolean))].sort();
  const vstyle = {
    red: 'background:#c00000;color:#fff;', green: 'background:#00b050;color:#fff;', blue: 'background:#00b0f0;color:#fff;',
    wait: 'background:rgba(148,163,184,.15);color:var(--text2);', none: 'color:var(--text3);'
  };
  const tile = (v, l, c) => `<div class="stat-card" style="padding:13px;"><div style="font-family:'Syne',sans-serif;font-size:22px;font-weight:800;color:${c};">${v}</div><div style="color:var(--text3);font-size:11.5px;margin-top:2px;">${l}</div></div>`;
  const noDates = !cfg.dates.length;
  let lastDay = '';
  $('adminContent').innerHTML = `
  <div class="card" style="margin-bottom:14px;">
    <div class="stag">1-qadam</div>
    <h3 style="font-family:'Syne',sans-serif;font-weight:700;margin-bottom:6px;">Imtihon kunlari <span style="color:var(--red);">*</span></h3>
    <p style="color:var(--text3);font-size:12.5px;margin-bottom:12px;">Xodimlar kelishi kerak bo'lgan kunlarni kiriting. Hisobot faqat shu kunlardagi natijalardan tuziladi.</p>
    <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px;">
      ${cfg.dates.slice().sort().map(d => `<span class="badge" style="background:rgba(30,111,192,.15);color:var(--blue-light);border:1px solid rgba(30,111,192,.35);padding:6px 10px;font-size:13px;display:inline-flex;align-items:center;gap:6px;">${icon('calendar', 14)} ${repDateText(d, true)}
        <button onclick="repRemoveDate('${d}')" title="Olib tashlash" style="background:none;border:none;color:inherit;cursor:pointer;padding:0;display:flex;">${icon('x', 14)}</button></span>`).join('')}
      ${noDates ? `<span style="color:var(--amber);font-size:13px;">${icon('alert', 14)} Kamida bitta kun kiritilishi shart</span>` : ''}
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
      <input type="date" id="rep-date" class="filter-inp" style="padding:8px 10px;">
      <button class="btn btn-primary btn-sm" onclick="repAddDate()">+ Kun qo'shish</button>
    </div>
  </div>

  <div class="card" style="margin-bottom:14px;">
    <div class="stag">2-qadam</div>
    <h3 style="font-family:'Syne',sans-serif;font-weight:700;margin-bottom:12px;">Hisobot sozlamalari</h3>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:12px;">
      <div><label class="lbl">Xo'jalik</label>
        <select class="inp" onchange="repCfg().dept=this.value;repSaveCfg();renderReport();">
          <option value="">— Barcha xo'jaliklar —</option>
          ${depts.map(d => `<option value="${escHtml(d)}" ${cfg.dept === d ? 'selected' : ''}>${escHtml(d)}</option>`).join('')}
        </select></div>
      <div><label class="lbl">F.I.Sh ko'rinishi</label>
        <select class="inp" onchange="repCfg().short=this.value==='1';repSaveCfg();renderReport();">
          <option value="1" ${cfg.short ? 'selected' : ''}>Qisqa (Yu.Keldiyorov)</option>
          <option value="0" ${!cfg.short ? 'selected' : ''}>To'liq ism-sharif</option>
        </select></div>
      <div><label class="lbl">Imzolovchi lavozimi</label>
        <input class="inp" value="${escHtml(cfg.signPos)}" onchange="repCfg().signPos=this.value;repSaveCfg();"></div>
      <div><label class="lbl">Imzolovchi F.I.Sh</label>
        <input class="inp" value="${escHtml(cfg.signName)}" placeholder="Masalan: U.A.Gaffarov" onchange="repCfg().signName=this.value;repSaveCfg();"></div>
    </div>
    <label class="lbl" style="margin-top:12px;">Sarlavha (sanalardan keyingi qism)</label>
    <textarea class="inp" rows="2" onchange="repCfg().title=this.value;repSaveCfg();">${escHtml(cfg.title)}</textarea>
  </div>

  ${noDates ? '' : `
  <div class="card" style="margin-bottom:14px;">
    <div class="stag">Tahlil</div>
    <h3 style="font-family:'Syne',sans-serif;font-weight:700;margin-bottom:12px;">Umumiy ko'rsatkichlar</h3>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin-bottom:12px;">
      ${tile(stats.expected, 'Kelishi kerak edi', 'var(--text)')}
      ${tile(stats.came, 'Imtihonga keldi', 'var(--blue-light)')}
      ${tile(stats.absent, 'Kelmadi', 'var(--amber)')}
      ${tile(stats.ok, 'Topshirdi', 'var(--green)')}
      ${tile(stats.f1, '1-bosqichdan o‘ta olmadi', 'var(--red)')}
      ${tile(stats.f2, '2-bosqichdan o‘ta olmadi', '#38bdf8')}
      ${stats.wait ? tile(stats.wait, '2-bosqich kutilmoqda', 'var(--text2)') : ''}
      ${tile(stats.avg1 != null ? stats.avg1 + '%' : '—', "1-bosqich o'rtacha ball", 'var(--text)')}
      ${tile(stats.avg2 != null ? stats.avg2 + '%' : '—', "2-bosqich o'rtacha ball", 'var(--text)')}
      ${tile(stats.passRate + '%', "Kelganlardan topshirganlar", 'var(--green)')}
    </div>
    ${stats.wait ? `<p style="color:var(--amber);font-size:12.5px;margin-bottom:6px;">${icon('alert', 14)} ${stats.wait} nafar xodim 1-bosqichdan o'tgan, lekin 2-bosqich natijasi hali kiritilmagan. Hisobotdan oldin "Ikkinchi bosqich natijalari" bo'limida kiriting.</p>` : ''}
    ${stats.suspicious.length ? `<p style="color:var(--red);font-size:12.5px;margin-bottom:6px;">${icon('alert', 14)} Shubhali qoidabuzarlik: ${stats.suspicious.map(x => escHtml(x.name)).join(', ')}</p>` : ''}
    ${stats.repeaters.length ? `<p style="color:var(--text3);font-size:12.5px;">3 va undan ko'p marta topshirganlar: ${stats.repeaters.map(x => `${escHtml(x.name)} (${x.attempt}-marta)`).join(', ')}</p>` : ''}
  </div>

  <div class="card" style="margin-bottom:14px;">
    <div class="stag">3-qadam · ixtiyoriy</div>
    <h3 style="font-family:'Syne',sans-serif;font-weight:700;margin-bottom:6px;">Kelmagan xodimlar</h3>
    <p style="color:var(--text3);font-size:12.5px;margin-bottom:12px;">Imtihonga chaqirilgan, lekin kelmagan xodimlarni qo'shing — ular hisobotda "Izoh" ustunida sababi bilan chiqadi.</p>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:8px;align-items:end;">
      <div><label class="lbl">Kun</label><select class="inp" id="ab-day">${cfg.dates.slice().sort().map(d => `<option value="${d}">${repDateText(d, false)}</option>`).join('')}</select></div>
      <div><label class="lbl">F.I.Sh</label><input class="inp" id="ab-name" placeholder="Keldiyorov Yusufbek"></div>
      <div><label class="lbl">Stansiya</label><input class="inp" id="ab-st" placeholder="Marjonbuloq"></div>
      <div><label class="lbl">Lavozim</label><input class="inp" id="ab-pos" placeholder="bekat navbatchisi"></div>
      <div><label class="lbl">Asos</label><select class="inp" id="ab-basis">${REP_BASIS.map(b => `<option>${b}</option>`).join('')}</select></div>
      <div><label class="lbl">Sabab</label><input class="inp" id="ab-reason" list="ab-reasons" value="Kelmadi"><datalist id="ab-reasons">${REP_REASONS.map(x => `<option value="${x}">`).join('')}</datalist></div>
      <button class="btn btn-primary btn-sm" style="height:40px;" onclick="repAddAbsent()">+ Qo'shish</button>
    </div>
  </div>

  <div class="card" style="margin-bottom:14px;padding:0;overflow:hidden;">
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding:16px 18px;">
      <div><div class="stag">Ko'rib chiqish</div>
        <h3 style="font-family:'Syne',sans-serif;font-weight:700;">Hisobot jadvali <span style="color:var(--text3);font-weight:500;font-size:13px;">(${all.length} qator)</span></h3>
        <p style="color:var(--text3);font-size:12px;margin-top:3px;">Stansiya, lavozim, asos va izohni shu yerda tuzatsangiz, Word faylga ham tushadi.</p></div>
      <button class="btn btn-primary" onclick="repDownloadDocx()">${icon('download')} Word yuklab olish</button>
    </div>
    <div style="overflow-x:auto;">
      <table class="tbl rep-tbl"><thead><tr><th>T/r</th><th>F.I.Sh</th><th>Stansiya</th><th>Lavozim</th><th>Asos</th><th>Marta</th><th>1-bosq.</th><th>Bilet</th><th>2-bosq.</th><th>Xulosa</th><th>Izoh</th><th></th></tr></thead>
      <tbody>${all.length ? all.map((x, i) => {
        const head = x.day !== lastDay ? (lastDay = x.day, `<tr><td colspan="12" style="background:rgba(30,111,192,.08);color:var(--blue-light);font-weight:700;font-size:12px;">${icon('calendar', 13)} ${repDateText(x.day, true)}</td></tr>`) : '';
        const key = x.absent ? `a:${x.idx}` : `r:${x.id}`;
        return head + `<tr>
          <td style="color:var(--text3);">${i + 1}</td>
          <td style="font-weight:600;white-space:nowrap;" title="${escHtml(x.fullName)}">${escHtml(x.name)}</td>
          <td><input class="rep-in" value="${escHtml(x.st)}" onchange="repEdit('${key}','st',this.value)"></td>
          <td><input class="rep-in" style="min-width:190px;" value="${escHtml(x.pos)}" onchange="repEdit('${key}','pos',this.value)"></td>
          <td><select class="rep-in" style="min-width:160px;" onchange="repEdit('${key}','basis',this.value)">${REP_BASIS.map(b => `<option ${x.basis === b ? 'selected' : ''}>${b}</option>`).join('')}</select></td>
          <td style="text-align:center;white-space:nowrap;">${x.absent ? '-' : x.attempt + '-marta'}</td>
          <td style="text-align:center;font-weight:700;color:${x.absent ? 'var(--text3)' : x.p1 >= REP_PASS ? 'var(--green)' : 'var(--red)'};">${x.absent ? '-' : x.p1}</td>
          <td style="text-align:center;">${x.bilet || '-'}</td>
          <td style="text-align:center;font-weight:700;">${x.p2 != null ? x.p2 : '-'}</td>
          <td><span style="display:inline-block;padding:3px 8px;border-radius:6px;font-size:11.5px;font-weight:700;white-space:nowrap;${vstyle[x.vcls]}">${x.verdict}</span></td>
          <td><input class="rep-in" value="${escHtml(x.izoh)}" placeholder="—" onchange="repEdit('${key}','izoh',this.value)"></td>
          <td>${x.absent ? `<button class="btn btn-sm" onclick="repRemoveAbsent(${x.idx})" title="O'chirish" style="padding:4px 8px;background:rgba(239,68,68,.1);color:var(--red);border:1px solid rgba(239,68,68,.2);">${icon('trash')}</button>` : ''}</td>
        </tr>`;
      }).join('') : `<tr><td colspan="12" style="text-align:center;color:var(--text3);padding:24px;">Tanlangan kunlarda imtihon natijasi topilmadi</td></tr>`}</tbody></table>
    </div>
  </div>`}`;
}

function repAddDate() {
  const v = $('rep-date') && $('rep-date').value;
  if (!v) { toast('Sanani tanlang', 'var(--amber)'); return; }
  const cfg = repCfg();
  if (!cfg.dates.includes(v)) cfg.dates.push(v);
  repSaveCfg(); renderReport();
}
function repRemoveDate(d) { const cfg = repCfg(); cfg.dates = cfg.dates.filter(x => x !== d); repSaveCfg(); renderReport(); }
function repEdit(key, field, val) {
  const [kind, id] = key.split(':');
  if (kind === 'r') {
    const edits = repLoad(REP_EDITS_KEY, {});
    edits[id] = Object.assign(edits[id] || {}, { [field]: val });
    repSave(REP_EDITS_KEY, edits);
  } else {
    const list = repLoad(REP_ABSENT_KEY, []);
    if (!list[+id]) return;
    if (field === 'izoh') list[+id].reason = val; else list[+id][field] = val;
    repSave(REP_ABSENT_KEY, list);
  }
}
function repAddAbsent() {
  const name = $('ab-name').value.replace(/\s+/g, ' ').trim();
  if (!name) { toast("F.I.Sh ni kiriting", 'var(--amber)'); return; }
  const list = repLoad(REP_ABSENT_KEY, []);
  list.push({ day: $('ab-day').value, name, st: $('ab-st').value.trim(), pos: $('ab-pos').value.trim(), basis: $('ab-basis').value, reason: $('ab-reason').value.trim() || 'Kelmadi' });
  repSave(REP_ABSENT_KEY, list);
  renderReport();
  toast("Qo'shildi", 'var(--green)');
}
async function repRemoveAbsent(idx) {
  if (!await aConfirm("Bu xodimni kelmaganlar ro'yxatidan o'chirasizmi?")) return;
  const list = repLoad(REP_ABSENT_KEY, []);
  list.splice(idx, 1);
  repSave(REP_ABSENT_KEY, list);
  renderReport();
}

// ---- Word (.docx) ----
function dxEsc(v) { return xlsxEsc(v == null ? '' : v); }
function dxRun(text, o = {}) {
  const pr = `<w:rPr>${o.b ? '<w:b/>' : ''}${o.i ? '<w:i/>' : ''}${o.u ? '<w:u w:val="single"/>' : ''}${o.color ? `<w:color w:val="${o.color}"/>` : ''}<w:sz w:val="${o.sz || 22}"/><w:szCs w:val="${o.sz || 22}"/></w:rPr>`;
  return String(text).split('\n').map((t, i) => (i ? `<w:r>${pr}<w:br/></w:r>` : '') + `<w:r>${pr}<w:t xml:space="preserve">${dxEsc(t)}</w:t></w:r>`).join('');
}
function dxPara(runs, o = {}) {
  return `<w:p><w:pPr>${o.keep ? '<w:keepNext/>' : ''}<w:spacing w:before="${o.before || 0}" w:after="${o.after == null ? 0 : o.after}" w:line="${o.line || 240}" w:lineRule="auto"/>${o.ind ? `<w:ind w:left="${o.ind}"/>` : ''}<w:jc w:val="${o.align || 'left'}"/></w:pPr>${runs}</w:p>`;
}
function dxCell(text, w, o = {}) {
  return `<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/>${o.span ? `<w:gridSpan w:val="${o.span}"/>` : ''}${o.fill ? `<w:shd w:val="clear" w:color="auto" w:fill="${o.fill}"/>` : ''}<w:vAlign w:val="center"/></w:tcPr>` +
    dxPara(dxRun(text, { b: o.b, color: o.color, sz: o.sz || 20 }), { align: o.align || 'center' }) + `</w:tc>`;
}
function dxTable(widths, rowsXml) {
  const total = widths.reduce((s, w) => s + w, 0);
  const bd = s => `<w:${s} w:val="single" w:sz="4" w:space="0" w:color="000000"/>`;
  return `<w:tbl><w:tblPr><w:tblW w:w="${total}" w:type="dxa"/><w:jc w:val="center"/><w:tblBorders>${['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(bd).join('')}</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="57" w:type="dxa"/><w:right w:w="57" w:type="dxa"/></w:tblCellMar></w:tblPr>` +
    `<w:tblGrid>${widths.map(w => `<w:gridCol w:w="${w}"/>`).join('')}</w:tblGrid>${rowsXml}</w:tbl>`;
}
function dxRow(cells, o = {}) { return `<w:tr><w:trPr><w:cantSplit/>${o.header ? '<w:tblHeader/>' : ''}<w:trHeight w:val="${o.h || 280}"/></w:trPr>${cells}</w:tr>`; }

function repDocxXml(rep) {
  const { cfg, all, stats } = rep;
  const fills = { red: ['C00000', 'FFFFFF'], green: ['00B050', 'FFFFFF'], blue: ['00B0F0', '000000'], wait: ['D9D9D9', '000000'] };
  const W = [560, 2050, 1700, 2150, 1650, 1250, 1050, 900, 1050, 1550, 1450];
  const head = ['T/r', 'F.I.SH.', 'Stansiya nomi', 'Lavozimi', 'Nima asosida imtihon olingan', 'Nechanchi marta ishtirok etgan', '1-Bosqich natijasi %', 'Bilet raqami', '2-Bosqich natijasi %', 'Komissiya xulosasi', 'Izoh'];
  let rowsXml = dxRow(head.map((h, i) => dxCell(h, W[i], { b: true, fill: 'F2F2F2' })).join(''), { header: true, h: 700 });
  let lastDay = '', n = 0;
  const multiDay = cfg.dates.length > 1;
  all.forEach(x => {
    if (multiDay && x.day !== lastDay) {
      lastDay = x.day;
      rowsXml += dxRow(dxCell(repDateText(x.day, true) + ' kuni', W.reduce((s, w) => s + w, 0), { span: W.length, b: true, fill: 'DEEAF6', align: 'left' }));
    }
    n++;
    const f = fills[x.vcls];
    const izohFill = x.absent ? 'FFC000' : null;
    rowsXml += dxRow([
      dxCell(n, W[0]), dxCell(x.name, W[1], { b: true }), dxCell(x.st || '-', W[2], { b: true }), dxCell(x.pos || '-', W[3]), dxCell(x.basis, W[4]),
      dxCell(x.absent ? '-' : x.attempt + '-marta', W[5]), dxCell(x.absent ? '-' : x.p1, W[6]), dxCell(x.bilet || '-', W[7]), dxCell(x.p2 != null ? x.p2 : '-', W[8]),
      dxCell(x.verdict, W[9], f ? { b: true, fill: f[0], color: f[1] } : {}),
      dxCell(x.izoh || '', W[10], izohFill ? { b: true, fill: izohFill } : {})
    ].join(''), { h: 400 });
  });
  const body = [];
  body.push(dxPara(dxRun(`${repDatesPhrase(cfg.dates)} ${cfg.title}.`, { b: true, sz: 24 }), { align: 'center', after: 200 }));
  body.push(dxTable(W, rowsXml));
  // Izoh (rasmdagi kabi qisqa xulosa)
  const ind = 1400;
  body.push(dxPara(dxRun('Izoh:', { b: true, sz: 22 }), { before: 240, after: 60 }));
  [
    `1-bosqichdan – ${stats.f1} nafar xodim o‘ta olmadi.`,
    `2-bosqichdan – ${stats.f2} nafar xodim o‘ta olmadi.`,
    `Imtihonga kelmaganlar – ${stats.absent} nafar xodim.`,
    `Imtihondan o‘tganlar – ${stats.ok} nafar xodim.`,
    ...(stats.wait ? [`2-bosqich natijasi kutilmoqda – ${stats.wait} nafar xodim.`] : [])
  ].forEach(t => body.push(dxPara(dxRun(t, { b: true, sz: 22 }), { ind })));
  // Imzo
  const signXml = before => `<w:p><w:pPr><w:keepLines/><w:spacing w:before="${before}" w:after="0"/><w:tabs><w:tab w:val="right" w:pos="15200"/></w:tabs></w:pPr>${dxRun(cfg.signPos || '', { b: true, sz: 22 })}<w:r><w:rPr><w:b/><w:sz w:val="22"/></w:rPr><w:tab/><w:t xml:space="preserve">${dxEsc(cfg.signName || '_______________')}</w:t></w:r></w:p>`;
  body.push(signXml(480));

  // 2-sahifa: tahliliy ma'lumot
  body.push(`<w:p><w:r><w:br w:type="page"/></w:r></w:p>`);
  body.push(dxPara(dxRun('Bilim sinovi natijalari bo‘yicha tahliliy ma’lumot', { b: true, sz: 26 }), { align: 'center', after: 80 }));
  body.push(dxPara(dxRun(repDatesPhrase(cfg.dates) + (cfg.dept ? ` · ${cfg.dept}` : ''), { i: true, sz: 22 }), { align: 'center', after: 240 }));
  const pct = (a, b) => b ? Math.round(a / b * 100) + '%' : '-';
  const SW = [6200, 2200, 2200];
  const sRow = (l, v, p, o = {}) => dxRow(dxCell(l, SW[0], { align: 'left', b: o.b }) + dxCell(v, SW[1], { b: true }) + dxCell(p, SW[2]));
  body.push(dxPara(dxRun('1. Umumiy ko‘rsatkichlar', { b: true, sz: 23 }), { after: 100, keep: true }));
  body.push(dxTable(SW,
    dxRow(dxCell("Ko‘rsatkich", SW[0], { b: true, fill: 'F2F2F2' }) + dxCell('Soni', SW[1], { b: true, fill: 'F2F2F2' }) + dxCell('Ulushi', SW[2], { b: true, fill: 'F2F2F2' }), { header: true }) +
    sRow('Imtihonga kelishi kerak bo‘lgan xodimlar', stats.expected, '100%', { b: true }) +
    sRow('Imtihonga kelganlar', stats.came, pct(stats.came, stats.expected)) +
    sRow('Imtihonga kelmaganlar', stats.absent, pct(stats.absent, stats.expected)) +
    sRow('1-bosqichdan o‘ta olmaganlar', stats.f1, pct(stats.f1, stats.came)) +
    sRow('2-bosqichdan o‘ta olmaganlar', stats.f2, pct(stats.f2, stats.came)) +
    (stats.wait ? sRow('2-bosqich natijasi kutilayotganlar', stats.wait, pct(stats.wait, stats.came)) : '') +
    sRow('Imtihondan to‘liq o‘tganlar', stats.ok, pct(stats.ok, stats.came), { b: true }) +
    sRow('1-bosqich o‘rtacha natijasi', stats.avg1 != null ? stats.avg1 + '%' : '-', '') +
    sRow('2-bosqich o‘rtacha natijasi', stats.avg2 != null ? stats.avg2 + '%' : '-', '')
  ));
  if (stats.byDay.length > 1) {
    const DW = [2600, 1500, 1300, 1300, 1700, 1700, 1500, 1700];
    body.push(dxPara(dxRun('2. Kunlar kesimida', { b: true, sz: 23 }), { before: 300, after: 100, keep: true }));
    body.push(dxTable(DW,
      dxRow(['Kun', 'Kelishi kerak', 'Keldi', 'Kelmadi', '1-bosqichdan o‘ta olmadi', '2-bosqichdan o‘ta olmadi', 'Topshirdi', '1-bosqich o‘rtacha ball'].map((h, i) => dxCell(h, DW[i], { b: true, fill: 'F2F2F2' })).join(''), { header: true }) +
      stats.byDay.map(d => dxRow([repDateText(d.day, true), d.expected, d.came, d.absent, d.f1, d.f2, d.ok, d.avg1 != null ? d.avg1 + '%' : '-'].map((v, i) => dxCell(v, DW[i], { b: i === 0 })).join(''))).join('')
    ));
  }
  let sec = stats.byDay.length > 1 ? 3 : 2;
  if (stats.byDept.length) {
    const XW = [5200, 1300, 1900, 1900, 1500, 1700];
    body.push(dxPara(dxRun(`${sec++}. Xo‘jaliklar kesimida`, { b: true, sz: 23 }), { before: 300, after: 100, keep: true }));
    body.push(dxTable(XW,
      dxRow(["Xo‘jalik", 'Keldi', '1-bosqichdan o‘ta olmadi', '2-bosqichdan o‘ta olmadi', 'Topshirdi', '1-bosqich o‘rtacha ball'].map((h, i) => dxCell(h, XW[i], { b: true, fill: 'F2F2F2' })).join(''), { header: true }) +
      stats.byDept.map(d => dxRow([d.dept, d.came, d.f1, d.f2, d.ok, d.avg1 != null ? d.avg1 + '%' : '-'].map((v, i) => dxCell(v, XW[i], { align: i === 0 ? 'left' : 'center' })).join(''))).join('')
    ));
  }
  const notes = [];
  if (stats.repeaters.length) notes.push(`Bilim sinovini 3 va undan ortiq marta topshirgan xodimlar (${stats.repeaters.length} nafar): ` + stats.repeaters.map(x => `${x.name} (${x.attempt}-marta, ${x.p1}%)`).join(', ') + '.');
  const nearMiss = all.filter(x => !x.absent && x.vcls === 'blue' && x.p2 != null && x.p2 >= REP_PASS - 5);
  if (nearMiss.length) notes.push(`2-bosqichda o‘tish baliga (${REP_PASS}%) yaqin natija ko‘rsatganlar: ` + nearMiss.map(x => `${x.name} (${x.p2}%)`).join(', ') + '.');
  const strongFail = all.filter(x => !x.absent && x.vcls === 'red' && x.p1 < 50);
  if (strongFail.length) notes.push(`1-bosqichda 50% dan past natija ko‘rsatganlar (qo‘shimcha tayyorgarlik tavsiya etiladi): ` + strongFail.map(x => `${x.name} (${x.p1}%)`).join(', ') + '.');
  if (stats.suspicious.length) notes.push(`Imtihon davomida shubhali qoidabuzarlik qayd etilganlar: ` + stats.suspicious.map(x => x.name).join(', ') + '.');
  if (stats.wait) notes.push(`1-bosqichdan o‘tib, 2-bosqich natijasi hali kiritilmaganlar: ` + all.filter(x => x.vcls === 'wait').map(x => x.name).join(', ') + '.');
  if (stats.absent) {
    const reasons = all.filter(x => x.absent).reduce((m, x) => { m[x.izoh] = (m[x.izoh] || 0) + 1; return m; }, {});
    notes.push(`Imtihonga kelmaganlar sababi: ` + Object.entries(reasons).map(([k, v]) => `${k.toLowerCase()} – ${v} nafar`).join(', ') + '.');
  }
  if (notes.length) {
    body.push(dxPara(dxRun(`${sec}. Xulosa va e’tiborga olinadigan holatlar`, { b: true, sz: 23 }), { before: 300, after: 100, keep: true }));
    notes.forEach((t, i) => body.push(dxPara(dxRun(`${i + 1}) ${t}`, { sz: 22 }), { after: 60, align: 'both', keep: i === notes.length - 1 })));
  }
  body.push(signXml(240));

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><w:body>${body.join('')}<w:sectPr><w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/><w:pgMar w:top="720" w:right="720" w:bottom="720" w:left="720" w:header="400" w:footer="400" w:gutter="0"/></w:sectPr></w:body></w:document>`;
}

function repDownloadDocx() {
  const rep = repBuild();
  if (!rep.cfg.dates.length) { toast('Avval imtihon kunlarini kiriting', 'var(--amber)'); return; }
  if (!rep.all.length) { toast("Tanlangan kunlarda hisobot uchun ma'lumot yo'q", 'var(--amber)'); return; }
  const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman" w:eastAsia="Times New Roman"/><w:sz w:val="22"/><w:szCs w:val="22"/><w:lang w:val="uz-Latn-UZ"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style></w:styles>`;
  const bytes = zipStore([
    { name: '[Content_Types].xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>` },
    { name: '_rels/.rels', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>` },
    { name: 'word/_rels/document.xml.rels', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>` },
    { name: 'word/document.xml', data: repDocxXml(rep) },
    { name: 'word/styles.xml', data: styles }
  ]);
  const blob = new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
  const url = URL.createObjectURL(blob);
  const first = rep.cfg.dates.slice().sort()[0];
  const a = document.createElement('a'); a.href = url; a.download = `Bilim_sinovi_hisoboti_${first}.docx`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast('Word hisobot yuklandi!', 'var(--green)');
}

// ===== ADMIN PANEL: QORONG'I DIZAYN YORDAMCHILARI =====
// Admin sahifalarida yagona qorong'i dizayn ishlaydi. Yorug' tema tanlangan bo'lsa,
// u admin paneldan chiqqanda qayta tiklanadi (foydalanuvchi sozlamasi o'zgarmaydi).
function setAdminMode(on) {
  document.body.classList.toggle('admin-mode', on);
  if (on) document.documentElement.removeAttribute('data-theme');
  else if (localStorage.getItem('re_theme') === 'light') document.documentElement.setAttribute('data-theme', 'light');
  if (!on) { const m = $('adminProfMenu'); if (m) m.classList.remove('open'); }
}

const ADMIN_SUBS = {
  dash: "Imtihon natijalari umumiy ko'rinishi",
  results: "1-bosqich imtihon natijalari ro'yxati",
  'phase2-results': "2-bosqich (amaliy) natijalari",
  questions: "1-bosqich test savollari bazasi",
  phase2: "2-bosqich konvertlari va savollari",
  report: "Imtihon kunlari bo'yicha Word hisobot"
};

function toggleAdminProfileMenu(e) {
  e.stopPropagation();
  const m = $('adminProfMenu'); if (m) m.classList.toggle('open');
}
document.addEventListener('click', e => {
  const m = document.getElementById('adminProfMenu');
  if (m && m.classList.contains('open') && !m.contains(e.target)) m.classList.remove('open');
  else if (m && m.contains(e.target) && e.target.closest('button')) m.classList.remove('open');
});

// Brauzerning oddiy confirm() oynasi o'rniga dizaynga mos tasdiqlash oynasi
function aConfirm(text, opts) {
  opts = opts || {};
  return new Promise(resolve => {
    const danger = opts.danger !== false;
    const c = danger ? 'var(--red)' : 'var(--blue)';
    const el = document.createElement('div');
    el.className = 'modal-overlay';
    el.style.zIndex = '10000';
    el.innerHTML = `
      <div class="modal" role="alertdialog" aria-modal="true" style="max-width:420px;text-align:center;">
        <div class="a-confirm-ic" style="color:${c};background:color-mix(in srgb, ${c} 14%, transparent);">${icon(danger ? 'trash' : 'help', 26)}</div>
        <h3 style="font-size:17px;font-weight:700;margin-bottom:8px;">${opts.title || 'Tasdiqlang'}</h3>
        <p style="color:var(--text2);font-size:14px;line-height:1.55;white-space:pre-line;margin-bottom:22px;"></p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <button class="btn btn-secondary" data-a="0">Bekor qilish</button>
          <button class="btn ${danger ? 'btn-red' : 'btn-primary'}" data-a="1">${opts.ok || (danger ? "Ha, o'chirish" : 'Tasdiqlash')}</button>
        </div>
      </div>`;
    el.querySelector('p').textContent = text;
    const done = v => { document.removeEventListener('keydown', onKey, true); el.remove(); resolve(v); };
    const onKey = e => { if (e.key === 'Escape') { e.preventDefault(); done(false); } else if (e.key === 'Enter') { e.preventDefault(); done(true); } };
    el.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) done(b.dataset.a === '1'); else if (e.target === el) done(false); });
    document.addEventListener('keydown', onKey, true);
    document.body.appendChild(el);
    setTimeout(() => el.querySelector('[data-a="0"]').focus(), 30);
  });
}

// Sahifalash tugmalari (natijalar jadvali uchun)
function aPager(page, pages, totalRows, perPage, fn) {
  if (pages <= 1) return `<div class="a-pager"><span>Jami: <b style="color:var(--text);">${totalRows}</b> ta yozuv</span></div>`;
  const from = (page - 1) * perPage + 1, to = Math.min(page * perPage, totalRows);
  const nums = [];
  for (let i = 1; i <= pages; i++) {
    if (i === 1 || i === pages || Math.abs(i - page) <= 1) nums.push(i);
    else if (nums[nums.length - 1] !== '…') nums.push('…');
  }
  return `<div class="a-pager"><span>${from}–${to} / <b style="color:var(--text);">${totalRows}</b> ta yozuv</span>
    <div class="a-pager-btns">
      <button ${page <= 1 ? 'disabled' : ''} onclick="${fn}(${page - 1})" aria-label="Oldingi">‹</button>
      ${nums.map(n => n === '…' ? `<button disabled>…</button>` : `<button class="${n === page ? 'on' : ''}" onclick="${fn}(${n})">${n}</button>`).join('')}
      <button ${page >= pages ? 'disabled' : ''} onclick="${fn}(${page + 1})" aria-label="Keyingi">›</button>
    </div></div>`;
}
function resultsGoPage(p) {
  S.rPage = p; renderResults();
  const t = document.querySelector('#adminContent .a-res-table'); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Natijalar sahifasi uchun KPI chiplar
function aChip(ic, c, val, label) {
  return `<div class="a-chip" style="--c:${c};"><span class="a-kpi-ic">${icon(ic, 18)}</span><div style="min-width:0;"><b>${val}</b><span>${label}</span></div></div>`;
}
function questionsGoPage(p) {
  S.qPage = p; renderQuestions();
  const t = document.querySelector('#adminContent .q-search'); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
