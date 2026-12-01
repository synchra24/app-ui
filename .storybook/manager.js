import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";
addons.setConfig({
  theme: create({
    base: "dark",
    brandTitle: "Synchra App UI",
    brandUrl: "./",
    colorPrimary: "#ffbf3f",
    colorSecondary: "#ffbf3f",
  }),
  navSize: 300,
});
