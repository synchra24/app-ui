import { html } from "lit";
export default {
  title: "Информация и прогресс/Info и Progress Bar",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Info использует штатную нативную шторку в приложении Synchra24. В браузерном Storybook показан веб-диалог для проверки текста. Progress Bar повторяет компоненты ProgressBar мобильного приложения и веба; значение ограничивается диапазоном.",
      },
    },
  },
};
export const Info = {
  name: "Информация",
  render: () =>
    html`<s24-stack direction="row" align="center"
      ><s24-text>Мои сотрудники</s24-text
      ><s24-info
        heading="Мои сотрудники"
        description="В списке отображаются только ваши подчинённые. Доступ к сотрудникам зависит от вашей роли в компании."
      ></s24-info
    ></s24-stack>`,
};
export const Progress = {
  name: "Полоса прогресса",
  render: () =>
    html`<s24-stack
      ><s24-text>Выполнено 2 из 4</s24-text
      ><s24-progress value="2" max="4" label="Выполнение задачи"></s24-progress
      ><s24-progress value="100" label="Завершено"></s24-progress
      ><s24-progress value="0" label="Не начато"></s24-progress
    ></s24-stack>`,
};
export const Interactive = {
  name: "Изменение прогресса",
  render: () =>
    html`<s24-stack
      ><s24-progress
        id="interactive-progress"
        value="40"
        label="Готовность"
      ></s24-progress
      ><s24-slider
        value="40"
        label="Готовность"
        @s24-input=${(e) => {
          e.target.parentElement.querySelector("s24-progress").value = Number(
            e.detail.value
          );
        }}
      ></s24-slider
    ></s24-stack>`,
};
