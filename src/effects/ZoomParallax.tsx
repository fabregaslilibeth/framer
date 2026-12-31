"use client";

import { useRef, type CSSProperties } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

export type ZoomParallaxImage = {
  src: string;
  /** Describe the image, or leave out if it is purely decorative. */
  alt?: string;
  /** How large the image has grown by the end of the scroll. Default 4. */
  scale?: number;
  /** Any CSS length. Default "25vw". */
  width?: string;
  /** Any CSS length. Default "25vh". */
  height?: string;
  /** Vertical offset from the centre; negative moves up. Default "0". */
  top?: string;
  /** Horizontal offset from the centre; negative moves left. Default "0". */
  left?: string;
};

export type ZoomParallaxProps = {
  /** Later images are drawn on top of earlier ones. */
  images: ZoomParallaxImage[];
  /**
   * Zoom speed relative to scrolling: 2 is twice as fast, 0.5 half as fast.
   * Must be above 0. Slower speeds make the section taller. Default 1.
   */
  speed?: number;
  className?: string;
  style?: CSSProperties;
};

export function ZoomParallax({
  images,
  speed = 1,
  className,
  style,
}: ZoomParallaxProps) {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  // One screen stays pinned; the rest is the distance scrolled while zooming.
  const height = `${100 + 200 / speed}vh`;

  return (
    <div
      ref={container}
      className={className}
      style={{ ...style, position: "relative", height }}
    >
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
        }}
      >
        {images.map((image, index) => (
          <ZoomLayer key={index} image={image} progress={scrollYProgress} />
        ))}
      </div>
    </div>
  );
}

function ZoomLayer({
  image,
  progress,
}: {
  image: ZoomParallaxImage;
  progress: MotionValue<number>;
}) {
  const {
    src,
    alt = "",
    scale: endScale = 4,
    width = "25vw",
    height = "25vh",
    top = "0",
    left = "0",
  } = image;
  const scale = useTransform(progress, [0, 1], [1, endScale]);

  // The layer fills the screen and scales from its centre, so images placed
  // off-centre also travel outwards as they grow.
  return (
    <motion.div
      style={{
        scale,
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div style={{ position: "relative", flexShrink: 0, width, height, top, left }}>
        {/* Plain <img> so the component works outside Next.js. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>
    </motion.div>
  );
}
