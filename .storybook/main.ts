import type { StorybookConfig } from "@storybook/react-vite";
import react from "@vitejs/plugin-react";

// Local development only: there is deliberately no build-storybook script.
const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  stories: ["../src/effects/**/*.stories.tsx"],
  core: { disableTelemetry: true },
  viteFinal: (config) => ({
    ...config,
    plugins: [...(config.plugins ?? []), react()],
    // The effects don't use Tailwind, and Vite can't read the Next.js-style
    // postcss.config.mjs, so skip it.
    css: { ...config.css, postcss: { plugins: [] } },
  }),
};

export default config;
