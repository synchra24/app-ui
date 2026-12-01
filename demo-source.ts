// The exact same source is rendered by both platform runtimes.
export const UI_KIT_DEMO = {
  html: `<s24-stack>
  <s24-stack direction="row"><s24-text variant="page">Подготовка производства</s24-text><s24-badge tone="success">Смена готовится</s24-badge></s24-stack>
  <s24-text muted>Проверьте готовность оборудования и сохраните результаты смены.</s24-text>
  <s24-tabs value="ready" aria-label="Разделы"><s24-tab value="ready" panel="ready">Готовность</s24-tab><s24-tab value="archive" panel="archive">Архив</s24-tab></s24-tabs>
  <div id="ready"><s24-stack columns="2">
    <s24-island heading="Данные смены" description="Параметры для проверки готовности">
      <form id="shift-form"><s24-stack>
        <s24-input grey name="shift" label="Название смены" value="Дневная смена" required></s24-input>
        <s24-select name="equipment" label="Оборудование" placeholder="Выберите комплекс" required></s24-select>
        <s24-textarea grey name="comment" label="Комментарий" placeholder="Что необходимо подготовить?" description="Комментарий увидит диспетчер"></s24-textarea>
        <s24-switch name="notify" checked>Уведомить диспетчера</s24-switch>
        <s24-checkbox name="confirmed" required>Данные проверены</s24-checkbox>
        <s24-stack direction="row"><s24-button rounded variant="primary" block type="submit">Сохранить</s24-button><s24-button rounded type="reset">Сбросить</s24-button></s24-stack>
        <s24-text id="result" variant="caption" muted role="status">Изменения ещё не сохранены</s24-text>
      </s24-stack></form>
    </s24-island>
    <s24-island heading="Факторы подготовки" description="Выберите строку для просмотра подробностей">
      <s24-badge slot="actions" tone="warning">2 из 3</s24-badge>
      <s24-row heading="Проверка клапанов" description="Старший механик · выполнено" interactive><s24-badge slot="trailing" tone="success">Готово</s24-badge></s24-row>
      <s24-row heading="Подготовка пресс-формы" description="ТФК № 4 · требуется проверка" interactive selected><s24-badge slot="trailing" tone="warning">В работе</s24-badge></s24-row>
      <s24-row heading="Материал на смену" description="Кладовщик · выполнено" last><s24-badge slot="trailing" tone="success">Готово</s24-badge></s24-row>
      <s24-button rounded slot="footer" id="details">Открыть подробности</s24-button>
    </s24-island>
  </s24-stack></div>
  <div id="archive" hidden><s24-island><s24-empty heading="Сохранённых форм пока нет" description="После сохранения здесь появятся результаты смен."></s24-empty></s24-island></div>
  <s24-island heading="Состояния компонентов"><s24-stack columns="2"><s24-input grey label="Поле с ошибкой" error="Укажите номер изделия" placeholder="Например, К16"></s24-input><s24-input grey label="Недоступное поле" value="Заполняет планировщик" disabled></s24-input></s24-stack><s24-divider></s24-divider><s24-stack direction="row"><s24-button rounded variant="primary">Основная</s24-button><s24-button>Вторичная</s24-button><s24-button rounded variant="danger">Удалить</s24-button><s24-button rounded disabled>Недоступна</s24-button><s24-button rounded size="icon" label="Добавить"><s24-icon name="add"></s24-icon></s24-button></s24-stack></s24-island>
  <s24-island heading="Планирование и готовность"><s24-stack columns="2"><s24-date-picker label="Дата запуска" value="2026-12-01" locale="ru-RU"></s24-date-picker><s24-time-picker label="Время запуска" value="09:30"></s24-time-picker></s24-stack><s24-space top="md"><s24-slider label="Готовность" value="40" min="0" max="100" step="5" suffix=" %"></s24-slider></s24-space></s24-island>
  <s24-dialog heading="Подготовка пресс-формы" description="Состояние фактора перед началом смены"><s24-stack><s24-radio name="factor" value="ready" checked>Готово к производству</s24-radio><s24-radio name="factor" value="pending">Требуется подготовка</s24-radio><s24-textarea grey label="Пояснение" placeholder="Уточните состояние"></s24-textarea></s24-stack><s24-button rounded slot="footer" id="close-details">Закрыть</s24-button><s24-button rounded slot="footer" variant="primary" id="confirm-details">Подтвердить</s24-button></s24-dialog>
</s24-stack>`,
  css: `body { margin:0; padding:var(--s24-gutter,20px); background:var(--background); color:var(--text); } form { margin:0; } s24-stack[direction=row] s24-text[variant=page] { flex:1; }`,
  js: `import { version } from '@synchra24/app-ui';
document.querySelector('s24-select').options = [
 {value:'1',label:'ТФК № 1',description:'Линия термоформования'},
 {value:'4',label:'ТФК № 4',description:'Участок упаковки'},
 {value:'11',label:'ТФК № 11',description:'На обслуживании',disabled:true},
];
document.getElementById('shift-form').addEventListener('submit', event => {
 event.preventDefault();
 document.getElementById('result').textContent = 'Форма сохранена в демонстрации · UI Kit ' + version;
});
const dialog = document.querySelector('s24-dialog');
document.getElementById('details').addEventListener('click',()=>dialog.showModal());
document.getElementById('close-details').addEventListener('click',()=>dialog.close());
document.getElementById('confirm-details').addEventListener('click',()=>dialog.close('confirmed'));`,
};
