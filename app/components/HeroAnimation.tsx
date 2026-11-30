"use client";

import { useEffect } from "react";
import { gsap } from "gsap";

export default function HeroAnimation() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".hero");
    if (!hero) return;
    let timeline: gsap.core.Timeline | undefined;
    let slideshow: gsap.core.Timeline | undefined;

    const playEntrance = () => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const photo = hero.querySelector<HTMLElement>(".hero__photo");
      const photoLayers = Array.from(hero.querySelectorAll<HTMLElement>(".hero__photo"));
      const letters = hero.querySelectorAll<HTMLElement>(".hero__letter");
      timeline = gsap.timeline();

      timeline
        .fromTo(
          photo,
          { autoAlpha: 0, scale: reduceMotion ? 1 : 1.04 },
          {
            autoAlpha: 1,
            scale: 1,
            duration: reduceMotion ? 0 : .8,
            ease: "power2.out",
          },
        )
        .call(() => {
          if (reduceMotion || photoLayers.length < 2) return;
          const cycle = gsap.timeline({ repeat: -1 });
          slideshow = cycle;
          photoLayers.forEach((current, index) => {
            const next = photoLayers[(index + 1) % photoLayers.length];
            cycle
              .to(current, { autoAlpha: 0, duration: 1.5, ease: "sine.inOut" }, "+=5")
              .to(next, { autoAlpha: 1, duration: 1.5, ease: "sine.inOut" }, "<");
          });
        })
        .fromTo(
          ".hero__content",
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: reduceMotion ? 0 : .7,
            ease: "power3.out",
          },
          reduceMotion ? 0 : .24,
        )
        .fromTo(
          letters,
          { autoAlpha: 0, yPercent: 45, rotateX: -30 },
          {
            autoAlpha: 1,
            yPercent: 0,
            rotateX: 0,
            duration: reduceMotion ? 0 : .8,
            stagger: reduceMotion ? 0 : .035,
            ease: "power4.out",
          },
          reduceMotion ? 0 : .38,
        )
        .fromTo(
          ".hero__rule",
          { scaleX: 0, transformOrigin: "center" },
          { scaleX: 1, duration: reduceMotion ? 0 : .6, ease: "power2.inOut" },
          reduceMotion ? 0 : .7,
        )
        .fromTo(
          ".hero__scroll",
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: reduceMotion ? 0 : .6,
            ease: "power2.out",
          },
          reduceMotion ? 0 : .8,
        );
    };

    window.addEventListener("wedding-site-ready", playEntrance, { once: true });
    return () => {
      window.removeEventListener("wedding-site-ready", playEntrance);
      timeline?.kill();
      slideshow?.kill();
    };
  }, []);

  return null;
}
