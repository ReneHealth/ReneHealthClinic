import BlogCard from "@/components/blog/BlogCard";
import BlogRail from "./BlogRail";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { BlogPostCard, BlogSection } from "@/lib/types/mental-health";

const cardData = (post: BlogPostCard) => ({
  id: post.id,
  slug: post.slug,
  title: post.title,
  featuredImage: post.image
    ? { node: { sourceUrl: post.image.src, altText: post.image.alt } }
    : null,
  categories: { nodes: post.categories },
});

export type BlogHighlightsPropsType = {
  content: BlogSection;
};

export default function BlogHighlights({ content }: BlogHighlightsPropsType) {
  if (!content.posts.length) return null;

  return (
    <section
      id={content.anchorId}
      className="relative overflow-hidden bg-foam py-10 md:py-24"
    >
      <div className="pointer-events-none absolute -top-60 -right-30 h-120 w-120 rounded-full bg-aqua/25 blur-[140px]" />

      <div className="relative mx-auto max-w-350 px-5 md:px-6 lg:px-10">
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            label={content.label}
            heading={content.heading}
            paragraph={content.paragraph}
            className="w-full max-w-xl"
            paragraphClassName="mt-5 text-[16px] leading-[normal] opacity-55"
          />

          {content.cta ? (
            <Reveal delay={0.25} className="shrink-0">
              <Button cta={content.cta} variant="ink" />
            </Reveal>
          ) : null}
        </div>

        <BlogRail>
          {content.posts.map((post, i) => (
            <Reveal
              key={post.id}
              delay={(i % 3) * 0.08}
              className="w-[300px] shrink-0 sm:w-[380px] lg:w-[420px]"
            >
              <BlogCard data={cardData(post)} />
            </Reveal>
          ))}
        </BlogRail>
      </div>
    </section>
  );
}
