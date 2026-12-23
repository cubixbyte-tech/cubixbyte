"use client";
import { balancedColumns } from "@/lib/balanced-columns";
import { readCssPixels } from "@/lib/css";
import { useState } from "react";
import { Popover } from "radix-ui";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { useSectionTheme } from "@/components/ui/theme-scope";
import { shellCopy, type NavigationData } from "@/config/navigation";
import type { RouteId } from "@/config/routes";
import { NavLink } from "./NavLink";
import styles from "./shell.module.css";
export function DesktopNavigation({
  data,
  activeRouteId,
  enabled,
}: {
  data: NavigationData;
  activeRouteId: RouteId;
  enabled: boolean;
}) {
  const [opened, setOpened] = useState(false);
  const [inset, setInset] = useState(0);
  const [offset, setOffset] = useState(0);
  const theme = useSectionTheme();
  const close = () => setOpened(false);
  return (
    <nav aria-label="Primary" className={styles.desktopNav}>
      {data.items.map((entry) =>
        entry.id === "services" && data.groups.length > 0 ? (
          <Popover.Root
            key={entry.id}
            modal={false}
            open={opened && enabled}
            onOpenChange={(open) => {
              if (open) {
                setInset(readCssPixels("--layout-padding"));
                setOffset(readCssPixels("--header-menu-offset"));
              }
              setOpened(open);
            }}
          >
            <Popover.Trigger asChild>
              <Button
                variant="ghost"
                aria-label={entry.label}
                data-active={
                  activeRouteId === "services" ||
                  activeRouteId.startsWith("service:")
                }
              >
                {entry.label}
                <Icon icon={ChevronDown} size="sm" />
              </Button>
            </Popover.Trigger>
            <Popover.Portal>
              <Popover.Content
                data-theme={theme}
                collisionPadding={inset}
                sideOffset={offset}
                align="start"
                side="bottom"
                className={styles.mega}
                aria-label="Services navigation"
              >
                <div className={styles.megaIntro}>
                  <h2>{entry.label}</h2>
                  <p>{shellCopy.servicesDescription}</p>
                  {data.services && (
                    <NavLink
                      entry={data.services}
                      activeRouteId={activeRouteId}
                      onNavigate={close}
                    >
                      {shellCopy.allServices}
                      <Icon icon={ArrowUpRight} size="sm" />
                    </NavLink>
                  )}
                </div>
                <div className={styles.megaGroups}>
                  {balancedColumns(
                    data.groups,
                    3,
                    (group) => group.items.length + 2,
                  ).map((column, index) => (
                    <div
                      key={index}
                      className={styles.megaColumn}
                      data-service-column
                    >
                      {column.map((group) => (
                        <section key={group.id}>
                          <h3>{group.title}</h3>
                          <ul>
                            {group.items.map((service) => (
                              <li key={service.id}>
                                <NavLink
                                  entry={service}
                                  activeRouteId={activeRouteId}
                                  onNavigate={close}
                                />
                              </li>
                            ))}
                          </ul>
                        </section>
                      ))}
                    </div>
                  ))}
                </div>
              </Popover.Content>
            </Popover.Portal>
          </Popover.Root>
        ) : (
          <NavLink
            key={entry.id}
            entry={entry}
            activeRouteId={activeRouteId}
            onNavigate={close}
          />
        ),
      )}
      {data.contact && (
        <NavLink entry={data.contact} activeRouteId={activeRouteId} action>
          {data.contact.label}
          <Icon icon={ArrowUpRight} size="sm" />
        </NavLink>
      )}
    </nav>
  );
}
