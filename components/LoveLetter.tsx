import Reveal from "./Reveal";
import RetroWindow from "./RetroWindow";

type LoveLetterProps = {
  partnerName: string;
  senderName: string;
  paragraphs: string[];
};

export default function LoveLetter({ partnerName, senderName, paragraphs }: LoveLetterProps) {
  return (
    <RetroWindow
      title="dear_tia.txt"
      id="letter"
      ariaLabel="Birthday note"
      variant="rose"
      icon="heart"
      showPalette
      statusText={`from: ${senderName.toLowerCase()}  ★  friends since 05.06.24`}
    >
      <Reveal as="p" className="section__eyebrow">
        A little note
      </Reveal>

      <Reveal as="div" className="letter">
        <p className="letter__to">To {partnerName},</p>

        {paragraphs.map((paragraph, index) => (
          <Reveal as="p" key={index} delay={index * 90} className="letter__paragraph">
            {paragraph}
          </Reveal>
        ))}

        <p className="letter__signature">Your friend, {senderName}</p>
      </Reveal>
    </RetroWindow>
  );
}
