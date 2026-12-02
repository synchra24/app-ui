import { html } from "lit";
export default {
  title: "Навигация/Вкладки",
  component: "s24-tabs",
  tags: ["autodocs"],
  args: { value: "ready", disabled: false },
  argTypes: {
    value: { control: "select", options: ["ready", "archive"] },
    disabled: { control: "boolean" },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Веб-вкладки прямоугольные, мобильные — капсулы TabMenu. Вкладки не сжимаются; если места мало, ряд прокручивается горизонтально. Начало первой вкладки выровнено по плашке, дополнительный отступ слева не нужен. ArrowLeft/ArrowRight, Home/End меняют активную вкладку; отключённые пункты пропускаются. panel связывает вкладку с соседней панелью.",
      },
      source: {
        code: '<s24-tabs value="ready"><s24-tab value="ready" panel="ready">Готовность</s24-tab><s24-tab value="archive" panel="archive">Архив</s24-tab></s24-tabs>\n<div id="ready">Готовность смены</div><div id="archive" hidden>Архив</div>',
      },
    },
  },
  render: (a, context) =>
    html`<s24-stack
      ><s24-tabs value=${a.value} aria-label="Разделы"
        ><s24-tab value="ready" panel=${context.id + "-ready"}
          >Готовность</s24-tab
        ><s24-tab
          value="archive"
          panel=${context.id + "-archive"}
          ?disabled=${a.disabled}
          >Архив</s24-tab
        ></s24-tabs
      ><s24-island id=${context.id + "-ready"} heading="Готовность смены"
        >Текущие данные подготовки</s24-island
      ><s24-island id=${context.id + "-archive"} heading="Архив" hidden
        >Сохранённые формы</s24-island
      ></s24-stack
    >`,
};
export const Default = { name: "Переключение разделов" };
export const Disabled = {
  name: "Недоступная вкладка",
  args: { disabled: true },
};

export const Overflow = {
  name: "Горизонтальная прокрутка",
  render: () =>
    html`<s24-stack
      ><s24-tabs value="ready" aria-label="Разделы сервиса"
        ><s24-tab value="ready">Готовность</s24-tab
        ><s24-tab value="sessions">Сессии сотрудников</s24-tab
        ><s24-tab value="reports">Отчёты</s24-tab
        ><s24-tab value="archive">Архив</s24-tab
        ><s24-tab value="settings">Настройки</s24-tab
        ><s24-tab value="history">История изменений</s24-tab></s24-tabs
      ><s24-island heading="Готовность смены"
        >Первая вкладка и плашка начинаются на одной линии. Прокрутите вкладки
        по горизонтали.</s24-island
      ></s24-stack
    >`,
};

export const Segmented = {
  name: "Большие сегменты",
  render: () => html`<s24-tabs variant="segmented" value="overview" aria-label="Раздел сервиса"><s24-tab value="overview">Обзор</s24-tab><s24-tab value="history">История</s24-tab></s24-tabs>`,
};

export const SegmentedWithIcons = {
  name: "Сегменты с иконками и счётчиком",
  render: () => html`<s24-tabs variant="segmented" value="fill" aria-label="Этап"><s24-tab value="fill"><s24-icon name="calendar_month" size="18"></s24-icon> Заполнение</s24-tab><s24-tab value="approve" count="8"><s24-icon name="group" size="18"></s24-icon> Согласование</s24-tab></s24-tabs>`,
};

export const SegmentedNative = {
  name: "Нативный переключатель с количеством",
  render: () => html`<s24-stack gap="small"><s24-tabs variant="segmented" value="first" aria-label="Разделы"><s24-tab value="first" count="5">Активные</s24-tab><s24-tab value="second" count="12">Завершённые</s24-tab></s24-tabs><s24-search placeholder="Поиск…" aria-label="Поиск"></s24-search></s24-stack>`,
};
