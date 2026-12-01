import { html } from "lit";
export default {
  title: "Основы/Typography",
  component: "s24-typography",
  tags: ["autodocs"],
  args: {
    variant: "body",
    text: "Подготовить обучение по работе с жалобами",
    bold: false,
    medium: false,
    grey: false,
    title: false,
  },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "caption",
        "footnote",
        "callout",
        "body",
        "title3",
        "title2",
        "title1",
        "largeTitle",
      ],
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Точные роли Typography. На мобильном все варианты используют Google Sans Regular; bold/medium переключают соответствующее начертание. Только флаг title включает Manrope ExtraBold 800 и межбуквенный интервал 0.6. Размер и высота строки следуют масштабу приложения, включая системный шрифт, если он включён пользователем. В вебе используются шрифты кабинета.",
      },
    },
  },
  render: (a) =>
    html`<s24-typography
      variant=${a.variant}
      ?bold=${a.bold}
      ?medium=${a.medium}
      ?grey=${a.grey}
      ?title=${a.title}
      >${a.text}</s24-typography
    >`,
};
export const Body = { name: "Основной текст" };
export const Roles = {
  name: "Все размеры",
  render: () =>
    html`<s24-stack
      >${["caption", "footnote", "callout", "body", "title3", "title2", "title1", "largeTitle"].map((v) => html`<s24-typography variant=${v}>${v} · Сотрудники компании</s24-typography>`)}</s24-stack
    >`,
};
export const Weights = {
  name: "Начертания",
  render: () =>
    html`<s24-stack
      ><s24-typography>Google Sans Regular · Обычный текст</s24-typography
      ><s24-typography medium>Google Sans Medium · Средний</s24-typography
      ><s24-typography bold>Google Sans Bold · Жирный</s24-typography
      ><s24-typography title variant="title3"
        >Manrope ExtraBold · Заголовок title</s24-typography
      ><s24-typography grey
        >Вторичный текст: opacity 0.7</s24-typography
      ></s24-stack
    >`,
};
