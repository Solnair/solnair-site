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

// Missed-call calculator (home page)
(function () {
  var c = document.getElementById("calls"), v = document.getElementById("value"), r = document.getElementById("rate");
  var money = document.getElementById("calc-money"), jobs = document.getElementById("calc-jobs");
  if (!c || !v || !r) return;
  function n(el) { var x = parseFloat(el.value); return isNaN(x) || x < 0 ? 0 : x; }
  function update() {
    var j = n(c) * 52 / 12 * n(r) / 100;
    jobs.textContent = j < 10 ? j.toFixed(1) : String(Math.round(j));
    money.textContent = "$" + Math.round(j * n(v)).toLocaleString("en-US");
  }
  [c, v, r].forEach(function (el) { el.addEventListener("input", update); });
  update();
})();
