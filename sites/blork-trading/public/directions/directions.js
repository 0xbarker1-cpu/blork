const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!motion.matches && window.gsap) {
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.to(".a-hero img", {
      scale: 1,
      duration: 1.4,
      ease: "power2.out",
    });
    gsap.to(".b-rule, .c-line", {
      scaleX: 1,
      duration: 0.9,
      ease: "power2.out",
    });
  });
}
