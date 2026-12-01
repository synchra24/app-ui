import { html } from "lit";
export default {
  title: "Обратная связь/Статусы и списки",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Бейджи используют семантические цвета, строки оставляют место для статуса и шеврона, пустой экран объясняет следующее действие.",
      },
    },
  },
};
export const Badges = {
  name: "Статусы",
  render: () =>
    html`<s24-stack direction="row"
      ><s24-badge>Черновик</s24-badge
      ><s24-badge tone="success">Готово</s24-badge
      ><s24-badge tone="warning">В работе</s24-badge
      ><s24-badge tone="error">Требует внимания</s24-badge></s24-stack
    >`,
};
export const Rows = {
  name: "Строки списка",
  render: () =>
    html`<s24-island heading="Факторы подготовки"
      ><s24-row
        heading="Проверка клапанов"
        description="Старший механик"
        interactive
        ><s24-badge slot="trailing" tone="success">Готово</s24-badge></s24-row
      ><s24-row
        heading="Подготовка пресс-формы с длинным названием"
        description="ТФК № 4 · требуется проверка"
        interactive
        selected
        ><s24-badge slot="trailing" tone="warning">В работе</s24-badge></s24-row
      ><s24-row heading="Материал на смену" description="Кладовщик" last
        ><s24-badge slot="trailing" tone="success">Готово</s24-badge></s24-row
      ></s24-island
    >`,
};
export const Empty = {
  name: "Нет данных",
  render: () =>
    html`<s24-island
      ><s24-empty
        heading="Сохранённых форм пока нет"
        description="Создайте первую форму подготовки смены."
        ><s24-button variant="primary">Создать форму</s24-button></s24-empty
      ></s24-island
    >`,
};
export const Error = {
  name: "Ошибка загрузки",
  render: () =>
    html`<s24-island
      ><s24-empty
        heading="Не удалось получить данные"
        description="Проверьте соединение и повторите загрузку."
        ><s24-button>Попробовать снова</s24-button></s24-empty
      ></s24-island
    >`,
};
