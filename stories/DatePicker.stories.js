import { html } from "lit";
export default {
  title: "Формы/Дата",
  component: "s24-date-picker",
  tags: ["autodocs"],
  args: {
    label: "Дата выезда",
    value: "2026-12-01",
    min: "",
    max: "",
    required: false,
    disabled: false,
    locale: "ru-RU",
  },
  parameters: {
    docs: {
      description: {
        component:
          "ISO YYYY-MM-DD, локализованная подпись, выбор месяца, стрелки клавиатуры, min/max, очистка и FormData. В вебе — календарь кабинета. В приложении при nativePickers:1 открывается штатный DateSelectionPicker через SDK selectDate. В Storybook — веб-предпросмотр. Закрытие без выбора сохраняет значение.",
      },
    },
  },
  render: (a) =>
    html`<s24-date-picker
      label=${a.label}
      .value=${a.value}
      min=${a.min}
      max=${a.max}
      ?required=${a.required}
      ?disabled=${a.disabled}
      locale=${a.locale}
    ></s24-date-picker>`,
};
export const Default = { name: "Выбор даты" };
export const Empty = { name: "Пустая дата", args: { value: "" } };
export const Restricted = {
  name: "Ограниченный период",
  args: { min: "2026-12-01", max: "2026-12-15" },
};
export const Disabled = { name: "Недоступный", args: { disabled: true } };
export const English = {
  name: "Другой формат даты",
  args: { locale: "en-US" },
};
