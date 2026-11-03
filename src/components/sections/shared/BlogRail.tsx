"use client";

import { useRef, useState, type ReactNode } from "react";
import { useRailScrollChain } from "@/lib/useRailScrollChain";

export default function BlogRail({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useRailScrollChain(trackRef);

  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollLeft, scrollWidth, clientWidth } = e.currentTarget;
    const max = scrollWidth - clientWidth;
    setProgress(max > 0 ? scrollLeft / max : 0);
  };

  return (
    <>
      <div
        ref={trackRef}
        data-lenis-prevent-touch
        onScroll={onScroll}
        className="no-scrollbar -mx-5 -my-6 mt-4 overflow-x-auto px-5 py-6 md:-mx-6 md:mt-10 md:px-6 lg:-mx-10 lg:px-10"
      >
        <div className="flex items-stretch gap-6">{children}</div>
      </div>

      <div
        aria-hidden="true"
        className="mt-2 h-[3px] w-[240px] overflow-hidden rounded-full bg-aqua/25 sm:w-[350px]"
      >
        <div
          className="h-full rounded-full bg-aqua transition-[width] duration-150 ease-out"
          style={{ width: `${25 + progress * 75}%` }}
        />
      </div>
    </>
  );
}
