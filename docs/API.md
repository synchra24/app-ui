# @synchra24/app-ui 0.1.0

Web Components for Synchra24 services. The same component API renders the **web
cabinet design in web** and the **mobile application design in mobile**. A small
browser window does not turn the cabinet into a mobile application.

The hosted engine includes this package, registers the components and binds each
service or widget to its own SDK and theme. No CDN, npm installation or repeated
`connect()` call is needed inside the service editor. New service templates use
the kit. Existing published HTML is not rewritten.

## Example in the editor

HTML:

```html
<s24-island heading="Готовность смены" description="Заполните данные перед запуском">
  <form id="shift"><s24-stack>
    <s24-input name="comment" label="Комментарий" required></s24-input>
    <s24-select name="machine" label="Оборудование" required></s24-select>
    <s24-button variant="primary" type="submit">Сохранить</s24-button>
  </s24-stack></form>
</s24-island>
```

JavaScript (in the JS tab, never an inline HTML handler):

```js
const select = document.querySelector('s24-select');
select.options = [{ value: '4', label: 'ТФК № 4', description: 'Участок упаковки' }];
select.addEventListener('s24-change', event => console.log(event.detail.value));
document.getElementById('shift').addEventListener('submit', async event => {
  event.preventDefault();
  const values = Object.fromEntries(new FormData(event.currentTarget));
  // Validate and persist through an authorized application API/SDK operation.
  // The UI kit does not store records or grant permissions.
});
```

Use the optional `import { version } from '@synchra24/app-ui'` for the library API.
React 19/JSX can render the same custom elements. Set `value`, `checked` and
`options` as properties. For `s24-change`/`s24-input`, subscribe with a ref in an
effect and remove the listener during cleanup. Buttons accept `onClick`.

## Components

| Element | Contract |
| --- | --- |
| `s24-island` | `heading`, `description`; default content, `actions` and `footer` slots. |
| `s24-stack` | `direction="row"`, `columns="1…6"`, `gap="small|large|none"`. Columns collapse on narrow content. |
| `s24-text` | `variant="page|title|caption"`, `muted`; default body typography. |
| `s24-button` | `variant="primary|secondary|danger"`, `size="small|icon"`, `block`, `disabled`, `loading`, `label`, `type="button|submit|reset"`. |
| `s24-input` / `s24-textarea` | `label`, `description`, `error`, `placeholder`, `name`, `value`, `required`, `disabled`, `maxlength`. Input also accepts text, email, tel, url, password, number and search types. |
| `s24-select` | Same labeling/value/validation contract; JS `options: {value,label,description?,disabled?}[]`; `open()` / `close()`. |
| `s24-checkbox` / `s24-radio` / `s24-switch` | `checked`, `disabled`, `required`, `name`, `value`, `description`; visible label as content. |
| `s24-tabs` / `s24-tab` | Tabs `value`; each tab has `value`, `disabled`, optional `panel="panel-id"`. Put the panels next to the tab strip. Arrow/Home/End keyboard navigation. |
| `s24-badge` | `tone="neutral|success|warning|error"`. |
| `s24-divider` | Separator with platform spacing. |
| `s24-row` | `heading`, `description`, `selected`, `interactive`, `disabled`, `last`; `leading` and `trailing` slots. |
| `s24-empty` | `heading`, `description`; optional `icon` slot and action content. |
| `s24-dialog` | `heading`, `description`, `close-label`; `footer` slot; `showModal()` / `close(value)`. |

`s24-input`/`s24-textarea` emit `s24-input` and `s24-change` with `detail.value`.
Select and tabs emit `s24-change` with `detail.value`; choices add `detail.checked`.
Events bubble and cross shadow boundaries. Dialog emits `s24-close`.

Forms support `FormData`, validation, disabled fieldsets, reset and state restore.
A submit button validates the form and emits a cancellable `submit` event; it
does **not** navigate or send a network form. Use the SDK to save.

## Mobile editing

Tapping an input or textarea opens the native **TextField** editor when the host
advertises `inputEditor: 1`. It reuses the app's full-screen modal, keyboard
handling, typography, scrolling, secure input and finish action. Closing it
returns the text; navigation cancels the pending transfer. The kit forwards
`type`, value, label, description, placeholder and maximum length.

Older hosts and mobile preview use a full-screen web editor with visual-viewport
keyboard handling. They never send an unsupported bridge request and wait for a
timeout. Normal web fields remain inline. A native bridge error emits `s24-error`
without overwriting the value.

## Native selection sheet

On mobile, `s24-select` opens the app's existing **SelectedBottomSheet** when the
host advertises `nativeSelect: 1`. The sheet includes search, the native selection
wheel and **Apply**. Apply emits one `s24-change`; dismissing the sheet keeps the
previous value. Only one selection request is active at a time. Navigation cancels
it, and a stale dismissal cannot affect a later sheet.

The component forwards `label`, `description`, `value` and `options` through
`synchra.selectOption()`. Use the component directly; do not call the SDK again
from a click or focus handler. The native sheet shows the field description and
option labels; per-option descriptions appear only in the browser picker.
Disabled options are excluded from the native wheel. The bridge accepts up to
500 unique options (value up to 256 characters, label up to 500, description up to
1000). Filter larger datasets before assigning `options`.

Storybook, web and older mobile hosts use the searchable browser picker. A native
error emits `s24-error` and keeps the value; it does not open a second picker.
`variant="dropdown"` uses the app Settings language-field appearance. Its
`leading` slot accepts a flag or another leading asset. This does not change the
selection behavior. `close()` dismisses the browser picker; a native sheet is
dismissed by the user or by navigation away from the service.

## Standalone library

Build: `npm run build` from the web repository. Package with
`npm pack --pack-destination <output-directory>`.
No publication to a registry is performed by this command.

```js
import { defineComponents, connect } from '@synchra24/app-ui';
defineComponents();
const dispose = connect(document.getElementById('service'), { sdk: synchra });
// When destroying the service:
dispose();
```

The package also supplies `dist/synchra-app-ui.js` (browser global `SynchraAppUI`) and
`@synchra24/app-ui/auto` (registration side effect). Embedded fonts use data URLs;
the embedding page's font policy must allow `font-src data:`. There are no
external network requests. Latin and Cyrillic subsets cover Synchra's current
Russian, English, Belarusian, Kazakh and Spanish interfaces.

## Source of geometry and colors

`scripts/build-service-ui.mjs` extracts web radii/type/control heights from
`app/design-tokens.css` and mobile geometry from the actual Button, TextField,
TabMenu, Switch, Typography, Control and FieldVisits styles. The checked-in
mobile snapshot supports standalone web CI checkouts. Regenerate with both
repositories present after changing native styles. Mobile sheet radius follows
the installed bottom-sheet background. See `FONT-SOURCES.md` for font origins.

The runtime receives active colors and button tokens from the cabinet, and the
native theme from the mobile host. Theme changes update CSS variables, not DOM
or form state. Widgets have separate contexts and release their subscriptions
on unmount. Geometry cannot be changed by switching the browser theme.

## Screen, Well, Space и CircleButton

`Screen` — корень полноэкранного интерфейса; `Well` — базовая плашка без заголовка;
`Island` — плашка с заголовком, описанием и слотами действий. `Space` задаёт отступы
с четырёх сторон, `Stack` — промежутки между элементами. `CircleButton` — кнопка с
иконкой: круглая в мобильном приложении, квадратная со скруглениями в вебе.

```html
<s24-screen padding="standard">
  <s24-stack>
    <s24-space row center-y space-between>
      <s24-text variant="page">Подготовка смены</s24-text>
      <s24-circle-button icon="add" label="Добавить"></s24-circle-button>
    </s24-space>
    <s24-well>
      <s24-text variant="title">Производственный участок</s24-text>
      <s24-space top="md" type="outer">
        <s24-switch checked>Уведомлять диспетчера</s24-switch>
      </s24-space>
    </s24-well>
  </s24-stack>
</s24-screen>
```

Для Screen на самостоятельной странице или в CSS сервиса задайте
`body { margin: 0; padding: 0; }`. Screen имеет минимальную высоту `100dvh`:
внутри iframe/виджета это его собственный экран. Он не изменяет фон родительского
кабинета. По умолчанию отступов нет; `padding="standard"` включает отступы платформы,
`tone="surface"` выбирает фон плашек вместо основного серого фона.

У Well есть `no-padding`, `row`, `center-y`, `space-between`, `dark` и `radius`:
`small`, `medium`, `large`, `rounded`, `noBorderTopMedium`, `noBorderBottomMedium`.
Базовый мобильный Well сохраняет отступы 16×12, минимальную высоту 50 и радиус 24
с адаптацией приложения; веб-версия использует отступы и радиус карточек кабинета.
Мобильные варианты `white`, `grey`, `grey2`, `grey3`, `grey4`, `light` сохраняют
совместимость разметки: в актуальной теме их прежние тени сведены к одной рамке.

Space принимает `top`, `bottom`, `left`, `right`: `xxxxs=1`, `xxxs=2`, `xxs=4`,
`xs=6`, `s=12`, `md=16`, `xmd=20`, `lg=24`, `xlg=32`, `xxlg=42`, либо числа этой
шкалы и `0`. По умолчанию это внешние отступы. `type="inner"` (или `padding`)
включает внутренние; `outer`/`margin` — внешние. В мобильном применяется масштаб
`scl` приложения, в вебе — CSS-пиксели. Компоновка: `row`, `center-x`, `center-y`,
`space-between`, `flex="1"`. Не задавайте одновременно собственные margin/padding
через style и соответствующие атрибуты Space.

У CircleButton размеры `small`, `medium`, `large` (по умолчанию), `label`,
`disabled`, `loading`, `light-grey`, `type="button|submit|reset"`,
`variant="primary|secondary|danger"`. В мобильном размеры 26/36/42, в вебе 36/36/44.
Иконка — содержимое элемента; действие — стандартное событие `click`.

## Дата, время и Slider

- `s24-date-picker`: строка `value` в формате `YYYY-MM-DD`; `min`/`max` ограничивают период. `locale` меняет вид подписи. Веб открывает календарь с переходом по месяцам и управлением стрелками клавиатуры.
- `s24-time-picker`: строка `HH:mm`; `min`/`max`, `minute-step="15"` (целое 1–60), колонки часов и минут. Период задаётся внутри одних суток; переход через полночь не поддерживается.
- Оба поля поддерживают `label`, `description`, `error`, `placeholder`, `name`, `required`, `disabled`, свойства `value`, методы `open()`/`close()`. `s24-change` передаёт строку в `detail.value`. Для отсутствующего значения используется пустая строка. Неверный формат и выход за ограничения блокируют подтверждение формы. Очистка необязательного поля доступна в веб-панели.
- В мобильном приложении при capability `nativePickers: 1` поля используют существующие `synchra.selectDate` и `synchra.selectTime`. Закрытие без выбора возвращает `cancelled: true` и сохраняет прежнее значение. Без поддержки и в Storybook используется веб-панель с мобильным оформлением. У стандартного TimePicker нет ограничений min/max/шага: при их наличии компонент использует резервную веб-панель, чтобы соблюдать ограничения. Дата передаёт min/max в штатный календарь.
- `s24-slider`: один числовой ползунок, `min`, `max`, `step`, `value`, `label`, `description`, `error`, `suffix`, `disabled`, `name`, `locale`. Для числового значения есть `valueAsNumber`; обычный `value` и значение FormData — строки. При движении `s24-input`, при завершении `s24-change` передают **число** в `detail.value`. Поддерживаются стрелки, Home/End и дробный шаг. При совпадении границ изменение выключено. Веб и мобильный вариант используют разные бегунки и цвета дорожки из своих приложений.

```html
<s24-stack columns="2">
  <s24-date-picker name="date" label="Дата выезда" value="2026-12-01" required></s24-date-picker>
  <s24-time-picker name="time" label="Начало" value="09:30" required></s24-time-picker>
</s24-stack>
<s24-space top="md">
  <s24-slider name="readiness" label="Готовность" min="0" max="100" step="5" value="40" suffix=" %"></s24-slider>
</s24-space>
```

Не используйте текстовый ввод вместо выбора даты/времени и не запускайте SDK
повторно из onFocus: поле само выбирает подходящий пикер. Для слайдера не
перекрашивайте дорожку и бегунок вручную. `Stack` перестраивает колонки по ширине
самого блока, поэтому узкий виджет корректно работает на широком экране кабинета.

## Typography, Google Icons and native fidelity

`<s24-typography variant="body">Текст</s24-typography>` maps to the actual
Typography role. Mobile sizes/line heights at the native 402-point baseline:

| Role | Font / line height |
| --- | --- |
| caption | 10 / 13 |
| footnote, callout | 12 / 16 |
| body | 14 / 19 |
| title3 | 17 / 22 |
| title2 | 19 / 28 |
| title1 | 25 / 31 |
| largeTitle | 31 / 38 |

All roles use Google Sans Regular. `bold` uses Google Sans Bold 700, `medium`
uses Google Sans Medium 500. Only the `title` flag selects Manrope ExtraBold
800 with 0.6 letter spacing. `grey` uses opacity 0.7. Other flags: `italic`,
`thin`, `black`, `inversion`, `green`, `blue`, `red`, `align`, `list-item`.
The existing `s24-text` is a convenience alias: page/title select bold
title1/title3, while caption selects the actual caption role.

`<s24-icon name="calendar_month" size="26"></s24-icon>` renders the same Google
Material Symbols Rounded 300 SVG as native MsIcon. The offline catalog includes
6492 icons. Snake case, PascalCase and native `msCalendarMonth` names are accepted.
An absent label makes the icon decorative. A meaningful standalone icon needs
`label`. CircleButton accepts `icon="add"`; it selects the native 18/20/24 icon
size or the web 20 size automatically. For local modules, the `icon` property
also accepts a native `MsIconDefinition` object with its `xml` field.

Mobile Button primary uses `theme.button` and `theme.buttonText`, with no yellow
fill. `rounded` mirrors native Button rounded. The default body text line is
19, so medium height is 43 at scale 1 (12 padding above and below), small is 35.
Web primary keeps the cabinet's primary color and rectangular radii.

TextField defaults to inputLight; `grey` selects inputGrey as on most forms.
A nonempty single-line mobile input has a clear action. Password fields have
show/hide controls and keep the password type for the native editor.
`len="200"` displays the native character counter; `maxlength="200"` separately
limits input. `hide-native-label` hides only the mobile preview caption, retaining
its accessible name and editor title. Textarea is the native multiline TextField;
it is not the separate rich text editor used by task descriptions.

`hide-value`, `start-label`, `middle-label`, `end-label` customize the slider's
visible scale (for example Светлая / Авто / Тёмная); its numeric value and form
semantics remain intact. `s24-empty size="100"` uses the actual native Empty SVG
on mobile, while the web empty state retains cabinet typography.

The updated mobile host sends `Theme.layout`: width, height, platform, fontScale
and allowFontScaling. Font scaling uses min(width,height,480)/402; radii and
CircleButton icons use the native half scale. Space factors use full scale.
System fontScale is applied only when the user enabled system text sizes.
A small embedded widget therefore has the same text size as a full-screen service.
When testing a mobile service outside the app, pass a layout with the device's
window dimensions to `connect`; otherwise browser window dimensions are used.
Storybook's platform, theme and window controls cover this without changing
component styles. The native examples show composed forms and settings.

Google icons are redistributed under Apache-2.0; preserve the included notice
in `licenses/`. Font files retain their original metadata; see FONT-SOURCES.md.

Для основного действия в мобильной форме используйте `<s24-button rounded block>Сохранить</s24-button>`. `block` заполняет ширину родителя; без него кнопка остаётся по содержимому. В Storybook мобильные примеры кнопок показывают этот режим по умолчанию.

`s24-tabs` сохраняет ширину вкладок и прокручивается по горизонтали при переполнении. Первая вкладка выровнена по соседней плашке: не добавляйте дополнительный отступ слева. Выбор с клавиатуры или через value показывает активную вкладку в видимой области.

## Сотрудники и вложения

| Компонент | Значение | Параметры |
| --- | --- | --- |
| `s24-employees` | `number[]` идентификаторов **профилей сотрудников компании** | `employees`, `max`, `subordinates-only`, `label`, `disabled` |
| `s24-photos` | `AttachmentItem[]` | `max` (20 по умолчанию), `max-size` в байтах (30 МБ), `upload`, `disabled` |
| `s24-files` | `AttachmentItem[]` | `label`, `description`, `max` (50), `max-size`, `upload`, `disabled` |
| `s24-voice-recorder` | `AttachmentItem \| null` | `max-duration` в секундах (300), `upload`, `disabled` |

Массивы задаются **свойствами**, а не HTML-атрибутами. `s24-change` содержит
`detail.value`; у сотрудников также `detail.employees`. `s24-busy` содержит `busy`,
`s24-error` — `message`. Ошибка и отмена сохраняют прежнее значение. Удаление из
компонента меняет только список вложений формы, физически файл не удаляется.
Сервис самостоятельно сохраняет связи с сотрудниками/вложениями при отправке формы.

```html
<s24-employees id="team" label="Исполнители" max="2"></s24-employees>
<s24-photos id="photos" max="5"></s24-photos>
<s24-files id="files" description="Файлы до 30 МБ"></s24-files>
<s24-voice-recorder id="voice" max-duration="120"></s24-voice-recorder>
```

```js
const team = document.querySelector('#team');
team.value = [123]; // profile_id, не user_id!
// Для автономного сайта/Storybook: доступный интеграции список.
team.employees = [{profile_id: 123, name: 'Иванов Иван', position: 'Механик'}];
team.addEventListener('s24-change', e => { draft.profile_ids = e.detail.value; });
photos.addEventListener('s24-change', e => { draft.photos = e.detail.value; });
```

В хосте Synchra24 SDK предоставляет `selectEmployees`, `capturePhoto`, `attachFiles`
и `startVoiceRecording` / `stopVoiceRecording` / `cancelVoiceRecording`. UI Kit вызывает их сам, не добавляйте повторный вызов на `click`.
Поддержка проверяется через capability `serviceWidgets: 1`. Старое приложение может
использовать имеющийся выбор профилей, камеру и файлы; для записи с управлением из виджета
нужно обновление приложения. Секреты компании библиотеке не передаются.

На мобильном открываются настоящие шторка сотрудников, камера PhotoUploader,
системный выбор файла и VoiceRecorder. В вебе выбор сотрудников использует то же
окно, что формы приложения; фотографии и файлы выбираются в браузере, запись
остаётся в том же блоке с оформлением штатного веб-рекордера. Разрешение на камеру/микрофон запрашивается
только после действия пользователя. Компания и доступ к сервису проверяются хостом;
при закрытии сервиса активный выбор прекращается. Максимум вложения в хосте — 30 МБ.

Вне хоста список сотрудников передаётся через `employees`. Фото/файлы и запись
создают реальные локальные `File` и URL превью. Для сохранения задайте
`element.upload = async file => ({file: savedName, name: file.name, type: file.type})`
с вашей загрузкой через разрешённый публичный API. Без адаптера файл остаётся
локальным до закрытия страницы; JSON-сериализация `File` не сохраняет содержимое.
`AttachmentItem` после загрузки содержит `file`, `bucket`, `name`, `type`, `size`,
опционально `preview`, `duration_ms`, `bars`. Сохраняйте метаданные, а не data URL
превью; для повторного показа выдайте разрешённый URL изображения/аудио в `url`.
Камера телефона не эмулируется в Storybook; там используется браузерный выбор фото.
Запись в браузере требует HTTPS или localhost, MediaRecorder и разрешения микрофона.

## Большие сегменты навигации

```html
<s24-tabs variant="segmented" value="overview" aria-label="Разделы">
  <s24-tab value="overview" panel="overview">Обзор</s24-tab>
  <s24-tab value="history" panel="history">История</s24-tab>
</s24-tabs>
<section id="overview">...</section>
<section id="history" hidden>...</section>
```

`variant="segmented"` — единая полоса на всю ширину с равными большими сегментами;
обычно используется для двух вкладок с любыми подписями. Содержание вкладки может
включать `s24-icon`; для количества задайте `count="8"` у `s24-tab`: на телефоне
это текст «(8)», в вебе — штатный счётчик вкладки. В мобильном активный сегмент повторяет нейтральную
плашку приложения; в вебе используется стандартное акцентное выделение. Контракт
`value`, событие `s24-change`, стрелки клавиатуры, Home/End, панели и горизонтальный
скролл сохраняются. Обычные табы без `variant` продолжают работать как раньше.

## Поиск

`<s24-search>` повторяет мобильный SearchFlex и вебовый SearchField. На мобильном
иконка справа, в вебе — слева. При вводе доступна очистка; поиск редактируется
**сразу в строке**, без полноэкранного редактора обычного TextField.

```html
<s24-search name="query" placeholder="Поиск по сотрудникам…" aria-label="Поиск"></s24-search>
```

Свойство `value`, атрибуты `placeholder`, `disabled`, `maxlength`, `small` (36px в
мобильном вместо стандартных 42px), необязательные `label`, `description`, `error`.
`s24-input` сообщает каждое изменение, включая очистку; `s24-change` — завершение
изменения; `s24-submit` — нажатие Enter/«Поиск». Во всех случаях значение находится
в `detail.value`. Сетевой поиск, задержку запроса и фильтрацию выполняет сервис.
Программное изменение `value` не запускает поиск автоматически. Поддерживаются
обычные FormData, reset и disabled fieldset.

### Info и Progress Bar

```html
<s24-info heading="Мои сотрудники" description="Показаны только ваши подчинённые."></s24-info>
<s24-progress value="2" max="4" label="Выполнение задачи"></s24-progress>
```

`Info` открывает **существующую нативную шторку Info** через `sdk.showInfo({title,description})` в мобильном приложении. Заголовок и описание передаются обычным текстом. В вебе — стандартный диалог; вне приложения Storybook использует браузерный диалог. События: `s24-close`, `s24-error`. В старом мобильном хосте обновите приложение.

`Progress Bar`: `value/max` (по умолчанию 0/100), совместимые названия `state/steps`, необязательные `height` и `color`. Невалидные/выходящие за диапазон значения нормализуются; `label` задаёт доступное имя. Высота штатной полосы: 12 на мобильном, 10 в вебе; изменение заполнения 200 мс с учётом reduced motion.

### TextEditor

```html
<s24-text-editor name="description" label="Описание" placeholder="Добавьте описание…"></s24-text-editor>
```

Свойство `.value` — HTML, а не Markdown. Веб-вариант редактируется в строке с панелью форматирования (списки, заголовки, выделение, ссылки, таблицы, цитаты и код). Мобильное поле вызывает **штатный TextEditor приложения** через `sdk.editRichText({value,label,placeholder})`; результат возвращается после закрытия редактора. Вне мобильного приложения нативный редактор недоступен. `readonly` оставляет только просмотр, `disabled` запрещает изменение, `name` включает HTML в FormData. События `s24-input` и `s24-change` содержат `{value}`, `s24-error` — `{message}`. Входящий HTML очищается по списку допустимых семантических тегов; скрипты, обработчики событий и произвольный CSS не поддерживаются. Максимум нативного моста — 64 КБ HTML. Изображения на вебе добавляются через хост; браузерный Storybook не загружает их в компанию.

### Голос: жест и жизненный цикл

Мобильный рекордер запускается перетаскиванием микрофона вправо; отпускание завершает запись. Фокус клавиатуры + Enter/Space дают доступный способ запуска; повторное нажатие завершает. В вебе используются «Записать» / «Остановить» и встроенный плеер с волной, временем и удалением. Дополнительного окна записи нет. В мобильном плеере также доступна скорость ×1 / ×1.5 / ×2. Записи короче секунды не сохраняются; `max-duration` ограничивает длительность. SDK использует `startVoiceRecording`, `stopVoiceRecording`, `cancelVoiceRecording` с одним `session_id`; закрытие сервиса останавливает микрофон. Разрешение микрофона выдаётся приложению/хосту, не встроенному iframe.

## `s24-sheet` — нативная шторка содержимого (0.3.0)

`sheet.show(definition): Promise<SheetResult>` принимает **структурированное содержимое версии 1**.
На мобильном хосте с `nativeSheet: 1` и SDK `openSheet/closeSheet` приложение рисует
настоящий `CustomBottomSheet` и штатные поля, селекты и кнопки. DOM-диалог в сервисе
не открывается, фокус и прокрутка страницы не меняются. На вебе, в Storybook и старом
мобильном хосте тот же контракт отображается через `s24-dialog`.

```js
const result = await document.querySelector('s24-sheet').show({
  version: 1,
  title: 'Фильтры изделий',
  description: 'Выберите смену.',
  content: [{
    type: 'select', name: 'shift', label: 'Смена',
    placeholder: 'Выберите смену', value: 'all',
    options: [{value: 'all', label: 'Все смены'}, {value: 'night', label: 'Ночная'}]
  }],
  resetValues: {shift: 'all'},
  actions: [
    {id: 'apply', label: 'Применить', kind: 'submit', primary: true},
    {id: 'reset', label: 'Сбросить', kind: 'reset'}
  ]
});
if (!result.cancelled) applyFilters(result.values);
```

| Узел `content` | Содержимое |
| --- | --- |
| `text` | `text`, необязательный `tone: 'default' \| 'secondary'` |
| `divider` | Разделитель |
| `section` | `title`, `description?`, `children: SheetNode[]` |
| `input` | `name`, `label`, `value?`, `placeholder?`, `description?`, `required?`, `disabled?`, `multiline?`, `maxLength?` |
| `select` | `name`, `label`, `value?`, `placeholder?`, `description?`, `required?`, `disabled?`, `options: {value,label,disabled?}[]` |
| `toggle` | `name`, `label`, `description?`, `value?: boolean`, `disabled?` |

Поля используют строковые значения, переключатель — логическое. Имена полей уникальны,
начинаются латинской буквой и содержат до 64 символов `[A-Za-z0-9_.-]`.
Заголовки и описания выводятся обычной типографикой приложения, описания — вторичным серым.

Действий от 1 до 3. `kind: 'submit'` проверяет обязательные поля и возвращает
`{supported:true,cancelled:false,action,values}`. `kind: 'reset'` меняет только черновик:
для каждого поля берётся `resetValues[name]`, иначе начальное значение; заблокированные поля
сохраняют исходное значение. Сброс не закрывает шторку. `kind: 'cancel'`, крестик,
свайп, фон и системный возврат закрывают без применения: `{supported:true,cancelled:true}`.
Закреплённые действия учитывают безопасную область, длинное содержимое прокручивается.

`sheet.close()` отменяет открытие программно. Размонтирование компонента закрывает нативную
шторку. Повторное открытие создаёт новый черновик из переданного определения.
События `s24-submit`, `s24-close` содержат результат; `s24-error` сообщает об ошибке моста.
При ошибке моста не открывается второе окно поверх первого.

Лимиты v1: до 100 узлов, глубина разделов до 4, до 200 вариантов в одном селекте,
до 8000 символов в текстовом поле и до 131072 символов JSON определения. Одна активная
шторка на экземпляр сервиса; одновременный запрос возвращает 409.
Неподдержанные виды узлов отклоняются. HTML, CSS, JS, React-компоненты и произвольные
свойства нативных компонентов не передаются. Для новых типов контента расширяется контракт,
а поддержка проверяется через capabilities. Фотографии, сотрудники, загрузки и произвольная
HTML-разметка в v1 не поддерживаются. Бизнес-правила и сохранение остаются на сервере сервиса.

SDK: `openSheet(definition,{id?})` / `closeSheet(id)`; события моста `app.sheet.open` /
`app.sheet.close`. SDK без нативной поддержки возвращает `{supported:false}`; UI Kit
сам выбирает резервное отображение. Результат нативного запроса коррелируется по `event_id`,
проверяется токен сервиса и идентификатор сессии. Перезагрузка, уход из сервиса и смена
компании отменяют открытый запрос. Шторка не получает доступ к API от имени пользователя.
