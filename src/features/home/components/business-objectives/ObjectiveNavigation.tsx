"use client";
import { RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Check } from "lucide-react";
import type { BusinessObjectiveId } from "@/content/business-objectives";
import type { ObjectiveChoice } from "./ObjectiveExplorer";
import styles from "./objectives.module.css";
export function ObjectiveNavigation({
  id,
  choices,
  selected,
}: {
  id: string;
  choices: readonly ObjectiveChoice[];
  selected: BusinessObjectiveId;
}) {
  return choices.map((choice) => (
    <RadioGroupItem
      key={choice.id}
      value={choice.id}
      asChild
      aria-controls={`${id}-${choice.id}`}
      className={styles.choice}
    >
      <Button variant={selected === choice.id ? "contrast" : "ghost"}>
        <span>{choice.label}</span>
        <span className={styles.selectedMark} aria-hidden="true">
          <Icon icon={Check} size="sm" />
        </span>
      </Button>
    </RadioGroupItem>
  ));
}
