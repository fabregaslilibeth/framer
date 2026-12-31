import type { Preview } from "@storybook/react-vite";
import { SmoothScroll } from "../src/effects/SmoothScroll";

const preview: Preview = {
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <>
        <SmoothScroll />
        <Story />
      </>
    ),
  ],
};

export default preview;
