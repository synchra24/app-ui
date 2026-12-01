import { html } from "lit";
export default {
  title: "Действия/Кнопка",
  component: "s24-button",
  tags: ["autodocs"],
  args: {
    label: "Сохранить",
    variant: "primary",
    size: "default",
    disabled: false,
    loading: false,
    block: undefined,
    rounded: true,
  },
  argTypes: {
    label: { control: "text", description: "Текст кнопки" },
    variant: { control: "select", options: ["primary", "secondary", "danger"] },
    size: { control: "select", options: ["default", "small", "icon"] },
    disabled: { control: "boolean" },
    loading: { control: "boolean" },
    block: {
      control: "boolean",
      description:
        "На всю ширину родительского блока. В мобильном примере включено по умолчанию.",
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Действия Synchra24. Обычная веб-кнопка имеет высоту 52 px и радиус 16 px; мобильная использует геометрию Button. Кнопка-иконка прямоугольная в вебе и круглая в мобильном приложении. Для основных мобильных действий используйте block: кнопка растягивается на всю ширину родителя. Этот режим включён в мобильных примерах по умолчанию; компактные действия могут быть короткими. На время операции задавайте loading.",
      },
      source: {
        code: '<s24-button variant="primary" rounded block>Сохранить</s24-button>',
      },
    },
  },
  render: (a, context) =>
    html`<s24-button
      variant=${a.variant}
      size=${a.size}
      ?disabled=${a.disabled}
      ?loading=${a.loading}
      ?block=${a.block ?? (context.globals.platform === "mobile" && a.size !== "icon")}
      ?rounded=${a.rounded}
      label=${a.size === "icon" ? a.label : ""}
      >${a.size === "icon" ? html`<s24-icon name="add"></s24-icon>` : a.label}</s24-button
    >`,
};
export const Primary = { name: "Основная" };
export const Secondary = {
  name: "Вторичная",
  args: { label: "Отмена", variant: "secondary" },
};
export const Danger = {
  name: "Удаление",
  args: { label: "Удалить", variant: "danger" },
};
export const Disabled = { name: "Недоступная", args: { disabled: true } };
export const Loading = {
  name: "Выполняется операция",
  args: { label: "Сохраняем…", loading: true },
};
export const Compact = {
  name: "Компактная",
  args: {
    label: "Подробнее",
    size: "small",
    variant: "secondary",
    block: false,
  },
};
export const Icon = {
  name: "Кнопка-иконка",
  args: { label: "Добавить", size: "icon", variant: "secondary", block: false },
};
export const LongLabel = {
  name: "Длинная подпись",
  args: {
    label: "Сохранить изменения и передать результаты диспетчеру смены",
    block: true,
  },
};

export const Unrounded = { name: "Без rounded", args: { rounded: false } };

export const FullWidth = {
  name: "На всю ширину блока",
  args: { block: true, rounded: true },
  parameters: {
    docs: {
      description: {
        story:
          "block заполняет ширину родителя, включая строку Stack и нижние действия острова или диалога. Высота, цвет и скругления остаются платформенными.",
      },
    },
  },
};
export const ContentWidth = {
  name: "По ширине содержимого",
  args: { block: false },
};
