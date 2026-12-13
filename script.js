/* ==========================================================================
   Team Apex Gaming — Interactive Merch Assistant Concept Demo
   Client Interactions & Dialogflow Messenger Integration Hooks
   ========================================================================== */

(function () {
  "use strict";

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
    }, 3200);
  }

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

  function openMerchAssistant() {
    var chatBubble = document.querySelector("df-messenger-chat-bubble");
    chatBubble?.openChat();

    if (!chatBubble) {
      showToast("Dialogflow Messenger embed not mounted yet. Paste the <df-messenger> snippet before </body>.");
    }
  }

  var chatTriggers = document.querySelectorAll("[data-open-chat]");
  chatTriggers.forEach(function (button) {
    button.addEventListener("click", openMerchAssistant);
  });

  var copyButtons = document.querySelectorAll("[data-copy]");
  copyButtons.forEach(function (button) {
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
