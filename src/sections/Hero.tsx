"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import styles from "./Hero.module.css";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const hero = root.current!;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const art = hero.querySelector("canvas")!;
      gsap.from(hero.querySelectorAll("[data-intro]"), {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: "power3.out",
      });
      gsap.to(art, {
        rotation: 110,
        scale: 0.76,
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
      const main = hero.closest("main")!;
      gsap.to(hero.querySelector("[data-progress]"), {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: main,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
      gsap.utils
        .toArray<HTMLElement>(
          "section.section-spacing > .container-width, .metrics .grid > div",
          main,
        )
        .forEach((el) => {
          gsap.from(el, {
            y: 45,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 95%", once: true },
          });
        });
      const plane = art.parentElement!;
      const tiltX = gsap.quickTo(plane, "rotationX", { duration: 0.65 });
      const tiltY = gsap.quickTo(plane, "rotationY", { duration: 0.65 });
      function move(e: PointerEvent) {
        if (e.pointerType !== "mouse") return;
        const box = hero.getBoundingClientRect();
        tiltX((0.5 - (e.clientY - box.top) / box.height) * 42);
        tiltY((e.clientX / box.width - 0.5) * 50);
      }
      function reset() {
        tiltX(0);
        tiltY(0);
      }
      hero.addEventListener("pointermove", move);
      hero.addEventListener("pointerleave", reset);
      return () => {
        hero.removeEventListener("pointermove", move);
        hero.removeEventListener("pointerleave", reset);
      };
    });
    return () => media.revert();
  }, []);
  return (
    <section ref={root} className={styles.hero}>
      <div data-progress className={styles.progress} />
      <div className={"container-width " + styles.layout}>
        <div className={styles.copy}>
          <p data-intro className={styles.status}>
            <i /> Available for remote projects
          </p>
          <p data-intro className={styles.name}>
            Aravindhakumar G
          </p>
          <h1 data-intro>
            Web &amp; mobile
            <br />
            <span>developer.</span>
          </h1>
          <p data-intro className={styles.description}>
            I build online stores, Flutter apps and AI agents for teams around
            the world, from my base in Tamil Nadu, India.
          </p>
          <div data-intro className={styles.actions}>
            <a href="#projects">
              View work <ArrowDown size={18} />
            </a>
            <a href="#contact">
              Let’s talk <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
        <div className={styles.stage} aria-hidden="true">
          <div>
            <canvas width={1400} height={1400} ref={drawKnot} />
          </div>
        </div>
        <div className={styles.links}>
          <a href="https://github.com/aravindhakumar-dev" aria-label="GitHub">
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/aravindhakumar-g"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a href="mailto:aravindhakumar.dev@gmail.com" aria-label="Email">
            <Mail size={20} />
          </a>
          <a href="#projects" className={styles.scroll}>
            Scroll to explore <ArrowDown size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}

// Project circular cross sections of a trefoil, painting the far side first.
// The canvas is rendered once. GSAP moves the composited surface.
function drawKnot(canvas: HTMLCanvasElement | null) {
  const ctx = canvas?.getContext("2d");
  if (!ctx) return;
  const { sin, cos, PI, hypot } = Math;
  ctx.setTransform(1, 0, 0, 1, 700, 700);
  ctx.clearRect(-700, -700, 1400, 1400);
  const rings = Array.from({ length: 360 }, (_, i) => {
    const t = (i * PI) / 180;
    const x = sin(t) + 2 * sin(2 * t),
      y = cos(t) - 2 * cos(2 * t),
      z = -sin(3 * t);
    const dx = cos(t) + 4 * cos(2 * t),
      dy = -sin(t) + 4 * sin(2 * t),
      dz = -3 * cos(3 * t);
    return {
      x,
      y,
      z,
      angle: Math.atan2(dy, dx),
      ratio: Math.abs(dz) / hypot(dx, dy, dz),
      t,
    };
  }).sort((a, b) => a.z - b.z);
  for (const { x, y, z, angle, ratio, t } of rings) {
    ctx.beginPath();
    ctx.ellipse(
      x * 177,
      (y + 0.4) * 177,
      Math.max(1, 137 * ratio),
      137,
      angle,
      0,
      2 * PI,
    );
    ctx.fillStyle = "rgba(5,9,32,.13)";
    ctx.fill();
    ctx.strokeStyle = `hsl(${224 + 42 * sin(t + 1)} 100% ${66 + 12 * z}% / .9)`;
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
}
