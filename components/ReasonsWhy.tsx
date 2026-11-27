"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import KineticText from "./KineticText";
import RetroWindow from "./RetroWindow";
import { CupidWingHeartIcon } from "./icons";
import { playCardFlip } from "./sound-effects";

type ReasonsWhyProps = {
  partnerName: string;
  reasons: string[];
};

export default function ReasonsWhy({ partnerName, reasons }: ReasonsWhyProps) {
  const [flipped, setFlipped] = useState<Set<number>>(new Set());

  const toggle = (index: number) => {
    playCardFlip();
    setFlipped((current) => {
      const next = new Set(current);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <RetroWindow
      title="fun_facts.paint"
      id="reasons"
      ariaLabel={`Some fun facts about ${partnerName} and me`}
      variant="blush"
      icon="bow"
      showPalette
      statusText="tap any card to flip it 🎀"
    >
      <Reveal as="p" className="section__eyebrow">
        About us
      </Reveal>
      <h2 className="section__title">
        <KineticText text="Some Fun Facts" />
      </h2>
      <Reveal as="p" className="section__lede">
        Tap any card below to flip it open.
      </Reveal>

      <ul className="reasons__grid">
        {reasons.map((reason, index) => (
          <Reveal as="li" variant="pop" key={index} delay={index * 60} className="reasons__slot">
            <button
              type="button"
              className={`reasons__card${flipped.has(index) ? " reasons__card--flipped" : ""}`}
              onClick={() => toggle(index)}
              aria-pressed={flipped.has(index)}
              aria-label={flipped.has(index) ? `Fact ${index + 1}: ${reason}` : `Reveal fact ${index + 1}`}
            >
              <span className="reasons__card-inner">
                <span className="reasons__card-face reasons__card-face--front">
                  <CupidWingHeartIcon size={28} className="icon-heartbeat" />
                  <span className="reasons__card-number">Fact #{index + 1}</span>
                </span>
                <span className="reasons__card-face reasons__card-face--back">{reason}</span>
              </span>
            </button>
          </Reveal>
        ))}
      </ul>
    </RetroWindow>
  );
}
