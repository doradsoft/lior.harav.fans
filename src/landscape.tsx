"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Moon, Sun } from "lucide-react";
import { HebronTitle, Seal } from "./art";
import { Evening } from "./evening";
import { Hills } from "./hebron";
import { LandOfIsrael } from "./israel";

export function Scene({
  heading,
  night,
  toggle,
}: {
  heading: ReactNode;
  night: boolean;
  toggle: () => void;
}) {
  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const panel = scene.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const cave = panel.querySelector(".sanctuary")!;
    const land = panel.parentElement!.querySelector("#land")!;
    const panorama = land.querySelector(".panorama")!;
    const hebron = panorama.querySelector(".hebron-point")!;
    const beam = panorama.querySelector(".hebron-beam polygon")!;
    let frame = 0;
    let previousOffset: number | undefined;
    const paint = () => {
      frame = 0;
      const box = panel.getBoundingClientRect();
      const offset = reduced.matches
        ? 0
        : Math.min(box.height, Math.max(0, -box.top));
      if (offset === previousOffset) return;
      previousOffset = offset;
      panel.style.setProperty("--depth", offset + "px");

      // The city moves in parallax. Trace the light up to the two faces
      // of the enclosure, even as the panorama shifts on narrower screens.
      const base = panorama.getBoundingClientRect();
      const spot = hebron.getBoundingClientRect();
      const walls = cave.getBoundingClientRect();
      const x = spot.left + spot.width / 2 - base.left;
      const y = spot.top + spot.height / 2 - base.top;
      const point = (a: number, b: number) =>
        [
          walls.left - base.left + a * walls.width,
          walls.top - base.top + b * walls.height,
        ].join(",");
      beam.setAttribute(
        "points",
        `${x - 2},${y} ${point(0.33, 0.903)} ${point(0.62, 0.84)} ${point(0.95, 0.946)} ${x + 2},${y}`,
      );
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    const resize = new ResizeObserver(() => {
      previousOffset = undefined;
      queue();
    });
    resize.observe(panel);
    resize.observe(land);
    resize.observe(panorama);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    reduced.addEventListener("change", queue);
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      reduced.removeEventListener("change", queue);
    };
  }, []);
  return (
    <div ref={scene} className="scene">
      <div className="intro">
        <h1>{heading}</h1>
        <p>מתורתו של רב קריית ארבע וחברון</p>
      </div>
      <div className="cityscape">
        <Hills />
        <button
          className="scene-link sun-switch"
          onClick={toggle}
          aria-label={night ? "זריחה" : "שקיעה"}
          title={night ? "זריחה" : "שקיעה"}
        />
      </div>
    </div>
  );
}

export function Panorama() {
  return (
    <div className="panorama">
      <svg className="hebron-beam" aria-hidden="true">
        <polygon />
      </svg>
      <LandOfIsrael />
    </div>
  );
}

// The public page has no catalog controls. Website composes the same scenes
// with the reading room when its sources are ready to publish.
export function Landscape({
  book,
  theme,
  heading,
}: {
  book: string;
  theme: string;
  heading: ReactNode;
}) {
  const [night, setNight] = useState(false);
  const toggle = () => setNight((value) => !value);
  const label = night ? "תאורת יום" : "תאורת לילה";
  return (
    <div
      className="rk site"
      dir="rtl"
      data-theme={theme}
      data-night={night}
      id="top"
    >
      <header className="mast">
        <a href="#top" className="signature" aria-label={book}>
          <Seal />
          <HebronTitle book={book} />
        </a>
        <div className="tools">
          <button
            type="button"
            aria-label={label}
            title={label}
            onClick={toggle}
          >
            {night ? <Sun /> : <Moon />}
          </button>
        </div>
      </header>
      <main className="landscape">
        <Scene heading={heading} night={night} toggle={toggle} />
        <div id="land" className="land">
          <Panorama />
        </div>
        <div className="farewell">
          <Evening />
        </div>
      </main>
    </div>
  );
}
