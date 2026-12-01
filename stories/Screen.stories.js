import { html } from "lit";
export default {
  title: "Компоновка/Screen",
  component: "s24-screen",
  tags: ["autodocs"],
  args: { padding: "standard", tone: "default" },
  argTypes: {
    padding: { control: "select", options: ["none", "standard"] },
    tone: { control: "select", options: ["default", "surface"] },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Screen заполняет фон доступного экрана сервиса (min-height:100dvh). По умолчанию — серый фон приложения текущей темы, tone=surface — фон плашек. padding=standard добавляет стандартный отступ платформы; по умолчанию отступа нет. В iframe это область сервиса, в виджете — область самого виджета, без изменения окружающего кабинета. На самостоятельной странице сбросьте margin/padding у body; не помещайте Screen внутрь острова.",
      },
    },
  },
  render: (a) =>
    html`<s24-screen padding=${a.padding} tone=${a.tone}
      ><s24-stack
        ><s24-space row center-y space-between
          ><s24-text variant="page">Мой сервис</s24-text
          ><s24-circle-button label="Добавить" icon="add"></s24-circle-button></s24-space
        ><s24-well
          ><s24-text variant="title">Подготовка смены</s24-text
          ><s24-space top="s"
            ><s24-text muted
              >Фон экрана и плашки автоматически меняются вместе с темой
              приложения.</s24-text
            ></s24-space
          ></s24-well
        ></s24-stack
      ></s24-screen
    >`,
};
export const FullScreen = { name: "Полноэкранный фон" };
export const Surface = { name: "Фон плашек", args: { tone: "surface" } };
