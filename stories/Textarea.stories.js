import { html } from "lit";
export default {
  title: "Формы/Многострочный ввод",
  component: "s24-textarea",
  tags: ["autodocs"],
  args: {
    label: "Комментарий",
    value: "",
    placeholder: "Что необходимо подготовить?",
    description: "До 500 символов",
    error: "",
    disabled: false,
    maxlength: 500,
  },
  parameters: {
    docs: {
      description: {
        component:
          "Многострочное поле с ограничением длины. Мобильный редактор сохраняет переводы строк и оставляет поле доступным при открытой клавиатуре.",
      },
      source: {
        code: '<s24-textarea name="comment" label="Комментарий" maxlength="500"></s24-textarea>',
      },
    },
  },
  render: (a) =>
    html`<s24-textarea
      label=${a.label}
      .value=${a.value}
      placeholder=${a.placeholder}
      description=${a.description}
      error=${a.error || ""}
      ?disabled=${a.disabled}
      maxlength=${a.maxlength}
    ></s24-textarea>`,
};
export const Empty = { name: "Пустое" };
export const Filled = {
  name: "С текстом",
  args: {
    value:
      "Не готова пресс-форма.\nНеобходимо проверить крепление перед началом смены.",
  },
};
export const Error = { name: "Ошибка", args: { error: "Добавьте пояснение" } };
export const Disabled = {
  name: "Недоступное",
  args: { value: "Заполняет планировщик", disabled: true },
};
