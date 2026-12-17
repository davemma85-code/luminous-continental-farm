// Luminous Continental Farm Ltd — shared interactions
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("open", !isOpen);
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= 820) {
          nav.classList.remove("open");
          menuButton.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  // Reveal individual content blocks, rather than hiding entire sections.
  // This keeps layouts readable if JavaScript or IntersectionObserver is unavailable.
  const revealTargets = document.querySelectorAll(
    ".section-pad > *, .intro-grid > *, .operation-card, .stock-card, " +
    ".infra-panel, .crop-card, .closing-cta > *, .feature-split > *"
  );

  revealTargets.forEach((element, index) => {
    element.classList.add("js-reveal");
    element.style.setProperty("--reveal-order", String(index % 4));
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -35px 0px" });

    revealTargets.forEach(element => observer.observe(element));
  } else {
    revealTargets.forEach(element => element.classList.add("visible"));
  }

  // Count-up effect for the home page capacity figures.
  const counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window && counters.length) {
    const countObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count);
        const suffix = el.dataset.suffix || "";
        const start = performance.now();
        const duration = 1300;
        const tick = now => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(target * eased).toLocaleString() + suffix;
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach(el => countObserver.observe(el));
  }

  // Update footer year automatically.
  document.querySelectorAll(".year").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Contact form: configure the real farm email in the constant below.
  const CONTACT_EMAIL = ""; // Example: "hello@luminouscontinentalfarm.com"
  const form = document.getElementById("contactForm");
  if (form) {
    const requestedInterest = new URLSearchParams(window.location.search).get("interest");
    const subjectSelect = form.querySelector('select[name="subject"]');
    if (requestedInterest && subjectSelect) {
      const option = document.createElement("option");
      option.value = requestedInterest;
      option.textContent = requestedInterest;
      subjectSelect.appendChild(option);
      subjectSelect.value = requestedInterest;
    }
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const subject = encodeURIComponent("Website enquiry — " + data.get("subject"));
      const body = encodeURIComponent(
        `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone") || "Not provided"}\nEnquiry: ${data.get("subject")}\n\nMessage:\n${data.get("message")}`
      );
      const status = form.querySelector(".form-status");
      if (!CONTACT_EMAIL) {
        status.textContent = "The form is ready. Add the farm's official email address in js/main.js to enable email submission.";
        return;
      }
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      status.textContent = "Your email app should open with the enquiry prepared.";
    });
  }
});
