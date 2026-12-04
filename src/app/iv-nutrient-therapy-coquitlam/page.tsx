import type { Metadata } from "next";
import { MetaData } from "@/lib/metadata";
import JsonLd from "@/components/seo/JsonLd";
import PhysicalSubPageSections from "@/components/sections/physical-health/PhysicalSubPageSections";
import { getPhysicalSubPageContent } from "@/lib/physicalSubPageData";

const PAGE_URI = "/iv-nutrient-therapy-coquitlam/";

const FALLBACK: Metadata = {
  title: "IV Nutrient Therapy | Rene Health Clinic",
  description:
    "Enhance your health and vitality with our IV nutrient therapy in Coquitlam. Safe, effective, and administered by our experienced professionals.",
  alternates: { canonical: "/iv-nutrient-therapy-coquitlam" },
};

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPhysicalSubPageContent(PAGE_URI);
  return MetaData(seo, FALLBACK);
}

export default async function IVNutrientTherapyPage() {
  const { page, seo } = await getPhysicalSubPageContent(PAGE_URI);

  return (
    <>
      {seo && <JsonLd seo={seo} />}
      <main>
        <PhysicalSubPageSections content={page} />
      </main>
    </>
  );
}
