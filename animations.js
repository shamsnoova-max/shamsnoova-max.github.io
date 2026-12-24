(() => {
  if (!window.gsap || !window.ScrollTrigger) return; // page stays fully readable
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from("h1 i", { yPercent: 105, duration: 1.2, stagger: .12, delay: 1.2, ease: "power4.out" });
    gsap.utils.toArray(".big, .skills li").forEach(el =>
      gsap.from(el, { y: 36, opacity: 0, duration: .8, scrollTrigger: { trigger: el, start: "top 90%", once: true } }));
    gsap.from(".contact .email", { clipPath: "inset(0 100% 0 0)", duration: 1.2, scrollTrigger: { trigger: ".email", start: "top 90%" } });
  });
  // Desktop: pin the work section and travel sideways
  mm.add("(min-width:1025px) and (min-height:700px) and (prefers-reduced-motion: no-preference)", () => {
    const work = document.querySelector(".work"), track = work.querySelector(".track");
    work.classList.add("pinned");
    gsap.to(track, { x: () => -work.clientWidth, ease: "none",
      scrollTrigger: { trigger: work, pin: true, scrub: .6, end: () => "+=" + work.clientWidth, invalidateOnRefresh: true } });
    // keyboard users: bring the focused project into view
    const onFocus = e => { const i = [...track.children].indexOf(e.target.closest(".project")); const st = ScrollTrigger.getAll().find(t => t.pin === work);
      if (i >= 0 && st && e.target.matches(":focus-visible")) { work.scrollLeft = 0; scrollTo({ top: i ? st.end : st.start }); } };
    track.addEventListener("focusin", onFocus);
    return () => { work.classList.remove("pinned"); track.removeEventListener("focusin", onFocus); };
  });
  // Smaller screens: clip reveal and light parallax
  mm.add("(max-width:1024px) and (prefers-reduced-motion: no-preference)", () => {
    gsap.utils.toArray(".frame").forEach(f => {
      gsap.from(f, { clipPath: "inset(18% 8%)", duration: 1, scrollTrigger: { trigger: f, start: "top 85%" } });
      gsap.fromTo(f.firstElementChild, { yPercent: -4, scale: 1.1 }, { yPercent: 4, ease: "none", scrollTrigger: { trigger: f, scrub: true } });
    });
  });
})();
