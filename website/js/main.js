/* TSM Techno Solution — sitewide behaviour
   Mobile nav · sticky header shadow · FAQ accordions · quote form validation */
(function () {
  "use strict";

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* ---------- Sticky header shadow ---------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-stuck", window.scrollY > 4);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- FAQ accordions ---------- */
  document.querySelectorAll(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      btn.setAttribute("aria-expanded", expanded ? "false" : "true");
      if (panel) panel.hidden = expanded;
    });
  });

  /* ---------- Quote form validation (contact.html) ---------- */
  var form = document.getElementById("quote-form");
  if (form) {
    var setError = function (field, message) {
      var input = form.querySelector("[name='" + field + "']");
      var errorEl = document.getElementById("error-" + field);
      if (input) input.setAttribute("aria-invalid", message ? "true" : "false");
      if (errorEl) errorEl.textContent = message || "";
    };

    form.addEventListener("submit", function (e) {
      var data = new FormData(form);
      var valid = true;

      var name = String(data.get("name") || "").trim();
      if (name.length < 2) { setError("name", "Please enter your name."); valid = false; }
      else setError("name", "");

      var phone = String(data.get("phone") || "").replace(/[\s\-()]/g, "");
      if (!/^(\+91)?[6-9]\d{9}$/.test(phone)) {
        setError("phone", "Enter a valid 10-digit Indian mobile number.");
        valid = false;
      } else setError("phone", "");

      var city = String(data.get("city") || "").trim();
      if (city.length < 2) { setError("city", "Please enter your city."); valid = false; }
      else setError("city", "");

      var need = String(data.get("need") || "");
      if (!need) { setError("need", "Please choose what you need."); valid = false; }
      else setError("need", "");

      if (!valid) {
        e.preventDefault();
        var firstInvalid = form.querySelector("[aria-invalid='true']");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      /* No backend yet: hand the enquiry to WhatsApp with everything prefilled.
         Replace this block with a POST to your form endpoint when available
         (see README.md → "Connecting the quote form"). */
      e.preventDefault();
      var lines = [
        "Hi TSM Techno, I need a quote.",
        "Name: " + name,
        "Phone: " + phone,
        "City: " + city,
        "Machine: " + (String(data.get("machine") || "").trim() || "Not sure"),
        "Need: " + need
      ];
      var message = String(data.get("message") || "").trim();
      if (message) lines.push("Details: " + message);

      var url = "https://api.whatsapp.com/send?phone=+919513806666&text=" +
        encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");

      var success = document.getElementById("form-success");
      if (success) {
        success.hidden = false;
        success.focus();
      }
      form.reset();
    });
  }
})();
