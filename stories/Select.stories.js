import { html } from "lit";
const options = [
  { value: "1", label: "ТФК № 1", description: "Линия термоформования" },
  { value: "4", label: "ТФК № 4", description: "Участок упаковки" },
  {
    value: "11",
    label: "ТФК № 11",
    description: "На обслуживании",
    disabled: true,
  },
];
export default {
  title: "Формы/Выбор с поиском",
  component: "s24-select",
  tags: ["autodocs"],
  args: {
    label: "Оборудование",
    value: "",
    placeholder: "Выберите комплекс",
    description: "Выбор доступен из плана смены",
    disabled: false,
    required: false,
    options,
  },
  argTypes: {
    options: { control: "object" },
    disabled: { control: "boolean" },
    required: { control: "boolean" },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Поиск по названию и описанию, недоступные варианты, управление стрелками/Enter/Escape. В вебе — непрозрачная выпадающая панель, в обновлённом мобильном приложении — штатная нативная шторка с поиском, колесом и «Применить». В Storybook показана резервная браузерная панель. Передавайте options свойством JavaScript, не JSON-атрибутом.",
      },
      source: {
        code: '<s24-select label="Оборудование"></s24-select>\nselect.options = [{value:"4",label:"ТФК № 4"}];\nselect.addEventListener("s24-change", e => console.log(e.detail.value));',
      },
    },
  },
  render: (a) =>
    html`<s24-select
      label=${a.label}
      .value=${a.value}
      .options=${a.options}
      placeholder=${a.placeholder}
      description=${a.description}
      ?disabled=${a.disabled}
      ?required=${a.required}
    ></s24-select>`,
};
export const Default = { name: "Выбор значения" };
export const Selected = { name: "Выбрано", args: { value: "4" } };
export const Empty = { name: "Нет вариантов", args: { options: [] } };
export const Disabled = {
  name: "Недоступный",
  args: { value: "4", disabled: true },
};
export const LongOptions = {
  name: "Длинные названия",
  args: {
    options: [
      {
        value: "long",
        label: "Термоформовочный комплекс № 4 — участок производства упаковки",
        description:
          "Подробное пояснение с длинным текстом должно переноситься внутри панели",
      },
    ],
  },
};
