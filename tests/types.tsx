import {connect,defineComponents,type SDK} from '@synchra24/app-ui';
import type {} from '@synchra24/app-ui/react';
defineComponents();
const sdk:SDK={getRuntime:()=> 'mobile',getCapabilities:()=>({inputEditor:1,nativePickers:1}),selectDate:async()=>({date:'2026-12-01'}),selectTime:async()=>({time:'09:30'})};
connect(document.createElement('div'),{sdk});
export const Example=()=> <s24-screen padding="standard"><s24-well><s24-space top="md"><s24-circle-button label="Добавить"/><s24-date-picker min="2026-12-01" max="2026-12-31"/><s24-time-picker minute-step={15}/><s24-slider min={0} max={100} valueAsNumber={40}/><s24-input name="title" grey required/><s24-button rounded>Готово</s24-button><s24-typography variant="title3" bold>Заголовок</s24-typography><s24-icon name="calendar_month" size={26}/><s24-checkbox checked/><s24-radio name="mode" value="a"/><s24-switch disabled/><s24-tabs value="first"><s24-tab value="first">Первая</s24-tab></s24-tabs></s24-space></s24-well></s24-screen>;
