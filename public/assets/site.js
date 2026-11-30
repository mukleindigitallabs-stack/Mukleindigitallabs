/* Muklein Digital Labs Limited — Shared Navigation, Reveal & WhatsApp Form Handler */
(function () {
  "use strict";

  var navItems = [
    { href: "services.html", label: "Services" },
    { href: "work.html", label: "Work" },
    { href: "process.html", label: "Process" },
    { href: "about.html", label: "About" },
    { href: "contact.html", label: "Contact" },
  ];

  var currentPath = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();

  function renderHeader() {
    var host = document.getElementById("site-header");
    if (!host) return;

    var linksHtml = navItems
      .map(function (item) {
        var active = currentPath === item.href ? ' aria-current="page"' : "";
        return '<a href="' + item.href + '"' + active + ">" + item.label + "</a>";
      })
      .join("");

    var mobileLinksHtml = navItems
      .map(function (item) {
        var active = currentPath === item.href ? ' aria-current="page"' : "";
        return '<a href="' + item.href + '"' + active + ">" + item.label + "</a>";
      })
      .join("");

    host.innerHTML =
      '<header class="site-header">' +
      '<div class="container header-inner">' +
      '<a class="brand-link" href="index.html">' +
      '<img src="assets/brand.svg" alt="" width="30" height="30">' +
      "<span>Muklein Digital Labs</span>" +
      "</a>" +
      '<nav class="nav-links" aria-label="Primary navigation">' +
      linksHtml +
      "</nav>" +
      '<div class="header-cta">' +
      '<a class="button" href="contact.html">Start a Project</a>' +
      "</div>" +
      '<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="Open menu">' +
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
      '<line x1="3" y1="7" x2="21" y2="7"></line>' +
      '<line x1="3" y1="12" x2="21" y2="12"></line>' +
      '<line x1="3" y1="17" x2="21" y2="17"></line>' +
      "</svg>" +
      "</button>" +
      "</div>" +
      '<div id="mobile-nav" class="mobile-drawer" hidden>' +
      mobileLinksHtml +
      '<a class="button" href="contact.html">Start a Project</a>' +
      "</div>" +
      "</header>";

    var toggle = host.querySelector(".menu-toggle");
    var drawer = host.querySelector("#mobile-nav");
    if (toggle && drawer) {
      function setOpen(open) {
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        if (open) {
          drawer.removeAttribute("hidden");
          drawer.classList.add("open");
        } else {
          drawer.setAttribute("hidden", "");
          drawer.classList.remove("open");
        }
      }

      toggle.addEventListener("click", function () {
        var expanded = toggle.getAttribute("aria-expanded") === "true";
        setOpen(!expanded);
      });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
          setOpen(false);
          toggle.focus();
        }
      });
    }
  }

  function renderFooter() {
    var host = document.getElementById("site-footer");
    if (!host) return;

    var year = new Date().getFullYear();
    host.innerHTML =
      '<footer class="site-footer">' +
      '<div class="container">' +
      '<div class="footer-grid">' +
      "<div>" +
      '<div class="footer-brand">Muklein Digital Labs Limited</div>' +
      "<p>Uganda-based technology company building websites, mobile apps, custom software, business systems, and practical automation.</p>" +
      "</div>" +
      '<div class="footer-col">' +
      "<h4>Company</h4>" +
      '<a href="about.html">About</a>' +
      '<a href="services.html">Services</a>' +
      '<a href="work.html">Our Work</a>' +
      '<a href="process.html">Process</a>' +
      "</div>" +
      '<div class="footer-col">' +
      "<h4>Resources</h4>" +
      '<a href="insights.html">Insights</a>' +
      '<a href="faqs.html">FAQs</a>' +
      '<a href="privacy.html">Privacy Policy</a>' +
      '<a href="terms.html">Terms of Use</a>' +
      "</div>" +
      '<div class="footer-col">' +
      "<h4>Contact</h4>" +
      '<a href="tel:+256702230243">+256 702 230 243</a>' +
      '<a href="https://wa.me/256702230243" target="_blank" rel="noopener noreferrer">WhatsApp (Line 1)</a>' +
      '<a href="tel:+256732320190">+256 732 320 190</a>' +
      '<a href="https://wa.me/256732320190" target="_blank" rel="noopener noreferrer">WhatsApp (Line 2)</a>' +
      '<a href="mailto:mukleindigitallabs@gmail.com">mukleindigitallabs@gmail.com</a>' +
      "</div>" +
      "</div>" +
      '<div class="footer-bottom">' +
      "<span>&copy; " + year + " Muklein Digital Labs Limited. All rights reserved.</span>" +
      "<span>Uganda &amp; Beyond</span>" +
      "</div>" +
      "</div>" +
      "</footer>";
  }

  function initReveals() {
    var nodes = document.querySelectorAll(".reveal");
    if (!nodes.length) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      nodes.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    document.documentElement.classList.add("js-reveal");

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    nodes.forEach(function (el) {
      observer.observe(el);
    });

    // Fail-open fallback in case elements stay offscreen or observer doesn't fire
    window.setTimeout(function () {
      nodes.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }, 1500);
  }

  function initWhatsAppForm() {
    var form = document.getElementById("whatsapp-form");
    if (!form) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var nameEl = form.querySelector("#name");
      var emailEl = form.querySelector("#email");
      var serviceEl = form.querySelector("#service");
      var messageEl = form.querySelector("#message");

      var name = nameEl ? nameEl.value.trim() : "";
      var email = emailEl ? emailEl.value.trim() : "";
      var service = serviceEl ? serviceEl.value.trim() : "";
      var message = messageEl ? messageEl.value.trim() : "";

      if (!name || !email || !service || !message) {
        return;
      }

      var text = [
        "Hello Muklein Digital Labs,",
        "",
        "Name: " + name,
        "Email: " + email,
        "Service: " + service,
        "Details: " + message,
      ].join("\n");

      var url = "https://wa.me/256702230243?text=" + encodeURIComponent(text);

      var statusEl = document.getElementById("whatsapp-status");
      if (!statusEl) {
        statusEl = document.createElement("div");
        statusEl.id = "whatsapp-status";
        statusEl.setAttribute("role", "status");
        statusEl.style.marginTop = "16px";
        statusEl.style.padding = "14px";
        statusEl.style.borderRadius = "10px";
        statusEl.style.background = "#f0fdf4";
        statusEl.style.border = "1px solid #bbf7d0";
        statusEl.style.color = "#14532d";
        form.appendChild(statusEl);
      }

      statusEl.innerHTML =
        '<strong>Message prepared.</strong> <a href="' +
        url +
        '" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;">Open WhatsApp to send &rarr;</a>';
    });
  }

  renderHeader();
  renderFooter();
  initReveals();
  initWhatsAppForm();
})();
