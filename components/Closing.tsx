import Reveal from "./Reveal";
import PhotoFrame from "./PhotoFrame";
import Sparkle from "./Sparkle";
import KineticText from "./KineticText";
import RetroWindow from "./RetroWindow";
import { ReplayIcon } from "./icons";
import type { Photo } from "@/data/content";

type ClosingProps = {
  partnerName: string;
  senderName: string;
  photo: Photo;
  onReplay: () => void;
};

export default function Closing({ partnerName, senderName, photo, onReplay }: ClosingProps) {
  return (
    <RetroWindow
      title="happy_bday.gif"
      id="closing"
      className="closing-win"
      ariaLabel="Closing"
      variant="cream"
      icon="heart"
      statusText={`made by ${senderName.toLowerCase()}  ♡  for tia`}
    >
      <div className="closing">
        <div className="closing__title-wrap">
          <Sparkle className="closing__sparkle" />
          <h2 className="closing__title">
            <KineticText text={`Happy birthday, ${partnerName}.`} />
          </h2>
        </div>
        <Reveal as="p" delay={80} className="closing__thanks">
          Thanks for being such an awesome friend, Tia.
        </Reveal>

        <Reveal as="div" variant="pop" delay={140} className="closing__frame">
          <PhotoFrame photo={photo} showCaption={false} sizes="320px" windowTitle="tia_sunflower.gif" />
        </Reveal>

        <Reveal as="div" delay={200}>
          <button type="button" className="btn btn--ghost closing__replay" onClick={onReplay}>
            <ReplayIcon />
            Watch it again from the start
          </button>
        </Reveal>

        <footer className="footer">Made with 🎀 by {senderName}</footer>
      </div>
    </RetroWindow>
  );
}
