/* Carolina Running Club. Schedule lives in data/runs.json; see README. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ROOT = document.body.dataset.root || "";
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Language ---------- */
const EN = {
  skip: "Skip to content", menu: "Menu",
  nav1: "Next run", nav2: "Route", nav3: "First time", nav4: "People", nav5: "FAQ",
  h1: "Come run with us in Alba Iulia", cta: "I'm in for the next run", see: "See the route",
  factWhere: "Where", factDist: "Distance", factCost: "Cost", factWeather: "Weather then",
  dist: "One lap or two, about 3 or 6 km", cost: "Free, at any pace",
  gcal: "Add to Google Calendar", ics: "Download for Apple Calendar", map: "Open the map", details: "Run details",
  formH: "Coming along?", formP: "Not required, you can simply turn up. It helps us know how many to wait for.",
  name: "Name", email: "Email", howmany: "How far?", one: "One lap", two: "Two laps", unsure: "I'll see there",
  send: "Count me in", privacy: "We only use your email for news about runs.",
  doneH: "See you there!", doneP: "Got it. Check Instagram on the day in case the place changes.",
  seasonH: "When we run", winter: "Winter", summer: "Summer", season: "Season",
  routeH: "One lap follows the star of the citadel", routeP: "We run through the moat of the Alba Carolina citadel, between the walls and the ravelins. Move the runner to see where you'd pass.",
  laps: "Number of laps", lap1: "One lap", lap2: "Two laps", scrub: "Where you are", pace: "Your pace",
  openRoute: "Open in Google Maps", credit: "Route drawn from real map data, for orientation. Map data ©",
  firstH: "Your first time goes like this", s1: "You arrive", s1p: "Come a few minutes early. Say hello and we'll take it from there.",
  s2: "We warm up", s2p: "All together, before the start. Nobody is watching how you do it.",
  s3: "We run", s3p: "One lap or two, at your own pace. We regroup at the end and wait for each other.",
  s4: "We stay", s4p: "For coffee, photos and a chat. Usually at Framm's.",
  quote: "“A few of us started, in the snow. We finished the year a whole community.”", quoteBy: "From our post on 31 December 2026,",
  logH: "Our latest runs", logP: "We closed 2026 with run number 89. The start moves around town, so check Instagram before you leave home.",
  l3: "Morning run with the kids", l3w: "Stadion Cetate", l2: "Run and coffee at Tucano", l1: "Secret Santa Run, number 89", l1w: "Piața Cetății",
  faqH: "Good to know",
  q1: "Do I need to be fast?", a1: "No. Run, jog or alternate with walking. What matters is that you come.",
  q2: "What does it cost?", a2: "Nothing. Regular runs are free. If a special event has a fee, we say so in advance.",
  q3: "Do I have to sign up?", a3: "No, you can just turn up. For the WhatsApp group, message us on Instagram or ask us after a run.",
  q4: "What should I bring?", a4: "Comfortable shoes, clothes for the weather, and water if you like.",
  q5: "Can I come alone?", a5: "Yes. Come a few minutes early and tell us it's your first time.",
  endH: "Come once. You'll see.", insta: "Follow us on Instagram", place: "Alba Iulia, Romania", archive: "Past runs", home: "Back to the homepage",
  close: "Close", prev: "Previous", nxt: "Next",
  satH: "Saturday, in the citadel moat", satP: "This is the main run of the week. We meet at the Obelisk, warm up together, then run one or two laps of the citadel moat.",
  satP2: "At the end we regroup and head for coffee, usually at Framm's. If the start moves that week, we announce it on Instagram.",
  wedH: "Wednesday evening, in summer", wedP: "While evenings are long, we also run midweek. We leave from Framm's Coffee and do the same lap of the moat, once or twice.",
  wedP2: "In winter there is no Wednesday run. We see you on Saturday at 10:00.",
  factWinter: "Winter", factSummer: "Summer", wedNone: "No run", sat9: "Saturday, 9:00", sat10: "Saturday, 10:00", wed20: "Wednesday, 20:00",
  obelisk: "Obelisc, unless Instagram says otherwise", framms: "Framm's Coffee",
  p1: "The whole group at the start", p2: "Warm-up before the run", p3: "Stretching before the run", p4: "The Carolina team", p5: "On the terrace after the run",
};
const DYN = {
  ro: {
    days: "ro-RO", at: "ora", in: "Mai sunt", d: ["zi", "zile"], h: ["oră", "ore"], m: ["minut", "minute"], and: "și", now: "Alergăm chiar acum",
    confirm: "Locul exact îl confirmăm pe ", rain: "șanse de ploaie", wind: "vânt", none: "Prognoza apare cu câteva zile înainte. Verifică Instagram.",
    sat: "Sâmbătă", wed: "Miercuri", from: "de la", lap: "Tura", start: "Obelisc, la start", near: "Lângă", min: "min", km: "km", total: "Cam {m} minute pentru {k} km",
    needName: "Scrie-ne numele tău.", needMail: "Verifică adresa de email, de exemplu ana@exemplu.ro.", fail: "Nu s-a trimis. Încearcă din nou sau scrie-ne pe Instagram.", sending: "Se trimite…",
    w: ["Senin", "Înnorat", "Ceață", "Ploaie", "Ninsoare", "Furtună"], title: "Alergare Carolina Running Club", cancelled: "Pauză săptămâna aceasta",
  },
  en: {
    days: "en-GB", at: "at", in: "", d: ["day", "days"], h: ["hour", "hours"], m: ["minute", "minutes"], and: "and", now: "We're running right now",
    confirm: "We confirm the exact place on ", rain: "chance of rain", wind: "wind", none: "The forecast appears a few days before. Check Instagram.",
    sat: "Saturday", wed: "Wednesday", from: "from", lap: "Lap", start: "Obelisc, at the start", near: "Near", min: "min", km: "km", total: "About {m} minutes for {k} km",
    needName: "Please tell us your name.", needMail: "Check the email address, for example ana@example.com.", fail: "It wasn't sent. Try again or message us on Instagram.", sending: "Sending…",
    w: ["Clear", "Cloudy", "Fog", "Rain", "Snow", "Storm"], title: "Carolina Running Club run", cancelled: "No run this week",
  },
};
const RO = {};
$$("[data-i]").forEach((e) => (RO[e.dataset.i] = e.textContent));
const roTitle = document.title;
let lang = "ro";
try { lang = localStorage.getItem("crc-lang") === "en" ? "en" : "ro"; } catch {}
const t = () => DYN[lang];
const word = (k) => (lang === "en" ? EN[k] : RO[k]) ?? EN[k];

/* ---------- Dates, always in Alba Iulia time ---------- */
const lastSunday = (y, month) => {
  const d = new Date(Date.UTC(y, month + 1, 0));
  return Date.UTC(y, month, d.getUTCDate() - d.getUTCDay());
};
const isDst = (dayUtc) => {
  const y = new Date(dayUtc).getUTCFullYear();
  return dayUtc >= lastSunday(y, 2) && dayUtc < lastSunday(y, 9);
};
/* A start is stored as a real instant plus its local calendar day. */
const instant = (dayUtc, hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  return dayUtc + (h - (isDst(dayUtc) ? 3 : 2)) * 36e5 + m * 6e4;
};
const DAY = 864e5;
const iso = (dayUtc) => new Date(dayUtc).toISOString().slice(0, 10);
const todayInAlba = (now) => {
  const s = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Bucharest" }).format(now);
  return Date.parse(`${s}T00:00:00Z`);
};
const isSummer = (dayUtc, cfg) => {
  const y = new Date(dayUtc).getUTCFullYear();
  const edge = (v, month) => (/^\d\d-\d\d$/.test(v || "") ? Date.parse(`${y}-${v}T00:00:00Z`) : lastSunday(y, month));
  return dayUtc >= edge(cfg.summerStart, 2) && dayUtc < edge(cfg.summerEnd, 9);
};
const nextRun = (cfg, only) => {
  const now = Date.now();
  const today = todayInAlba(now);
  for (let i = 0; i < 370; i++) {
    const day = today + i * DAY;
    const found = cfg.runs
      .filter((r) => (!only || r.id === only) && r.dayOfWeek === new Date(day).getUTCDay())
      .map((r) => {
        const x = (cfg.exceptions || []).find((e) => e.date === iso(day) && (!e.run || e.run === r.id)) || {};
        const time = x.time || r[isSummer(day, cfg) ? "summer" : "winter"];
        if (!time || x.cancelled) return null;
        const start = instant(day, time);
        return { ...r, ...x, id: r.id, day, time, start, end: start + r.durationMinutes * 6e4 };
      })
      .filter((r) => r && r.end > now)
      .sort((a, b) => a.start - b.start);
    if (found[0]) return found[0];
  }
  return null;
};

/* ---------- Next run ---------- */
const FALLBACK = {
  runs: [
    { id: "sambata", dayOfWeek: 6, winter: "10:00", summer: "09:00", durationMinutes: 75, place: "Obelisc", mapUrl: "https://www.google.com/maps/search/?api=1&query=46.0669391,23.575582", detailUrl: "runs/saturday-cetate-run.html" },
    { id: "miercuri", dayOfWeek: 3, winter: null, summer: "20:00", durationMinutes: 75, place: "Framm's Coffee", mapUrl: "https://www.google.com/maps/search/?api=1&query=Framm%27s%20Coffee%20Alba%20Iulia", detailUrl: "runs/wednesday-evening-run.html" },
  ],
};
let cfg = FALLBACK, run = null, weather = null;
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const fmt = (day, o) => new Intl.DateTimeFormat(t().days, { timeZone: "UTC", ...o }).format(day);
const set = (s, v) => $$(s).forEach((e) => (e.textContent = v));
const stamp = (ms) => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, "");

const count = () => {
  if (!run) return;
  let s = Math.floor((run.start - Date.now()) / 6e4);
  if (s <= 0) return set("[data-count]", t().now);
  const p = (n, w) => (n ? `${n} ${lang === "ro" && n >= 20 && (n % 100 === 0 || n % 100 >= 20) ? "de " : ""}${w[n === 1 ? 0 : 1]}` : "");
  const parts = [p(Math.floor(s / 1440), t().d), p(Math.floor(s / 60) % 24, t().h), s < 1440 ? p(s % 60, t().m) : ""].filter(Boolean);
  const txt = parts.join(` ${t().and} `);
  const one = lang === "ro" && /^(1 )/.test(txt);
  set("[data-count]", lang === "ro" ? `${one ? "Mai e" : t().in} ${txt}` : `${txt} to go`);
};
const paintRun = () => {
  if (!run) return;
  const long = cap(fmt(run.day, { weekday: "long", day: "numeric", month: "long" }));
  set("[data-day]", cap(fmt(run.day, { weekday: "long" })));
  set("[data-date]", fmt(run.day, { day: "numeric", month: "long" }));
  set("[data-long]", long);
  set("[data-time]", run.time.replace(/^0/, ""));
  set("[data-place]", run.place);
  set("[data-short]", `${cap(fmt(run.day, { weekday: "long" }))}, ${run.time.replace(/^0/, "")}`);
  $$("[data-confirm]").forEach((e) => (e.hidden = !!run.placeConfirmed));
  set("[data-confirm-text]", t().confirm);
  $$("[data-map]").forEach((e) => (e.href = run.mapUrl));
  $$("[data-detail]").forEach((e) => (e.href = ROOT + run.detailUrl));
  $$("[data-run-date]").forEach((e) => (e.value = `${iso(run.day)} ${run.time}`));
  const where = `${run.place}, Alba Iulia`, info = "https://www.instagram.com/carolina.running.club/";
  $$("[data-gcal]").forEach((e) => (e.href = `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: "TEMPLATE", text: t().title, dates: `${stamp(run.start)}/${stamp(run.end)}`, details: info, location: where })}`));
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Carolina Running Club//RO", "BEGIN:VEVENT", `UID:${run.id}-${iso(run.day)}@carolinarunningclub`, `DTSTAMP:${stamp(Date.now())}`, `DTSTART:${stamp(run.start)}`, `DTEND:${stamp(run.end)}`, `SUMMARY:${t().title}`, `LOCATION:${where.replace(/,/g, "\\,")}`, `DESCRIPTION:${info}`, "END:VEVENT", "END:VCALENDAR", ""].join("\r\n");
  $$("[data-ics]").forEach((e) => (e.href = `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`));
  count();
};
const paintWeather = () => {
  if (!weather) return;
  if (weather === "none") return set("[data-weather]", t().none);
  const { temp, rain, wind, code } = weather;
  const k = code <= 1 ? 0 : code <= 3 ? 1 : code <= 48 ? 2 : code >= 95 ? 5 : (code >= 71 && code <= 77) || code === 85 || code === 86 ? 4 : 3;
  set("[data-weather]", `${t().w[k]}, ${Math.round(temp)}°C, ${rain ?? 0}% ${t().rain}, ${t().wind} ${Math.round(wind)} km/h`);
};
const loadWeather = async () => {
  if (!$("[data-weather]") || !run) return;
  try {
    const d = iso(run.day);
    const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=46.0669&longitude=23.5756&hourly=temperature_2m,precipitation_probability,weather_code,wind_speed_10m&timezone=Europe%2FBucharest&start_date=${d}&end_date=${d}`);
    if (!r.ok) throw 0;
    const { hourly: h } = await r.json();
    const i = h.time.indexOf(`${d}T${run.time.slice(0, 2)}:00`);
    if (i < 0 || h.temperature_2m[i] == null) throw 0;
    weather = { temp: h.temperature_2m[i], rain: h.precipitation_probability[i], wind: h.wind_speed_10m[i], code: h.weather_code[i] };
  } catch { weather = "none"; }
  paintWeather();
};

/* ---------- Season switch ---------- */
const paintSeason = () => {
  const list = $("[data-season-list]");
  if (!list) return;
  const s = $("[name=season]:checked").value;
  list.replaceChildren(...cfg.runs.filter((r) => r[s]).sort((a, b) => a.dayOfWeek - b.dayOfWeek).map((r) => {
    const li = document.createElement("li"), b = document.createElement("b"), x = document.createElement("span");
    b.textContent = r[s].replace(/^0/, "");
    x.textContent = `${r.dayOfWeek === 6 ? t().sat : t().wed}, ${t().from} ${r.place}`;
    li.append(b, x);
    return li;
  }));
};

/* ---------- Route ---------- */
const PLACES = [[0, null], [0.155, "Ravelinul Sf. Francisc de Paola"], [0.29, "Ravelinul Trinitarienilor"], [0.39, "Bastionul Trinitarienilor"], [0.43, "Poarta a IV-a"], [0.582, "Ravelinul Sf. Carol"], [0.763, "Ravelinul Sf. Elisabeta"], [0.875, "Ravelinul Sf. Capistrano"], [0.942, "Poarta I"], [0.983, "Poarta a II-a"], [1, null]];
const LAP_KM = 2.8;
const map = $("[data-route]");
let paintRoute = () => {};
if (map) {
  const line = $(".run", map), second = $(".lap2", map), dot = $(".dot", map);
  const scrub = $("#scrub"), pace = $("#pace"), len = line.getTotalLength();
  [line, second].forEach((l) => (l.style.strokeDasharray = len));
  let playing = 0;
  paintRoute = () => {
    const laps = +$("[name=laps]:checked").value, pos = +scrub.value / 1000;
    const dist = pos * laps, lap = Math.min(laps, Math.floor(dist) + 1), f = pos === 1 ? 1 : dist % 1;
    line.style.strokeDashoffset = len * (1 - Math.min(1, dist));
    second.style.strokeDashoffset = len * (1 - Math.max(0, dist - 1));
    line.style.opacity = dist > 0 ? 1 : 0;
    second.style.opacity = dist > 1 ? 1 : 0;
    const p = line.getPointAtLength(f * len);
    dot.setAttribute("cx", p.x); dot.setAttribute("cy", p.y);
    const near = PLACES.reduce((a, b) => (Math.abs(b[0] - f) < Math.abs(a[0] - f) ? b : a))[1];
    const nf = new Intl.NumberFormat(t().days, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const here = `${nf.format(dist * LAP_KM)} km, ${near ? `${t().near.toLowerCase()} ${near}` : "Obelisc"}`;
    $("#scrub-out").textContent = here;
    scrub.setAttribute("aria-valuetext", `${laps > 1 ? `${t().lap} ${lap}, ` : ""}${here}`);
    scrub.style.setProperty("--p", `${pos * 100}%`);
    const sec = +pace.value, mm = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")} min/km`;
    $("#pace-out").textContent = mm;
    pace.setAttribute("aria-valuetext", mm);
    pace.style.setProperty("--p", `${((sec - pace.min) / (pace.max - pace.min)) * 100}%`);
    $("[data-total]").textContent = t().total.replace("{m}", Math.round((sec * LAP_KM * laps) / 60)).replace("{k}", laps * 3);
  };
  const play = () => {
    cancelAnimationFrame(playing);
    const laps = +$("[name=laps]:checked").value, t0 = performance.now(), ms = 3200 + laps * 1200;
    const step = (now) => {
      const x = Math.min(1, Math.max(0, now - t0) / ms);
      scrub.value = 1000 * (1 - Math.pow(1 - x, 3));
      paintRoute();
      if (x < 1) playing = requestAnimationFrame(step);
    };
    playing = requestAnimationFrame(step);
  };
  scrub.addEventListener("input", () => { cancelAnimationFrame(playing); paintRoute(); });
  pace.addEventListener("input", paintRoute);
  $$("[name=laps]").forEach((e) => e.addEventListener("change", () => (calm ? paintRoute() : play())));
  if (!calm) new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); play(); } }, { threshold: 0.45 }).observe(map);
}

/* ---------- Form ---------- */
const form = $("[data-form]");
if (form) {
  form.noValidate = true;
  const check = (input) => {
    const bad = !input.value.trim() || !input.checkValidity();
    input.setAttribute("aria-invalid", bad);
    const e = $(`#${input.id}-err`);
    e.hidden = !bad;
    e.textContent = bad ? (input.type === "email" ? t().needMail : t().needName) : "";
    return !bad;
  };
  const fields = $$(".field input", form);
  fields.forEach((i) => i.addEventListener("input", () => i.getAttribute("aria-invalid") === "true" && check(i)));
  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const bad = fields.filter((i) => !check(i));
    if (bad[0]) return bad[0].focus();
    const btn = $("button", form), fail = $("[data-fail]", form);
    fail.hidden = true; btn.disabled = true; btn.textContent = t().sending;
    try {
      const r = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(new FormData(form)) });
      if (!r.ok) throw 0;
      form.hidden = true;
      const done = $("[data-done]"); done.hidden = false; done.focus();
    } catch { fail.textContent = t().fail; fail.hidden = false; }
    btn.disabled = false; btn.textContent = word("send");
  });
}

/* ---------- Photos ---------- */
const box = $("dialog");
if (box) {
  const shots = $$("[data-full]"), img = $("img", box);
  let at = 0;
  const show = (i) => { at = (i + shots.length) % shots.length; img.src = shots[at].dataset.full; img.alt = $("img", shots[at]).alt; };
  shots.forEach((b, i) => b.addEventListener("click", () => { show(i); box.showModal(); }));
  $("[data-prev]", box).addEventListener("click", () => show(at - 1));
  $("[data-next]", box).addEventListener("click", () => show(at + 1));
  $("[data-close]", box).addEventListener("click", () => box.close());
  box.addEventListener("click", (e) => e.target === box && box.close());
  box.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); });
}

/* ---------- Header, menu, mobile bar ---------- */
const head = $(".head"), burger = $(".burger"), nav = $(".nav");
const onScroll = () => head.classList.toggle("solid", scrollY > 40);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
const menu = (open) => { nav.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
burger.addEventListener("click", () => menu(!nav.classList.contains("open")));
nav.addEventListener("click", (e) => e.target.closest("a") && menu(false));
addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { menu(false); burger.focus(); } });
const bar = $(".bar");
if (bar) {
  const seen = new Set();
  const io = new IntersectionObserver((es) => { es.forEach((e) => seen[e.isIntersecting ? "add" : "delete"](e.target)); bar.classList.toggle("show", !seen.size); });
  $$(".hero,.form,.foot").forEach((e) => io.observe(e));
}

/* ---------- Paint everything ---------- */
const paint = () => {
  document.documentElement.lang = lang;
  document.title = lang === "en" ? document.body.dataset.titleEn || roTitle : roTitle;
  $$("[data-i]").forEach((e) => (e.textContent = word(e.dataset.i)));
  $$("[data-alt]").forEach((e) => { e.dataset.ro ??= e.alt; e.alt = lang === "en" ? EN[e.dataset.alt] : e.dataset.ro; });
  $$("[data-log-date]").forEach((e) => (e.textContent = fmt(Date.parse(`${e.dateTime}T00:00:00Z`), { day: "numeric", month: "long" })));
  $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  paintRun(); paintWeather(); paintSeason(); paintRoute();
};
$$("[data-lang]").forEach((b) => b.addEventListener("click", () => {
  lang = b.dataset.lang;
  try { localStorage.setItem("crc-lang", lang); } catch {}
  paint();
}));
$$("[name=season]").forEach((e) => e.addEventListener("change", paintSeason));

const start = () => {
  run = nextRun(cfg, document.body.dataset.run);
  const s = $(`[name=season][value=${isSummer(todayInAlba(Date.now()), cfg) ? "summer" : "winter"}]`);
  if (s) s.checked = true;
  paint();
};
start();
fetch(`${ROOT}data/runs.json`, { cache: "no-store" }).then((r) => (r.ok ? r.json() : Promise.reject())).then((d) => { cfg = d; start(); }).catch(() => {}).finally(loadWeather);
setInterval(() => { if (run && run.end < Date.now()) { run = nextRun(cfg, document.body.dataset.run); paintRun(); loadWeather(); } else count(); }, 3e4);
