"use client";
import type { ReactNode } from "react";
import { RadioGroup } from "@/components/ui/radio-group";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Reveal } from "@/components/motion/Reveal";
import { useProgressiveSelection } from "@/hooks/use-progressive-selection";
import type { BusinessObjectiveId } from "@/content/business-objectives";
import { ObjectiveNavigation } from "./ObjectiveNavigation";
import { ObjectivePathway } from "./ObjectivePathway";
import styles from "./objectives.module.css";
export type ObjectiveChoice = { id: BusinessObjectiveId; label: string };
export function ObjectiveExplorer({
  id,
  choices,
  panels,
}: {
  id: string;
  choices: readonly ObjectiveChoice[];
  panels: ReactNode[];
}) {
  const { selected, setSelected, enhanced } =
    useProgressiveSelection<BusinessObjectiveId>(choices[0].id);
  return (
    <div className={styles.workspace} data-enhanced={enhanced}>
      <svg
        className={styles.silhouette}
        viewBox="0 0 1400 600"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M48 76H720C752 76 766 60 784 42L812 18Q832 0 864 0H1352Q1400 0 1400 48V552Q1400 600 1352 600H800C768 600 752 580 728 564L696 544Q680 536 652 536H568Q548 536 532 548L500 578Q480 600 452 600H48Q0 600 0 552V124Q0 76 48 76Z" />
      </svg>
      <div className={styles.explorer}>
        <RadioGroup
          aria-labelledby={`${id}-title`}
          aria-describedby={`${id}-intro`}
          name="business-objective"
          value={selected}
          onValueChange={(value) => {
            const choice = choices.find((item) => item.id === value);
            if (choice) setSelected(choice.id);
          }}
          className={styles.choices}
        >
          <ObjectiveNavigation id={id} choices={choices} selected={selected} />
        </RadioGroup>
        <ObjectivePathway selected={selected} />
        <div className={styles.recommendations}>
          <MotionProvider>
            {choices.map((choice, index) => (
              <section
                key={choice.id}
                id={`${id}-${choice.id}`}
                aria-labelledby={`${choice.id}-headline`}
                tabIndex={0}
                hidden={enhanced && selected !== choice.id}
                className={styles.recommendation}
                data-objective={choice.id}
              >
                <Reveal replayKey={selected === choice.id ? 1 : 0}>
                  {panels[index]}
                </Reveal>
              </section>
            ))}
          </MotionProvider>
        </div>
      </div>
    </div>
  );
}
