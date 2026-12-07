/* ===== EDIT THESE LINES ===== */
const BOOKING_URL = "https://cal.com/solnair/discovery-call";  // Cal.com Discovery Call booking page

// Loom embed links, one per system: https://www.loom.com/embed/VIDEO_ID
// Leave a slot empty and it shows "Walkthrough coming soon" (the home page demo stays hidden until "missed-call" is filled in).
const LOOM_LIBRARY = {
  "missed-call": "",
  "quote-follow-up": "",
  "online-booking": "",
  "review-requests": "",
  "monthly-report": "",
  "custom-systems": ""
};
/* ============================ */

// Mobile menu: the Menu button opens and closes the tab list
(function () {
  var header = document.querySelector(".site-header");
  var btn = document.querySelector(".menu-toggle");
  if (!header || !btn) return;
  function setOpen(open) {
    header.classList.toggle("menu-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  btn.addEventListener("click", function () { setOpen(btn.getAttribute("aria-expanded") !== "true"); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { setOpen(false); } });
  document.querySelectorAll("#main-nav a").forEach(function (a) { a.addEventListener("click", function () { setOpen(false); }); });
})();

// Booking buttons open the booking page in a new tab (without JavaScript they go to the Contact page)
if (BOOKING_URL) {
  document.querySelectorAll("a[data-booking]").forEach(function (a) {
    a.href = BOOKING_URL; a.target = "_blank"; a.rel = "noopener";
  });
}

// Videos: fill each slot that has a Loom link
document.querySelectorAll("[data-loom]").forEach(function (slot) {
  var url = LOOM_LIBRARY[slot.getAttribute("data-loom")];
  if (!url) return;
  var title = slot.getAttribute("data-title") || "Demo video";
  slot.innerHTML = '<iframe src="' + url + '" title="' + title + '" allowfullscreen></iframe>';
  slot.removeAttribute("role"); slot.removeAttribute("aria-label");
  var section = slot.closest("[data-hide-until-video]");
  if (section) section.hidden = false;
});

// Missed-call calculator (home page): each slider has a number box beside it, kept in sync.
// The number box can go past the slider's top end (a $12,000 job still counts); the slider just stays at max.
(function () {
  var ids = ["calls", "value", "rate"];
  var money = document.getElementById("calc-money"), jobs = document.getElementById("calc-jobs"), year = document.getElementById("calc-year"), peek = document.getElementById("calc-peek");
  var f = {};
  for (var i = 0; i < ids.length; i++) {
    var s = document.getElementById(ids[i]), b = document.getElementById(ids[i] + "-num");
    if (!s || !b) return;
    f[ids[i]] = { slider: s, box: b };
  }
  function dollars(x) { return "$" + Math.round(x).toLocaleString("en-US"); }
  function say(id, x) {
    if (id === "value") return dollars(x);
    if (id === "rate") return x + " percent";
    return x + " calls a week";
  }
  function num(id) {
    var x = parseFloat(f[id].box.value);
    if (isNaN(x) || x < 0) return 0;
    return id === "rate" ? Math.min(x, 100) : x;
  }
  function paint(id) {
    var s = f[id].slider, min = +s.min, max = +s.max;
    var x = Math.min(Math.max(num(id), min), max);
    s.style.setProperty("--pct", ((x - min) / (max - min) * 100) + "%");
    s.setAttribute("aria-valuetext", say(id, num(id)));
  }
  function update() {
    var j = num("calls") * 52 / 12 * num("rate") / 100;
    jobs.textContent = j < 10 ? j.toFixed(1) : String(Math.round(j));
    money.textContent = dollars(j * num("value"));
    if (year) year.textContent = dollars(j * num("value") * 12);
    if (peek) peek.textContent = money.textContent;
  }
  ids.forEach(function (id) {
    var s = f[id].slider, b = f[id].box;
    s.addEventListener("input", function () { b.value = s.value; paint(id); update(); });
    b.addEventListener("input", function () {
      var x = parseFloat(b.value);
      if (!isNaN(x)) s.value = Math.min(Math.max(x, +s.min), +s.max);
      paint(id); update();
    });
    b.addEventListener("change", function () {
      if (b.value === "" || isNaN(parseFloat(b.value))) b.value = s.value;
      else b.value = String(num(id));
      paint(id); update();
    });
    b.addEventListener("focus", function () { b.select(); });
    paint(id);
  });
  update();
})();
