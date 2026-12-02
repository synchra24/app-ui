import { html } from 'lit';
const filters = {
  version: 1,
  title: 'Фильтры изделий',
  description: 'Выберите смену и состояние заполнения.',
  content: [
    { type: 'select', name: 'shift', label: 'Смена', placeholder: 'Выберите смену', value: 'all', options: [{ value: 'all', label: 'Все смены' }, { value: 'day', label: 'Дневная' }, { value: 'night', label: 'Ночная' }] },
    { type: 'select', name: 'status', label: 'Заполнение', value: 'all', options: [{ value: 'all', label: 'Все' }, { value: 'pending', label: 'Не заполнено' }, { value: 'done', label: 'Заполнено' }] },
  ],
  resetValues: { shift: 'all', status: 'all' },
  actions: [{ id: 'apply', label: 'Применить', kind: 'submit', primary: true }, { id: 'reset', label: 'Сбросить', kind: 'reset' }],
};
export default {
  title: 'Обратная связь/Нативная шторка',
  component: 's24-sheet',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Общий контракт структурированного содержимого. В мобильном хосте с nativeSheet:1 содержимое рисуют штатные React Native компоненты внутри CustomBottomSheet. В Storybook, вебе и старом приложении открывается диалог UI Kit. Переключение Storybook на mobile меняет оформление, но не создаёт нативный хост. HTML, CSS и React-элементы не передаются через мост. Закрытие отменяет черновик; Применить возвращает values; Сбросить меняет только черновик.' }, source: { code: 'const result = await sheet.show({version:1,title:"Фильтры",content:[{type:"toggle",name:"ready",label:"Только готовые",value:false}],actions:[{id:"apply",label:"Применить",kind:"submit",primary:true}]});\nif (!result.cancelled) apply(result.values);' } } },
};
const render = definition => html`<s24-stack><s24-button @click=${async event => {
  const root = event.currentTarget.parentElement;
  const result = await root.querySelector('s24-sheet').show(definition);
  root.querySelector('[data-result]').textContent = result.cancelled ? 'Закрыто без применения' : JSON.stringify(result.values);
}}>Открыть шторку</s24-button><s24-sheet></s24-sheet><s24-text muted data-result>Изменения ещё не применены</s24-text></s24-stack>`;
export const Filters = { name: 'Фильтры · применение и сброс', render: () => render(filters) };
export const ComposedContent = { name: 'Разделы, текст и поля', render: () => render({
  version:1, title:'Подготовка смены', description:'Проверьте параметры перед сохранением.',
  content:[{type:'text',text:'Параметры применятся после подтверждения.',tone:'secondary'},
    {type:'section',title:'Оборудование',description:'Подготовка рабочего места',children:[{type:'input',name:'machine',label:'Машина',placeholder:'Например, ТФК № 4',required:true,maxLength:100},{type:'toggle',name:'ready',label:'Оборудование подготовлено',description:'Отметьте после проверки.',value:false}]},
    {type:'divider'}, {type:'section',title:'Комментарий',children:[{type:'input',name:'comment',label:'Пояснение',description:'Необязательно',placeholder:'Что нужно учесть?',multiline:true,maxLength:1000}]}],
  actions:[{id:'save',label:'Сохранить',kind:'submit',primary:true},{id:'cancel',label:'Отмена',kind:'cancel'}],
}) };
export const LongContent = { name: 'Длинное содержимое и закреплённые действия', render: () => render({...filters,content:Array.from({length:12},(_,i)=>({type:'input',name:'field'+i,label:'Параметр '+(i+1),placeholder:'Введите значение',description:'Пояснение к параметру'}))}) };
export const DisabledFields = { name: 'Недоступные поля', render: () => render({...filters,content:[{type:'input',name:'source',label:'Источник',value:'1С ERP',disabled:true},{type:'toggle',name:'locked',label:'Закрытая смена',value:true,disabled:true}],resetValues:undefined}) };
