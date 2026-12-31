import type { Meta, StoryObj } from "@storybook/react-vite";
import { ZoomParallax } from "./ZoomParallax";

const sunset =
  "https://cdn.pixabay.com/photo/2016/11/21/11/40/ocean-1844831_1280.jpg";
const waves =
  "https://cdn.pixabay.com/photo/2018/06/13/18/20/waves-3473335_1280.jpg";
const surfer =
  "https://cdn.pixabay.com/photo/2019/04/22/04/32/blue-4145659_1280.jpg";

const meta = {
  title: "Effects/ZoomParallax",
  component: ZoomParallax,
  args: { speed: 1 },
  argTypes: {
    speed: { control: { type: "range", min: 0.25, max: 4, step: 0.25 } },
  },
} satisfies Meta<typeof ZoomParallax>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Collage: Story = {
  args: {
    images: [
      { src: sunset, scale: 4 },
      { src: waves, scale: 5, top: "-30vh", left: "5vw", width: "35vw", height: "30vh" },
      { src: surfer, scale: 6, top: "-10vh", left: "-25vw", width: "20vw", height: "45vh" },
      { src: surfer, scale: 8, top: "27.5vh", left: "-22.5vw", width: "30vw", height: "25vh" },
      { src: surfer, scale: 9, top: "22.5vh", left: "25vw", width: "15vw", height: "15vh" },
    ],
  },
};

export const SingleImage: Story = {
  args: { images: [{ src: sunset, alt: "Sunset over the sea" }] },
};

export const SlowZoom: Story = {
  args: { ...SingleImage.args, speed: 0.25 },
};

export const FastZoom: Story = {
  args: { ...SingleImage.args, speed: 2 },
};
