(() => {
  const body = document.body;
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");
  const progressBar = document.getElementById("scroll-progress-bar");
  const year = document.getElementById("current-year");
  const navLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];

  if (year) year.textContent = new Date().getFullYear();

  // Dark mode is the default. The light theme is an explicit visitor choice.
  try {
    if (localStorage.getItem("portfolio-theme") === "light") {
      body.classList.add("light-theme");
    }
  } catch (_) {
    // Browsers with storage disabled simply keep the dark default.
  }
  const updateThemeLabel = () => {
    const isLight = body.classList.contains("light-theme");
    themeToggle?.setAttribute("aria-label", isLight ? "Ativar tema escuro" : "Ativar tema claro");
    themeToggle?.setAttribute("aria-pressed", String(isLight));
  };
  updateThemeLabel();
  themeToggle?.addEventListener("click", () => {
    body.classList.toggle("light-theme");
    try {
      localStorage.setItem("portfolio-theme", body.classList.contains("light-theme") ? "light" : "dark");
    } catch (_) {
      // Theme switching remains functional even without local storage.
    }
    updateThemeLabel();
  });

  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
    mainNav?.classList.toggle("open", !isOpen);
  });

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      mainNav?.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
      menuToggle?.setAttribute("aria-label", "Abrir menu");
    });
  });

  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
    if (progressBar) progressBar.style.width = `${Math.min(100, Math.max(0, ratio * 100))}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  const sections = [...document.querySelectorAll("main section[id]")];
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("active", active);
        });
      });
    }, { rootMargin: "-38% 0px -50% 0px", threshold: 0 });
    sections.forEach(section => sectionObserver.observe(section));
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (window.gsap && window.ScrollTrigger && !reducedMotion) {
    gsap.registerPlugin(ScrollTrigger);
    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    intro.from(".hero-eyebrow", { y: 14, opacity: 0, duration: .55 })
      .from(".hero h1", { y: 28, opacity: 0, duration: .82 }, "-=.2")
      .from(".hero-description", { y: 18, opacity: 0, duration: .65 }, "-=.4")
      .from(".hero-actions .button", { y: 12, opacity: 0, stagger: .1, duration: .5 }, "-=.32")
      .from(".hero-character", { y: 18, opacity: 0, duration: .85 }, "-=.72")
      .from(".hero-footnote", { opacity: 0, duration: .45 }, "-=.35");

    gsap.utils.toArray("[data-reveal]:not(.project-card)").forEach((element, index) => {
      gsap.from(element, {
        y: 22,
        autoAlpha: 0,
        duration: .78,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: { trigger: element, start: "top 88%", once: true }
      });
    });

    // Keep project cards and skill groups in a calm, readable sequence.
    [".project-card", ".stack-group", ".timeline-item"].forEach(selector => {
      gsap.utils.toArray(selector).forEach(element => {
        gsap.from(element, {
          y: 18,
          autoAlpha: 0,
          duration: .68,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: { trigger: element, start: "top 88%", once: true }
        });
      });
    });

    gsap.to(".scene-frame", {
      y: 14,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1.4 }
    });
    gsap.to(".hero-character", {
      y: -5,
      duration: 3.8,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1
    });
  } else {
    document.querySelectorAll("[data-reveal]").forEach(el => { el.style.opacity = "1"; el.style.visibility = "visible"; el.style.transform = "none"; });
  }
})();
