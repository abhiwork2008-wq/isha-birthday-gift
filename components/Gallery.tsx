"use client";

import { useState } from "react";
import PhotoFrame from "./PhotoFrame";
import Reveal from "./Reveal";
import Lightbox from "./Lightbox";
import KineticText from "./KineticText";
import RetroWindow from "./RetroWindow";
import type { Photo } from "@/data/content";

type GalleryProps = {
  photos: Photo[];
};

export default function Gallery({ photos }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <RetroWindow
      title="memories.gif"
      id="gallery"
      ariaLabel="Memory gallery"
      variant="cream"
      icon="sparkle"
      statusText={`${photos.length} files  •  click any photo to zoom ✨`}
    >
      <Reveal as="p" className="section__eyebrow">
        Our little album
      </Reveal>
      <h2 className="section__title">
        <KineticText text="Memory Gallery" />
      </h2>

      <div className="gallery__grid">
        {photos.map((photo, index) => (
          <Reveal as="div" variant="pop" key={index} delay={index * 60}>
            <button
              type="button"
              className="gallery__item"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open photo: ${photo.caption || photo.alt}`}
            >
              <PhotoFrame
                photo={photo}
                windowTitle={`pic_${String(index + 1).padStart(2, "0")}.gif`}
              />
            </button>
          </Reveal>
        ))}
      </div>

      {activeIndex !== null ? (
        <Lightbox
          photos={photos}
          activeIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onNavigate={setActiveIndex}
        />
      ) : null}
    </RetroWindow>
  );
}
