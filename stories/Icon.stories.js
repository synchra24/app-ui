import { html } from "lit";
export default {
  title: "Основы/Google Icons",
  component: "s24-icon",
  tags: ["autodocs"],
  args: { name: "calendar_month", size: 26, label: "" },
  parameters: {
    docs: {
      description: {
        component:
          "6492 SVG из Google Material Symbols Rounded 300 — тот же установленный набор, что MsIcon в приложении. Имена calendar_month, CalendarMonth и msCalendarMonth равнозначны. Никаких внешних запросов. Цвет наследуется; label нужен только для смысловой иконки. CircleButton задаёт размер сам: 18/20/24 в мобильном, 20 в вебе.",
      },
    },
  },
  render: (a) =>
    html`<s24-icon name=${a.name} size=${a.size} label=${a.label}></s24-icon>`,
};
export const Default = { name: "Иконка" };
export const Controls = {
  name: "Элементы управления",
  render: () =>
    html`<s24-stack direction="row"
      >${["add", "close", "check", "calendar_month", "schedule", "format_list_bulleted", "visibility", "search", "edit", "delete", "info"].map((name) => html`<s24-icon name=${name} label=${name}></s24-icon>`)}</s24-stack
    >`,
};
export const Buttons = {
  name: "Размеры CircleButton",
  render: () =>
    html`<s24-stack direction="row"
      ><s24-circle-button
        icon="add"
        size="small"
        label="Добавить, маленькая"
      ></s24-circle-button
      ><s24-circle-button
        icon="add"
        size="medium"
        label="Добавить, средняя"
      ></s24-circle-button
      ><s24-circle-button
        icon="add"
        size="large"
        label="Добавить, большая"
      ></s24-circle-button
    ></s24-stack>`,
};
