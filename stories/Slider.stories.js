import { html } from "lit";
export default {
  title: "Формы/Slider",
  component: "s24-slider",
  tags: ["autodocs"],
  args: {
    label: "Готовность",
    value: 40,
    min: 0,
    max: 100,
    step: 1,
    suffix: " %",
    disabled: false,
    description: "Измените значение ползунком или стрелками клавиатуры",
  },
  parameters: {
    docs: {
      description: {
        component:
          "Один ползунок, min/max/step, подпись, значение и крайние значения шкалы. Веб: бегунок 24 px с акцентной заливкой; мобильный: 22 px, светлый центр и акцентная рамка, как в Settings. value — строка для FormData, valueAsNumber — число. s24-input при движении, s24-change при завершении содержат число в detail.value. При min=max ползунок неподвижен.",
      },
    },
  },
  render: (a) =>
    html`<s24-slider
      label=${a.label}
      .value=${String(a.value)}
      min=${a.min}
      max=${a.max}
      step=${a.step}
      suffix=${a.suffix}
      description=${a.description}
      ?disabled=${a.disabled}
    ></s24-slider>`,
};
export const Default = { name: "Числовое значение" };
export const Decimal = {
  name: "Дробный шаг",
  args: {
    label: "Коэффициент",
    value: 1.5,
    min: 0,
    max: 3,
    step: 0.1,
    suffix: "",
  },
};
export const Disabled = { name: "Недоступный", args: { disabled: true } };
export const Fixed = {
  name: "Единственное значение",
  args: { value: 10, min: 10, max: 10 },
};
