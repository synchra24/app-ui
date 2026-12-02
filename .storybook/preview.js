import { html } from "lit";
import { ref } from "lit/directives/ref.js";
import { setCustomElementsManifest } from "@storybook/web-components";
import manifest from "../custom-elements.json";
import { action } from "storybook/actions";
import { connect, defineComponents } from "../src/index.js";
defineComponents();
setCustomElementsManifest(manifest);

export default {
  globalTypes: {
    device: {
      description: "Ширина окна нативного приложения",
      toolbar: {
        title: "Окно",
        icon: "mobile",
        dynamicTitle: true,
        items: [
          { value: "393", title: "393 px" },
          { value: "402", title: "402 px" },
          { value: "480", title: "480 px" },
        ],
      },
    },
    platform: {
      description: "Оформление приложения",
      toolbar: {
        title: "Платформа",
        icon: "browser",
        dynamicTitle: true,
        items: [
          { value: "web", title: "Веб-кабинет" },
          { value: "mobile", title: "Мобильное приложение" },
        ],
      },
    },
    theme: {
      description: "Тема Synchra24",
      toolbar: {
        title: "Тема",
        icon: "mirror",
        dynamicTitle: true,
        items: [
          { value: "dark", title: "Тёмная тема" },
          { value: "light", title: "Светлая тема" },
        ],
      },
    },
  },
  initialGlobals: { platform: "web", theme: "dark", device: "393" },
  parameters: {
    layout: "padded",
    controls: { expanded: true },
    options: {
      storySort: {
        order: [
          "Начало работы",
          "Каталог",
          "Действия",
          "Формы",
          "Навигация",
          "Компоновка",
          "Обратная связь",
          "Документация",
        ],
      },
    },
    docs: { codePanel: true },
  },
  decorators: [
    (Story, context) => {
      const runtime = context.globals.platform === "mobile" ? "mobile" : "web";
      const screen = context.component === "s24-screen";
      let dispose = () => {},
        currentRoot = null;
      return html`<div
        ${ref((root) => {
          dispose();
          currentRoot = root;
          queueMicrotask(() => {
            if (!root || currentRoot !== root || !root.isConnected) return;
            const stop = connect(root, {
              runtime,
              theme: {
                active: context.globals.theme === "light" ? "light" : "dark",
                current: {},
                ...(runtime === "mobile"
                  ? {
                      layout: {
                        width: Number(context.globals.device) || 393,
                        height: 852,
                        fontScale: 1,
                        allowFontScaling: false,
                        platform: "ios",
                      },
                    }
                  : {}),
              },
            });
            root.ownerDocument.body.style.backgroundColor =
              getComputedStyle(root).getPropertyValue("--s24-background");
            const log = (e) => action(e.type)(e.detail);
            const events = [
              "s24-input",
              "s24-change",
              "s24-close",
              "s24-submit",
              "s24-error",
            ];
            events.forEach((event) => root.addEventListener(event, log));
            dispose = () => {
              stop();
              events.forEach((event) => root.removeEventListener(event, log));
            };
          });
        })}
        style="display:block;box-sizing:border-box;width:100%;max-width:${runtime === "mobile" ? `${Number(context.globals.device) || 393}px` : screen ? "none" : "1040px"};min-height:120px;padding:${screen ? "0" : "var(--s24-gutter)"};background:var(--s24-background);color:var(--s24-text)"
      >
        ${Story()}
      </div>`;
    },
  ],
};
