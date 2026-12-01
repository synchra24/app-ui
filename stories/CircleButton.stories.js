import { html } from "lit";
export default {
  title: "Действия/CircleButton",
  component: "s24-circle-button",
  tags: ["autodocs"],
  args: {
    size: "large",
    label: "Добавить",
    disabled: false,
    loading: false,
    lightGrey: false,
  },
  argTypes: {
    size: { control: "select", options: ["small", "medium", "large"] },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Отдельный CircleButton. В мобильном размеры 26/36/42, форма круглая и фон как у исходного CircleButton. В вебе — квадратная кнопка со стандартными скруглениями, размеры 36/36/44. Обязательно задавайте label: доступное имя действия. Иконку передавайте SVG или содержимым. Событие click, состояния disabled/loading и тип submit/reset наследуются от Button.",
      },
    },
  },
  render: (a) =>
    html`<s24-circle-button
      size=${a.size}
      label=${a.label}
      ?disabled=${a.disabled}
      ?loading=${a.loading}
      ?light-grey=${a.lightGrey}
      icon="add"
    ></s24-circle-button>`,
};
export const Default = { name: "Стандартная" };
export const Small = { name: "Маленькая", args: { size: "small" } };
export const Medium = { name: "Средняя", args: { size: "medium" } };
export const Disabled = { name: "Недоступная", args: { disabled: true } };
export const Loading = { name: "Выполняется", args: { loading: true } };
