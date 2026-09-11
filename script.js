/* =========================================================
   MoonHair — interactions
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Current year in footer ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Header shadow on scroll ---------- */
  var header = document.getElementById("siteHeader");
  var toTop = document.getElementById("toTop");
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("scrolled", y > 8);
    if (toTop) toTop.classList.toggle("show", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Back to top ---------- */
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Mobile nav ---------- */
  var navToggle = document.getElementById("navToggle");
  var nav = document.getElementById("mainNav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      navToggle.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Active nav link via scrollspy ---------- */
  var navLinks = nav ? Array.prototype.slice.call(nav.querySelectorAll("a")) : [];
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href");
      return id && id.charAt(0) === "#" ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = "#" + entry.target.id;
            navLinks.forEach(function (l) {
              l.classList.toggle("is-active", l.getAttribute("href") === id);
            });
          }
        });
      },
      { threshold: 0.5, rootMargin: "-30% 0px -50% 0px" }
    );
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Inspiration filter ---------- */
  var chips = document.querySelectorAll(".chip");
  var cards = document.querySelectorAll(".inspo-card");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.classList.remove("is-active"); });
      chip.classList.add("is-active");
      var filter = chip.getAttribute("data-filter");
      cards.forEach(function (card) {
        var cats = (card.getAttribute("data-cat") || "").split(" ");
        var show = filter === "all" || cats.indexOf(filter) !== -1;
        card.classList.toggle("hide", !show);
      });
    });
  });

  /* ---------- FAQ: close others when opening one ---------- */
  var faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (item.open) {
        faqItems.forEach(function (other) {
          if (other !== item) other.open = false;
        });
      }
    });
  });

  /* ---------- Booking form validation ---------- */
  var form = document.getElementById("bookingForm");
  var message = document.getElementById("formMessage");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var required = form.querySelectorAll("[required]");
      var ok = true;
      required.forEach(function (field) {
        var empty = !field.value.trim();
        field.classList.toggle("invalid", empty);
        if (empty) ok = false;
      });

      var consent = form.querySelector('input[name="consent"]');
      if (!ok) {
        showMessage("Vui lòng điền đầy đủ các mục bắt buộc (*).", "error");
        return;
      }
      if (consent && !consent.checked) {
        showMessage("Vui lòng đồng ý để MoonHair liên hệ xác nhận lịch hẹn.", "error");
        return;
      }
      var name = (form.querySelector("#name") || {}).value || "bạn";
      showMessage(
        "Cảm ơn " + name.trim() + "! MoonHair đã nhận yêu cầu và sẽ liên hệ để xác nhận lịch hẹn sớm nhất.",
        "success"
      );
      form.reset();
    });

    form.querySelectorAll("[required]").forEach(function (field) {
      field.addEventListener("input", function () { field.classList.remove("invalid"); });
      field.addEventListener("change", function () { field.classList.remove("invalid"); });
    });
  }

  function showMessage(text, type) {
    if (!message) return;
    message.textContent = text;
    message.className = "form-message " + type;
    message.hidden = false;
    message.scrollIntoView({ behavior: "smooth", block: "center" });
  }
})();
