/* HRB Auto Shipping — site interactions (vanilla JS, no dependencies beyond AOS + Lucide) */
(function () {
  "use strict";

  var doc = document;

  /* JS is running: release the no-JS visibility fallback so AOS can animate */
  doc.documentElement.classList.remove("no-js");

  var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var scrollBehavior = reduceMotion ? "auto" : "smooth";

  /* Icons ------------------------------------------------------------------ */
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }

  /* Scroll animations (AOS) ------------------------------------------------
     Reduced motion keeps AOS active for a short opacity-only reveal; the
     reduced-motion CSS removes all translation/scale transforms. */
  if (window.AOS) {
    window.AOS.init({
      duration: reduceMotion ? 300 : 650,
      easing: "ease-out-cubic",
      once: true,
      offset: 70
    });
  } else {
    doc.querySelectorAll("[data-aos]").forEach(function (el) {
      el.removeAttribute("data-aos");
    });
  }

  /* Footer year ------------------------------------------------------------ */
  var yearEl = doc.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Header scroll shadow --------------------------------------------------- */
  var header = doc.getElementById("siteHeader");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Services dropdown ------------------------------------------------------ */
  var dropdown = doc.querySelector(".nav__item--has-menu");
  if (dropdown) {
    var toggle = dropdown.querySelector(".nav__toggle");
    var menu = dropdown.querySelector(".nav__menu");
    if (toggle && menu) {
      var canHover = function () {
        return window.matchMedia("(hover: hover) and (min-width: 1081px)").matches;
      };
      var openDropdown = function () {
        dropdown.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
      };
      var closeDropdown = function () {
        dropdown.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      };
      var hoverOpenedAt = 0;

      toggle.addEventListener("click", function (e) {
        e.stopPropagation();
        if (dropdown.classList.contains("is-open") && Date.now() - hoverOpenedAt < 400) {
          return;
        }
        if (dropdown.classList.contains("is-open")) closeDropdown();
        else openDropdown();
      });

      toggle.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          openDropdown();
          var first = menu.querySelector("a");
          if (first) first.focus();
        }
      });

      dropdown.addEventListener("mouseenter", function () {
        if (canHover()) {
          openDropdown();
          hoverOpenedAt = Date.now();
        }
      });
      dropdown.addEventListener("mouseleave", function () {
        if (canHover()) closeDropdown();
      });

      doc.addEventListener("click", function (e) {
        if (!dropdown.contains(e.target)) closeDropdown();
      });

      doc.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && dropdown.classList.contains("is-open")) {
          closeDropdown();
          toggle.focus();
        }
      });

      dropdown.addEventListener("focusout", function (e) {
        if (e.relatedTarget && !dropdown.contains(e.relatedTarget)) closeDropdown();
      });
    }
  }

  /* Mobile navigation ------------------------------------------------------ */
  var navToggle = doc.querySelector(".nav-toggle");
  var mobileNav = doc.getElementById("mobileNav");
  if (navToggle && mobileNav) {
    var closeTimer = null;

    var openMobile = function () {
      window.clearTimeout(closeTimer);
      mobileNav.hidden = false;
      window.requestAnimationFrame(function () {
        mobileNav.classList.add("is-open");
      });
      navToggle.setAttribute("aria-expanded", "true");
      navToggle.setAttribute("aria-label", "Close menu");
      doc.body.classList.add("no-scroll");
      var firstLink = mobileNav.querySelector("a");
      if (firstLink) {
        window.setTimeout(function () {
          firstLink.focus();
        }, 60);
      }
    };

    var closeMobile = function (returnFocus) {
      mobileNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open menu");
      doc.body.classList.remove("no-scroll");
      closeTimer = window.setTimeout(function () {
        mobileNav.hidden = true;
      }, 240);
      if (returnFocus) navToggle.focus();
    };

    navToggle.addEventListener("click", function () {
      if (navToggle.getAttribute("aria-expanded") === "true") closeMobile(true);
      else openMobile();
    });

    doc.addEventListener("keydown", function (e) {
      if (!mobileNav.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        closeMobile(true);
        return;
      }
      if (e.key === "Tab") {
        var focusables = [navToggle].concat(
          Array.prototype.slice.call(mobileNav.querySelectorAll("a[href], button:not([disabled])"))
        );
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && doc.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && doc.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1080 && navToggle.getAttribute("aria-expanded") === "true") {
        closeMobile(false);
      }
    });
  }

  /* Destination region filter --------------------------------------------- */
  var filterBar = doc.querySelector("[data-dest-filter]");
  if (filterBar) {
    var filterButtons = Array.prototype.slice.call(filterBar.querySelectorAll("[data-filter]"));
    var panels = Array.prototype.slice.call(doc.querySelectorAll("[data-region]"));
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var value = btn.getAttribute("data-filter");
        filterButtons.forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        panels.forEach(function (panel) {
          panel.hidden = !(value === "all" || panel.getAttribute("data-region") === value);
        });
      });
    });
  }

  /* Quote form destination country dropdown -------------------------------- */
  var destinationSelect = doc.getElementById("qDestination");
  if (destinationSelect && Array.isArray(window.HRB_COUNTRIES)) {
    var countryFragment = doc.createDocumentFragment();
    window.HRB_COUNTRIES.forEach(function (name) {
      var option = doc.createElement("option");
      option.value = name;
      option.textContent = name;
      countryFragment.appendChild(option);
    });
    destinationSelect.appendChild(countryFragment);
  }

  /* Quote form prefill from URL (?method=roro|container) ------------------- */
  var methodSelect = doc.getElementById("qMethod");
  if (methodSelect) {
    try {
      var params = new URLSearchParams(window.location.search);
      var methodParam = (params.get("method") || "").toLowerCase();
      if (methodParam === "roro" || methodParam === "ro-ro") methodSelect.value = "ro-ro";
      else if (methodParam === "container") methodSelect.value = "container";
    } catch (err) {
      /* older browsers without URLSearchParams: skip prefill */
    }
  }

  /* Forms ------------------------------------------------------------------ */
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function clearError(input) {
    var field = input.closest(".field");
    if (!field) return;
    field.classList.remove("is-invalid");
    input.removeAttribute("aria-invalid");
    var errorEl = field.querySelector(".field__error");
    if (errorEl) {
      errorEl.textContent = "";
      errorEl.hidden = true;
    }
    input.removeAttribute("aria-describedby");
  }

  function showError(input, message) {
    var field = input.closest(".field");
    if (!field) return;
    field.classList.add("is-invalid");
    input.setAttribute("aria-invalid", "true");
    var errorEl = field.querySelector(".field__error");
    if (errorEl) {
      if (!errorEl.id) errorEl.id = (input.id || "field") + "-error";
      errorEl.textContent = message;
      errorEl.hidden = false;
      input.setAttribute("aria-describedby", errorEl.id);
    }
  }

  function getErrorMessage(input) {
    var value = input.value.trim();
    var emptyMessage = input.getAttribute("data-msg-empty") || "Please complete this field.";
    var invalidMessage = input.getAttribute("data-msg-invalid") || "Please check this value.";

    if (input.required && value === "") return emptyMessage;

    if (value !== "") {
      if (input.type === "email" && !emailPattern.test(value)) return invalidMessage;
      if (input.type === "number") {
        var num = Number(value);
        if (isNaN(num)) return invalidMessage;
        if (input.getAttribute("min") !== null && num < Number(input.getAttribute("min"))) return invalidMessage;
        if (input.getAttribute("max") !== null && num > Number(input.getAttribute("max"))) return invalidMessage;
      }
      if (input.hasAttribute("minlength")) {
        var minLength = Number(input.getAttribute("minlength"));
        if (value.length < minLength) return invalidMessage;
      }
    }
    return "";
  }

  function validateInput(input) {
    var message = getErrorMessage(input);
    if (message) {
      showError(input, message);
      return false;
    }
    clearError(input);
    return true;
  }

  function setupForm(form, onSuccess) {
    if (!form) return null;
    var inputs = Array.prototype.slice.call(form.querySelectorAll(".input"));
    var attempted = false;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      attempted = true;
      var firstInvalid = null;
      inputs.forEach(function (input) {
        var ok = validateInput(input);
        if (!ok && !firstInvalid) firstInvalid = input;
      });
      if (firstInvalid) {
        firstInvalid.focus({ preventScroll: true });
        var field = firstInvalid.closest(".field");
        if (field) field.scrollIntoView({ behavior: scrollBehavior, block: "center" });
        return;
      }
      onSuccess(form);
    });

    inputs.forEach(function (input) {
      input.addEventListener("input", function () {
        if (attempted || input.getAttribute("aria-invalid") === "true") validateInput(input);
      });
      input.addEventListener("change", function () {
        if (attempted || input.getAttribute("aria-invalid") === "true") validateInput(input);
      });
      input.addEventListener("blur", function () {
        if (attempted || input.value.trim() !== "") validateInput(input);
      });
    });

    return {
      reset: function () {
        attempted = false;
        inputs.forEach(clearError);
      }
    };
  }

  function getFieldValue(id) {
    var el = doc.getElementById(id);
    return el ? el.value.trim() : "";
  }

  function setSummary(panel, key, value) {
    var els = panel.querySelectorAll('[data-summary="' + key + '"]');
    els.forEach(function (el) {
      el.textContent = value;
    });
  }

  /* Show the success panel, hide the form, move focus for announcement */
  function revealSuccess(form, panel, buttonId, state, focusTarget) {
    form.hidden = true;
    panel.hidden = false;
    panel.focus({ preventScroll: true });
    panel.scrollIntoView({ behavior: scrollBehavior, block: "center" });

    var againBtn = doc.getElementById(buttonId);
    if (againBtn) {
      againBtn.onclick = function () {
        panel.hidden = true;
        form.hidden = false;
        form.reset();
        if (state) state.reset();
        var first = form.querySelector(".input");
        if (first) {
          first.focus({ preventScroll: true });
          form.scrollIntoView({ behavior: scrollBehavior, block: "start" });
        }
      };
    }
  }

  /* Quote form ------------------------------------------------------------- */
  var quoteForm = doc.getElementById("quoteForm");
  var quoteSuccess = doc.getElementById("quoteSuccess");
  if (quoteForm && quoteSuccess) {
    var quoteState = setupForm(quoteForm, function () {
      var destination = getFieldValue("qDestination");
      var port = getFieldValue("qPort");
      var vehicle = [getFieldValue("qMake"), getFieldValue("qModel"), getFieldValue("qYear")].filter(Boolean).join(" ");
      var methodText = methodSelect && methodSelect.selectedOptions.length ? methodSelect.selectedOptions[0].textContent.trim() : "Not specified";

      setSummary(quoteSuccess, "destination", port ? destination + " — " + port : destination);
      setSummary(quoteSuccess, "vehicle", vehicle + " × " + getFieldValue("qQuantity"));
      setSummary(quoteSuccess, "method", methodText);
      setSummary(quoteSuccess, "name", getFieldValue("qName"));
      setSummary(quoteSuccess, "email", getFieldValue("qEmail"));
      revealSuccess(quoteForm, quoteSuccess, "quoteAgain", quoteState);
    });
  }

  /* Contact form ----------------------------------------------------------- */
  var contactForm = doc.getElementById("contactForm");
  var contactSuccess = doc.getElementById("contactSuccess");
  if (contactForm && contactSuccess) {
    var topicSelect = doc.getElementById("cTopic");
    var contactState = setupForm(contactForm, function () {
      var topicText = topicSelect && topicSelect.selectedOptions.length ? topicSelect.selectedOptions[0].textContent.trim() : "General";
      setSummary(contactSuccess, "name", getFieldValue("cName"));
      setSummary(contactSuccess, "email", getFieldValue("cEmail"));
      setSummary(contactSuccess, "topic", topicText);
      revealSuccess(contactForm, contactSuccess, "contactAgain", contactState);
    });
  }
})();
