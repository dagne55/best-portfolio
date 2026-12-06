/* ============================================================
   PORTFOLIO — script.js
   Vanilla JS · No libraries
   ============================================================ */

"use strict";

/* ── 0. Graduation Banner ───────────────────────────────────── */
(function initGradBanner() {
  const banner = document.getElementById("gradBanner");
  const closeBtn = document.getElementById("gradBannerClose");
  const hero = document.querySelector(".hero");
  if (!banner || !closeBtn) return;

  // Offset hero padding to account for banner height
  function adjustHero() {
    if (!banner.classList.contains("hidden")) {
      const h = banner.offsetHeight;
      if (hero) hero.style.paddingTop = (120 + h) + "px";
    } else {
      if (hero) hero.style.paddingTop = "";
    }
  }

  adjustHero();
  window.addEventListener("resize", adjustHero);

  closeBtn.addEventListener("click", function () {
    banner.classList.add("hidden");
    if (hero) hero.style.paddingTop = "";
  });
})();

/* ── 1. Navbar scroll effect ────────────────────────────────── */
(function initNavbarScroll() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  function onScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll(); // run once on load
})();

/* ── 2. Active nav link via IntersectionObserver ────────────── */
(function initActiveNavLink() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => link.classList.remove("active"));
          const active = document.querySelector(
            `.nav-link[href="#${entry.target.id}"]`,
          );
          if (active) active.classList.add("active");
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
  );

  sections.forEach((section) => observer.observe(section));
})();

/* ── 3. Hamburger menu ──────────────────────────────────────── */
(function initHamburger() {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });

  // Close on link click
  navLinks.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("open");
      navLinks.classList.remove("open");
    });
  });
})();

/* ── 4. Typed text animation ────────────────────────────────── */
(function initTypedText() {
  const el = document.getElementById("typedText");
  if (!el) return;

  const phrases = [
    "Full-Stack Developer",
    "IT Student",
    "Web Developer",
    "Problem Solver",
    "Tech Enthusiast",
  ];
  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let timer;

  function type() {
    const current = phrases[phraseIdx];

    if (isDeleting) {
      charIdx--;
      el.textContent = current.slice(0, charIdx);
    } else {
      charIdx++;
      el.textContent = current.slice(0, charIdx);
    }

    let delay = isDeleting ? 60 : 100;

    if (!isDeleting && charIdx === current.length) {
      // Pause at end of word
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      delay = 400;
    }

    timer = setTimeout(type, delay);
  }

  type();
})();

/* ── 5. Scroll reveal ───────────────────────────────────────── */
(function initScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");
  if (!revealEls.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealEls.forEach((el) => observer.observe(el));
})();

/* ── 6. Counter animation ───────────────────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll(".stat-number");
  if (!counters.length) return;

  function animateCounter(el) {
    const target = parseInt(el.getAttribute("data-target"), 10);
    const duration = 1500; // ms
    const step = Math.ceil(target / (duration / 16));
    let current = 0;

    const tick = () => {
      current += step;
      if (current >= target) {
        el.textContent = target;
        return;
      }
      el.textContent = current;
      requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 },
  );

  counters.forEach((el) => observer.observe(el));
})();

/* ── 7. Skills tab switching ────────────────────────────────── */
(function initSkillsTabs() {
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");
  if (!tabBtns.length) return;

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");

      tabBtns.forEach((b) => b.classList.remove("active"));
      tabContents.forEach((c) => c.classList.remove("active"));

      btn.classList.add("active");
      const panel = document.getElementById(target);
      if (panel) panel.classList.add("active");
    });
  });
})();

/* ── 8. Skill bar animation ─────────────────────────────────── */
(function initSkillBars() {
  const skillsSection = document.getElementById("skills");
  const fills = document.querySelectorAll(".skill-fill");
  if (!skillsSection || !fills.length) return;

  let animated = false;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          fills.forEach((fill) => {
            const w = getComputedStyle(fill).getPropertyValue("--w").trim();
            fill.style.width = w;
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 },
  );

  observer.observe(skillsSection);
})();

/* ── 9. Project filter ──────────────────────────────────────── */
(function initProjectFilter() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  if (!filterBtns.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        if (filter === "all" || category === filter) {
          card.classList.remove("hidden");
          card.style.animation = "fadeInUp 0.4s ease both";
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
})();

/* ── 10. Testimonials slider ────────────────────────────────── */
(function initTestimonialsSlider() {
  const track = document.getElementById("testimonialTrack");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const dotsWrap = document.getElementById("sliderDots");
  if (!track || !prevBtn || !nextBtn || !dotsWrap) return;

  const cards = track.querySelectorAll(".testimonial-card");
  const total = cards.length;
  let current = 0;
  let autoTimer;

  // Build dots
  cards.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "dot" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
    dot.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  function updateDots() {
    dotsWrap.querySelectorAll(".dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
    });
  }

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    updateDots();
  }

  function next() {
    goTo(current + 1);
  }
  function prev() {
    goTo(current - 1);
  }

  nextBtn.addEventListener("click", () => {
    next();
    resetAuto();
  });
  prevBtn.addEventListener("click", () => {
    prev();
    resetAuto();
  });

  function startAuto() {
    autoTimer = setInterval(next, 4000);
  }
  function resetAuto() {
    clearInterval(autoTimer);
    startAuto();
  }

  startAuto();
})();

/* ── 11. Contact form validation & EmailJS ───────────────────── */
(function initContactForm() {
  const form = document.getElementById("contactForm");
  const successMsg = document.getElementById("formSuccess");
  const submitBtn = form ? form.querySelector('button[type="submit"]') : null;
  if (!form) return;

  // ── EmailJS config — replace with your real values ──
  const EMAILJS_PUBLIC_KEY = "fjjzFIn-FQJ2i5HOb";
  const EMAILJS_SERVICE_ID = "service_9hodfkf";
  const EMAILJS_TEMPLATE_ID = "template_783uh8r";

  // Init EmailJS (SDK v4 syntax)
  if (typeof emailjs !== "undefined") {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  function getField(id) {
    return document.getElementById(id);
  }
  function getError(id) {
    return document.getElementById(id + "Error");
  }

  function setError(fieldId, message) {
    const field = getField(fieldId);
    const error = getError(fieldId);
    if (field) field.classList.add("error");
    if (error) error.textContent = message;
  }

  function clearError(fieldId) {
    const field = getField(fieldId);
    const error = getError(fieldId);
    if (field) field.classList.remove("error");
    if (error) error.textContent = "";
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validateForm() {
    let valid = true;

    const name = getField("name")?.value.trim() || "";
    const email = getField("email")?.value.trim() || "";
    const subject = getField("subject")?.value.trim() || "";
    const message = getField("message")?.value.trim() || "";

    if (!name) {
      setError("name", "Full name is required.");
      valid = false;
    } else clearError("name");

    if (!email) {
      setError("email", "Email address is required.");
      valid = false;
    } else if (!isValidEmail(email)) {
      setError("email", "Please enter a valid email.");
      valid = false;
    } else clearError("email");

    if (!subject) {
      setError("subject", "Subject is required.");
      valid = false;
    } else clearError("subject");

    if (!message) {
      setError("message", "Message is required.");
      valid = false;
    } else if (message.length < 10) {
      setError("message", "Message must be at least 10 characters.");
      valid = false;
    } else clearError("message");

    return valid;
  }

  ["name", "email", "subject", "message"].forEach((id) => {
    const field = getField(id);
    if (field) field.addEventListener("input", () => clearError(id));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const name = getField("name").value.trim();
    const email = getField("email").value.trim();
    const subject = getField("subject").value.trim();
    const message = getField("message").value.trim();

    // Show loading state
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML =
        '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
    }

    if (
      typeof emailjs !== "undefined" &&
      EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY"
    ) {
      // Send via EmailJS
      emailjs
        .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
          name: name,
          email: email,
          subject: subject,
          message: message,
          reply_to: email,
        })
        .then(() => {
          form.reset();
          if (successMsg) {
            successMsg.classList.add("show");
            setTimeout(() => successMsg.classList.remove("show"), 6000);
          }
        })
        .catch((err) => {
          console.error("EmailJS error:", err);
          const errMsg = err && err.text ? err.text : JSON.stringify(err);
          alert("EmailJS Error: " + errMsg);
        })
        .finally(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML =
              '<span>Send Message</span> <i class="fas fa-paper-plane"></i>';
          }
        });
    } else {
      // Fallback: open mailto
      const mailto = `mailto:mamodagne872@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message)}`;
      window.location.href = mailto;
      form.reset();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML =
          '<span>Send Message</span> <i class="fas fa-paper-plane"></i>';
      }
      if (successMsg) {
        successMsg.classList.add("show");
        setTimeout(() => successMsg.classList.remove("show"), 6000);
      }
    }
  });
})();

/* ── 12. Back to top button ─────────────────────────────────── */
(function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 300) {
        btn.classList.add("visible");
      } else {
        btn.classList.remove("visible");
      }
    },
    { passive: true },
  );

  btn.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();

/* ── 13. Add .reveal to section children on DOMContentLoaded ── */
document.addEventListener("DOMContentLoaded", () => {
  const revealTargets = [
    ".section-header",
    ".about-image-wrap",
    ".about-content",
    ".skill-card",
    ".tool-badge",
    ".soft-card",
    ".project-card",
    ".timeline-item",
    ".testimonial-card",
    ".contact-info",
    ".contact-form",
    ".footer-top",
    ".footer-nav",
    ".footer-bottom",
  ];

  revealTargets.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add("reveal");
      // Stagger delay for grid items
      el.style.transitionDelay = `${i * 0.07}s`;
    });
  });

  // Re-init scroll reveal after adding classes
  const revealEls = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );

  revealEls.forEach((el) => observer.observe(el));
});
