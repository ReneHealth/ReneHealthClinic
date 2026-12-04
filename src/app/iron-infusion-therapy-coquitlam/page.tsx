import type { Metadata } from "next";
import { MetaData } from "@/lib/metadata";
import JsonLd from "@/components/seo/JsonLd";
import PhysicalSubPageSections from "@/components/sections/physical-health/PhysicalSubPageSections";
import { getPhysicalSubPageContent } from "@/lib/physicalSubPageData";

const PAGE_URI = "/iron-infusion-therapy-coquitlam/";

const FALLBACK: Metadata = {
  title: "Iron Infusion Therapy | Rene Health Clinic",
  description:
    "Improve your energy levels and overall well-being with our iron infusion therapy in Coquitlam. Safe, effective, and administered by our experienced professionals.",
  alternates: { canonical: "/iron-infusion-therapy-coquitlam" },
};

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPhysicalSubPageContent(PAGE_URI);
  return MetaData(seo, FALLBACK);
}

export default async function IronInfusionTherapyPage() {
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
