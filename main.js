/*
    References:
    - Scroll Trigger: https://www.youtube.com/watch?v=X7IBa7vZjmo
    - Basic animation concepts: https://www.youtube.com/@TheCodeCreative, https://www.youtube.com/watch?v=AW1yfBKRMKc&t=8727s
    - GSAP Core Concepts, Examples, Library: https://gsap.com/
    - GSAP Text Animation: https://webflow.com/made-in-webflow/website/goo-library
    - GSAP Text Loop Animation : https://gsap.com/community/forums/topic/42921-horizontal-infinite-text-loop-without-empty-spaces/
*/

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const panels = gsap.utils.toArray(".panel");

// Horizontal scroll animation
const horizontalTween = gsap.to(panels, {
  xPercent: -100 * (panels.length - 1),
  ease: "none",
  scrollTrigger: {
    trigger: ".container",
    pin: true,
    scrub: 1,
    snap: 1 / (panels.length - 1),
    end: () => "+=" + window.innerWidth * panels.length,
    id: "horizontalScroll"

  }
});

// Parallax text effect - REVISED for smoother performance
panels.forEach((panel, i) => {
  const textBg = panel.querySelector(".parallax-text-bg");
  const textFg = panel.querySelector(".parallax-text-fg");

  if (textBg && textFg) {
    let parallaxTl = gsap.timeline({
      scrollTrigger: {
        trigger: panel,
        containerAnimation: horizontalTween, 
        start: "left right", 
        end: "right left",   
        scrub: true,
  
      }
    });

    // Animate x position for background text relative to its own width
    parallaxTl.fromTo(textBg, { x: "200%" }, { x: "-250%", ease: "none" }, 0);
    // Animate x position for foreground text (faster)
    parallaxTl.fromTo(textFg, { x: "100%" }, { x: "-200%", ease: "none" }, 0);
  }
});


// Navigation links behavior
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href");
    const target = document.querySelector(targetId);
    if (!target) return;

    if (target.classList.contains("panel")) {



      // Horizontal panel scroll
      const index = panels.indexOf(target);
      const scrollTrigger = ScrollTrigger.getById("horizontalScroll");
      if (scrollTrigger) {


        // Calculate the scroll position based on the index
        const scrollAmountPerPanel = (scrollTrigger.end - scrollTrigger.start) / (panels.length - 1);
        const scrollToX = scrollTrigger.start + (scrollAmountPerPanel * index);

        gsap.to(window, {
          scrollTo: scrollToX,
          duration: 1,
          ease: "power2.inOut"
        });
      }
    } else {

      // Vertical section scroll
      gsap.to(window, {
        scrollTo: target.offsetTop,
        duration: 1,
        ease: "power2.inOut"
      });
    }
  });
});

//Animate hero text with continuous looping animations
const hero = document.querySelector(".heroStroke");
const originalHeroText = "THIS IS PRATIK";
hero.textContent = originalHeroText; 
const heroChars = [...hero.textContent].map(c => {
  const span = document.createElement("span");
  span.textContent = c;
  return span;
});
hero.textContent = ""; 
heroChars.forEach(span => hero.appendChild(span));

//  "fade-in" of the hero text
const initialHeroTl = gsap.timeline({
  scrollTrigger: {
    trigger: ".heroStroke",
    start: "top 90%", 
    toggleActions: "play none none reverse",
    
  }
});

initialHeroTl.from(heroChars, {
  y: 100,
  opacity: 0,
  stagger: 0.06,
  duration: 2,
  ease: "back.out(1.7)"
});


// Create a separate looping timeline that starts AFTER the initial animation completes
const loopingHeroTl = gsap.timeline({
  repeat: -1, // Infinite loop
  yoyo: true, 
  paused: true, 
  delay: 0.5,
  onComplete: function() { this.restart(); } 
});

// --- NEW COLOR ANIMATIONS ---
// Animates from black stroke to #77ff00, then back to black.
// I learned the concept from Gemini and implemented it to create this looping text-changing animation https://gemini.google.com/.
// Animation 1
loopingHeroTl.to(heroChars, {
  webkitTextStrokeColor: "#77ff00", 
  duration: 1,
  ease: "sine.inOut",
  stagger: {
    each: 0.05,
    from: "start" // From left
  }
}, 0); // Start at the beginning 




// Animation 2
loopingHeroTl.to(heroChars, {
  webkitTextStrokeColor: "black", 
  duration: 1,
  ease: "sine.inOut",
  stagger: {
    each: 0.05,
    from: "end" 
  }
}, "+=0.5");

// Animation 3
loopingHeroTl.to(heroChars, {
  webkitTextStrokeColor: "#77ff00",
  duration: 1,
  ease: "sine.inOut",
  stagger: {
    each: 0.05,
    from: "center" 
  }
}, "+=0.5"); 

// Animation 4
loopingHeroTl.to(heroChars, {
  webkitTextStrokeColor: "black",
  duration: 1,
  ease: "sine.inOut",
  stagger: {
    each: 0.05,
    from: "edges" 
  }
}, "+=0.5"); 


initialHeroTl.then(() => {
  loopingHeroTl.play();
});


// Bio paragraph
gsap.from(".bio", {
  opacity: 0,
  y: 60,
  duration: 2,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".bio",
    start: "top 85%",
    toggleActions: "play none none reverse"
  }
});

// Animate "About Me" 
const aboutMeTl = gsap.timeline({
  scrollTrigger: {
    trigger: ".aboutContainer",
    start: "top 80%",
    toggleActions: "play none none reverse",
  }
});

aboutMeTl.from(".about-heading", {
  opacity: 0,
  y: 50,
  duration: 2,
  ease: "power2.out"
});

aboutMeTl.from(".about-text", {
  opacity: 0,
  x: 100,
  duration: 2,
  ease: "power2.out"
}, "<0.3");


// Fade in blurred background 
gsap.to(".about-bg", {
  opacity: 1,
  duration: 1.5,
  delay: 0.2,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".aboutContainer",
    start: "top 80%",
    toggleActions: "play none none reverse"
  }
});

// Submit button GSAP hover animation
const submitBtn = document.querySelector(".submitBtn");

submitBtn.addEventListener("mouseenter", () => {
  gsap.to(submitBtn, {
    scale: 1.1,
    backgroundColor: "#77ff00",
    duration: 0.3,
    ease: "power1.out"
  });
});

submitBtn.addEventListener("mouseleave", () => {
  gsap.to(submitBtn, {
    scale: 1,
    backgroundColor: "#212121ff",
    duration: 0.3,
    ease: "power1.inOut"
  });
});

gsap.from(".contact-heading", {
  y: -50,
  opacity: 0,
  duration: 2,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".contact-heading",
    start: "top 90%",
    toggleActions: "play none none reverse"
  }
});

// Scroll indicator animation and scroll behavior
const scrollIndicator = document.querySelector(".scroll-indicator");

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

scrollIndicator.addEventListener("click", () => {
  gsap.to(window, {
    scrollTo: "#panel2",
    duration: 1,
    ease: "power2.inOut"
  });
});



// GSAP Explore Button Animation for Each Panel (Fixed)
gsap.utils.toArray(".panel").forEach((panel) => {
  const btn = panel.querySelector(".explore-btn");
  if (btn) {
    gsap.set(btn, { opacity: 0, y: 20 });

    ScrollTrigger.create({
      trigger: panel,
      start: "left center",
      end: "right center",
      scrub: true,
      containerAnimation: horizontalTween, 
      onEnter: () => gsap.to(btn, { opacity: 1, y: 0, duration: 0.5 }),
      onLeave: () => gsap.to(btn, { opacity: 0, y: 20, duration: 0.5 }),
      onEnterBack: () => gsap.to(btn, { opacity: 1, y: 0, duration: 0.5 }),
      onLeaveBack: () => gsap.to(btn, { opacity: 0, y: 20, duration: 0.5 })
    });
  }
});

// Scrolling text loop
const loopItems = gsap.utils.toArray(".scrolling-text-item");

const loopingText = gsap.timeline({
  repeat: -1,
  paused: true,
  defaults: { ease: "none" }
}).to(loopItems, {
  xPercent: -100,
  duration: 30,
  ease: "none",
  modifiers: {
    xPercent: gsap.utils.wrap(-100, 0)
  }
});

let speedTween;
ScrollTrigger.create({
  trigger: ".scrolling-text-container",
  start: "top bottom",
  end: "bottom top",
  onEnter: () => loopingText.play(),
  onLeave: () => loopingText.pause(),
  onEnterBack: () => loopingText.play(),
  onLeaveBack: () => loopingText.pause(),
  onUpdate: (self) => {
    speedTween && speedTween.kill();
    speedTween = gsap.timeline()
      .to(loopingText, {
        timeScale: 3 * self.direction,
        duration: 0.25
      })
      .to(loopingText, {
        timeScale: 1 * self.direction,
        duration: 1.5
      }, "+=0.5");
  }
});
