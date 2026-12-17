import { useEffect, useRef, useState } from "react";
import styles from "./FoodSlideshow.module.css";

const descriptions = [
  "Overhead view of a round bowl filled with a glossy reddish-brown liquid on a white background.",
  "Golden rectangular pieces arranged in a lattice on a dark plate beside a bright yellow spread.",
  "Six colourful small servings arranged in a line on a long cream rectangular plate.",
  "Three square servings in green, yellow and brown with contrasting toppings on a round cream plate.",
  "Pink rectangular serving with green flecks inside two rings of orange sauce on a round white plate.",
  "Dark textured bite-sized pieces with wooden picks on a white plate beside a small bowl of pale sauce.",
  "Five small servings in red, turquoise, gold, dark brown and yellow on a long cream plate.",
];

export default function FoodSlideshow({ suspended = false }) {
  const [index, setIndex] = useState(0);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [dragging, setDragging] = useState(false);
  const gesture = useRef(null);
  const suppressClick = useRef(false);
  const change = (delta) => setIndex((current) => (current + delta + descriptions.length) % descriptions.length);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(media.matches);
    const syncVisibility = () => setHidden(document.hidden);
    syncMotion();
    syncVisibility();
    media.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      media.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  const stopped = focused || reducedMotion || hidden || dragging || suspended;
  useEffect(() => {
    if (stopped) return;
    const timer = window.setTimeout(() => change(1), 3000);
    return () => window.clearTimeout(timer);
  }, [index, stopped]);

  return (
    <div className={styles.slider} role="region" aria-roledescription="carousel" aria-label="Dining photographs"
      tabIndex={0}
      onPointerDownCapture={() => setFocused(false)}
      onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
      onKeyDown={(event) => {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
        setFocused(true);
        event.preventDefault();
        if (event.key === "Home") setIndex(0);
        else if (event.key === "End") setIndex(descriptions.length - 1);
        else change(event.key === "ArrowRight" ? 1 : -1);
      }}>
      <div className={styles.images}
        onPointerDown={(event) => {
          if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
          gesture.current = { x: event.clientX, y: event.clientY };
          suppressClick.current = false;
          setDragging(true);
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (gesture.current && Math.hypot(event.clientX - gesture.current.x, event.clientY - gesture.current.y) > 8) {
            suppressClick.current = true;
          }
        }}
        onPointerUp={(event) => {
          if (!gesture.current) return;
          const dx = event.clientX - gesture.current.x;
          const dy = event.clientY - gesture.current.y;
          if (Math.hypot(dx, dy) > 8) suppressClick.current = true;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) change(dx < 0 ? 1 : -1);
          gesture.current = null;
          setDragging(false);
          event.currentTarget.releasePointerCapture(event.pointerId);
        }}
        onPointerCancel={() => { gesture.current = null; suppressClick.current = true; setDragging(false); }}
        onClick={() => {
          if (suppressClick.current) { suppressClick.current = false; return; }
          change(1);
        }}>
        {descriptions.map((alt, i) => (
          <div key={i} className={`${styles.slide} ${index === i ? styles.active : ""}`}
            role="group" aria-roledescription="slide" aria-label={`${i + 1} of 7`} aria-hidden={index !== i}>
            <img src={`/residents-incorporated/images/thetent/slider/slide0${i + 1}.png`} alt={alt} width="1080" height="700" draggable={false} />
          </div>
        ))}
      </div>
      <div className={styles.indicators} role="group" aria-label="Choose a photograph">
        {descriptions.map((_, i) => (
          <button key={i} type="button" className={styles.indicator} aria-label={`Show photograph ${i + 1}`}
            aria-current={index === i ? "true" : undefined} onClick={() => setIndex(i)}><span /></button>
        ))}
      </div>
      <span className={styles.srOnly} aria-live={stopped ? "polite" : "off"} aria-atomic="true">Photograph {index + 1} of 7</span>
    </div>
  );
}
