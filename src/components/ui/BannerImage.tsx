import { getImageProps } from "next/image";

export default function BannerImage({
  image,
  imageMobile,
  alt,
  className,
  sizes = "100vw",
  quality,
  priority = false,
}: {
  image: { src: string };
  imageMobile?: { src: string } | null;
  alt: string;
  className?: string;
  sizes?: string;
  quality?: number;
  priority?: boolean;
}) {
  const shared = { alt, fill: true, sizes, quality, priority, className };
  const { props } = getImageProps({ ...shared, src: image.src });
  const mobile = imageMobile
    ? getImageProps({ ...shared, src: imageMobile.src }).props
    : null;

  return (
    <picture>
      {mobile ? (
        <source
          media="(max-width: 767px)"
          srcSet={mobile.srcSet ?? mobile.src}
          sizes={mobile.sizes}
        />
      ) : null}
      <img {...props} />
    </picture>
  );
}
