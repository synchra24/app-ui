import { html } from "lit";
export default {
  title: "Компоновка/Well",
  component: "s24-well",
  tags: ["autodocs"],
  args: {
    radius: "default",
    dark: false,
    noPadding: false,
    row: false,
    centerY: false,
    spaceBetween: false,
  },
  argTypes: {
    radius: {
      control: "select",
      options: [
        "default",
        "small",
        "medium",
        "large",
        "rounded",
        "noBorderTopMedium",
        "noBorderBottomMedium",
      ],
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Базовая плашка Well. Мобильные размеры взяты из исходного Well: отступы 16×12, минимальная высота 50, радиус 24 с адаптацией радиуса приложения. В вебе используются радиус и отступы карточек кабинета: 24 и 20. Без заголовка и служебных секций — в отличие от Island. В актуальной мобильной теме white/grey/grey2/grey3/grey4/light различаются только параметрами прежних теней, которые сейчас сведены к одной тонкой рамке; сохраняется этот внешний вид.",
      },
    },
  },
  render: (a) =>
    html`<s24-well
      radius=${a.radius}
      ?dark=${a.dark}
      ?no-padding=${a.noPadding}
      ?row=${a.row}
      ?center-y=${a.centerY}
      ?space-between=${a.spaceBetween}
      ><s24-text>Производственный участок</s24-text
      ><s24-badge tone="success">Готов</s24-badge></s24-well
    >`,
};
export const Default = { name: "Стандартная плашка" };
export const Row = {
  name: "Строка с распределением",
  args: { row: true, centerY: true, spaceBetween: true },
};
export const Dark = { name: "Контрастный фон", args: { dark: true } };
export const List = {
  name: "Список без внутренних отступов",
  render: () =>
    html`<s24-well no-padding
      ><s24-row
        heading="Готовность оборудования"
        description="Результат проверки"
        interactive
        ><s24-badge slot="trailing" tone="success">Готово</s24-badge></s24-row
      ><s24-row
        heading="Материалы"
        description="Запасы на смену"
        interactive
        last
      ></s24-row
    ></s24-well>`,
};
