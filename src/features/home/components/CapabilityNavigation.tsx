"use client";
import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import type { NavigationData } from "@/config/navigation";
import styles from "./services-preview.module.css";
export function CapabilityNavigation({
  id,
  groups,
}: {
  id: string;
  groups: NavigationData["groups"];
}) {
  return (
    <TabsList aria-labelledby={`${id}-title`} className={styles.selectors}>
      {groups.map((group) => (
        <TabsTrigger key={group.id} value={group.id} asChild>
          <Button variant="ghost" className={styles.selector}>
            <span className={styles.dot} aria-hidden="true" />
            {group.title}
          </Button>
        </TabsTrigger>
      ))}
    </TabsList>
  );
}
