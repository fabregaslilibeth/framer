import { SmoothScroll } from "@/effects/SmoothScroll";
import { ZoomParallax } from "@/effects/ZoomParallax";

export default function ZoomParallaxSingleDemo() {
  return (
    <>
      <SmoothScroll />
      <ZoomParallax
        images={[
          {
            src: "https://cdn.pixabay.com/photo/2014/04/13/20/49/cat-323262_1280.jpg",
            alt: "Cat",
            width: "25vw",
            height: "25vw",
          },
        ]}
      />
    </>
  );
}
