import type { Metadata } from "next";
import { MetaData } from "@/lib/metadata";
import JsonLd from "@/components/seo/JsonLd";
import PhysicalSubPageSections from "@/components/sections/physical-health/PhysicalSubPageSections";
import { getPhysicalSubPageContent } from "@/lib/physicalSubPageData";

const PAGE_URI = "/iv-infusion-therapies-coquitlam/";

const FALLBACK: Metadata = {
  title: "IV Infusion Therapies | Rene Health Clinic",
  description:
    "Enhance your health and vitality with our IV infusion therapies in Coquitlam. Safe, effective, and administered by our experienced professionals.",
  alternates: { canonical: "/iv-infusion-therapies-coquitlam" },
};

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPhysicalSubPageContent(PAGE_URI);
  return MetaData(seo, FALLBACK);
}

export default async function IVInfusionTherapiesPage() {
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
