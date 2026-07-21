document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  // Hero Section
  gsap.from(".kicker", { y: 20, opacity: 0, duration: 0.8, ease: "expo.out" });
  gsap.from(".display-title", { y: 30, opacity: 0, duration: 1, ease: "expo.out", delay: 0.1 });
  gsap.from(".body-lead", { y: 20, opacity: 0, duration: 1, ease: "expo.out", delay: 0.2 });
  gsap.from(".hero-actions", { y: 20, opacity: 0, duration: 1, ease: "expo.out", delay: 0.3 });

  // Bento Grid Items
  gsap.from(".bento-item", {
    scrollTrigger: {
      trigger: ".data-section",
      start: "top 75%",
    },
    y: 40,
    opacity: 0,
    duration: 1,
    stagger: 0.15,
    ease: "expo.out"
  });

  // Tier Rows
  gsap.from(".tier-row", {
    scrollTrigger: {
      trigger: ".cascade-section",
      start: "top 75%",
    },
    x: -30,
    opacity: 0,
    duration: 1,
    stagger: 0.1,
    ease: "expo.out"
  });

  // Code Blocks
  gsap.from(".code-block-wrapper", {
    scrollTrigger: {
      trigger: ".code-page",
      start: "top 80%",
    },
    y: 30,
    opacity: 0,
    duration: 1,
    stagger: 0.1,
    ease: "expo.out"
  });
});
