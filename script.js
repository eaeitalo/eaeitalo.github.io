(() => {
  const body = document.body;
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");
  const progressBar = document.getElementById("scroll-progress-bar");
  const year = document.getElementById("current-year");
  const navLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Dark is the default. Light mode is only enabled after an explicit user choice.
  try {
    if (localStorage.getItem("portfolio-theme") === "light") body.classList.add("light-theme");
  } catch (_) {}

  const syncThemeLabel = () => {
    const isLight = body.classList.contains("light-theme");
    themeToggle?.setAttribute("aria-label", isLight ? "Ativar tema escuro" : "Ativar tema claro");
  };
  syncThemeLabel();

  if (year) year.textContent = new Date().getFullYear();

  themeToggle?.addEventListener("click", () => {
    body.classList.toggle("light-theme");
    try {
      localStorage.setItem("portfolio-theme", body.classList.contains("light-theme") ? "light" : "dark");
    } catch (_) {}
    syncThemeLabel();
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
    if (progressBar) progressBar.style.width = Math.min(100, Math.max(0, ratio * 100)) + "%";
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  const sections = [...document.querySelectorAll("main section[id]")];
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-38% 0px -50% 0px", threshold: 0 });
    sections.forEach(section => sectionObserver.observe(section));
  }

  if (!reducedMotion && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    intro.from(".hero-eyebrow", { y: 12, opacity: 0, duration: .55 })
      .from(".hero h1", { y: 24, opacity: 0, duration: .82 }, "-=.22")
      .from(".hero-description", { y: 16, opacity: 0, duration: .68 }, "-=.42")
      .from(".hero-actions .button", { y: 10, opacity: 0, stagger: .09, duration: .5 }, "-=.34")
      .from(".portrait-frame", { y: 18, opacity: 0, duration: .85 }, "-=.72")
      .from(".hero-footnote", { opacity: 0, duration: .45 }, "-=.38");

    gsap.utils.toArray("[data-reveal]").forEach(element => {
      gsap.from(element, {
        y: 22,
        opacity: 0,
        duration: .82,
        ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 88%", once: true }
      });
    });

    gsap.utils.toArray(".project-card").forEach((card, index) => {
      gsap.from(card, {
        y: 18,
        opacity: 0,
        duration: .7,
        delay: (index % 2) * .07,
        ease: "power2.out",
        scrollTrigger: { trigger: card, start: "top 90%", once: true }
      });
    });

    gsap.to(".portrait-frame", {
      y: -8,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: .9 }
    });
  }
})();
