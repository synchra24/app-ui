# Synchra App UI

**`@synchra24/app-ui`** — библиотека Web Components для встроенных сервисов
Synchra24 и самостоятельных веб-приложений. Общий API, отдельные оформление и
поведение для веб-кабинета и мобильного приложения. Светлая и тёмная темы,
система островов, формы, поиск, вкладки, состояния и нативный редактор текста.
Всего 35 компонентов, включая Screen, Well, Space, CircleButton, выбор даты/времени и Slider.

[Открыть Storybook](https://synchra24.github.io/app-ui/) · [Исходники на GitHub](https://github.com/synchra24/app-ui)

Storybook обновляется автоматически после успешной проверки изменений в `main`.

## Посмотреть локально

```bash
git clone https://github.com/synchra24/app-ui.git
cd app-ui
npm ci
npm run storybook
```

Откройте **http://127.0.0.1:6006**. В верхней панели выбираются платформа и тема;
в каталоге — компоненты, состояния и полноценная форма. Controls меняют параметры,
документация содержит примеры подключения и API. Storybook привязан к локальному
компьютеру и не требует облачного сервиса или ключей.

```bash
npm run build             # ESM, browser bundle и TypeScript
npm run typecheck
npm test                  # проверка пакета и документации
npm run storybook:build   # статическая документация в storybook-static/
npm pack                 # архив для npm, без публикации
```

## Подключить

```js
import {defineComponents, connect} from '@synchra24/app-ui';
defineComponents();
const dispose = connect(document.getElementById('service'), {sdk: synchra});
// При удалении сервиса:
dispose();
```

```html
<s24-island heading="Готовность смены" description="Проверьте параметры">
  <s24-stack>
    <s24-input label="Комментарий" name="comment"></s24-input>
    <s24-button variant="primary">Сохранить</s24-button>
  </s24-stack>
</s24-island>
```

В редакторе Synchra24 библиотека уже включена в движок. Повторно вызывать
`defineComponents()` и `connect()` не нужно. В отдельном проекте установите пакет:

```bash
npm install @synchra24/app-ui
```

[Пакет на npm](https://www.npmjs.com/package/@synchra24/app-ui).
Для установки подготовленного архива вместо реестра:
`npm install ./synchra24-app-ui-0.3.0.tgz`.

Без SDK можно передать тему и платформу явно:

```js
connect(root, {runtime:'mobile', theme:{active:'dark', current:{}}});
```

Для обычного script есть `dist/synchra-app-ui.js` с объектом `SynchraAppUI`.
`@synchra24/app-ui/auto` регистрирует элементы при импорте. Для React 19 и
TypeScript: `import type {} from '@synchra24/app-ui/react'`.

## Документация

- [Полный контракт компонентов и событий](docs/API.md)
- [Использование AI-агентом](docs/AI-AGENT.md)
- [Сборка, проверка и подготовка релиза](docs/DEVELOPMENT.md)
- [Происхождение стилей и шрифтов](FONT-SOURCES.md)
- [Метаданные Web Components](custom-elements.json)

Внутри Storybook есть отдельные руководства по подключению, платформам, формам
и нативному вводу. Его можно собрать статически и разместить вместе с GitHub-проектом.

Библиотека отвечает за интерфейс. Сохранение данных, права на записи и бизнес-правила
остаются в сервисе. В Storybook мобильный ввод использует резервный веб-редактор;
настоящий нативный TextField доступен внутри приложения с поддержкой редактора.

Шрифты встроены, запросов к CDN нет. В изолированном окне разрешите `font-src data:`.
Текущие наборы шрифтов покрывают латиницу и кириллицу для языков Synchra24.

## Совместимость

Для разработки нужен Node.js 22.12+. Компоненты рассчитаны на современные Chrome,
Safari/WebKit и Android WebView с Custom Elements, ElementInternals, dialog и
Popover API. React — необязательный потребитель, зависимости от него у UI Kit нет.
Опубликованный код сервиса автоматически не переписывается при подключении библиотеки.

### Native reference examples

Storybook → Каталог → Нативные примеры contains a task form and application
settings, using the same controls rather than a phone mockup. Platform/theme/window
controls switch between the actual platform contracts. Основы → Typography and
Google Icons document all text roles and the native Material Symbols catalog.
See docs/API.md for exact mobile metrics and the host's layout scaling contract.

Mobile selects use the app selection sheet when `nativeSelect: 1` is available: search, wheel and Apply. Dismissal keeps the value. Web, Storybook and older hosts retain the searchable browser picker. See [API](docs/API.md#native-selection-sheet) for limits.

### Виджеты и крупные табы

`<s24-employees>` открывает штатный выбор сотрудников, `<s24-photos>` — добавление
фотографий с превью, `<s24-files>` — вложения, `<s24-voice-recorder>` — запись голоса.
Сотрудники задаются идентификаторами профилей компании. На мобильном и в вебе
используются соответствующие платформе окна и стили. Для крупных вкладок на всю
ширину задайте `<s24-tabs variant="segmented">`.

Контракты, ограничения, поддержка хоста и автономная загрузка описаны в
[справочнике компонентов](./docs/API.md#сотрудники-и-вложения). В локальном Storybook
примеры находятся в «Виджеты / Сотрудники и вложения» и «Навигация / Вкладки».

Дополнительно доступны `s24-info` (нативная информационная шторка / веб-диалог), `s24-progress` и `s24-text-editor` (штатный мобильный редактор / веб-панель форматирования). Контракты, ограничения нативного хоста и примеры приведены в [API](docs/API.md). Новые сценарии можно проверить в локальном Storybook, разделы «Информация и прогресс», «Формы / TextEditor» и «Виджеты».

### Нативная шторка содержимого

С версии 0.3.0 используйте `s24-sheet.show(definition)` для фильтров и компактных форм.
Мобильное приложение с `nativeSheet:1` рисует содержимое штатными нативными компонентами;
веб и старые хосты используют диалог. Контракт, ограничения и пример описаны в
[API: s24-sheet](docs/API.md#s24-sheet--нативная-шторка-содержимого-030), примеры —
Storybook → «Обратная связь / Нативная шторка». Произвольный HTML в нативные компоненты не преобразуется.
