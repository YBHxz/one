/* YBH Arcade — home page interactions (vanilla JS, no dependencies) */
(function () {
  "use strict";

  // Mobile nav toggle
  var navToggle = document.querySelector(".nav-toggle");
  var navMenu = document.querySelector(".nav-menu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var open = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Category dropdown (desktop + mobile)
  var drop = document.querySelector(".has-drop");
  var dropToggle = document.querySelector(".drop-toggle");
  if (drop && dropToggle) {
    dropToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      drop.classList.toggle("open");
    });
    document.addEventListener("click", function (e) {
      if (!drop.contains(e.target)) drop.classList.remove("open");
    });
  }

  // FAQ accordion
  var faqButtons = document.querySelectorAll(".faq-q");
  faqButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".faq-item");
      var open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  // Category product filter (players / style / footprint)
  var filterBar = document.querySelector("[data-filter-bar]");
  if (filterBar) {
    var cards = Array.prototype.slice.call(document.querySelectorAll("[data-product-card]"));
    var emptyNote = document.querySelector("[data-empty-note]");
    var state = { players: "all", style: "all", size: "all" };

    function applyFilters() {
      var visible = 0;
      cards.forEach(function (card) {
        var ok =
          (state.players === "all" || card.dataset.players === state.players) &&
          (state.style === "all" || card.dataset.style === state.style) &&
          (state.size === "all" || card.dataset.size === state.size);
        card.style.display = ok ? "" : "none";
        if (ok) visible++;
      });
      if (emptyNote) emptyNote.classList.toggle("show", visible === 0);
    }

    filterBar.querySelectorAll(".filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var group = btn.dataset.group;
        var value = btn.dataset.value;
        state[group] = value;
        filterBar.querySelectorAll('.filter-btn[data-group="' + group + '"]').forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        applyFilters();
      });
    });
  }

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
