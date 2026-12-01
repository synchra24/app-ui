import { html } from "lit";
export default {
  title: "Компоновка/Острова и отступы",
  component: "s24-island",
  tags: ["autodocs"],
  args: {
    heading: "Данные смены",
    description: "Параметры для подготовки производства",
  },
  parameters: {
    docs: {
      description: {
        component:
          "Остров — основной контейнер сервиса. В вебе радиус 24 px и отступ 20 px; в мобильном радиус и отступ взяты из карточек приложения, внутренний отступ 12 px. Действия заголовка — слот actions, нижние действия — footer. Не добавляйте вторую плашку вокруг каждого переключателя.",
      },
      source: {
        code: '<s24-island heading="Данные смены" description="Параметры подготовки"><s24-stack>Содержимое</s24-stack><s24-button slot="footer" variant="primary">Сохранить</s24-button></s24-island>',
      },
    },
  },
};
export const Island = {
  name: "Остров с действиями",
  render: (a) =>
    html`<s24-island heading=${a.heading} description=${a.description}
      ><s24-badge slot="actions" tone="success">Готово</s24-badge
      ><s24-stack
        ><s24-input label="Название смены" value="Дневная смена"></s24-input
        ><s24-switch checked>Уведомить диспетчера</s24-switch></s24-stack
      ><s24-button slot="footer" variant="primary">Сохранить</s24-button
      ><s24-button slot="footer">Отмена</s24-button></s24-island
    >`,
};
export const Grid = {
  name: "Сетка островов",
  render: () =>
    html`<s24-stack columns="2"
      ><s24-island heading="Оборудование"
        ><s24-text>Готовность комплекса и пресс-формы</s24-text></s24-island
      ><s24-island heading="Материалы"
        ><s24-text>Запасы для следующей смены</s24-text></s24-island
      ></s24-stack
    >`,
};
export const Settings = {
  name: "Настройки с разделителями",
  render: () =>
    html`<s24-island heading="Настройки"
      ><s24-stack
        ><s24-switch checked description="Сообщать об изменениях состояния"
          >Уведомления</s24-switch
        ><s24-divider></s24-divider
        ><s24-switch description="Только ответственные сотрудники"
          >Ограниченный доступ</s24-switch
        ></s24-stack
      ></s24-island
    >`,
};
export const Typography = {
  name: "Типографика",
  render: () =>
    html`<s24-stack
      ><s24-text variant="page">Подготовка производства</s24-text
      ><s24-text variant="title">Готовность смены</s24-text
      ><s24-text>Основной текст — по правилам текущей платформы.</s24-text
      ><s24-text muted>Вторичное пояснение</s24-text
      ><s24-text variant="caption" muted>Подпись и дата</s24-text></s24-stack
    >`,
};
