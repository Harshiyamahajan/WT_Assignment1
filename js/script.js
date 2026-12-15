/* ==========================================================================
   Harshiya Mahajan — Multi-Page Resume & Bio-data Website
   Interactive Enhancements powered by jQuery & Vanilla JavaScript
   ========================================================================== */

(function () {
  "use strict";

  // Lightweight fallback adapter when jQuery CDN is unreachable (e.g., offline)
  function createFallback$() {
    function Collection(els) {
      this.els = els || [];
      this.length = this.els.length;
      for (var i = 0; i < this.els.length; i++) this[i] = this.els[i];
    }
    Collection.prototype.each = function (fn) {
      this.els.forEach(function (el, idx) { fn.call(el, idx, el); });
      return this;
    };
    Collection.prototype.on = function (evt, fn) {
      return this.each(function () { this.addEventListener(evt, fn); });
    };
    Collection.prototype.text = function (v) {
      if (v === undefined) return this.els[0] ? this.els[0].textContent : "";
      return this.each(function () { this.textContent = v; });
    };
    Collection.prototype.html = function (v) {
      if (v === undefined) return this.els[0] ? this.els[0].innerHTML : "";
      return this.each(function () { this.innerHTML = v; });
    };
    Collection.prototype.val = function (v) {
      if (v === undefined) return this.els[0] ? this.els[0].value : "";
      return this.each(function () { this.value = v; });
    };
    Collection.prototype.attr = function (k, v) {
      if (v === undefined) return this.els[0] ? this.els[0].getAttribute(k) : null;
      return this.each(function () { this.setAttribute(k, v); });
    };
    Collection.prototype.data = function (k) {
      return this.els[0] ? this.els[0].getAttribute("data-" + k) : undefined;
    };
    Collection.prototype.addClass = function (c) {
      return this.each(function () { this.classList.add.apply(this.classList, c.split(/\s+/)); });
    };
    Collection.prototype.removeClass = function (c) {
      return this.each(function () { this.classList.remove.apply(this.classList, c.split(/\s+/)); });
    };
    Collection.prototype.toggleClass = function (c) {
      return this.each(function () { this.classList.toggle(c); });
    };
    Collection.prototype.hasClass = function (c) {
      return this.els[0] ? this.els[0].classList.contains(c) : false;
    };
    Collection.prototype.closest = function (sel) {
      var el = this.els[0] ? this.els[0].closest(sel) : null;
      return new Collection(el ? [el] : []);
    };
    Collection.prototype.find = function (sel) {
      var el = this.els[0] ? this.els[0].querySelectorAll(sel) : [];
      return new Collection(Array.prototype.slice.call(el));
    };
    Collection.prototype.appendTo = function (sel) {
      var target = typeof sel === "string" ? document.querySelector(sel) : sel;
      if (target) this.each(function () { target.appendChild(this); });
      return this;
    };
    Collection.prototype.show = function () {
      return this.each(function () { this.style.display = "block"; });
    };
    Collection.prototype.hide = function () {
      return this.each(function () { this.style.display = "none"; });
    };
    Collection.prototype.is = function (sel) {
      return sel === ":visible" && this.els[0] ? this.els[0].style.display !== "none" : false;
    };
    Collection.prototype.fadeIn = function () { return this.show(); };
    Collection.prototype.fadeOut = function () { return this.hide(); };
    Collection.prototype.slideDown = function () { return this.show(); };
    Collection.prototype.slideUp = function () { return this.hide(); };
    Collection.prototype.slideToggle = function (_ms, cb) {
      this.each(function () { this.style.display = this.style.display === "none" ? "block" : "none"; });
      if (typeof cb === "function") cb();
      return this;
    };
    Collection.prototype.stop = function () { return this; };
    Collection.prototype.delay = function () { return this; };
    Collection.prototype.scrollTop = function () { return window.scrollY || document.documentElement.scrollTop; };
    Collection.prototype.animate = function (props) {
      if (props && props.scrollTop === 0) window.scrollTo({ top: 0, behavior: "smooth" });
      return this;
    };

    function $(arg) {
      if (typeof arg === "function") {
        if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", arg);
        else arg();
        return;
      }
      if (typeof arg === "string") {
        if (arg.trim().charAt(0) === "<") {
          var tmp = document.createElement("div");
          tmp.innerHTML = arg.trim();
          return new Collection(Array.prototype.slice.call(tmp.childNodes));
        }
        return new Collection(Array.prototype.slice.call(document.querySelectorAll(arg)));
      }
      return new Collection(arg ? [arg] : []);
    }
    $.trim = function (s) { return (s || "").trim(); };
    return $;
  }

  var $ = window.jQuery || createFallback$();

  var THEME_KEY = "hm_site_theme";
  var BIODATA_KEY = "hm_biodata_fields_v1";

  var toastTimer = null;

  function showToast(message) {
    var $toast = $("#site-toast");
    if (!$toast.length) {
      $toast = $('<div id="site-toast" class="toast" role="status" aria-live="polite"></div>').appendTo("body");
    }
    if (toastTimer) clearTimeout(toastTimer);
    $toast.text(message).stop(true, true).fadeIn(180);
    toastTimer = setTimeout(function () {
      $toast.fadeOut(280);
    }, 2200);
  }

  /* ---------- Theme Management (Light / Dark) ---------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var $btn = $("#theme-toggle");
    if ($btn.length) {
      $btn.text(theme === "dark" ? "Light Mode" : "Dark Mode");
      $btn.attr("aria-pressed", theme === "dark" ? "true" : "false");
    }
  }

  function initTheme() {
    var saved = localStorage.getItem(THEME_KEY) || "light";
    applyTheme(saved);

    $("#theme-toggle").on("click", function () {
      var current = document.documentElement.getAttribute("data-theme") || "light";
      var next = current === "dark" ? "light" : "dark";
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }

  /* ---------- Mobile Navigation & Active Link ---------- */
  function initNavigation() {
    $("#menu-toggle").on("click", function () {
      var $nav = $("#primary-nav");
      var isOpen = $nav.toggleClass("open").hasClass("open");
      $(this).attr("aria-expanded", isOpen ? "true" : "false");
    });

    $("#primary-nav a").on("click", function () {
      if (window.innerWidth <= 780) {
        $("#primary-nav").removeClass("open");
        $("#menu-toggle").attr("aria-expanded", "false");
      }
    });
  }

  /* ---------- Back to Top & Print ---------- */
  function initUtilities() {
    var $backTop = $("#back-to-top");
    $(window).on("scroll", function () {
      if ($(this).scrollTop() > 260) {
        $backTop.fadeIn(180);
      } else {
        $backTop.fadeOut(180);
      }
    });

    $backTop.on("click", function () {
      $("html, body").animate({ scrollTop: 0 }, 350);
    });

    $(".js-print-page").on("click", function () {
      window.print();
    });

    $(".copy-chip").on("click", function () {
      var value = $(this).data("copy");
      if (!value) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(function () {
          showToast("Copied: " + value);
        });
      } else {
        showToast(value);
      }
    });
  }

  /* ---------- Resume Page: Project Filters & Accordion Details ---------- */
  function initResumeInteractions() {
    var $filterButtons = $(".filter-btn");
    if ($filterButtons.length) {
      $filterButtons.on("click", function () {
        var filter = $(this).data("filter");
        $filterButtons.removeClass("active");
        $(this).addClass("active");

        $(".project-card").each(function () {
          var tags = ($(this).data("tags") || "").toString().toLowerCase();
          if (filter === "all" || tags.indexOf(filter) !== -1) {
            $(this).stop(true, true).slideDown(220);
          } else {
            $(this).stop(true, true).slideUp(220);
          }
        });
      });
    }

    $(".toggle-details-btn").on("click", function () {
      var $btn = $(this);
      var $details = $btn.closest(".project-card").find(".project-details");
      $details.slideToggle(200, function () {
        var visible = $details.is(":visible");
        $btn.text(visible ? "Hide Details" : "Show Details");
      });
    });
  }

  /* ---------- Bio-data Page: Inline Edit & LocalStorage Persistence ---------- */
  function initBiodataEditor() {
    var $toggleEdit = $("#toggle-biodata-edit");
    var $resetBtn = $("#reset-biodata");
    var $container = $("#biodata-sheet");
    if (!$toggleEdit.length || !$container.length) return;

    // Load saved user edits from localStorage
    var savedJson = localStorage.getItem(BIODATA_KEY);
    if (savedJson) {
      try {
        var saved = JSON.parse(savedJson);
        $(".editable-field").each(function () {
          var key = $(this).data("field");
          if (key && saved[key]) {
            $(this).text(saved[key]).removeClass("is-placeholder");
          }
        });
      } catch (err) {
        // Ignore malformed local data
      }
    }

    function saveFields() {
      var payload = {};
      $(".editable-field").each(function () {
        var key = $(this).data("field");
        var defaultText = $(this).data("default") || "";
        var currentText = $.trim($(this).text());
        if (key && currentText && currentText !== defaultText) {
          payload[key] = currentText;
          $(this).removeClass("is-placeholder");
        } else if (key) {
          $(this).text(defaultText).addClass("is-placeholder");
        }
      });
      localStorage.setItem(BIODATA_KEY, JSON.stringify(payload));
    }

    $toggleEdit.on("click", function () {
      var isEditing = $container.toggleClass("editing-active").hasClass("editing-active");
      $(".editable-field").attr("contenteditable", isEditing ? "true" : "false");

      if (isEditing) {
        $(this).text("Save Bio-data").removeClass("btn-outline").addClass("btn-primary");
        showToast("Edit mode enabled — click any highlighted field to update.");
      } else {
        saveFields();
        $(this).text("Edit Personal Fields").removeClass("btn-primary").addClass("btn-outline");
        showToast("Bio-data changes saved locally.");
      }
    });

    $resetBtn.on("click", function () {
      localStorage.removeItem(BIODATA_KEY);
      $(".editable-field").each(function () {
        var def = $(this).data("default") || "";
        $(this).text(def).addClass("is-placeholder");
      });
      showToast("Editable fields reset to defaults.");
    });
  }

  /* ---------- Contact Page: jQuery Form Validation ---------- */
  function initContactForm() {
    var $form = $("#contact-form");
    if (!$form.length) return;

    function validateField($input, checkFn, errorSelector) {
      var val = $.trim($input.val());
      var valid = checkFn(val);
      if (!valid) {
        $input.addClass("is-invalid");
        $(errorSelector).slideDown(150);
      } else {
        $input.removeClass("is-invalid");
        $(errorSelector).slideUp(150);
      }
      return valid;
    }

    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    $("#sender-name").on("blur", function () {
      validateField($(this), function (v) { return v.length >= 2; }, "#err-name");
    });

    $("#sender-email").on("blur", function () {
      validateField($(this), function (v) { return emailRegex.test(v); }, "#err-email");
    });

    $("#sender-subject").on("blur", function () {
      validateField($(this), function (v) { return v.length >= 3; }, "#err-subject");
    });

    $("#sender-message").on("blur", function () {
      validateField($(this), function (v) { return v.length >= 10; }, "#err-message");
    });

    $form.on("submit", function (e) {
      e.preventDefault();
      var okName = validateField($("#sender-name"), function (v) { return v.length >= 2; }, "#err-name");
      var okEmail = validateField($("#sender-email"), function (v) { return emailRegex.test(v); }, "#err-email");
      var okSubject = validateField($("#sender-subject"), function (v) { return v.length >= 3; }, "#err-subject");
      var okMsg = validateField($("#sender-message"), function (v) { return v.length >= 10; }, "#err-message");

      $("#form-success, #form-error").hide();

      if (okName && okEmail && okSubject && okMsg) {
        var name = $.trim($("#sender-name").val());
        $("#form-success")
          .html("Thank you, <strong>" + $("<div>").text(name).html() + "</strong>! Your message has been validated and prepared for Harshiya Mahajan (mahajanharshiya64@gmail.com).")
          .fadeIn(220);
        $form[0].reset();
      } else {
        $("#form-error").fadeIn(220);
      }
    });
  }

  /* ---------- Bootstrap ---------- */
  $(function () {
    initTheme();
    initNavigation();
    initUtilities();
    initResumeInteractions();
    initBiodataEditor();
    initContactForm();
  });
})();
