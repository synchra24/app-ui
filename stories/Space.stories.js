import { html } from "lit";
export default {
  title: "Компоновка/Space",
  component: "s24-space",
  tags: ["autodocs"],
  args: { top: "md", bottom: "md", left: "s", right: "s", type: "inner" },
  argTypes: Object.fromEntries(
    ["top", "bottom", "left", "right"]
      .map((name) => [
        name,
        {
          control: "select",
          options: [
            "0",
            "xxxxs",
            "xxxs",
            "xxs",
            "xs",
            "s",
            "md",
            "xmd",
            "lg",
            "xlg",
            "xxlg",
          ],
        },
      ])
      .concat([["type", { control: "select", options: ["inner", "outer"] }]]),
  ),
  parameters: {
    docs: {
      description: {
        component:
          "Space повторяет сценарий мобильного компонента: внутренние (inner/padding) или внешние (outer/margin, по умолчанию) отступы с четырёх сторон. Шкала: 1, 2, 4, 6, 12, 16, 20, 24, 32, 42. Значения принимаются именем или числом шкалы. В мобильном применяется scl из приложения, в вебе — CSS px. Это контейнер с содержимым; для промежутков между всеми элементами используйте Stack.",
      },
    },
  },
  render: (a) =>
    html`<s24-well no-padding
      ><s24-space
        top=${a.top}
        bottom=${a.bottom}
        left=${a.left}
        right=${a.right}
        type=${a.type}
        ><s24-well dark
          ><s24-text>Содержимое с отступами</s24-text></s24-well
        ></s24-space
      ></s24-well
    >`,
};
export const Padding = { name: "Внутренние отступы" };
export const Margin = { name: "Внешние отступы", args: { type: "outer" } };
export const Layout = {
  name: "Строка, выравнивание и flex",
  render: () =>
    html`<s24-space row center-y space-between
      ><s24-circle-button label="Назад">←</s24-circle-button
      ><s24-space left="md" right="md" flex="1"
        ><s24-text variant="title">План смены</s24-text
        ><s24-text muted>12 заданий</s24-text></s24-space
      ><s24-badge tone="success">Готов</s24-badge></s24-space
    >`,
};
