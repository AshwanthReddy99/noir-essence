
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PerfumeScene from "./PerfumeScene";
import "../styles/FragranceStory.css";

gsap.registerPlugin(ScrollTrigger);

export default function FragranceStory() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=2200",
          scrub: 1.2,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      tl.to(".story-bottle", {
        scale: 1.35,
        rotation: -12,
        xPercent: 20,
        duration: 1,
      })
        .to(".story-text-one", {
          opacity: 0,
          y: -70,
          duration: 0.5,
        }, 0.5)
        .fromTo(".story-text-two", {
          opacity: 0,
          y: 60,
        }, {
          opacity: 1,
          y: 0,
          duration: 0.5,
        }, 1)
        .to(".story-glow", {
          backgroundColor: "#6b182b",
          scale: 1.5,
          duration: 1,
        }, 1)
        .to(".story-bottle", {
          xPercent: -20,
          rotation: 15,
          scale: 1.1,
          duration: 1,
        }, 1.5)
        .to(".story-text-two", {
          opacity: 0,
          y: -60,
          duration: 0.5,
        }, 2)
        .fromTo(".story-text-three", {
          opacity: 0,
          y: 60,
        }, {
          opacity: 1,
          y: 0,
          duration: 0.5,
        }, 2.5)
        .to(".story-glow", {
          backgroundColor: "#8a652c",
          duration: 1,
        }, 2.5)
        .to(".story-bottle", {
          xPercent: 0,
          rotation: 0,
          scale: 0.9,
          duration: 1,
        }, 3);

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="fragrance-story" id="story" ref={sectionRef}>
      <div className="story-glow" />

      <div className="story-heading">
        THE ANATOMY OF DESIRE
      </div>

      <div className="story-bottle">
        <PerfumeScene />
      </div>

      <div className="story-text story-text-one">
        <span>01 / THE FIRST IMPRESSION</span>
        <h2>Born from<br />darkness.</h2>
        <p>
          An intoxicating opening of black pepper,
          bergamot and rare spices.
        </p>
      </div>

      <div className="story-text story-text-two">
        <span>02 / THE HEART</span>
        <h2>Unleash<br />desire.</h2>
        <p>
          Rich oud, velvet rose and warm amber
          reveal a deeper intensity.
        </p>
      </div>

      <div className="story-text story-text-three">
        <span>03 / THE AFTERGLOW</span>
        <h2>Never<br />forgotten.</h2>
        <p>
          Sandalwood, vanilla and musk leave
          an unforgettable signature.
        </p>
      </div>

      <div className="story-bottom">
        NOIR ESSENCE — A JOURNEY THROUGH SCENT
      </div>
    </section>
  );
}
