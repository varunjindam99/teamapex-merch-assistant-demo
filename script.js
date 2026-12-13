/* ==========================================================================
   TAG // MERCH DEMO — Editorial Storefront Interactions
   Theme Toggle (localStorage), Test Guide Drawer, Clipboard & DF Messenger
   ========================================================================== */

(function () {
  "use strict";

  var THEME_STORAGE_KEY = "tag-merch-theme";
  var rootEl = document.documentElement;
  var themeToggleBtn = document.getElementById("theme-toggle");
  var guideToggleBtn = document.getElementById("toggle-test-guide");
  var cheatSheetDrawer = document.getElementById("test-cheat-sheet");
  var toastEl = document.getElementById("demo-toast");
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");

    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 3000);
  }

  /* ------------------------------------------------------------------------
     Light / Dark Theme Management (Default: Light)
     ------------------------------------------------------------------------ */
  function syncThemeButton(theme) {
    if (!themeToggleBtn) return;
    var isDark = theme === "dark";
    themeToggleBtn.setAttribute("aria-pressed", String(isDark));
    themeToggleBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");

    var labelEl = themeToggleBtn.querySelector(".theme-label");
    if (labelEl) {
      labelEl.textContent = isDark ? "Light" : "Dark";
    }
  }

  function applyTheme(theme) {
    var normalized = theme === "dark" ? "dark" : "light";
    rootEl.setAttribute("data-theme", normalized);
    syncThemeButton(normalized);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, normalized);
    } catch (e) {
      /* Ignore storage quota / privacy mode restrictions */
    }
  }

  // Sync button state with initial data-theme attribute (set in <head>)
  syncThemeButton(rootEl.getAttribute("data-theme") === "dark" ? "dark" : "light");

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", function () {
      var current = rootEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  /* ------------------------------------------------------------------------
     Collapsible Demo Test Cheat Sheet Drawer
     ------------------------------------------------------------------------ */
  function setDrawerOpen(isOpen) {
    if (!guideToggleBtn || !cheatSheetDrawer) return;
    guideToggleBtn.setAttribute("aria-expanded", String(isOpen));
    cheatSheetDrawer.setAttribute("aria-hidden", String(!isOpen));
    cheatSheetDrawer.classList.toggle("is-open", isOpen);

    var labelSpan = guideToggleBtn.querySelector("span");
    if (labelSpan) {
      labelSpan.textContent = isOpen ? "Close Test Guide" : "Open Test Guide";
    }
  }

  if (guideToggleBtn && cheatSheetDrawer) {
    guideToggleBtn.addEventListener("click", function () {
      var currentlyOpen = guideToggleBtn.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!currentlyOpen);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && guideToggleBtn.getAttribute("aria-expanded") === "true") {
        setDrawerOpen(false);
        guideToggleBtn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Dialogflow Messenger Chat Triggers
     ------------------------------------------------------------------------ */
  function openMerchAssistant() {
    var chatBubble = document.querySelector("df-messenger-chat-bubble");
    chatBubble?.openChat();

    if (!chatBubble) {
      showToast("Dialogflow Messenger widget is unavailable in this preview.");
    }
  }

  document.querySelectorAll("[data-open-chat]").forEach(function (button) {
    button.addEventListener("click", openMerchAssistant);
  });

  /* ------------------------------------------------------------------------
     Click-to-Copy for Sandbox Test Orders (#1001 - #1004)
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-copy]").forEach(function (button) {
    button.addEventListener("click", function () {
      var value = button.getAttribute("data-copy");
      if (!value) return;

      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(value).then(
          function () {
            showToast("Copied " + value + " to clipboard.");
          },
          function () {
            showToast("Copy ready: " + value);
          }
        );
      } else {
        showToast("Test value: " + value);
      }
    });
  });
})();
