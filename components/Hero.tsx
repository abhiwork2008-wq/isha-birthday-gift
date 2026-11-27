import PhotoFrame from "./PhotoFrame";
import Reveal from "./Reveal";
import Sparkle from "./Sparkle";
import KineticText from "./KineticText";
import RetroWindow from "./RetroWindow";
import { CupidWingHeartIcon, PixelBowIcon } from "./icons";
import type { Photo } from "@/data/content";

type HeroProps = {
  partnerName: string;
  partnerFirstName: string;
  age: string;
  birthdayDate: string;
  photo: Photo;
};

export default function Hero({ partnerName, partnerFirstName, age, birthdayDate, photo }: HeroProps) {
  return (
    <RetroWindow
      title="tia_18.exe"
      id="hero"
      className="hero-win"
      ariaLabel="Birthday welcome"
      variant="blush"
      icon="bow"
      statusText={`♡ happy ${age}th birthday, ${partnerFirstName.toLowerCase()}!  •  ${birthdayDate.toLowerCase()}`}
    >
      <div className="hero">
        <Reveal as="div" variant="pop" className="hero__frame">
          <PhotoFrame
            photo={photo}
            priority
            sizes="(min-width: 640px) 300px, 78vw"
            showCaption={false}
            windowTitle="tia_18.mp4"
          />
        </Reveal>

        <div className="hero__name-wrap">
          <Sparkle className="hero__sparkle" />
          <Reveal as="p" delay={80} className="hero__eyebrow">
            <PixelBowIcon size={16} /> A special day for
          </Reveal>
          <h1 className="hero__name">
            <KineticText text={partnerName} delay={160} />
          </h1>
        </div>

        <Reveal delay={200} variant="wiggle" className="hero__meta" as="div">
          <span>🎂 {age} years old</span>
          <span>🎀 {birthdayDate}</span>
          <span className="hero__cupid-badge" aria-hidden="true">
            <CupidWingHeartIcon size={20} />
            18 &amp; iconic
          </span>
        </Reveal>

        <Reveal delay={260}>
          <p className="hero__message">
            Today is all about celebrating one of my favorite human
          </p>
        </Reveal>

        <div className="hero__scroll" aria-hidden="true">
          <span className="hero__scroll-dot" />
          <span>scroll down ▾</span>
        </div>
      </div>
    </RetroWindow>
  );
}
