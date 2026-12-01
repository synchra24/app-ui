import { html } from "lit";
import russiaFlag from "../assets/language-ru.svg";
const label = (text) =>
  html`<s24-space bottom="s"
    ><s24-typography variant="callout">${text}</s24-typography></s24-space
  >`;
const settingsRow = (text, description, checked) =>
  html`<s24-space row center-y space-between
      ><s24-typography style="flex:1">${text}</s24-typography
      ><s24-switch
        style="width:52px;flex-shrink:0"
        label=${text}
        ?checked=${checked}
      ></s24-switch></s24-space
    ><s24-space top="xs"
      ><s24-typography variant="caption" grey
        >${description}</s24-typography
      ></s24-space
    >`;
export default {
  title: "Каталог/Нативные примеры",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Композиции из реальных компонентов библиотеки по экранам приложения. Переключите платформу и тему сверху. Примеры не рисуют статус-бар или телефон; размеры страницы и безопасная область принадлежат приложению.",
      },
    },
  },
  tags: ["autodocs"],
};
export const TaskForm = {
  name: "Форма задачи",
  render: () =>
    html` <s24-space bottom="xmd"
        >${label("Исполнители (0)")}<s24-circle-button
          icon="add"
          size="medium"
          label="Добавить исполнителя"
        ></s24-circle-button
      ></s24-space>
      <s24-space bottom="xmd"
        >${label("Приоритет задачи")}<s24-select
          aria-label="Приоритет задачи"
          .options=${[
            { value: "low", label: "Низкий" },
            { value: "high", label: "Высокий" },
          ]}
          value="low"
        ></s24-select
      ></s24-space>
      <s24-space bottom="xmd"
        >${label("Крайний срок исполнения")}<s24-space row
          ><s24-date-picker
            locale="ru-RU"
            style="flex:1.5"
            aria-label="Дата исполнения"
            value="2026-12-02"
          ></s24-date-picker
          ><s24-space left="md" flex="1"
            ><s24-time-picker
              aria-label="Время исполнения"
              value="20:31"
            ></s24-time-picker></s24-space></s24-space
      ></s24-space>
      <s24-space bottom="xmd"
        >${label("Краткое описание задачи")}<s24-input
          grey
          aria-label="Краткое описание задачи"
          placeholder="Заголовок"
          maxlength="200"
          len="200"
          description="Опишите задачу в несколько слов. Этот текст будет служить в качестве заголовка карточек задач."
        ></s24-input
      ></s24-space>
      <s24-space bottom="md"
        ><s24-typography variant="callout"
          >Максимально подробно опишите суть задачи используя редактор
          текста</s24-typography
        ></s24-space
      >
      <s24-space bottom="md"
        ><s24-textarea
          grey
          aria-label="Подробное описание задачи"
          placeholder="Подробное описание задачи..."
        ></s24-textarea
      ></s24-space>
      <s24-space bottom="md"
        ><s24-well no-padding
          ><s24-row
            heading="Выбрать связанные задачи (0)"
            description="Можно выбрать несколько задач."
            interactive
            last
          ></s24-row></s24-well
      ></s24-space>
      <s24-space bottom="md"
        ><s24-button block rounded>Добавить раздел</s24-button></s24-space
      >
      <s24-well
        ><s24-checkbox checked
          >Выполнить и передать результат старшему смены</s24-checkbox
        ><s24-space top="md"
          ><s24-radio name="result" checked
            >Готово к выполнению</s24-radio
          ></s24-space
        ></s24-well
      >`,
};
export const Settings = {
  name: "Настройки приложения",
  render: () =>
    html` <s24-space top="xxs" left="s" bottom="s"
        ><s24-typography variant="callout" bold
          >Отображение</s24-typography
        ></s24-space
      >
      <s24-well
        ><s24-typography>Язык приложения</s24-typography
        ><s24-space top="xs"
          ><s24-select
            variant="dropdown"
            aria-label="Язык приложения"
            .options=${[
              { value: "ru", label: "Русский" },
              { value: "en", label: "English" },
            ]}
            value="ru"
            ><img slot="leading" src=${russiaFlag} alt="" /></s24-select
        ></s24-space>
        <s24-space top="md"
          ><s24-slider
            label="Тема приложения"
            min="0"
            max="2"
            step="1"
            value="1"
            hide-value
            start-label="Светлая"
            middle-label="Авто"
            end-label="Тёмная"
          ></s24-slider
        ></s24-space>
        <s24-space top="xmd"
          >${settingsRow("Системный размер текста", "Использовать размер текста из настроек устройства.", false)}</s24-space
        ></s24-well
      >
      <s24-space top="md" left="s" bottom="s"
        ><s24-typography variant="callout" bold
          >Безопасность</s24-typography
        ></s24-space
      >
      <s24-well
        >${settingsRow("Биометрия при входе", "Использовать распознавание лица или отпечаток пальца вместо PIN-кода.", false)}<s24-space
          top="xmd"
          >${settingsRow("Одноразовая авторизация", "Автоматически выходить из аккаунта при закрытии приложения.", false)}</s24-space
        ></s24-well
      >
      <s24-space top="md" left="s" bottom="s"
        ><s24-typography variant="callout" bold
          >Рабочая сессия</s24-typography
        ></s24-space
      >
      <s24-well
        >${settingsRow("Активный островок сессии", "Показывать активный учёт времени на Dynamic Island и экране блокировки.", false)}</s24-well
      >
      <s24-space top="md" left="s" bottom="s"
        ><s24-typography variant="callout" bold
          >Эффекты</s24-typography
        ></s24-space
      >
      <s24-well
        >${settingsRow("Тактильные эффекты", "Включить тактильную вибрацию на поддерживаемых устройствах.", true)}<s24-space
          top="xmd"
          >${settingsRow("Вибрация уведомлений", "Вибрировать при получении новых уведомлений.", true)}</s24-space
        ></s24-well
      >`,
};
