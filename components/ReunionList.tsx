import Reveal from "./Reveal";
import KineticText from "./KineticText";
import RetroWindow from "./RetroWindow";

type ReunionListProps = {
  items: string[];
  location: string;
};

export default function ReunionList({ items, location }: ReunionListProps) {
  return (
    <RetroWindow
      title="hangout_plan.txt"
      id="reunion"
      ariaLabel="Hangout list"
      variant="cream"
      icon="bow"
    >
      <Reveal as="p" className="section__eyebrow">
        The plan
      </Reveal>
      <h2 className="section__title">
        <KineticText text="Next Hangout List" />
      </h2>
      <Reveal as="p" className="section__lede">
        A little list of everything fun to do in {location || "person"}.
      </Reveal>

      <ol className="reunion__list">
        {items.map((item, index) => (
          <Reveal as="li" variant="bounce" key={index} delay={index * 80} className="reunion__item">
            <span className="reunion__index" aria-hidden="true">
              {index + 1}
            </span>
            {item}
          </Reveal>
        ))}
      </ol>
    </RetroWindow>
  );
}
