/* ==========================================================================
   TEAM APEX // DEMO — Storefront Interactions
   Test Guide Drawer, Click-to-Copy Credentials & Dialogflow Messenger Trigger
   ========================================================================== */

(function () {
  "use strict";

  var guideToggleBtn = document.getElementById("toggle-test-guide");
  var testDrawer = document.getElementById("test-cheat-sheet");
  var toastEl = document.getElementById("copy-toast");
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
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     Collapsible Test Guide Drawer
     ------------------------------------------------------------------------ */
  function setDrawerOpen(isOpen) {
    if (!guideToggleBtn || !testDrawer) return;
    guideToggleBtn.setAttribute("aria-expanded", String(isOpen));
    testDrawer.setAttribute("aria-hidden", String(!isOpen));
    testDrawer.classList.toggle("is-open", isOpen);

    var labelEl = guideToggleBtn.querySelector("span");
    if (labelEl) {
      labelEl.textContent = isOpen ? "Close Test Guide" : "Open Test Guide";
    }
  }

  if (guideToggleBtn && testDrawer) {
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
  function openChatWidget() {
    document.querySelector("df-messenger-chat-bubble")?.openChat();
  }

  document.querySelectorAll("[data-open-chat]").forEach(function (button) {
    button.addEventListener("click", openChatWidget);
  });

  /* ------------------------------------------------------------------------
     Click-to-Copy for Sandbox Order IDs & Credentials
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
            showToast("Value: " + value);
          }
        );
      } else {
        showToast("Value: " + value);
      }
    });
  });
})();
window.addEventListener('df-messenger-loaded', () => {
  const dfMessenger = document.querySelector('df-messenger');
  if (!dfMessenger) return;

  dfMessenger.renderCustomText(
    "Welcome to Team Apex Gaming! I'm your official Merch Assistant. What can I help you with today?",
    true
  );

  dfMessenger.renderCustomCard([
    {
      type: 'chips',
      options: [
        { text: 'Find Merch & Size' },
        { text: 'Track My Order' },
        { text: 'Return / Defect Help' },
        { text: 'Shipping & Drop FAQs' }
      ]
    }
  ]);
});