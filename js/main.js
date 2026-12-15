/* פברז'ה – סוויטת יוקרה | אתר לדוגמה
   כל הטקסטים והמספרים לקוחים מדף המתחם בצימרטופ ומהלוגו ששלח המארח. */

const photo = (k) => `img/photos/${k}.jpg`;

// ---------- הגדרות ----------
const BIZ = {
  phone: "052-9125265",
  wa: "972529125265",            // לבדוק שיש וואטסאפ במספר
  host: "לידור",
  lat: 33.012945, lng: 35.22952,   // מהסיכה בגוגל מפות
  reviewsUrl: "https://www.zimertop.co.il/zimmer/Faberge/reviews.html",
};

// תמונות הפתיחה
const HERO = ["entrance"];

// קרוסלת הסוויטה (פנים)
const SUITE = [
  ["living", "סלון"], ["kitchen", "מטבח מאובזר"], ["bedroom-1", "חדר שינה"],
  ["bedroom-2", "חדר שינה"], ["bathroom", "חדר רחצה"], ["living-2", "סלון"], ["coffee", "פינת קפה ותה"],
];

// החצר: כותרת + משפט מתוך התיאור שלהם
const YARD = [
  ["pool-day", "בריכה מחוממת ומקורה", "במרכז החצר ניצבת בריכה שקועה מחוממת ומקורה בחודשי החורף, כאשר לצידה ג'קוזי ספא שקוע גם כן המשלימים האחד את השני."],
  ["jacuzzi-day", "ג'קוזי ספא שקוע", "בחצר קיים מטבח חיצוני, ג'קוזי ספא שקוע, ובריכת שחיה מחוממת ומקורה מפנקת במיוחד."],
  ["poolside", "מיטות שיזוף ופינות ישיבה", "לשפת הבריכה ניצבות מיטות שיזוף פינות ישיבה, ערסלים ונדנדות."],
  ["outdoor-kitchen", "מטבח חוץ ופינת ברביקיו", "עם פינת ברביקיו מסודרת ומטבח חוץ מאובזר, עם משטח עבודה מסודר, כיור לנוחות מירבית, ארונות ומגירות לאחסון, מקרר יינות תנור ועוד.."],
  ["outdoor-dining-dusk", "פינת אוכל בחצר", "לצד המטבח החיצוני ניצבת פינת אוכל גדולה ומרווחת."],
  ["pergola", "פינג פונג ותאורת לילה", "החצר מעוצבת ומאובזרת בתאורה לילית, שולחן פינג פונג להנאת האורחים, ובעצי ועציצי נוי."],
  ["yard-night", "לא תוכלו להרגע מהנוף", "המתחם המפנק והפרטי משתרע על שטח של כ200 מ\"ר, מה שמשאיר חצר גדולה ומפוארת. מאובזרת בכל טוב."],
];

// הגלריה (כל התמונות)
const GALLERY = ["pool-day", "living", "jacuzzi-night", "bedroom-1", "lounge-pool", "kitchen", "pool-night",
  "breakfast", "outdoor-kitchen-dusk", "bathroom", "loungers", "living-2", "terrace-dusk", "coffee", "jacuzzi-day",
  "bedroom-2", "pergola", "poolside", "pool-jacuzzi-night", "breakfast-2", "outdoor-kitchen", "entrance", "yard-night", "outdoor-dining-dusk"];

// ביקורות מצימרטופ (כפי שנכתבו)
const REVIEWS = [
  ["אביחי טרוזמן", "29.10.2026", "רמה גבוהה", "צימר וילה אפשר לקרוא לזה גם וגם רמה סופר גבוהה נקי ומצוחצח כל המתקנים היו ברמה הכל עובד לא חסר כלום טלויזיות בכל חדר וגם בחצר היה מנגל היה חימום כשקר בחצר ובבית הבריכות מחוממות כן יש גם בריכה וגם ג׳קוזי עם ג׳אטים באמת ממליץ בחום אני בטוח יחזור שוב", "אביחי תודה רבה על המילים החמות שמחתי ואשמח שוב לארח אותכם :)"],
  ["עומר חלוה", "10.10.2026", "חוויה מושלמת בצימר", "אחלה אירוח, הכל נקי, מטוקטק ומאובזר ברמות הכי גבוהות", "עומר, תודה רבה שהתארחתם אצלנו :)"],
  ["Lior Hashay", "01.09.2026", "המלצה על סוויטת פברז׳ה", "בהגעה לוילה קיבלה את פנינו אישה מדהימה. הוילה נקייה ברמות ומאובזרת בכל מה שרק נדרש לשהות טובה. המתחם חוץ הוא מדהים הבריכה והגקוזי גדולים ומפנקים. בנוסף הבריכה מחוממת לטמפרטורה מושלמת שניתן להיכנס בכל שעות היום והלילה. יש נוף מהמם מהוילה והבונוס הכי גדול זה המארחים הנעימים שדואגים להכול מהכול!! ממליצה ובטוחה שאחזור!!", "ליאור תודה רבה על הפירגון, שמחתי לארח אותכם :)"],
  ["אלכס", "23.08.2026", "חופשת קיץ", "פעם שנייה שלנו בוילה הפעם בקיץ,זכינו להנאות לא רק מהמתחם אלא גם מהנוף!! הכל כמובן ברמה מאוד גבוהה!! תודה רבה לידור נהינו מאוד!!", ""],
  ["ליילה", "22.07.2026", "המלצה חמה על וילת פברז׳ה", "נהנינו מכל רגע! הווילה נקייה מבריקה, מרווחת ומאובזרת בכל מה שצריך. מתחם החוץ פשוט חלומי – בריכה כיפית, ג'קוזי מפנק ואווירה שקטה שמנתקת אותך מהכל. מעבר לזה, המארחים היו מקסימים בטירוף, קיבלו אותנו בלבביות ודאגו שלא יחסר לנו כלום. מקום מושלם למשפחות ולחברים, ממליצים מכל הלב ובטוח שנחזור! תודה רבה ללידור.", "ליילה תודה רבה כיף מאוד לשמוע ף, שמחתי לארח אתכם ואשמח לארח אתכם שוב :)"],
  ["מאיה אשכנזי אוחנה", "19.07.2026", "מקום מושלם. אין דברים כאלה", "פעם שנייה שהגענו. הכל מתוקתק, נקי, מסודר וכייפי. יין וחלב מחכים במקרר, חטיפים לילדים על השולחן. מטבח חוץ עם מנגל, כיור, מקרר וכל כלי ה״על האש״ שצריך. בריכה מדהימה עם טמפרטורה נהדרת, ליד ג׳קוזי מדהים לא פחות. בלילה נדלקים אורות צבעוניים במים. ולידור אפילו דאג לנטפליקס בחדרים!!!! לידור, אנחנו נבוא גם בשנה הבאה. אולי אפילו קודם :) תומר, מאיה, עפרי ועידו", "מאיה היקרה, שמחתי לארח אותכם שוב תודה רבה על המילים החמות וכמובן שאשמח תמיד לארח אותכם :)"],
  ["בני אשטו", "19.02.2026", "ללידור", "המקום של לידור פשוט מושלם ועלה על כל הציפיות שלנו, ואפילו הרבה מעבר לכך. כבר מהרגע שנכנסים מרגישים ריח נעים, ניקיון מוקפד ואווירה ביתית וחמימה שעוטפת אותך.עליזה שקיבלה את פנינו הייתה מקסימה, נעימה ומסבירת פנים, וגרמה לנו להרגיש רצויים מהרגע הראשון.כשראינו את התמונות לפני ההגעה חשבנו לעצמנו שאין סיכוי שהבריכה והג׳קוזי בגודל כזה הם פרטיים ,אבל במציאות הם אפילו מרשימים יותר: גדולים, מפנקים ופרטיים לחלוטין, עם פרטיות מלאה ושקט מוחלט.ניכר כי הושקעה מחשבה בכל פרט קטן החל מהפסיליטיס, דרך האבזור המלא ועד ציוד איכותי למנגל. הכול מתוחזק ברמה גבוהה מאוד.מרגישים שלידור שם את הלב והנשמה במקום, וזה מורגש בכל פינה. חוויה מושלמת, מומלץ בחום, ואין ספק שנחזור שוב", "בני היקר, חיממת לי את הלב עם הפירגון הענק שמחתי לארח אותכם וכמובן שאשמח תמיד לארח אותכם !!!"],
  ["שיראל", "12.02.2026", "מקום מושלםםם", "מקום מושלם אירוח מעל ועבר שירות מדהים נהנינו מכל רגע !!!!", "שיראל תודה רבה שבחרתם להתארח אצלנו :)"],
  ["אורן ביבס", "22.01.2026", "ואוו , וואו, וואו !", "אני והבת זוג שלי חגגנו שנה ביחד במתחם היפהפיה והמפואר של פרווזה , נהנו מאוד כל החוויה היית מושלמת וכיפית !המקום נראה הצגה מהפריט הכי קטן ועד להכי מפואר,קיבלנו סלון יפיפיה עם טלוויזיה ענקית ומערכת שמע מטורפת לערבי סרט", "אורן תודה רבה כיף לשמוע על החוויה שלכם בסוויטה שמחתי לארח אותכם :)"],
];

// ---------- עזרים ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = (text) => `https://wa.me/${BIZ.wa}${text ? "?text=" + encodeURIComponent(text) : ""}`;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

$$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
$$("[data-tel]").forEach((a) => { a.href = "tel:" + BIZ.phone.replace(/-/g, ""); });
$("#waze").href = `https://waze.com/ul?ll=${BIZ.lat},${BIZ.lng}&navigate=yes`;
$("#gmaps").href = `https://www.google.com/maps/search/?api=1&query=${BIZ.lat},${BIZ.lng}`;
$$("[data-reviews]").forEach((a) => { a.href = BIZ.reviewsUrl; a.target = "_blank"; a.rel = "noopener"; });


// ---------- hero intro: split title into letters ----------
(() => {
  const w = $(".hero h1 .word");
  w.innerHTML = [...w.textContent].map((c, i) => `<span class="ch" style="--i:${i};--n:${w.textContent.length}" aria-hidden="true">${c}</span>`).join("");
  document.body.classList.add("intro");
})();

// ---------- header ----------
const head = $(".head");
const onScroll = () => head.classList.toggle("solid", scrollY > innerHeight * 0.6);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

const drawer = $(".drawer");
const openDrawer = (o) => { drawer.classList.toggle("open", o); document.body.classList.toggle("no-scroll", o); $(".burger").setAttribute("aria-expanded", o); if (o) $(".drawer .x").focus(); };
$(".burger").onclick = () => openDrawer(true);
$(".drawer .x").onclick = () => openDrawer(false);
drawer.addEventListener("click", (e) => { if (e.target === drawer || e.target.closest("a")) openDrawer(false); });
addEventListener("keydown", (e) => { if (e.key === "Escape") { openDrawer(false); closeLb(); } });

// ---------- hero slideshow ----------
const hero = $(".hero");
HERO.forEach((k, i) => {
  const d = document.createElement("div");
  d.className = "slide" + (i === 0 ? " on" : "");
  d.style.backgroundImage = `url(${photo(k)})`;
  hero.prepend(d);
});
const slides = $$(".hero .slide").reverse();
let hi = 0;
if (!reduce && slides.length > 1) setInterval(() => { slides[hi].classList.remove("on"); hi = (hi + 1) % slides.length; slides[hi].classList.add("on"); }, 6000);

// ---------- suite carousel ----------
function carousel(root, items, auto) {
  const track = $(".track", root), dots = root.nextElementSibling;
  track.innerHTML = items.map(([k, c]) => `<figure><img src="${photo(k)}" alt="${esc(c)}" loading="lazy"></figure>`).join("");
  dots.innerHTML = items.map((_, i) => `<button aria-label="תמונה ${i + 1}"></button>`).join("");
  const cap = $(".cap span", root);
  let i = 0, t;
  const go = (n) => {
    i = (n + items.length) % items.length;
    track.style.transform = `translateX(${i * 100}%)`;   // RTL: positive moves left
    $$("button", dots).forEach((b, j) => b.classList.toggle("on", j === i));
    if (cap) cap.textContent = items[i][1];
  };
  $(".prev", root).onclick = () => { go(i - 1); reset(); };
  $(".next", root).onclick = () => { go(i + 1); reset(); };
  $$("button", dots).forEach((b, j) => (b.onclick = () => { go(j); reset(); }));
  let x0 = null;
  root.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  root.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { go(i + (dx > 0 ? 1 : -1)); reset(); } x0 = null; });
  const reset = () => { clearInterval(t); if (auto && !reduce) t = setInterval(() => go(i + 1), auto); };
  go(0); reset();
}
carousel($("#suite-car"), SUITE, 5000);

// ---------- yard split ----------
(() => {
  const pic = $("#yard .pic"), title = $("#yard h3"), text = $("#yard .txt p"), dots = $("#yard .dots"), box = $("#yard .fade-swap");
  pic.innerHTML = YARD.map(([k, h]) => `<img src="${photo(k)}" alt="${esc(h)}" loading="lazy">`).join("");
  dots.innerHTML = YARD.map((_, i) => `<button aria-label="${i + 1}"></button>`).join("");
  const imgs = $$("img", pic); let i = 0, t;
  const go = (n) => {
    i = (n + YARD.length) % YARD.length;
    imgs.forEach((im, j) => im.classList.toggle("on", j === i));
    $$("button", dots).forEach((b, j) => b.classList.toggle("on", j === i));
    box.classList.add("out");
    setTimeout(() => { title.textContent = YARD[i][1]; text.textContent = YARD[i][2]; box.classList.remove("out"); }, 300);
  };
  const reset = () => { clearInterval(t); if (!reduce) t = setInterval(() => go(i + 1), 6500); };
  $("#yard .yprev").onclick = () => { go(i - 1); reset(); };
  $("#yard .ynext").onclick = () => { go(i + 1); reset(); };
  $$("button", dots).forEach((b, j) => (b.onclick = () => { go(j); reset(); }));
  go(0); reset();
})();

// ---------- gallery + lightbox ----------
const gal = $(".gal"), FIRST = 9;
gal.innerHTML = GALLERY.map((k, i) => `<button data-i="${i}" ${i >= FIRST ? "hidden" : ""} aria-label="הגדלת תמונה"><img src="${photo(k)}" alt="" loading="lazy"></button>`).join("");
$("#more").onclick = (e) => { $$(".gal [hidden]").forEach((b) => (b.hidden = false)); e.currentTarget.remove(); };
const lb = $(".lb"), lbImg = $(".lb img"), lbCnt = $(".lb .cnt");
let li = 0, lastFocus;
const showLb = (n) => { li = (n + GALLERY.length) % GALLERY.length; lbImg.src = photo(GALLERY[li]); lbCnt.textContent = `${li + 1} / ${GALLERY.length}`; };
function closeLb() { if (!lb.classList.contains("open")) return; lb.classList.remove("open"); document.body.classList.remove("no-scroll"); lastFocus && lastFocus.focus(); }
gal.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; lastFocus = b; showLb(+b.dataset.i); lb.classList.add("open"); document.body.classList.add("no-scroll"); $(".lb .x").focus(); });
$(".lb .x").onclick = closeLb;
$(".lb .pv").onclick = () => showLb(li - 1);
$(".lb .nx").onclick = () => showLb(li + 1);
lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
addEventListener("keydown", (e) => { if (!lb.classList.contains("open")) return; if (e.key === "ArrowLeft") showLb(li + 1); if (e.key === "ArrowRight") showLb(li - 1); });

// ---------- reviews ----------
(() => {
  const row = $(".revs .row");
  row.innerHTML = REVIEWS.map(([n, d, h, t, r]) => `
    <article class="rv">
      <div class="q">”</div>
      <h4>${esc(h)}</h4>
      <p>${esc(t)}</p>
      <button class="rd" hidden>להמשך קריאה</button>
      ${r ? `<div class="reply"><b>תגובת ${BIZ.host}:</b> ${esc(r)}</div>` : ""}
      <div class="who"><div class="av">${esc(n.trim()[0])}</div><div class="nm">${esc(n)}</div><div class="stars" aria-label="5 מתוך 5">★★★★★</div><div class="dt">${d}</div></div>
    </article>`).join("");
  $$(".rv").forEach((c) => {
    const p = $("p", c), b = $(".rd", c);
    requestAnimationFrame(() => { if (p.scrollHeight > p.clientHeight + 2) b.hidden = false; });
    b.onclick = () => { c.classList.toggle("open"); b.textContent = c.classList.contains("open") ? "סגירה" : "להמשך קריאה"; };
  });
  const dots = $(".revs + .dots");
  let i = 0;
  const per = () => (innerWidth <= 600 ? 1 : innerWidth <= 900 ? 2 : 3);
  const pages = () => Math.max(1, REVIEWS.length - per() + 1);
  const draw = () => {
    dots.innerHTML = Array.from({ length: pages() }, (_, j) => `<button aria-label="${j + 1}" class="${j === i ? "on" : ""}"></button>`).join("");
    $$("button", dots).forEach((b, j) => (b.onclick = () => go(j)));
  };
  const go = (n) => {
    i = Math.min(Math.max(n, 0), pages() - 1);
    const card = $(".rv", row);
    row.style.transform = `translateX(${i * (card.offsetWidth + 18)}px)`;
    draw();
  };
  $(".revs .prev").onclick = () => go(i - 1);
  $(".revs .next").onclick = () => go(i + 1);
  let x0 = null;
  row.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  row.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(i + (dx > 0 ? 1 : -1)); x0 = null; });
  addEventListener("resize", () => go(i));
  go(0);
})();

// ---------- contact form -> WhatsApp ----------
const today = new Date().toISOString().slice(0, 10);
$$('.form input[type=date]').forEach((d) => (d.min = today));
$("#cin").addEventListener("change", (e) => { $("#cout").min = e.target.value; });
$(".form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const fmt = (v) => (v ? v.split("-").reverse().join(".") : "");
  const lines = [`שלום ${BIZ.host}, אשמח לבדוק זמינות בפברז'ה`];
  if (f.get("name")) lines.push("שם: " + f.get("name"));
  if (f.get("cin")) lines.push(`תאריכים: ${fmt(f.get("cin"))}${f.get("cout") ? " עד " + fmt(f.get("cout")) : ""}`);
  if (f.get("guests")) lines.push("מספר אורחים: " + f.get("guests"));
  if (f.get("msg")) lines.push(f.get("msg"));
  open(waLink(lines.join("\n")), "_blank", "noopener");
});




// ---------- cookie notice ----------
(() => {
  const c = $(".cookie"), KEY = "faberge-cookies";
  let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved) return;
  document.body.classList.add("cookie-open");
  setTimeout(() => { c.hidden = false; requestAnimationFrame(() => c.classList.add("in")); }, 1200);
  const close = (v) => { try { localStorage.setItem(KEY, v); } catch (e) {} c.classList.remove("in"); document.body.classList.remove("cookie-open"); setTimeout(() => (c.hidden = true), 400); };
  $(".ok", c).onclick = () => close("yes");
  $(".no", c).onclick = () => close("no");
})();

// ---------- accessibility ----------
const a11y = $(".a11y");
$(".a11y-btn").onclick = () => { const o = a11y.classList.toggle("open"); $(".a11y-btn").setAttribute("aria-expanded", o); };
$$(".a11y [data-cls]").forEach((b) => (b.onclick = () => { const on = document.body.classList.toggle(b.dataset.cls); b.setAttribute("aria-pressed", on); }));

// ---------- reveal on scroll ----------
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
$$(".rv-in").forEach((el) => io.observe(el));

// active link in drawer
const secs = $$("main section[id]");
const io2 = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) $$(".drawer a.l").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
secs.forEach((s) => io2.observe(s));
$("#year").textContent = new Date().getFullYear();
