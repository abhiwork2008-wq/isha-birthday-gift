"use client";

import { useEffect, useState } from "react";
import { getLenis } from "./lenis-singleton";
import { playKeyTap } from "./sound-effects";

type ShortcutId = "hero" | "letter" | "reasons" | "gallery" | "vibe" | "surprise";

const SECTION_IDS: Array<Exclude<ShortcutId, "vibe">> = [
  "hero",
  "letter",
  "reasons",
  "gallery",
  "surprise",
];

/**
 * Interactive pixel-art desktop shortcuts placed in the outer viewport gutters
 * on wide screens. Clicking any shortcut glides smoothly to that window or opens
 * the mini music player.
 */
export default function RetroDesktopDecor() {
  const [activeId, setActiveId] = useState<ShortcutId>("hero");

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id as ShortcutId);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const jumpTo = (id: Exclude<ShortcutId, "vibe">) => {
    playKeyTap();
    setActiveId(id);
    const target = document.getElementById(id);
    if (!target) return;
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(target, { offset: -24, duration: 1.05 });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const toggleMusic = () => {
    playKeyTap();
    setActiveId("vibe");
    window.dispatchEvent(new Event("tia-toggle-music-player"));
  };

  return (
    <nav className="retro-desktop" aria-label="Desktop shortcuts">
      {/* Left column interactive pixel desktop shortcuts */}
      <div className="retro-desktop__column">
        <button
          type="button"
          className={`retro-shortcut ${activeId === "hero" ? "is-active" : ""}`}
          onClick={() => jumpTo("hero")}
          title="Jump to top (tia_18.exe)"
          aria-label="Jump to top birthday greeting"
        >
          <svg width="44" height="44" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
            <rect x="2" y="2" width="12" height="9" fill="#f7c8d2" stroke="#5c3b47" strokeWidth="1" />
            <rect x="4" y="4" width="8" height="5" fill="#bfd8cc" />
            <rect x="6" y="5" width="1" height="1" fill="#e8667a" />
            <rect x="9" y="5" width="1" height="1" fill="#e8667a" />
            <rect x="6" y="6" width="4" height="1" fill="#e8667a" />
            <rect x="7" y="7" width="2" height="1" fill="#e8667a" />
            <rect x="6" y="11" width="4" height="2" fill="#e89aaa" />
            <rect x="4" y="13" width="8" height="1" fill="#5c3b47" />
          </svg>
          <span>tia.pc</span>
        </button>

        <button
          type="button"
          className={`retro-shortcut ${activeId === "letter" ? "is-active" : ""}`}
          onClick={() => jumpTo("letter")}
          title="Read birthday letter (dear_tia.txt)"
          aria-label="Jump to birthday letter"
        >
          <svg width="40" height="44" viewBox="0 0 14 16" shapeRendering="crispEdges" aria-hidden="true">
            <rect x="2" y="1" width="10" height="14" fill="#fff6eb" stroke="#5c3b47" strokeWidth="1" />
            <rect x="4" y="4" width="6" height="1" fill="#e88a9d" />
            <rect x="4" y="6" width="5" height="1" fill="#8e5a6a" />
            <rect x="4" y="8" width="6" height="1" fill="#8e5a6a" />
            <rect x="4" y="10" width="4" height="1" fill="#8e5a6a" />
          </svg>
          <span>note.txt</span>
        </button>

        <button
          type="button"
          className={`retro-shortcut ${activeId === "reasons" ? "is-active" : ""}`}
          onClick={() => jumpTo("reasons")}
          title="Some fun facts (fun_facts.paint)"
          aria-label="Jump to fun facts"
        >
          <svg width="44" height="44" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
            <rect x="2" y="2" width="12" height="12" fill="#fce8ec" stroke="#5c3b47" strokeWidth="1" />
            <rect x="2" y="2" width="12" height="3" fill="#f4a4b8" />
            <rect x="4" y="6" width="3" height="3" fill="#e8667a" />
            <rect x="8" y="6" width="3" height="3" fill="#fff2c6" />
            <rect x="4" y="10" width="3" height="2" fill="#b8d4c5" />
            <rect x="8" y="10" width="3" height="2" fill="#f59eb2" />
          </svg>
          <span>facts</span>
        </button>

        <button
          type="button"
          className={`retro-shortcut ${activeId === "gallery" ? "is-active" : ""}`}
          onClick={() => jumpTo("gallery")}
          title="Open photo gallery (memories.gif)"
          aria-label="Jump to photo gallery"
        >
          <svg width="44" height="40" viewBox="0 0 16 14" shapeRendering="crispEdges" aria-hidden="true">
            <rect x="1" y="2" width="6" height="2" fill="#f59eb2" />
            <rect x="1" y="4" width="14" height="9" fill="#f7b7c6" stroke="#5c3b47" strokeWidth="1" />
            <rect x="7" y="6" width="2" height="1" fill="#fff3c4" />
            <rect x="6" y="7" width="4" height="2" fill="#fff3c4" />
            <rect x="7" y="9" width="2" height="1" fill="#fff3c4" />
            <rect x="7" y="7" width="2" height="2" fill="#e8667a" />
          </svg>
          <span>pics</span>
        </button>

        <button
          type="button"
          className={`retro-shortcut ${activeId === "vibe" ? "is-active" : ""}`}
          onClick={toggleMusic}
          title="Open mini music player"
          aria-label="Open or close mini music player"
        >
          <svg width="44" height="44" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
            <circle cx="8" cy="8" r="4" fill="#f59eb2" stroke="#5c3b47" strokeWidth="1" />
            <rect x="2" y="7" width="12" height="2" fill="#fff2c6" opacity="0.85" />
            <rect x="6" y="6" width="2" height="1" fill="#fff5f7" />
            <rect x="12" y="3" width="1" height="1" fill="#fff2c6" />
            <rect x="3" y="12" width="1" height="1" fill="#f59eb2" />
          </svg>
          <span>vibe ♪</span>
        </button>

        <button
          type="button"
          className={`retro-shortcut ${activeId === "surprise" ? "is-active" : ""}`}
          onClick={() => jumpTo("surprise")}
          title="Open birthday surprises (cupid_box.exe)"
          aria-label="Jump to surprises"
        >
          <svg width="44" height="44" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
            <rect x="2" y="5" width="3" height="1" fill="#fff5f7" />
            <rect x="1" y="6" width="3" height="2" fill="#fbd1dc" />
            <rect x="11" y="5" width="3" height="1" fill="#fff5f7" />
            <rect x="12" y="6" width="3" height="2" fill="#fbd1dc" />
            <rect x="5" y="5" width="2" height="2" fill="#ef6d85" />
            <rect x="9" y="5" width="2" height="2" fill="#ef6d85" />
            <rect x="4" y="6" width="8" height="3" fill="#ef6d85" />
            <rect x="5" y="9" width="6" height="2" fill="#ef6d85" />
            <rect x="6" y="11" width="4" height="1" fill="#ef6d85" />
            <rect x="7" y="12" width="2" height="1" fill="#ef6d85" />
            <rect x="6" y="6" width="1" height="1" fill="#fff5f7" />
          </svg>
          <span>cupid.exe</span>
        </button>
      </div>

      {/* Top-right pixel crosses (+ + +) and vertical dots (• • •) */}
      <div className="retro-desktop__marks" aria-hidden="true">
        <div className="retro-desktop__crosses">
          <span>+</span>
          <span>+</span>
          <span>+</span>
        </div>
        <div className="retro-desktop__dots">
          <span />
          <span />
          <span />
        </div>
      </div>

      {/* Right margin cute pixel cherries shortcut */}
      <div className="retro-desktop__right">
        <button
          type="button"
          className="retro-shortcut"
          onClick={() => jumpTo("hero")}
          title="Back to top video (tia_18.mp4)"
          aria-label="Scroll back to top video"
        >
          <svg width="44" height="44" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
            <rect x="7" y="2" width="2" height="2" fill="#6b8f7a" />
            <rect x="5" y="4" width="2" height="3" fill="#6b8f7a" />
            <rect x="9" y="4" width="2" height="3" fill="#6b8f7a" />
            <rect x="3" y="7" width="5" height="5" fill="#e8586c" />
            <rect x="8" y="8" width="5" height="5" fill="#d9465c" />
            <rect x="4" y="8" width="1" height="1" fill="#fff5f7" />
            <rect x="9" y="9" width="1" height="1" fill="#fff5f7" />
          </svg>
          <span>cherry.mp4</span>
        </button>
      </div>
    </nav>
  );
}
