import { html } from "lit";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
import { ref } from "lit/directives/ref.js";
import { UI_KIT_DEMO } from "../demo-source";
export default {
  title: "Каталог/Пример сервиса",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Один и тот же интерфейс подготовки смены на обеих платформах. Переключите платформу и тему в верхней панели Storybook. Заполните форму, откройте селект, диалог и редактор текста. Данные примера остаются только на странице и не отправляются заказчику.",
      },
    },
  },
};
export const FullService = {
  name: "Подготовка производства",
  render: () =>
    html`<div
      ${ref((root) => {
        if (!root) return;
        queueMicrotask(() => {
          if (!root.isConnected) return;
          root.querySelector("s24-select").options = [
            {
              value: "1",
              label: "ТФК № 1",
              description: "Линия термоформования",
            },
            { value: "4", label: "ТФК № 4", description: "Участок упаковки" },
            {
              value: "11",
              label: "ТФК № 11",
              disabled: true,
              description: "На обслуживании",
            },
          ];
          root.querySelector("form").onsubmit = (e) => {
            e.preventDefault();
            root.querySelector("#result").textContent =
              "Форма сохранена в демонстрации";
          };
          const dialog = root.querySelector("s24-dialog");
          root.querySelector("#details").onclick = () => dialog.showModal();
          root.querySelector("#close-details").onclick = () => dialog.close();
          root.querySelector("#confirm-details").onclick = () =>
            dialog.close("confirmed");
        });
      })}
    >
      ${unsafeHTML(UI_KIT_DEMO.html)}
    </div>`,
};

export const ControlsOverview = {
  name: "Основные компоненты",
  render: () =>
    html`<s24-stack
      ><s24-space row center-y space-between
        ><s24-text variant="page">Synchra App UI</s24-text
        ><s24-circle-button label="Добавить" icon="add"></s24-circle-button></s24-space
      ><s24-text muted
        >Компоненты приложения · две платформы · две темы</s24-text
      ><s24-stack columns="2"
        ><s24-island heading="Поля и выбор"
          ><s24-stack
            ><s24-input label="Название" value="Подготовка смены"></s24-input
            ><s24-select
              label="Оборудование"
              .options=${[
                { value: "4", label: "ТФК № 4" },
                { value: "1", label: "ТФК № 1" },
              ]}
              value="4"
            ></s24-select
            ><s24-textarea
              label="Комментарий"
              placeholder="Результаты проверки"
            ></s24-textarea
            ><s24-space row center-y
              ><s24-button variant="primary">Сохранить</s24-button
              ><s24-space left="s"
                ><s24-button>Отмена</s24-button></s24-space
              ></s24-space
            ></s24-stack
          ></s24-island
        ><s24-island heading="Планирование и настройки"
          ><s24-stack
            ><s24-date-picker
              label="Дата запуска"
              value="2026-12-01"
              locale="ru-RU"
            ></s24-date-picker
            ><s24-time-picker
              label="Время запуска"
              value="09:30"
            ></s24-time-picker
            ><s24-slider
              label="Готовность"
              value="40"
              min="0"
              max="100"
              step="5"
              suffix=" %"
            ></s24-slider
            ><s24-divider></s24-divider
            ><s24-switch checked>Уведомлять диспетчера</s24-switch
            ><s24-checkbox checked>Данные проверены</s24-checkbox
            ><s24-space row center-y
              ><s24-radio name="mode" value="manual" checked>Вручную</s24-radio
              ><s24-space left="md"
                ><s24-radio name="mode" value="auto"
                  >Автоматически</s24-radio
                ></s24-space
              ></s24-space
            ></s24-stack
          ></s24-island
        ></s24-stack
      ></s24-stack
    >`,
};
