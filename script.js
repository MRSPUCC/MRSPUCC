// Officers: paste the real links here each semester. Leave empty to keep the button inactive.
var LINKS = { apply: "" };
Object.keys(LINKS).forEach(function (k) {
  var el = document.getElementById(k);
  if (el && LINKS[k]) {
    el.href = LINKS[k]; el.target = "_blank"; el.rel = "noopener noreferrer";
    el.removeAttribute("aria-disabled");
    el.removeAttribute("tabindex");
  } else if (el) {
    el.addEventListener("click", function (event) { event.preventDefault(); });
  }
});
var HOME_TITLE = document.title;
var nav = document.getElementById("site-nav");
var toggle = document.querySelector(".nav-toggle");
var firstRoute = true;

function setMenu(open) {
  if (open) {
    nav.classList.remove("closing");
    nav.classList.add("open");
  } else if (nav.classList.contains("open")) {
    nav.classList.remove("open");
    nav.classList.add("closing");
    window.setTimeout(function () { nav.classList.remove("closing"); }, 430);
  }
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
toggle.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

document.querySelectorAll(".faq-list details").forEach(function (detail) {
  var answer = detail.querySelector("p");
  var summary = detail.querySelector("summary");

  detail.addEventListener("toggle", function () {
    if (!detail.open || reduceMotion.matches) return;
    answer.animate(
      [{ opacity: 0, transform: "translateY(-18px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 420, easing: "cubic-bezier(.22,.78,.24,1)", fill: "backwards" }
    );
  });

  summary.addEventListener("click", function (event) {
    if (!detail.open || reduceMotion.matches) return;
    event.preventDefault();
    var closing = answer.animate(
      [{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(-18px)" }],
      { duration: 260, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" }
    );
    closing.onfinish = function () {
      detail.open = false;
      closing.cancel();
    };
  });
});

function route() {
  var h = (location.hash || "#home").slice(1);
  if (!document.getElementById("v-" + h)) h = "home";
  document.querySelectorAll(".view").forEach(function (v) { v.hidden = v.id !== "v-" + h; });
  var activeView = document.getElementById("v-" + h);
  if (!firstRoute) {
    activeView.classList.remove("view-enter");
    void activeView.offsetWidth;
    activeView.classList.add("view-enter");
  }
  document.querySelectorAll(".bar a").forEach(function (a) {
    if (a.getAttribute("href") === "#" + h) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  var heading = document.querySelector("#v-" + h + " h1");
  document.title = h === "home" ? HOME_TITLE : heading.textContent + " | MRSP-UCC";
  setMenu(false);
  window.scrollTo(0, 0);
  if (!firstRoute) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
  firstRoute = false;
}
window.addEventListener("hashchange", route);
route();