const WORKS = [
  {
    id: "hall",
    src: "images/booth-hall.jpg",
    cat: "360",
    title: "The carpet is down",
    note: "Red carpet, flight cases, and our name on the pedestal.",
    span: "wide",
    focus: "center",
  },
  {
    id: "traditional",
    src: "images/portrait-traditional.jpg",
    cat: "Portrait",
    title: "Traditional dress",
    note: "A portrait with our mark already in the corner.",
    span: "tall",
    focus: "center 15%",
  },
  {
    id: "gold",
    src: "images/open-gold.jpg",
    cat: "Booth",
    title: "Gold wall",
    note: "Open booth, guests close to the camera.",
    span: "tile",
    focus: "center",
  },
  {
    id: "studio",
    src: "images/portrait-studio.jpg",
    cat: "Portrait",
    title: "Studio sitting",
    note: "Occasion wear, a quiet background.",
    span: "tile",
    focus: "center 20%",
  },
  {
    id: "couple",
    src: "images/booth-couple.jpg",
    cat: "360",
    title: "Two on the platform",
    note: "The LED wall, the ring light, the turn.",
    span: "tile",
    focus: "center 30%",
  },
  {
    id: "guests",
    src: "images/booth-guests.jpg",
    cat: "360",
    title: "A full platform",
    note: "Friends on the glass, light under their feet.",
    span: "wide",
    focus: "center",
  },
  {
    id: "occasion",
    src: "images/portrait-occasion.jpg",
    cat: "Portrait",
    title: "Occasion dress",
    note: "From the photographs already saved with the site.",
    span: "tall",
    focus: "center 20%",
  },
  {
    id: "cyan",
    src: "images/booth-cyan.jpg",
    cat: "360",
    title: "Before anyone steps up",
    note: "The booth, dressed and waiting.",
    span: "tile",
    focus: "center",
  },
  {
    id: "gala",
    src: "images/open-gala.jpg",
    cat: "Booth",
    title: "At the gala",
    note: "Open booth beside a seated room.",
    span: "tile",
    focus: "center",
  },
  {
    id: "host",
    src: "images/event-host.jpg",
    cat: "Event",
    title: "From the floor",
    note: "A moment during the celebration.",
    span: "tile",
    focus: "center 20%",
  },
  {
    id: "founder",
    src: "images/founder.jpg",
    cat: "Event",
    title: "The case",
    note: "The flight case that arrives with our name.",
    span: "tile",
    focus: "center",
  },
];

const SERVICES = [
  {
    id: "360",
    title: "360 video booth",
    copy: "The platform, the LED wall, the slow turn. Guests leave with a film.",
    image: "images/booth-cyan.jpg",
    alt: "360 video booth with cyan LED strips and a red carpet",
  },
  {
    id: "booth",
    title: "Open style booth",
    copy: "A gold wall, props if you want them, prints people take back to the table.",
    image: "images/open-gold.jpg",
    alt: "Two guests in front of a gold open photo booth wall",
  },
  {
    id: "portrait",
    title: "Portrait sitting",
    copy: "Traditional dress, occasion wear, or a quiet studio sitting.",
    image: "images/portrait-traditional.jpg",
    alt: "Portrait in royal blue traditional dress with a white fan",
  },
  {
    id: "event",
    title: "Event coverage",
    copy: "The room, the speeches, the people who made the day.",
    image: "images/event-host.jpg",
    alt: "A host in a blue tuxedo holding a microphone toward the camera",
  },
];

const WINDOWS = ["Morning", "Afternoon", "Evening", "Late"];
const FILTERS = ["All", "360", "Booth", "Portrait", "Event"];
const LANES = ["360", "Booth", "Portrait", "Event"];

const state = {
  view: "house",
  filter: "All",
  lane: "360",
  fresh: [],
  lastBatch: [],
  month: startOfMonth(new Date()),
  step: 1,
  handed: false,
  booking: {
    service: "360",
    date: "",
    window: "",
    venue: "",
    name: "",
    phone: "",
    email: "",
    note: "",
  },
  light: -1,
  lightList: [],
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function startOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function iso(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function pretty(isoDate) {
  if (!isoDate) return "Not chosen";
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-AU", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function serviceById(id) {
  return SERVICES.find((item) => item.id === id);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function show(view) {
  state.view = view;
  $$(".view").forEach((section) => {
    section.hidden = section.id !== view;
  });
  $$("[data-nav]").forEach((link) => {
    if (link.classList.contains("brand")) return;
    link.setAttribute("aria-current", link.dataset.nav === view ? "page" : "false");
  });
  const titles = {
    house: "Elegance Imagery — House preview",
    collection: "Collection — Elegance Imagery",
    reserve: "Reserve — Elegance Imagery",
    studio: "Upload — Elegance Imagery",
    visit: "Visit — Elegance Imagery",
  };
  document.title = titles[view] || titles.house;
  if (location.hash !== `#${view}`) history.replaceState(null, "", `#${view}`);
  window.scrollTo(0, 0);
  closeMenu();
  if (view === "reserve") renderReserve();
  if (view === "collection") renderCollection();
  if (view === "studio") renderStudio();
}

function closeMenu() {
  const links = $("#links");
  const menu = $("#menu");
  links.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
}

function printMarkup(work, span) {
  const media = work.video
    ? `<video src="${escapeHtml(work.src)}" muted playsinline></video>`
    : `<img src="${escapeHtml(work.src)}" alt="${escapeHtml(work.title)}" style="object-position:${escapeHtml(work.focus || "center")}" />`;
  const pip = work.fresh ? `<span class="fresh-pip">New</span>` : "";
  const remove = work.fresh
    ? `<button type="button" class="remove" data-remove="${escapeHtml(work.id)}">Remove</button>`
    : "";
  return `
    <article class="print ${span}">
      <button type="button" class="shot-btn" data-open="${escapeHtml(work.id)}">
        <span class="shot">${pip}<span class="edition">${escapeHtml(work.edition || "")}</span>${media}</span>
        <span class="meta">
          <span class="kicker">${escapeHtml(work.cat)}</span>
          <strong>${escapeHtml(work.title)}</strong>
          <em>${escapeHtml(work.note || "")}</em>
        </span>
      </button>
      ${remove}
    </article>`;
}

function renderServices() {
  $("#services").innerHTML = SERVICES.map(
      (item) => `
      <a class="service gloss" href="#reserve" data-nav="reserve" data-service="${item.id}">
        <span class="shot"><img src="${item.image}" alt="${escapeHtml(item.alt)}" /></span>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.copy)}</p>
      </a>`
    )
    .join("");
}

function renderStrip() {
  const list = [...state.fresh, ...WORKS].slice(0, 8);
  $("#strip").innerHTML = list
    .map((work, index) => printMarkup({ ...work, edition: String(index + 1).padStart(2, "0") }, "tile"))
    .join("");
}

function renderFilters() {
  $("#filters").innerHTML = FILTERS.map(
    (name) =>
      `<button type="button" role="tab" data-filter="${name}" aria-selected="${
        state.filter === name ? "true" : "false"
      }">${name}</button>`
  ).join("");
}

function renderCollection() {
  renderFilters();
  const fresh = state.fresh.filter((work) => state.filter === "All" || work.cat === state.filter);
  const base = WORKS.filter((work) => state.filter === "All" || work.cat === state.filter);
  const arrived = $("#arrived");
  if (fresh.length) {
    arrived.innerHTML = `
      <div class="arrived">
        <h2>Just arrived</h2>
        <p class="studio-note">In this preview only. Refreshing the page clears them. The live gallery is unchanged.</p>
        <div class="arrived-grid">
          ${fresh.map((work) => printMarkup(work, "tile")).join("")}
        </div>
      </div>`;
  } else {
    arrived.innerHTML = "";
  }
  const filtering = state.filter !== "All";
  $("#wall").innerHTML = base
    .map((work, index) =>
      printMarkup(
        { ...work, edition: String(index + 1).padStart(2, "0") },
        filtering ? "tile" : work.span
      )
    )
    .join("");
}

function renderSummary() {
  const booking = state.booking;
  const service = serviceById(booking.service);
  $("#summary").innerHTML = `
    <p class="eyebrow">Your card</p>
    <h2>${escapeHtml(service ? service.title : "Reservation")}</h2>
    <dl>
      <div><dt>When</dt><dd>${escapeHtml(booking.date ? pretty(booking.date) : "Choose a day")}</dd></div>
      <div><dt>Time</dt><dd>${escapeHtml(booking.window || "Choose a window")}</dd></div>
      <div><dt>Where</dt><dd>${escapeHtml(booking.venue || "Venue still open")}</dd></div>
      <div><dt>Name</dt><dd>${escapeHtml(booking.name || "—")}</dd></div>
      <div><dt>Phone</dt><dd>${escapeHtml(booking.phone || "—")}</dd></div>
      <div><dt>Pay</dt><dd>Your existing checkout</dd></div>
    </dl>`;
}

function calendarMonthLabel() {
  return state.month.toLocaleDateString("en-AU", { month: "long", year: "numeric" });
}

function renderCalendar() {
  const year = state.month.getFullYear();
  const month = state.month.getMonth();
  const first = new Date(year, month, 1);
  const lead = (first.getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const min = startOfMonth(today);
  const cells = [];
  for (let i = 0; i < lead; i += 1) cells.push("<span></span>");
  for (let day = 1; day <= days; day += 1) {
    const date = new Date(year, month, day);
    const value = iso(date);
    const past = date < today;
    const pressed = state.booking.date === value ? "true" : "false";
    cells.push(
      `<button type="button" class="day" data-date="${value}" aria-pressed="${pressed}" ${
        past ? "disabled" : ""
      }>${day}</button>`
    );
  }
  const prevDisabled = state.month <= min ? "disabled" : "";
  return `
    <div class="calendar-head">
      <button type="button" class="icon-btn" id="prev-month" aria-label="Previous month" ${prevDisabled}>‹</button>
      <strong>${escapeHtml(calendarMonthLabel())}</strong>
      <button type="button" class="icon-btn" id="next-month" aria-label="Next month">›</button>
    </div>
    <div class="weekdays">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
      .map((day) => `<span>${day}</span>`)
      .join("")}</div>
    <div class="days">${cells.join("")}</div>
    <div class="windows">
      ${WINDOWS.map(
        (name) =>
          `<button type="button" data-window="${name}" aria-pressed="${
            state.booking.window === name ? "true" : "false"
          }">${name}</button>`
      ).join("")}
    </div>
    <label class="field"><span>Venue or suburb</span>
      <input id="venue" name="venue" autocomplete="address-level2" value="${escapeHtml(
        state.booking.venue
      )}" placeholder="The venue, or a suburb in Canberra" />
    </label>`;
}

function renderReserve() {
  const booking = state.booking;
  const label = $("#step-label");
  const stage = $("#reserve-stage");
  const next = $("#next");
  const back = $("#back");
  label.textContent = state.handed ? "Ready" : `Step ${state.step} of 4`;
  back.hidden = state.step === 1;
  next.hidden = state.handed;
  next.textContent = state.step === 4 ? "This is the checkout point" : "Continue";

  if (state.step === 1) {
    stage.innerHTML = `<div class="choices">${SERVICES.map((item) => {
      const pressed = booking.service === item.id ? "true" : "false";
      return `<button type="button" class="choice" data-service-pick="${item.id}" aria-pressed="${pressed}">
        <img src="${item.image}" alt="" />
        <span><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.copy)}</span></span>
      </button>`;
    }).join("")}</div>`;
  } else if (state.step === 2) {
    stage.innerHTML = renderCalendar();
  } else if (state.step === 3) {
    stage.innerHTML = `
      <div class="fields">
        <label class="field"><span>Your name</span>
          <input id="guest-name" autocomplete="name" value="${escapeHtml(booking.name)}" />
        </label>
        <label class="field"><span>Phone</span>
          <input id="guest-phone" autocomplete="tel" inputmode="tel" value="${escapeHtml(booking.phone)}" />
        </label>
        <label class="field"><span>Email</span>
          <input id="guest-email" autocomplete="email" inputmode="email" value="${escapeHtml(booking.email)}" />
        </label>
        <label class="field"><span>A line about the day, if you want</span>
          <textarea id="guest-note" placeholder="Optional. The current site makes this required. Here it can wait.">${escapeHtml(
            booking.note
          )}</textarea>
        </label>
      </div>`;
  } else {
    const service = serviceById(booking.service);
    stage.innerHTML = `
      <div class="gloss handoff" style="padding:22px">
        <p class="eyebrow">Same checkout as today</p>
        <h2 style="font-size:2.4rem">This is where we stop, on purpose.</h2>
        <p>If this were the live site, confirming would save the booking and open the checkout link your system already returns. No new way to pay is introduced here, and no card number is asked for.</p>
        <p>${escapeHtml(service.title)} · ${escapeHtml(pretty(booking.date))} · ${escapeHtml(
      booking.window
    )} · ${escapeHtml(booking.venue)}</p>
        <p>${escapeHtml(booking.name)} · ${escapeHtml(booking.phone)} · ${escapeHtml(booking.email)}</p>
      </div>`;
    if (state.handed) {
      next.hidden = true;
    }
  }
  renderSummary();
}

function setError(message) {
  $("#form-error").textContent = message || "";
}

function readStepThree() {
  const name = $("#guest-name");
  if (!name) return;
  state.booking.name = name.value.trim();
  state.booking.phone = $("#guest-phone").value.trim();
  state.booking.email = $("#guest-email").value.trim();
  state.booking.note = $("#guest-note").value.trim();
}

function validate() {
  const booking = state.booking;
  if (state.step === 1 && !booking.service) return "Choose the work first.";
  if (state.step === 2) {
    if (!booking.date) return "Choose a day.";
    if (!booking.window) return "Choose a time of day.";
    if (booking.venue.trim().length < 2) return "Add a venue or suburb.";
  }
  if (state.step === 3) {
    readStepThree();
    if (booking.name.length < 2) return "Add your name.";
    const digits = booking.phone.replace(/\D/g, "");
    if (digits.length < 8) return "Add a phone number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.email)) return "Add an email address.";
  }
  return "";
}

function niceName(filename) {
  const base = filename.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
  if (!base) return "Untitled";
  return base.charAt(0).toUpperCase() + base.slice(1);
}

function addFiles(fileList) {
  const files = [...fileList].filter((file) => {
    if (file.type.startsWith("image/") || file.type.startsWith("video/")) return true;
    return /\.(jpe?g|png|gif|webp|heic|heif|mov|mp4|webm)$/i.test(file.name);
  });
  if (!files.length) {
    toast("Those files are not photographs or video.");
    return;
  }
  const batch = files.map((file) => {
    const video = file.type.startsWith("video/") || /\.(mov|mp4|webm)$/i.test(file.name);
    return {
      id: `new-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      src: URL.createObjectURL(file),
      video,
      cat: state.lane,
      title: niceName(file.name),
      note: "Added just now, in this preview only.",
      fresh: true,
      focus: "center",
    };
  });
  state.lastBatch = batch.map((item) => item.id);
  state.fresh = [...batch, ...state.fresh];
  renderStrip();
  renderCollection();
  renderStudio();
  const count = batch.length;
  const word = count === 1 ? "photograph is" : "photographs are";
  toast(`${count} ${word} on the wall.`, true);
}

function undoLast() {
  if (!state.lastBatch.length) return;
  const ids = new Set(state.lastBatch);
  state.fresh.forEach((item) => {
    if (ids.has(item.id)) URL.revokeObjectURL(item.src);
  });
  state.fresh = state.fresh.filter((item) => !ids.has(item.id));
  state.lastBatch = [];
  renderStrip();
  renderCollection();
  renderStudio();
  toast("Taken back off the wall.");
}

let toastTimer = 0;
function toast(message, undo) {
  const node = $("#toast");
  node.innerHTML = `<span>${escapeHtml(message)}</span>${
    undo ? `<button type="button" id="undo">Undo</button>` : ""
  }`;
  node.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove("show"), undo ? 7000 : 3200);
}

function renderLanes() {
  $("#lanes").innerHTML = LANES.map(
    (lane) =>
      `<button type="button" data-lane="${lane}" aria-pressed="${
        state.lane === lane ? "true" : "false"
      }">${lane}</button>`
  ).join("");
}

function renderStudio() {
  renderLanes();
  const node = $("#studio-new");
  if (!state.fresh.length) {
    node.innerHTML = "";
    return;
  }
  node.innerHTML = `
    <h2>On the wall now</h2>
    <p class="studio-note">${state.fresh.length} added in this sitting. Open Collection to see them with the rest.</p>
    <div class="arrived-grid">
      ${state.fresh.map((work) => printMarkup(work, "tile")).join("")}
    </div>`;
}

function openLight(id) {
  const list = [
    ...state.fresh.filter((work) => state.view !== "collection" || state.filter === "All" || work.cat === state.filter),
    ...WORKS.filter((work) => state.view !== "collection" || state.filter === "All" || work.cat === state.filter),
  ];
  const index = list.findIndex((work) => work.id === id);
  if (index < 0) return;
  state.lightList = list;
  state.light = index;
  paintLight();
  $("#light").showModal();
}

function paintLight() {
  const work = state.lightList[state.light];
  if (!work) return;
  const figure = $("#light figure");
  const media = work.video
    ? `<video id="light-img" src="${escapeHtml(work.src)}" controls autoplay></video>`
    : `<img id="light-img" alt="${escapeHtml(work.title)}" src="${escapeHtml(work.src)}" />`;
  figure.innerHTML = `${media}<figcaption id="light-cap"><strong>${escapeHtml(
    work.title
  )}</strong><span>${escapeHtml(work.cat)} · ${escapeHtml(work.note || "")}</span></figcaption>`;
}

function stepLight(delta) {
  if (state.light < 0) return;
  const count = state.lightList.length;
  state.light = (state.light + delta + count) % count;
  paintLight();
}

function bind() {
  document.addEventListener("click", (event) => {
    const nav = event.target.closest("[data-nav]");
    if (nav) {
      event.preventDefault();
      if (nav.dataset.service) {
        state.booking.service = nav.dataset.service;
        state.step = 1;
        state.handed = false;
      }
      show(nav.dataset.nav);
      return;
    }
    const filter = event.target.closest("[data-filter]");
    if (filter) {
      state.filter = filter.dataset.filter;
      renderCollection();
      return;
    }
    const open = event.target.closest("[data-open]");
    if (open) {
      openLight(open.dataset.open);
      return;
    }
    const remove = event.target.closest("[data-remove]");
    if (remove) {
      const item = state.fresh.find((work) => work.id === remove.dataset.remove);
      if (item) URL.revokeObjectURL(item.src);
      state.fresh = state.fresh.filter((work) => work.id !== remove.dataset.remove);
      renderStrip();
      renderCollection();
      renderStudio();
      return;
    }
    if (event.target.id === "undo") undoLast();
  });

  $("#menu").addEventListener("click", () => {
    const links = $("#links");
    const open = links.classList.toggle("open");
    $("#menu").setAttribute("aria-expanded", open ? "true" : "false");
  });

  $("#ribbon-close").addEventListener("click", () => {
    $("#ribbon").hidden = true;
    sessionStorage.setItem("ei-ribbon", "hidden");
  });

  $("#next").addEventListener("click", () => {
    const error = validate();
    setError(error);
    if (error) return;
    if (state.step < 4) {
      state.step += 1;
      renderReserve();
      return;
    }
    state.handed = true;
    renderReserve();
    toast("Preview stops before payment. Your live checkout is unchanged.");
  });

  $("#back").addEventListener("click", () => {
    if (state.handed) {
      state.handed = false;
      state.step = 4;
    } else if (state.step > 1) {
      if (state.step === 3) readStepThree();
      state.step -= 1;
    }
    setError("");
    renderReserve();
  });

  $("#reserve-stage").addEventListener("click", (event) => {
    const pick = event.target.closest("[data-service-pick]");
    if (pick) {
      state.booking.service = pick.dataset.servicePick;
      renderReserve();
      return;
    }
    const day = event.target.closest("[data-date]");
    if (day) {
      state.booking.date = day.dataset.date;
      renderReserve();
      return;
    }
    const windowPick = event.target.closest("[data-window]");
    if (windowPick) {
      state.booking.window = windowPick.dataset.window;
      renderReserve();
      return;
    }
    if (event.target.id === "prev-month") {
      state.month = new Date(state.month.getFullYear(), state.month.getMonth() - 1, 1);
      renderReserve();
    }
    if (event.target.id === "next-month") {
      state.month = new Date(state.month.getFullYear(), state.month.getMonth() + 1, 1);
      renderReserve();
    }
  });

  $("#reserve-stage").addEventListener("input", (event) => {
    const fields = {
      venue: "venue",
      "guest-name": "name",
      "guest-phone": "phone",
      "guest-email": "email",
      "guest-note": "note",
    };
    const key = fields[event.target.id];
    if (!key) return;
    state.booking[key] = event.target.value;
    renderSummary();
  });

  $("#files").addEventListener("change", (event) => {
    addFiles(event.target.files);
    event.target.value = "";
  });
  $("#folder").addEventListener("change", (event) => {
    addFiles(event.target.files);
    event.target.value = "";
  });

  const drop = $("#drop");
  ["dragenter", "dragover"].forEach((name) => {
    drop.addEventListener(name, (event) => {
      event.preventDefault();
      drop.classList.add("is-over");
    });
  });
  ["dragleave", "drop"].forEach((name) => {
    drop.addEventListener(name, (event) => {
      event.preventDefault();
      drop.classList.remove("is-over");
    });
  });
  drop.addEventListener("drop", (event) => {
    addFiles(event.dataTransfer.files);
  });

  $("#lanes").addEventListener("click", (event) => {
    const lane = event.target.closest("[data-lane]");
    if (!lane) return;
    state.lane = lane.dataset.lane;
    renderLanes();
  });

  document.addEventListener("pointermove", (event) => {
    const card = event.target.closest(".gloss, .print");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--x", `${((event.clientX - rect.left) / rect.width) * 100}%`);
    card.style.setProperty("--y", `${((event.clientY - rect.top) / rect.height) * 100}%`);
  });

  $("#light-close").addEventListener("click", () => $("#light").close());
  $("#light-prev").addEventListener("click", () => stepLight(-1));
  $("#light-next").addEventListener("click", () => stepLight(1));
  document.addEventListener("keydown", (event) => {
    if (!$("#light").open) return;
    if (event.key === "ArrowRight") stepLight(1);
    if (event.key === "ArrowLeft") stepLight(-1);
  });

  window.addEventListener("hashchange", () => {
    const view = location.hash.replace("#", "");
    if (["house", "collection", "reserve", "studio", "visit"].includes(view)) show(view);
  });
}

function init() {
  if (sessionStorage.getItem("ei-ribbon") === "hidden") $("#ribbon").hidden = true;
  renderServices();
  renderStrip();
  renderCollection();
  renderLanes();
  bind();
  const initial = location.hash.replace("#", "");
  show(["house", "collection", "reserve", "studio", "visit"].includes(initial) ? initial : "house");
}

init();
