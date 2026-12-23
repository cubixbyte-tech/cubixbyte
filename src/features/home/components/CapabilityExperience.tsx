"use client";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Reveal } from "@/components/motion/Reveal";
import type { NavigationData } from "@/config/navigation";
import type { CapabilityArtworkConfig } from "@/config/assets";
import { CapabilityNavigation } from "./CapabilityNavigation";
import { CapabilityArtwork } from "./CapabilityArtwork";
import styles from "./services-preview.module.css";
const subscribe = () => () => {};
/** Hydration progressively collapses the SSR directory into an accessible tabbed scene. */
export function CapabilityExperience({
  id,
  groups,
  panels,
  artwork,
}: {
  id: string;
  groups: NavigationData["groups"];
  panels: ReactNode[];
  artwork: CapabilityArtworkConfig;
}) {
  const [selected, setSelected] = useState(groups[0]?.id ?? "engineering");
  const enhanced = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const asset = artwork.byCapability?.[selected] ?? artwork.default;
  return (
    <Tabs
      value={selected}
      onValueChange={(value) => {
        const group = groups.find((item) => item.id === value);
        if (group) setSelected(group.id);
      }}
      orientation="vertical"
      activationMode="automatic"
      className={styles.experience}
      data-enhanced={enhanced}
    >
      <CapabilityNavigation id={id} groups={groups} />
      <CapabilityArtwork asset={asset} />
      <div className={styles.context}>
        <MotionProvider>
          {groups.map((group, index) => (
            <TabsContent
              key={group.id}
              value={group.id}
              forceMount
              hidden={enhanced && selected !== group.id}
              className={styles.panel}
              data-category={group.id}
            >
              <Reveal replayKey={selected === group.id ? 1 : 0}>
                {panels[index]}
              </Reveal>
            </TabsContent>
          ))}
        </MotionProvider>
      </div>
    </Tabs>
  );
}
