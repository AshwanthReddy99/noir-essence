
import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import PerfumeScene from "./PerfumeScene";
import "../styles/Hero.css";

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(".hero-tag", {
        opacity: 0,
        y: 25,
        duration: 0.8,
      })
        .from(".hero-title", {
          opacity: 0,
          y: 70,
          duration: 1.3,
          ease: "power3.out",
        }, "-=0.4")
        .from(".perfume-scene", {
          opacity: 0,
          scale: 0.75,
          duration: 1.8,
          ease: "power3.out",
        }, "-=1")
        .from(".hero-bottom", {
          opacity: 0,
          y: 30,
          duration: 1,
        }, "-=0.8");
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero-glow" />
      <div className="hero-ring ring-one" />
      <div className="hero-ring ring-two" />

      <div className="hero-tag">
        THE ART OF INVISIBLE LUXURY
      </div>

      <h1 className="hero-title">
        BEYOND
        <span>ORDINARY</span>
      </h1>

      <div className="perfume-scene">
        <PerfumeScene />
      </div>

      <div className="hero-bottom">
        <div className="hero-description">
          <span>01 — THE SIGNATURE COLLECTION</span>
          <h2>Leave an impression.</h2>
          <p>
            A fragrance that speaks before you do.
            Crafted for the unforgettable.
          </p>
        </div>

        <a href="#collection" className="explore-button">
          EXPLORE COLLECTION
          <ArrowUpRight size={18} />
        </a>
      </div>

      <a href="#story" className="scroll-indicator">
        <ArrowDown size={17} />
        SCROLL TO DISCOVER
      </a>
    </section>
  );
}
