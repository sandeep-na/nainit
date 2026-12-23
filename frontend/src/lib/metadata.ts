import type { Metadata } from "next";

const SITE = "https://nainitsolutions.com";

export function siteMetadata(
  partial: Partial<Metadata> & { slug?: string },
): Metadata {
  return {
    ...partial,
    metadataBase: new URL(SITE),
    title:
      typeof partial.title === "string" &&
      partial.title.includes("NainIT Solutions")
        ? { absolute: partial.title }
        : partial.title,
    openGraph: {
      type: "website",
      siteName: "NainIT Solutions",
      ...(partial.openGraph ?? {}),
    },
    twitter: { card: "summary_large_image", ...(partial.twitter ?? {}) },
  };
}
