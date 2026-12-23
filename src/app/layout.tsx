import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ibmPlexMono, inter, manrope } from "@/styles/fonts";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "CubixByte — Development scaffold",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
