import Reveal from "./Reveal";
import KineticText from "./KineticText";
import RetroWindow from "./RetroWindow";

type DistanceProps = {
  paragraphs: string[];
  nextMeetupLocation: string;
  nextMeetupWhenLabel: string;
};

export default function Distance({ paragraphs, nextMeetupLocation, nextMeetupWhenLabel }: DistanceProps) {
  return (
    <RetroWindow
      title="across_miles.txt"
      id="distance"
      ariaLabel="About the distance between us"
      variant="rose"
      icon="heart"
    >
      <Reveal as="p" className="section__eyebrow">
        The hard part
      </Reveal>
      <h2 className="section__title">
        <KineticText text="Across The Miles" />
      </h2>

      <div className="distance">
        {paragraphs.map((paragraph, index) => (
          <Reveal as="p" key={index} delay={index * 100} className="distance__paragraph">
            {paragraph}
          </Reveal>
        ))}

        {nextMeetupLocation ? (
          <Reveal as="p" variant="pop" delay={paragraphs.length * 100} className="distance__note">
            📍 {nextMeetupWhenLabel}, {nextMeetupLocation}. Counting down.
          </Reveal>
        ) : null}
      </div>
    </RetroWindow>
  );
}
