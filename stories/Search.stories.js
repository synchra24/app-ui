import {html} from 'lit';
export default {title:'Формы/Поиск',component:'s24-search',tags:['autodocs'],parameters:{docs:{description:{component:'Мобильное поле повторяет SearchFlex: серый фон, иконка справа, ввод сразу в строке. В вебе повторяет SearchField: иконка слева и стандартная прямоугольная форма. Введённый текст можно очистить; Enter отправляет s24-submit. Фильтрацию выполняет сервис по s24-input.'}}}};
export const Default={name:'Поиск',render:()=>html`<s24-search placeholder="Поиск по сотрудникам…" aria-label="Поиск по сотрудникам"></s24-search>`};
export const Filled={name:'Введённый запрос и очистка',render:()=>html`<s24-search value="Иванов" placeholder="Поиск…" aria-label="Поиск"></s24-search>`};
export const Small={name:'Компактный мобильный поиск',render:()=>html`<s24-search small placeholder="Поиск…"></s24-search>`};
export const Disabled={name:'Недоступный поиск',render:()=>html`<s24-search disabled value="Иванов" aria-label="Поиск"></s24-search>`};
