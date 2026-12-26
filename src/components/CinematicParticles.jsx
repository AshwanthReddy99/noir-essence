
import { useEffect, useRef } from "react";

export default function CinematicParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationId;
    let particles = [];

    const mouse = {
      x: -1000,
      y: -1000,
    };

    function createParticle() {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.8 + 0.3,
        speedX: (Math.random() - 0.5) * 0.35,
        speedY: -Math.random() * 0.5 - 0.1,
        opacity: Math.random() * 0.7 + 0.1,
        phase: Math.random() * Math.PI * 2,
      };
    }

    function resize() {
      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles = Array.from(
        { length: width < 768 ? 35 : 100 },
        createParticle
      );
    }

    function handleMouse(event) {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((particle) => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        particle.phase += 0.015;

        const dx = particle.x - mouse.x;
        const dy = particle.y - mouse.y;
        const distance = Math.hypot(dx, dy);

        if (distance < 100 && distance > 0) {
          particle.x += (dx / distance) * 0.6;
          particle.y += (dy / distance) * 0.6;
        }

        if (particle.y < -10) {
          particle.y = height + 10;
          particle.x = Math.random() * width;
        }

        if (particle.x < 0) particle.x = width;
        if (particle.x > width) particle.x = 0;

        const opacity =
          particle.opacity *
          (0.65 + Math.sin(particle.phase) * 0.35);

        ctx.beginPath();
        ctx.arc(
          particle.x,
          particle.y,
          particle.size,
          0,
          Math.PI * 2
        );

        ctx.fillStyle =
          `rgba(218, 177, 98, ${opacity})`;

        ctx.shadowBlur = 8;
        ctx.shadowColor = "#d4a34c";
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    }

    resize();

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!reducedMotion) {
      animate();
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouse);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouse);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 10,
      }}
    />
  );
}
