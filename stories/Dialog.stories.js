import { html } from "lit";
export default {
  title: "Обратная связь/Диалог",
  component: "s24-dialog",
  tags: ["autodocs"],
  args: {
    heading: "Подготовка пресс-формы",
    description: "Состояние фактора перед началом смены",
  },
  parameters: {
    docs: {
      description: {
        component:
          "В вебе — диалог с радиусом панели, в mobile — нижняя панель. Нажмите кнопку, чтобы открыть. Описание серое и обычного размера. Escape и кнопка закрытия завершают диалог; фокус возвращается к исходному действию.",
      },
      source: {
        code: '<s24-dialog heading="Готовность" description="Проверьте данные"><s24-input label="Комментарий"></s24-input><s24-button slot="footer">Закрыть</s24-button></s24-dialog>\ndialog.showModal(); // dialog.close("confirmed");',
      },
    },
  },
  render: (a) =>
    html`<s24-stack
      ><s24-button
        @click=${(e) => e.currentTarget.parentElement.querySelector("s24-dialog").showModal()}
        >Открыть диалог</s24-button
      ><s24-dialog heading=${a.heading} description=${a.description}
        ><s24-stack
          ><s24-text>Проверьте оборудование и оставьте пояснение.</s24-text
          ><s24-textarea
            label="Комментарий"
            placeholder="Что необходимо подготовить?"
          ></s24-textarea></s24-stack
        ><s24-button
          slot="footer"
          @click=${(e) => e.currentTarget.closest("s24-dialog").close()}
          >Закрыть</s24-button
        ><s24-button
          slot="footer"
          variant="primary"
          @click=${(e) => e.currentTarget.closest("s24-dialog").close("confirmed")}
          >Подтвердить</s24-button
        ></s24-dialog
      ></s24-stack
    >`,
};
export const Default = { name: "Открытие и закрытие" };
export const LongDescription = {
  name: "Длинное описание",
  args: {
    description:
      "Проверьте состояние оборудования перед началом смены. Длинное пояснение должно переноситься и оставлять место для кнопки закрытия.",
  },
};
