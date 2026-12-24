"use client";
import { useState } from "react";
import Image from "next/image";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { TextReveal, Stagger, ImageReveal } from "@/components/motion/Reveal";
import { SignatureVisual } from "@/components/graphics/SignatureVisual";
import styles from "./preview.module.css";
export function MotionPreview() {
  const [replay, setReplay] = useState(0);
  return (
    <MotionProvider>
      <Container>
        <div className={styles.preview}>
          <header>
            <p className="font-mono text-label text-muted-foreground">
              Phase 04 · Development only
            </p>
            <h1>Motion & spatial prototype</h1>
            <p>
              Original procedural geometry. Technical review fixture, not a
              homepage.
            </p>
          </header>
          <SignatureVisual />
          <section className={styles.specimens} aria-labelledby="motion-title">
            <h2 id="motion-title">Reusable motion specimens</h2>
            <Button
              variant="outline"
              onClick={() => setReplay((value) => value + 1)}
            >
              Replay reveals
            </Button>
            <TextReveal text="Text reveal specimen" replayKey={replay} />
            <Stagger
              replayKey={replay}
              items={[
                "Stagger item one",
                "Stagger item two",
                "Stagger item three",
                "Stagger item four",
                "Stagger item five",
                "Stagger delay capped",
              ].map((text) => (
                <p key={text} className={styles.item}>
                  {text}
                </p>
              ))}
            />
            <ImageReveal replayKey={replay}>
              <Image
                src="/visuals/signature-desktop.webp"
                alt="Assembled procedural sculpture, used as an image-reveal specimen."
                width={1440}
                height={1080}
                className={styles.image}
                unoptimized
              />
            </ImageReveal>
          </section>
        </div>
      </Container>
    </MotionProvider>
  );
}
