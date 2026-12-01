import { html } from "lit";
export default {
  title: "Формы/Время",
  component: "s24-time-picker",
  tags: ["autodocs"],
  args: {
    label: "Начало смены",
    value: "09:30",
    min: "",
    max: "",
    minuteStep: 1,
    required: false,
    disabled: false,
  },
  argTypes: { minuteStep: { control: "number" } },
  parameters: {
    docs: {
      description: {
        component:
          "HH:mm, колонки часов/минут, клавиатура, min/max и minute-step. В приложении обычный выбор открывает настоящий TimePicker через SDK selectTime. При ограничениях времени или шаге минут используется веб-панель с ограничениями; штатный модуль пока не поддерживает эти параметры. В Storybook — резервная веб-панель. s24-change содержит строку HH:mm.",
      },
    },
  },
  render: (a) =>
    html`<s24-time-picker
      label=${a.label}
      .value=${a.value}
      min=${a.min}
      max=${a.max}
      minute-step=${a.minuteStep}
      ?required=${a.required}
      ?disabled=${a.disabled}
    ></s24-time-picker>`,
};
export const Default = { name: "Выбор времени" };
export const Restricted = {
  name: "Рабочее время с шагом 15 минут",
  args: { min: "09:00", max: "18:00", minuteStep: 15 },
};
export const Empty = { name: "Пустое время", args: { value: "" } };
export const Disabled = { name: "Недоступный", args: { disabled: true } };
