/* =========================================================
   Jesus the Miracle Worker - Main Script
   Feature 1: Mobile navigation toggle
   Feature 2: Prayer request form validation
   Feature 3 (optional): Back-to-top button
   Feature 4 (optional): Artwork fade-in
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  setUpMobileNav();
  setUpPrayerForm();
  setUpBackToTop();
  setUpImageFadeIn();
});

/* ---------- Feature 1: Mobile navigation ---------- */
function setUpMobileNav() {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");
  if (!toggle || !nav) return;

  function openMenu() {
    nav.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close navigation menu");
  }

  function closeMenu() {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation menu");
  }

  function isOpen() {
    return toggle.getAttribute("aria-expanded") === "true";
  }

  // A <button> already responds to Enter and Space, so keyboard users can toggle it.
  toggle.addEventListener("click", function () {
    if (isOpen()) {
      closeMenu();
    } else {
      openMenu();
      var firstLink = nav.querySelector("a");
      if (firstLink) firstLink.focus();
    }
  });

  // Escape closes the menu and returns focus to the button.
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isOpen()) {
      closeMenu();
      toggle.focus();
    }
  });

  // Close when a link is chosen or when clicking outside the menu.
  nav.addEventListener("click", function (event) {
    if (event.target.tagName === "A") closeMenu();
  });

  document.addEventListener("click", function (event) {
    if (isOpen() && !nav.contains(event.target) && !toggle.contains(event.target)) {
      closeMenu();
    }
  });

  // Reset the menu if the screen is resized to desktop width.
  window.addEventListener("resize", function () {
    if (window.innerWidth > 768 && isOpen()) closeMenu();
  });
}

/* ---------- Feature 2: Prayer form validation ---------- */
function setUpPrayerForm() {
  var form = document.getElementById("prayer-form");
  if (!form) return;

  var statusBox = document.getElementById("form-status");
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Each rule returns an error message, or an empty string when the field is valid.
  var rules = {
    "full-name": function (field) {
      var value = field.value.trim();
      if (value === "") return "Please enter your full name.";
      if (value.length < 2) return "Your name must be at least 2 characters long.";
      return "";
    },
    "email": function (field) {
      var value = field.value.trim();
      if (value === "") return "Please enter your email address.";
      if (!emailPattern.test(value)) return "Please enter a valid email address, such as name@example.com.";
      return "";
    },
    "category": function (field) {
      return field.value === "" ? "Please choose a prayer request category." : "";
    },
    "message": function (field) {
      var value = field.value.trim();
      if (value === "") return "Please write your prayer request.";
      if (value.length < 10) return "Please write at least 10 characters (you have " + value.length + ").";
      if (value.length > 1000) return "Please shorten your request to 1000 characters or fewer (you have " + value.length + ").";
      return "";
    },
    "consent": function (field) {
      return field.checked ? "" : "Please tick the box to confirm you understand this is a demonstration form.";
    }
  };

  function validateField(id) {
    var field = document.getElementById(id);
    var errorBox = document.getElementById(id + "-error");
    var message = rules[id](field);

    errorBox.textContent = message;
    if (message) {
      field.classList.add("is-invalid");
      field.setAttribute("aria-invalid", "true");
    } else {
      field.classList.remove("is-invalid");
      field.removeAttribute("aria-invalid");
    }
    return message === "";
  }

  // Validate a field when the user leaves it, and re-check while they correct it.
  Object.keys(rules).forEach(function (id) {
    var field = document.getElementById(id);
    var eventName = field.type === "checkbox" || field.tagName === "SELECT" ? "change" : "blur";
    field.addEventListener(eventName, function () { validateField(id); });
    field.addEventListener("input", function () {
      if (field.classList.contains("is-invalid")) validateField(id);
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // There is no backend, so never actually submit.

    var firstInvalid = null;
    Object.keys(rules).forEach(function (id) {
      var valid = validateField(id);
      if (!valid && !firstInvalid) firstInvalid = document.getElementById(id);
    });

    if (firstInvalid) {
      showStatus("error",
        "<h3>Please check the form</h3>" +
        "<p>Some fields need your attention. Each problem is described under its field.</p>");
      firstInvalid.focus();
      return;
    }

    // Read the name the visitor typed at the moment of submitting (never a fixed name).
    // Extra spaces are collapsed, and the text is escaped so it cannot be treated as HTML.
    var visitorName = document.getElementById("full-name").value.trim().replace(/\s+/g, " ");

    // Nothing is sent, emailed or stored: there is no fetch, no storage and no real submit.
    showStatus("success",
      "<h3>Thank you, " + escapeHtml(visitorName) + "!</h3>" +
      "<p>Your prayer request has passed the form checks. Because this is a demonstration project, your request has not been sent, emailed or stored.</p>" +
      "<p class=\"status-blessing\">You can still bring your request to God in prayer. He hears you.</p>");
    // Move focus to the message first, so the fields are not re-checked as they are cleared.
    statusBox.focus();
    form.reset();
    clearFieldErrors();
    updateCount();
  });

  function clearFieldErrors() {
    Object.keys(rules).forEach(function (id) {
      var field = document.getElementById(id);
      document.getElementById(id + "-error").textContent = "";
      field.classList.remove("is-invalid");
      field.removeAttribute("aria-invalid");
    });
  }

  // Visible character counter for the prayer request (counts the same trimmed text the check uses).
  var message = document.getElementById("message");
  var counter = document.getElementById("message-count");
  function updateCount() {
    if (!counter) return;
    var length = message.value.trim().length;
    counter.textContent = length + " / 1000";
    counter.classList.toggle("is-over", length > 1000);
  }
  message.addEventListener("input", updateCount);
  updateCount();

  // Hide an earlier success or error summary once the visitor starts a new request.
  form.addEventListener("input", function () {
    if (statusBox.classList.contains("success")) statusBox.hidden = true;
  });

  function showStatus(type, html) {
    statusBox.className = "form-status " + type;
    statusBox.innerHTML = html;
    statusBox.hidden = false;
  }
}

// Prevent user-entered text from being interpreted as HTML.
function escapeHtml(text) {
  var div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

/* ---------- Feature 3: Back-to-top button ---------- */
function setUpBackToTop() {
  var button = document.querySelector(".back-to-top");
  if (!button) return;

  window.addEventListener("scroll", function () {
    button.hidden = window.scrollY < 500;
  });

  button.addEventListener("click", function () {
    window.scrollTo({ top: 0 });
    var skip = document.querySelector(".skip-link");
    if (skip) skip.focus();
  });
}

/* ---------- Feature 4: Gentle fade-in for artwork ----------
   Runs only when the visitor has not asked for reduced motion and the browser
   supports IntersectionObserver. Otherwise images simply appear as normal. */
function setUpImageFadeIn() {
  var images = document.querySelectorAll(".img-frame img");
  if (!images.length || !("IntersectionObserver" in window)) return;
  if (!window.matchMedia || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;

  document.documentElement.classList.add("js-fade");

  function reveal(img) {
    if (img.complete) {
      img.classList.add("is-visible");
    } else {
      img.addEventListener("load", function () { img.classList.add("is-visible"); }, { once: true });
      img.addEventListener("error", function () { img.classList.add("is-visible"); }, { once: true });
    }
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        reveal(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px 80px 0px" });

  images.forEach(function (img) { observer.observe(img); });
}
