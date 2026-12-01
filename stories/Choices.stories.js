import { html } from "lit";
export default {
  title: "Формы/Флажки и переключатели",
  tags: ["autodocs"],
  args: { checked: true, disabled: false },
  parameters: {
    docs: {
      description: {
        component:
          "Единый контракт checked/disabled. При изменении приходит s24-change с detail.checked. Для радиогруппы используйте одинаковый name и разные value. Геометрия и цвет ползунка соответствуют текущей платформе.",
      },
    },
  },
};
export const Checkbox = {
  name: "Флажок",
  render: (a) =>
    html`<s24-checkbox
      ?checked=${a.checked}
      ?disabled=${a.disabled}
      description="Отметьте после проверки"
      >Данные проверены</s24-checkbox
    >`,
};
export const Switch = {
  name: "Переключатель",
  render: (a) =>
    html`<s24-switch
      ?checked=${a.checked}
      ?disabled=${a.disabled}
      description="Отправить результат после сохранения"
      >Уведомить диспетчера</s24-switch
    >`,
};
export const RadioGroup = {
  name: "Радиогруппа",
  render: (a) =>
    html`<s24-stack
      ><s24-radio
        name="readiness"
        value="ready"
        ?checked=${a.checked}
        ?disabled=${a.disabled}
        >Готово к производству</s24-radio
      ><s24-radio name="readiness" value="pending" ?disabled=${a.disabled}
        >Требуется подготовка</s24-radio
      ></s24-stack
    >`,
};
export const Disabled = {
  name: "Недоступные состояния",
  render: () =>
    html`<s24-stack
      ><s24-checkbox checked disabled>Данные проверены</s24-checkbox
      ><s24-switch checked disabled>Уведомления включены</s24-switch></s24-stack
    >`,
};
