// Wait for DOM
document.addEventListener("DOMContentLoaded", () => {
  
  // 1. Tab Logic for Deep Dive Section
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      
      // Add active to clicked
      btn.classList.add('active');
      const targetId = btn.getAttribute('data-target');
      document.getElementById(targetId).classList.add('active');
    });
  });

  // 2. GSAP Animations
  // Register ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

  // Animate the ambient embers floating slowly
  gsap.to(".ember-1", {
    y: 100,
    x: 50,
    opacity: 0.3,
    duration: 8,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut"
  });

  gsap.to(".ember-2", {
    y: -80,
    x: -40,
    opacity: 0.2,
    duration: 10,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut"
  });

  gsap.to(".ember-3", {
    y: 60,
    x: -30,
    opacity: 0.25,
    duration: 7,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut"
  });

  // Hero Section Entrance
  const heroTl = gsap.timeline();
  heroTl.from(".badge", { y: 20, opacity: 0, duration: 0.8, ease: "power3.out" })
        .from(".hero-title", { y: 30, opacity: 0, duration: 1, ease: "power3.out" }, "-=0.6")
        .from(".hero-subtitle", { y: 20, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.6")
        .from(".primary-btn", { y: 20, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.6");

  // Cascade Grid Stagger Reveal
  gsap.from(".tier-card", {
    scrollTrigger: {
      trigger: ".cascade-section",
      start: "top 70%",
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: "power3.out"
  });

  // Deep Dive Fade In
  gsap.from(".deep-dive-section", {
    scrollTrigger: {
      trigger: ".deep-dive-section",
      start: "top 75%",
    },
    y: 40,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  });

});
