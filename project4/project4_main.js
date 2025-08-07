//  - GSAP SCROLLTRIGGER IMAGE FADE IN ANIMATION https://gsap.com/docs/v3/Plugins/ScrollTrigger/ For scrolltrigger Animation
// -GSAP Staggers Animation https://gsap.com/resources/getting-started/Staggers/ 

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

/*  Preferences  */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/*  Helpers */
const headerEl = document.querySelector("header.navbar");
const headerHeight = () => (headerEl ? headerEl.offsetHeight : 0);
const scrollIndicator = document.querySelector(".scroll-indicator");

/*  Navbar entrance  */
if (!reduceMotion) {
  gsap.fromTo(
    headerEl,
    { y: -headerHeight() },
    {
      y: 0,
      duration: 1.5,
      ease: "power2.out",
      onComplete: () => ScrollTrigger.refresh(),
    }
  );
} else {
  gsap.set(headerEl, { y: 0 });
}

/*  Start after fonts/layout are ready  */
const startAnimations = () => {
  if (!reduceMotion) {
    /* Hero */
    gsap.fromTo(
      ".project-title",
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", delay: 0.2 }
    );
    gsap.fromTo(
      ".project-subtitle",
      { opacity: 0, y: 22 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", delay: 0.3 }
    );
    
    // Scroll indicator animation and scroll behavior
    if (scrollIndicator) {
        gsap.fromTo(scrollIndicator,
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 12,
                duration: 1,
                ease: "power2.out",
                onComplete: () => {
                    gsap.to(scrollIndicator.querySelector(".material-icons"), {
                        y: 10,
                        repeat: -1,
                        yoyo: true,
                        ease: "power1.inOut",
                        duration: 0.6
                    });
                }
            }
        );
    }

    /* Overview */
    const tlOverview = gsap.timeline({
      scrollTrigger: {
        trigger: ".overview",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });

    tlOverview
      .from(".heading", {
        opacity: 0,
        x: -30,
        stagger: 0.18,
        duration: 0.55,
        ease: "power2.out",
      })
      .from(
        ".para",
        {
          opacity: 0,
          x: 30,
          stagger: 0.16,
          duration: 0.55,
          ease: "power2.out",
        },
        "<"
      )
      // Snappy logo block reveal (fade + short slide)
      .from(
        ".logo-figure",
        {
          opacity: 0,
          y: 24,
          duration: 0.38,
          ease: "power3.out",
        },
        "-=0.15"
      );

    /* Visuals (delayed) */
    const tlVisuals = gsap.timeline({
      scrollTrigger: {
        trigger: ".project-visuals",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
      delay: 0.6,
    });

    tlVisuals
      .from(".portrait-mockup", {
        opacity: 0,
        y: 36,
        stagger: 0.18,
        duration: 0.6,
        ease: "power2.out",
      })
      .from(
        ".horizontal-mockup",
        {
          opacity: 0,
          y: 28,
          scale: 0.92,
          stagger: 0.22,
          duration: 0.6,
          ease: "power2.out",
        },
        "-=0.25"
      );
  } else {
    gsap.set([".project-title", ".project-subtitle"], { opacity: 1, y: 0 });
  }

  ScrollTrigger.refresh();
};

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(startAnimations);
} else {
  window.addEventListener("load", startAnimations);
}

/*  Smooth scroll with header offset (same-page anchors)  */
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");
    if (targetId.length <= 1) return;
    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    gsap.to(window, {
      scrollTo: { y: target, offsetY: headerHeight() + 12 },
      duration: reduceMotion ? 0 : 0.7,
      ease: "power2.inOut",
      onComplete: () => ScrollTrigger.refresh(),
    });
  });
});

if (scrollIndicator) {
  scrollIndicator.addEventListener("click", () => {
    console.log("Scrolling to overview...");
    gsap.to(window, {
      scrollTo: "#overview",
      duration: 0.5,
      ease: "power2.inOut"
    });
  });
}

/*  Simple scrollspy for local sections  */
["#overview", "#visuals"].forEach((id) => {
  if (!document.querySelector(id)) return;
  ScrollTrigger.create({
    trigger: id,
    start: "top center",
    end: "bottom center",
    onEnter: () => updateLocalSelected(id),
    onEnterBack: () => updateLocalSelected(id),
  });
});

function updateLocalSelected(id) {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.classList.toggle("selected", a.getAttribute("href") === id);
  });
}
