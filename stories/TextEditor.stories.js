import { html } from "lit";
export default {
  title: "Формы/TextEditor",
  component: "s24-text-editor",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Веб: встроенный редактор с панелью форматирования, как в задачах и базе знаний. Мобильное приложение: поле открывает штатный нативный TextEditor через SDK. Вне приложения мобильный пример показывает внешний вид поля; для открытия нативного редактора запустите сервис в Synchra24. Значение — семантический HTML. Произвольные скрипты и оформление удаляются.",
      },
    },
  },
};
export const Default = {
  name: "Редактор",
  render: () =>
    html`<s24-text-editor
      label="Описание"
      placeholder="Добавьте описание…"
    ></s24-text-editor>`,
};
export const Filled = {
  name: "Форматированный текст",
  render: () =>
    html`<s24-text-editor
      label="Описание задачи"
      .value=${"<p><strong>Подготовить обучение</strong></p><ul><li>Собрать три кейса</li><li>Подготовить сценарий тренировки</li></ul>"}
    ></s24-text-editor>`,
};
export const Readonly = {
  name: "Только просмотр",
  render: () =>
    html`<s24-text-editor
      readonly
      label="Описание"
      .value=${"<p>Текст доступен для просмотра.</p>"}
    ></s24-text-editor>`,
};
