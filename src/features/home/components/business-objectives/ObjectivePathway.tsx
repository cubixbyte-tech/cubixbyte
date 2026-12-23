"use client";
import { Code2, Layers3, Rocket } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { useMotionReduction } from "@/components/motion/policy";
import type { BusinessObjectiveId } from "@/content/business-objectives";
import styles from "./objectives.module.css";
const paths: Record<BusinessObjectiveId, { node: number; d: string }> = {
  "launch-product": {
    node: 1,
    d: "M98 74C200 74 224 138 142 190S0 284 98 320M142 208H228",
  },
  "modernize-systems": { node: 0, d: "M98 74C190 74 200 200 228 200" },
  "automate-operations": { node: 1, d: "M98 74C200 74 224 138 142 190H228" },
  "grow-presence": { node: 2, d: "M98 320C20 320 32 234 142 208H228" },
  "extend-team": {
    node: 0,
    d: "M98 74C200 74 224 138 142 190S0 284 98 320C180 320 196 200 228 200",
  },
};
const nodes = [
  { x: 98, y: 58, icon: Code2 },
  { x: 142, y: 190, icon: Layers3 },
  { x: 98, y: 320, icon: Rocket },
];
export function ObjectivePathway({
  selected,
}: {
  selected: BusinessObjectiveId;
}) {
  const reduced = useMotionReduction();
  return (
    <svg
      className={styles.pathway}
      viewBox="0 0 240 400"
      aria-hidden="true"
      focusable="false"
      data-selected-path={selected}
      data-reduced={reduced}
    >
      <path
        className={styles.connection}
        d="M98 74C200 74 224 138 142 190S0 284 98 320M142 208H228M218 190L228 200L218 210"
      />
      {Object.entries(paths).map(([id, path]) => (
        <path
          key={id}
          className={styles.highlight}
          data-active={id === selected}
          d={path.d}
        />
      ))}
      {nodes.map((node, index) => (
        <g
          key={index}
          transform={`translate(${node.x} ${node.y})`}
          data-node-active={paths[selected].node === index}
        >
          <polygon className={styles.side} points="-54,0 0,28 0,46 -54,18" />
          <polygon className={styles.edge} points="0,28 54,0 54,18 0,46" />
          <polygon className={styles.face} points="-54,0 0,-28 54,0 0,28" />
          <Icon icon={node.icon} x={-12} y={-12} className={styles.pathIcon} />
        </g>
      ))}
    </svg>
  );
}
