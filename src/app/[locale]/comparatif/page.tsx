import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import ComparePage from "@/components/ComparePage";
import { COMPARE_CONTENT, COMPARE_SLUG } from "@/data/comparePage";

/** /fr/comparatif : en français seulement (les outils comparés sont français). /en/comparatif répond 404. */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr") return {};
  const url = `https://unboared.com/fr/${COMPARE_SLUG}`;
  return {
    title: COMPARE_CONTENT.metaTitle,
    description: COMPARE_CONTENT.metaDescription,
    openGraph: {
      title: COMPARE_CONTENT.metaTitle,
      description: COMPARE_CONTENT.metaDescription,
      url,
      siteName: "Unboared",
      locale: "fr_FR",
      type: "website",
      images: [{ url: "https://unboared.com/og-image.jpg", width: 1200, height: 630, alt: "Unboared" }],
    },
    twitter: {
      card: "summary_large_image",
      title: COMPARE_CONTENT.metaTitle,
      description: COMPARE_CONTENT.metaDescription,
    },
    alternates: { canonical: url },
  };
}

export default async function CompareRoute({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr") notFound();
  setRequestLocale(locale);
  return <ComparePage />;
}
