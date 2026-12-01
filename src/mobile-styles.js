// Native geometry. Values are copied from Synchra24 components, not a responsive theme.
export const mobileStyles = `
:host{font-size:var(--s24-body-size);line-height:var(--s24-body-line-height);font-family:var(--s24-font)}
:host(:not(s24-circle-button):not([size=icon])) button[part=button]{min-height:0;min-width:100px;border:0;padding:var(--s24-button-padding);font-size:var(--s24-control-size);line-height:var(--s24-control-line-height);font-weight:700}
button:disabled{opacity:.7}:host(s24-circle-button) button:disabled,:host([size=icon]) button:disabled{opacity:.5}
:host(:not(s24-circle-button):not([size=icon])[rounded]) button[part=button]{border-radius:calc(50px*var(--s24-native-icon-scale))}
:host(:not(s24-circle-button):not([size=icon])[variant=secondary]) button[part=button]{background:var(--s24-native-secondary-bg);color:var(--s24-muted);box-shadow:inset 0 0 0 1px var(--s24-native-secondary-border)}
:host([variant=danger]) button[part=button]{background:var(--s24-button-bg);color:var(--s24-error);border:0}
:host(:not(s24-circle-button)[size=small]) button[part=button]{padding:8px 12px!important;}
:host(s24-circle-button) button[part=button],:host([size=icon]) button[part=button]{border:0;box-shadow:0 0 0 1px var(--s24-control-border);min-width:0}
:host([size=icon]){--s24-glyph-size:var(--s24-glyph-large);--s24-icon-scale:var(--s24-native-icon-scale,1)}
::slotted(svg){width:calc(var(--s24-glyph-size,24px)*var(--s24-native-icon-scale));height:calc(var(--s24-glyph-size,24px)*var(--s24-native-icon-scale))}
.field{gap:var(--s24-field-label-gap)}.label{font-size:var(--s24-label-size);line-height:var(--s24-label-line-height);padding-inline:var(--s24-field-label-inset);color:var(--s24-text)}
input:not([type=range]):not([type=checkbox]):not([type=radio]),textarea,.select-trigger{font-family:var(--s24-input-font);font-size:var(--s24-control-size);line-height:normal;border:0;box-shadow:0 0 0 1px var(--s24-control-border)}
input:disabled,textarea:disabled{opacity:.68}
textarea{resize:none;padding:var(--s24-textarea-padding);height:96px;min-height:96px}
:host(s24-input) .field>.hint,:host(s24-textarea) .field>.hint{display:none}
.error{font-size:var(--s24-body-size);line-height:var(--s24-body-line-height);padding-inline:var(--s24-field-label-inset)}
.choice{gap:var(--s24-space-s);min-height:0;font-size:var(--s24-body-size);line-height:var(--s24-body-line-height)}.choice input{background:var(--s24-background);box-shadow:0 0 0 1px var(--s24-control-border)}.choice input:checked{border-color:var(--s24-choice-border)}.choice input[type=checkbox]:checked::after{display:none}.choice-mark{display:none;position:absolute;left:0;top:50%;transform:translateY(-50%);width:20px;height:20px;align-items:center;justify-content:center;pointer-events:none;color:var(--s24-accent-text)}.choice-mark svg{width:14px;height:14px;fill:currentColor}.choice input:checked+.choice-mark{display:flex}.choice input[type=checkbox]:checked{background:var(--s24-accent)}
.choice-copy small{font-size:var(--s24-type-footnote-size);line-height:var(--s24-type-footnote-line-height)}
.switch input{background:var(--s24-switch-bg);box-shadow:none;border:0}.switch input::before{left:4px}.switch input:checked::before{left:28px}.switch input:checked{background:var(--s24-switch-active-bg)}.switch input:disabled{opacity:.4}
.island{border:0;box-shadow:0 0 0 1px var(--s24-island-border)}.island-title{font-family:var(--s24-font);font-size:var(--s24-type-title3-size);line-height:var(--s24-type-title3-line-height);font-weight:700;letter-spacing:0;color:var(--s24-text)}.description{font-family:var(--s24-font);font-size:var(--s24-type-body-size);line-height:var(--s24-type-body-line-height);font-weight:400;color:var(--s24-text);opacity:.7}
.row-title{font-weight:700;line-height:var(--s24-type-title3-line-height)}.row-description{font-size:var(--s24-type-body-size);line-height:var(--s24-type-body-line-height)}.chevron{width:calc(24px*var(--s24-native-icon-scale));height:calc(24px*var(--s24-native-icon-scale))}
.badge{font-size:var(--s24-type-footnote-size);line-height:var(--s24-type-footnote-line-height)}
:host(s24-tabs){padding:12px 1px 6px}
:host(s24-tab){padding:2px;border:0;border-radius:var(--s24-tab-radius);background:var(--s24-well-bg);color:var(--s24-text);font-size:var(--s24-type-body-size);line-height:var(--s24-type-body-line-height);box-shadow:0 0 0 1px var(--s24-control-border)}
:host(s24-tab) .tab-inner{display:flex;align-items:center;justify-content:center;border:2px solid transparent;padding:2px 12px;border-radius:var(--s24-tab-radius)}:host(s24-tab[aria-selected=true]){background:var(--s24-well-bg);color:var(--s24-text)}:host(s24-tab[aria-selected=true]) .tab-inner{border-color:var(--s24-accent)}
.dialog-head h2,.empty-state strong{font-family:var(--s24-font);font-size:var(--s24-type-title3-size);line-height:var(--s24-type-title3-line-height);font-weight:700;letter-spacing:0}.dialog-head h2{margin:0}.dialog-close svg,.editor-done svg{display:block;width:calc(24px*var(--s24-native-icon-scale));height:calc(24px*var(--s24-native-icon-scale));fill:currentColor}.editor-area h2{font-family:var(--s24-font);font-size:var(--s24-type-title1-size);line-height:var(--s24-type-title1-line-height);font-weight:700}
.date-time-trigger{position:relative;padding:0 48px 0 12px;justify-content:flex-start;color:var(--s24-muted)}.date-time-trigger[data-kind=time]{padding:0 48px 0 20px;justify-content:flex-start}.date-time-trigger .picker-symbol{position:absolute;right:0;top:0;width:42px;height:42px;display:flex;align-items:center;justify-content:center;border-radius:var(--s24-field-radius);background:var(--s24-background);box-shadow:0 0 0 1px var(--s24-control-border)}.picker-symbol svg{width:26px;height:26px}
`;

export const mobileExtras = `
:host(s24-select[variant=dropdown]) .select-trigger{height:44px;min-height:44px;padding:8px 12px;border:1px solid var(--s24-border);border-radius:calc(14px*var(--s24-native-icon-scale));box-shadow:none;background:var(--s24-field-bg);gap:8px}
:host(s24-select[variant=dropdown]) .selected{flex:1;line-height:var(--s24-type-body-line-height)}
:host(s24-select[variant=dropdown]) .select-symbol{display:none}
:host(s24-select[variant=dropdown]) .select-dropdown-symbol{display:block;position:static;flex-shrink:0;width:20px;height:20px;fill:var(--s24-muted)}
:host(s24-select[variant=dropdown]) ::slotted([slot=leading]){flex-shrink:0;width:20px;height:15px}

.field{position:relative}.field-count{position:absolute;right:20px;top:46px;font-size:var(--s24-type-caption-size);line-height:var(--s24-type-caption-line-height);color:var(--s24-text);opacity:.7}:host(s24-textarea) .field-count{right:12px;top:auto;bottom:8px;padding:2px 6px;background:var(--s24-well-bg);border-radius:4px}
.choice input{border-color:var(--s24-choice-border)}.choice input[type=checkbox]:checked{border-color:var(--s24-choice-border)}.choice input[type=radio]:checked{background:var(--s24-background);box-shadow:0 0 0 1px var(--s24-control-border);border-color:var(--s24-choice-border)}.choice input[type=radio]:checked::after{content:'';position:absolute;inset:2px;border-radius:50%;background:var(--s24-accent)}

.field-clear:not([hidden]),.field-reveal:not([hidden]){position:absolute;display:flex;align-items:center;justify-content:center;right:12px;top:50%;transform:translateY(-50%);padding:0;min-height:0;min-width:0;width:26px;height:26px;background:transparent;border:0;color:var(--s24-muted);border-radius:0}.field-clear svg{width:26px;height:26px;fill:currentColor}.field-reveal,.field-reveal svg{width:22px;height:22px;fill:currentColor}

:host([grey]) input:not([type=range]),:host([grey]) textarea{background:var(--s24-native-field-grey)}input::placeholder,textarea::placeholder{color:var(--s24-native-placeholder);opacity:1}
.select-desktop{display:none}.select-symbol{display:block;position:absolute;right:0;top:0;width:42px;height:42px;box-sizing:border-box;padding:8px;fill:var(--s24-native-warning);border-radius:var(--s24-field-radius);background:var(--s24-background);box-shadow:0 0 0 1px var(--s24-control-border)}.select-trigger{position:relative;padding:0 48px 0 12px}
:host(s24-badge) .badge{font-size:var(--s24-type-caption-size);line-height:var(--s24-type-caption-line-height);background:color-mix(in srgb,currentColor 7.84%,transparent)}:host(s24-badge[tone=warning]) .badge{color:var(--s24-native-warning)}:host(s24-badge[tone=info]) .badge{color:var(--s24-native-info)}
.slider{gap:0}.slider-heading{margin-bottom:var(--s24-space-xs)}.slider-heading .label{font-size:var(--s24-type-body-size);line-height:var(--s24-type-body-line-height);color:var(--s24-text)}.slider-controls{height:40px;margin-inline:0}.slider input[type=range]{height:40px;inset:0;width:100%}.slider-track{inset:18px 0}.slider-scale{font-size:var(--s24-type-caption-size);line-height:var(--s24-type-caption-line-height);opacity:.7}
.empty-state{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;color:var(--s24-text)}.empty-state strong{font-family:var(--s24-font);font-size:var(--s24-type-title3-size);line-height:var(--s24-type-title3-line-height);font-weight:400;margin:var(--s24-space-s) 0 0}.empty-state p{font-size:var(--s24-type-body-size);line-height:var(--s24-type-body-line-height);opacity:.7;margin:var(--s24-space-s) 0 0}.empty-state p:empty{display:none}.empty-state>slot:last-child::slotted(*){margin-top:var(--s24-space-s)}.empty-box{display:block;width:var(--s24-empty-size,100px);height:var(--s24-empty-size,100px);margin-left:-6px}.empty-box svg{display:block;width:100%;height:100%;fill:var(--s24-muted)}
`;
