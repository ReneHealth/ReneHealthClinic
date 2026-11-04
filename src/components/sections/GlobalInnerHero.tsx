"use client";
import Image from "next/image";
import BannerImage from "@/components/ui/BannerImage";
import Button from "@/components/ui/Button";
import { motion } from "framer-motion";
import { useIntroDone } from "@/components/providers/IntroProvider";
import RichText from "@/components/ui/RichText";
import SplitReveal from "@/components/ui/SplitReveal";
export type ImageDataType = {
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
};
export type CtaLinkType = {
  href?: string;
  label?: string;
  target?: string;
};
export type GlobalInnerHeroDataType = {
  anchorId?: string;
  logo?: ImageDataType | null;
  label?: string;
  heading?: string;
  paragraph?: string;
  image?: ImageDataType | null;
  imageMobile?: ImageDataType | null;
  cta?: CtaLinkType | null;
};
export type GlobalInnerHeroPropsType = {
  content?: GlobalInnerHeroDataType;
  className?: string;
};
export default function GlobalInnerHero({
  content,
  className = "",
}: GlobalInnerHeroPropsType) {
  const introDone = useIntroDone();
  const typedContent = content;
  const logo = typedContent?.logo ?? null;
  const logoSrc = logo?.src ?? "";
  const label = typedContent?.label ?? "";
  const heading = typedContent?.heading ?? "";
  const paragraph = typedContent?.paragraph ?? "";
  const imageSrc = typedContent?.image?.src ?? "";
  const imageAlt = typedContent?.image?.alt ?? heading;
  const imageMobile = typedContent?.imageMobile?.src
    ? { src: typedContent.imageMobile.src }
    : null;
  const cta = typedContent?.cta ?? null;
  const enter = (order: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    transition: {
      delay: order * 0.15,
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  });
  return (
    <section
      id={content?.anchorId}
      className={`relative flex md:min-h-[800px] md:max-h-[800px] items-center justify-center overflow-hidden pt-[130px] pb-[30px] md:pt-0 ${className}`}
    >
      {imageSrc ? (
        <div className="absolute inset-0">
          <BannerImage
            image={{ src: imageSrc }}
            imageMobile={imageMobile}
            alt={imageAlt}
            priority
            quality={85}
            className="object-cover"
          />
        </div>
      ) : null}
      <div className="absolute inset-0 bg-black/60 md:bg-black/30" />
      <div className="noise-layer absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 flex flex-col items-center px-4 text-center text-white md:px-6">
        {logoSrc ? (
          <motion.div {...enter(0)} className="mb-5">
            <Image
              src={logoSrc}
              alt={logo?.alt ?? ""}
              width={logo?.width ?? 200}
              height={logo?.height ?? 80}
              priority
              className="h-[60px] w-[180px] object-contain md:h-[80px] md:w-[220px]"
            />
          </motion.div>
        ) : null}
        {label ? (
          <motion.p
            {...enter(0)}
            className="section-label rounded-full bg-white/15 px-4 py-1.5 text-white/90 backdrop-blur-[2px]"
          >
            {label}
          </motion.p>
        ) : null}
        <SplitReveal
          as="h1"
          trigger="intro"
          delay={0.15}
          className="display-serif mt-4 max-w-[900px] text-[30px] md:text-[50px]"
        >
          {heading}
        </SplitReveal>
        <motion.div {...enter(2)}>
          <RichText
            html={paragraph}
            className="mt-5 max-w-[750px] text-[16px] leading-[normal] text-white/90"
          />
        </motion.div>
        {cta ? (
          <motion.div {...enter(3)} className="mt-8">
            <Button cta={cta} variant="banner" />
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
