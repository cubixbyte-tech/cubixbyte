"use client";
import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
  SheetDescription,
  SheetDismiss,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { shellCopy, type NavigationData } from "@/config/navigation";
import type { RouteId } from "@/config/routes";
import { NavLink } from "./NavLink";
import styles from "./shell.module.css";
export function MobileNavigation({
  data,
  activeRouteId,
  enabled,
}: {
  data: NavigationData;
  activeRouteId: RouteId;
  enabled: boolean;
}) {
  const [opened, setOpened] = useState(false);
  const close = () => setOpened(false);
  return (
    <div hidden={!enabled}>
      <Sheet open={opened && enabled} onOpenChange={setOpened}>
        <SheetTrigger asChild>
          <Button variant="ghost" aria-label={shellCopy.menu}>
            <Icon icon={Menu} />
            {shellCopy.menu}
          </Button>
        </SheetTrigger>
        <SheetContent className={styles.mobileSheet}>
          <div className={styles.drawerTop}>
            <SheetTitle>{shellCopy.menu}</SheetTitle>
            <SheetDismiss label={shellCopy.closeMenu} />
          </div>
          <SheetDescription className={styles.visuallyHidden}>
            Site navigation
          </SheetDescription>
          <nav aria-label="Mobile" className={styles.drawerScroll}>
            {data.home && (
              <NavLink
                entry={data.home}
                activeRouteId={activeRouteId}
                onNavigate={close}
              />
            )}
            {data.services && data.groups.length > 0 && (
              <Accordion type="single" collapsible>
                <AccordionItem value="services">
                  <AccordionTrigger>{data.services.label}</AccordionTrigger>
                  <AccordionContent>
                    <NavLink
                      entry={data.services}
                      activeRouteId={activeRouteId}
                      onNavigate={close}
                    >
                      {shellCopy.allServices}
                    </NavLink>
                    <Accordion type="multiple">
                      {data.groups.map((group) => (
                        <AccordionItem value={group.id} key={group.id}>
                          <AccordionTrigger>{group.title}</AccordionTrigger>
                          <AccordionContent>
                            <ul>
                              {group.items.map((entry) => (
                                <li key={entry.id}>
                                  <NavLink
                                    entry={entry}
                                    activeRouteId={activeRouteId}
                                    onNavigate={close}
                                  />
                                </li>
                              ))}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            )}
            {data.items
              .filter((entry) => entry.id !== "services")
              .map((entry) => (
                <NavLink
                  key={entry.id}
                  entry={entry}
                  activeRouteId={activeRouteId}
                  onNavigate={close}
                />
              ))}
          </nav>
          {data.contact && (
            <div className={styles.drawerAction}>
              <NavLink
                entry={data.contact}
                activeRouteId={activeRouteId}
                onNavigate={close}
                action
              />
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
