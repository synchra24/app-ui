import { fileURLToPath } from "node:url";
const sourceDirectory = fileURLToPath(new URL("../src/", import.meta.url));

/** @type {import('@storybook/web-components-vite').StorybookConfig} */
export default {
  stories: ["../stories/**/*.mdx", "../stories/**/*.stories.js"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  framework: { name: "@storybook/web-components-vite", options: {} },
  async viteFinal(config) {
    config.base = "./";
    config.plugins ||= [];
    config.plugins.push({
      name: "s24-custom-elements-full-reload",
      handleHotUpdate(ctx) {
        if (ctx.file.startsWith(sourceDirectory)) {
          ctx.server.ws.send({ type: "full-reload" });
          return [];
        }
      },
    });
    return config;
  },
  core: { disableTelemetry: true },
  docs: { defaultName: "Документация" },
};
