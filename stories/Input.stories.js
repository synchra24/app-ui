import { html } from "lit";
export default {
  title: "Формы/Текстовое поле",
  component: "s24-input",
  tags: ["autodocs"],
  args: {
    label: "Название смены",
    value: "Дневная смена",
    placeholder: "Введите название",
    description: "Название увидит диспетчер",
    error: "",
    disabled: false,
    required: false,
    type: "text",
    grey: true,
  },
  argTypes: {
    type: {
      control: "select",
      options: ["text", "email", "tel", "url", "password", "number", "search"],
    },
    disabled: { control: "boolean" },
    required: { control: "boolean" },
  },
  parameters: {
    docs: {
      description: {
        component:
          "В вебе ввод происходит в поле. На мобильном нажатие открывает полноэкранный редактор; внутри обновлённого приложения используется настоящий нативный TextField. Storybook показывает резервный веб-редактор, потому что нативного моста здесь нет. Закрытие редактора переносит текст в поле.",
      },
      source: {
        code: '<s24-input name="shift" label="Название смены" required></s24-input>\n// field.addEventListener("s24-change", e => saveDraft(e.detail.value));',
      },
    },
  },
  render: (a) =>
    html`<s24-input
      label=${a.label}
      .value=${a.value}
      placeholder=${a.placeholder}
      description=${a.description}
      error=${a.error || ""}
      ?disabled=${a.disabled}
      ?required=${a.required}
      type=${a.type}
      ?grey=${a.grey}
    ></s24-input>`,
};
export const Default = { name: "Обычное" };
export const Empty = { name: "Пустое", args: { value: "" } };
export const Error = {
  name: "Ошибка",
  args: { error: "Укажите название смены", value: "" },
};
export const Disabled = { name: "Недоступное", args: { disabled: true } };
export const Password = {
  name: "Пароль",
  args: {
    label: "Пароль",
    value: "example-password",
    type: "password",
    description: "Нативное окно поддерживает скрытый ввод",
  },
};
export const Number = {
  name: "Число",
  args: {
    label: "Количество изделий",
    value: "120",
    type: "number",
    description: "Используйте числовую клавиатуру",
  },
};
