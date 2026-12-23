import { Container } from "@/components/shared/Container";
import { TextLink } from "@/components/ui/link";
import { Icon } from "@/components/ui/icon";
import { ArrowUpRight } from "lucide-react";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Reveal } from "@/components/motion/Reveal";
import { navEntry, type NavigationMode } from "@/config/navigation";
import type { HeroArtworkAsset } from "@/config/assets";
import type { HomeHeroContent } from "@/content/home";
import { HeroArtwork } from "./HeroArtwork";
import styles from "./hero.module.css";
export function HomeHero({
  content,
  artwork,
  mode = "published",
}: {
  content: HomeHeroContent;
  artwork: HeroArtworkAsset;
  mode?: NavigationMode;
}) {
  const preview = mode === "preview" && process.env.NODE_ENV === "development";
  if (content.status !== "approved" && !preview) return null;
  const primary = navEntry(content.primary.routeId, mode),
    secondary = navEntry(content.secondary.routeId, mode);
  return (
    <section
      className={styles.hero}
      aria-labelledby={`${content.id}-title`}
      data-testid="home-hero"
    >
      <Container className={styles.composition}>
        <h1 id={`${content.id}-title`} className={styles.headline}>
          {content.headline.map((line, index) => (
            <span key={line}>
              {line}
              {index === 0 ? " " : null}
            </span>
          ))}
        </h1>
        <div className={styles.details}>
          <p className={styles.supporting}>{content.supporting}</p>
          <div className={styles.actions}>
            {primary && (
              <TextLink
                href={primary.href}
                variant="action"
                size="lg"
                prefetch={false}
              >
                {content.primary.label}
                <Icon icon={ArrowUpRight} size="sm" />
              </TextLink>
            )}
            {secondary && (
              <TextLink
                href={secondary.href}
                prefetch={false}
                className={styles.secondaryAction}
              >
                {content.secondary.label}
              </TextLink>
            )}
          </div>
        </div>
        <div
          className={styles.artwork}
          style={{ aspectRatio: `${artwork.width} / ${artwork.height}` }}
          aria-hidden="true"
          data-testid="hero-artwork"
        >
          <MotionProvider>
            <Reveal>
              <HeroArtwork asset={artwork} />
            </Reveal>
          </MotionProvider>
        </div>
      </Container>
    </section>
  );
}
