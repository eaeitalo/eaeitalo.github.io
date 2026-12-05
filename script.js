(() => {
  const body = document.body;
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");
  const progressBar = document.getElementById("scroll-progress-bar");
  const year = document.getElementById("current-year");
  const navLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];

  if (year) year.textContent = new Date().getFullYear();

  themeToggle?.addEventListener("click", () => {
    body.classList.toggle("light-theme");
    const isLight = body.classList.contains("light-theme");
    themeToggle.setAttribute("aria-label", isLight ? "Ativar tema escuro" : "Ativar tema claro");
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
          const active = link.getAttribute("href") === "#" + entry.target.id;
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
      .from(".portrait-frame", { y: 24, opacity: 0, duration: .9 }, "-=.72")
      .from(".hero-footnote", { opacity: 0, duration: .45 }, "-=.35");

    gsap.utils.toArray("[data-reveal]").forEach(element => {
      gsap.from(element, {
        y: 26,
        opacity: 0,
        duration: .72,
        ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 87%", once: true }
      });
    });

    gsap.to(".portrait-frame", {
      y: -10,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: .8 }
    });
  }
})();
