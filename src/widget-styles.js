export const widgetStyles = `
:host(:not([data-mobile=true])) .employee-chips>[data-add]{display:none}

.employee-head{display:flex;align-items:center;gap:16px;justify-content:space-between;margin-bottom:14px}.employee-head .widget-label{font-weight:400;font-size:var(--s24-label-size);color:var(--s24-muted);margin-bottom:4px}.employee-summary{font-size:var(--s24-body-size)}.employee-empty{color:var(--s24-muted);font-size:var(--s24-control-size);margin:0}.employee-copy{display:grid;gap:2px;min-width:0}.employee-copy strong{font-size:var(--s24-control-size);line-height:1.25}.employee-copy small{font-size:var(--s24-caption-size);line-height:1.25;color:var(--s24-muted)}

:host{display:block;min-width:0}button{font:inherit;cursor:pointer}button:disabled{cursor:default;opacity:.5}button:focus-visible{outline:2px solid var(--s24-accent);outline-offset:3px}svg{width:24px;height:24px;fill:currentColor}img{object-fit:cover} [hidden]{display:none!important}
.widget-label{font-size:var(--s24-body-size);line-height:var(--s24-body-line-height);font-weight:600;margin-bottom:8px}.widget-description{font-size:var(--s24-label-size);line-height:var(--s24-body-line-height);color:var(--s24-muted);margin:4px 0 0}.widget-error{font-size:var(--s24-body-size);color:var(--s24-error);margin:8px 0 0}
.employee-chips{display:flex;flex-wrap:wrap;align-items:center;gap:12px}.employee-chip{display:flex;align-items:center;gap:10px;border:1px solid var(--s24-border);border-radius:var(--s24-field-radius);padding:6px 14px 6px 6px;min-height:54px;background:var(--s24-field-bg);max-width:100%;min-width:0;font-size:var(--s24-body-size);color:var(--s24-text)}.employee-chip>span:nth-child(2){overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.employee-avatar{flex-shrink:0;width:36px;height:36px;border-radius:var(--s24-item-radius);display:flex;align-items:center;justify-content:center;background:var(--s24-field-bg);border:1px solid var(--s24-border);font-size:12px;overflow:hidden}.employee-avatar img{width:100%;height:100%}.chip-remove{display:flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;background:transparent;border:0;color:var(--s24-muted);border-radius:var(--s24-item-radius)}.chip-remove svg{width:18px;height:18px}.employee-options{display:grid;gap:14px;max-height:50vh;overflow:auto;padding:16px 0}.employee-search{min-width:min(480px,65vw)}
.attachments{background:var(--s24-surface);border:1px solid var(--s24-border);border-radius:var(--s24-island-radius);padding:16px}.attachments-head{display:flex;gap:16px;align-items:center;justify-content:space-between}.attachments-head .widget-label{margin:0}.attachments-list{display:grid;gap:10px}.attachments-list:not(:empty){margin-top:14px}.attachment-item{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:12px;background:var(--s24-field-bg);border:1px solid var(--s24-border);border-radius:var(--s24-field-radius);padding:12px}.attachment-preview{display:flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:var(--s24-item-radius);color:var(--s24-accent)}.attachment-meta{min-width:0}.attachment-meta strong,.attachment-meta small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.attachment-meta strong{font-size:var(--s24-body-size);font-weight:600}.attachment-meta small{font-size:var(--s24-caption-size);color:var(--s24-muted);margin-top:3px}.attachment-empty{padding:16px;border:1px dashed var(--s24-border);border-radius:var(--s24-field-radius);color:var(--s24-muted);text-align:center;margin-top:14px}.photo-add{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:8px;width:100%;padding:16px;border:1px dashed var(--s24-border);background:transparent;border-radius:var(--s24-field-radius);color:var(--s24-muted)}.photo-symbol{display:flex;align-items:center;justify-content:center;width:52px;height:52px;border:1px dashed currentColor;border-radius:12px}.photo-symbol svg{width:30px;height:30px}.attachments[data-kind=photo]:not([data-empty=true]) .attachments-list{grid-template-columns:repeat(auto-fill,minmax(100px,1fr));margin:0 0 12px}.attachments[data-kind=photo] .attachment-item{position:relative;display:block;padding:0;overflow:hidden;aspect-ratio:1}.attachments[data-kind=photo] .attachment-preview{width:100%;height:100%;border-radius:0}.attachments[data-kind=photo] .attachment-meta{display:none}.attachments[data-kind=photo] .attachment-item s24-circle-button{position:absolute;top:4px;right:4px;background:var(--s24-surface);border-radius:var(--s24-item-radius)}
.voice-heading{font-weight:600;margin-bottom:12px}.voice-rail{display:flex;align-items:center;gap:14px;padding:8px;background:var(--s24-field-bg);border:1px solid var(--s24-border);border-radius:var(--s24-island-radius);min-height:60px}.voice-hint{flex:1;color:var(--s24-muted);font-size:var(--s24-body-size);text-align:center}.voice-start,.voice-stop{width:44px;height:44px;padding:0;border-radius:var(--s24-item-radius);border:1px solid var(--s24-control-border);background:var(--s24-button-bg);color:var(--s24-accent);display:flex;align-items:center;justify-content:center;flex-shrink:0}.voice-stop{color:var(--s24-error)}.voice-result{display:flex;align-items:center;gap:12px;border:1px solid var(--s24-border);padding:8px;border-radius:var(--s24-island-radius)}audio{min-width:0;width:100%;height:42px}
:host([data-mobile=true]) .widget-label{font-weight:400;color:var(--s24-text);opacity:.7;margin-bottom:calc(12px * var(--s24-native-icon-scale));font-size:var(--s24-type-caption-size)}
:host([data-mobile=true]) .employee-avatar{width:calc(36px * var(--s24-native-icon-scale));height:calc(36px * var(--s24-native-icon-scale));border-radius:50%}
:host([data-mobile=true]) .attachments{padding:0;background:transparent;border:0}
:host([data-mobile=true]) .attachments-head{padding:0;margin-bottom:calc(12px * var(--s24-native-icon-scale))}
:host([data-mobile=true]) .attachments-head .widget-label{margin:0;font-size:var(--s24-type-body-size)}
:host([data-mobile=true]) .attachment-empty{display:none}
:host([data-mobile=true]) .attachments[data-kind=photo]{background:var(--s24-island-bg);box-shadow:0 0 0 1px var(--s24-island-border);border-radius:calc(20px * var(--s24-native-icon-scale));padding:calc(6px * var(--s24-native-icon-scale));display:flex;flex-wrap:wrap;align-items:center}
:host([data-mobile=true]) .attachments[data-kind=photo][data-empty=true]{flex-direction:column;padding-block:calc(12px * var(--s24-native-icon-scale))}
:host([data-mobile=true]) .photo-add{border:0;padding:calc(6px * var(--s24-native-icon-scale));gap:calc(6px * var(--s24-native-icon-scale));font-size:var(--s24-type-body-size);width:auto}
:host([data-mobile=true]) .photo-symbol{width:calc(52px * var(--s24-native-icon-scale));height:calc(52px * var(--s24-native-icon-scale));border-radius:calc(12px * var(--s24-native-icon-scale));box-shadow:0 0 0 2px var(--s24-island-bg),0 0 0 3px var(--s24-island-border)}
:host([data-mobile=true]) .photo-symbol svg{width:calc(30px * var(--s24-native-icon-scale));height:calc(30px * var(--s24-native-icon-scale))}
:host([data-mobile=true]) .attachments[data-kind=photo]:not([data-empty=true]) .photo-add>span:last-child{display:none}
:host([data-mobile=true]) .attachments[data-kind=photo]:not([data-empty=true]) .attachments-list{display:flex;flex-wrap:wrap;margin:0;gap:0;order:1}
:host([data-mobile=true]) .attachments[data-kind=photo] .attachment-item{width:calc(54px * var(--s24-native-icon-scale));height:calc(54px * var(--s24-native-icon-scale));border-radius:calc(12px * var(--s24-native-icon-scale));margin:calc(6px * var(--s24-native-icon-scale))}
:host([data-mobile=true]) .attachments[data-kind=photo] .attachment-item s24-circle-button{top:0;right:0;--s24-circle-small-size:24px}
:host([data-mobile=true]) .voice-rail{border-radius:100px;background:var(--s24-island-bg);box-shadow:0 0 0 1px var(--s24-island-border);border:0;padding:calc(6px * var(--s24-native-icon-scale));min-height:calc(58px * var(--s24-native-icon-scale));gap:0}
:host([data-mobile=true]) .voice-start,:host([data-mobile=true]) .voice-stop{width:calc(48px * var(--s24-native-icon-scale));height:calc(48px * var(--s24-native-icon-scale));border-radius:50%;background:var(--s24-background);color:var(--s24-native-warning)}
:host([data-mobile=true]) .voice-start svg{width:calc(30px * var(--s24-native-icon-scale));height:calc(30px * var(--s24-native-icon-scale))}
:host([data-mobile=true]) .voice-hint{font-size:var(--s24-type-body-size)}
:host([data-mobile=true]) .employee-head{margin-bottom:12px}
:host([data-mobile=true]) .employee-summary,:host([data-mobile=true]) .employee-web-add{display:none}
:host([data-mobile=true]) .employee-head .widget-label{margin:0}
:host([data-mobile=true]) .employee-chips{gap:0;flex-wrap:nowrap}
:host([data-mobile=true]) .employee-chip{border:0;padding:0;min-height:0;background:transparent;gap:6px;cursor:pointer}
:host([data-mobile=true]) .employee-copy strong{font-size:var(--s24-type-body-size);line-height:var(--s24-type-body-line-height);font-weight:400}
:host([data-mobile=true]) .employee-copy small{display:none}
:host([data-mobile=true]) .employee-chip+.employee-chip{margin-left:calc(-15px * var(--s24-native-icon-scale))}
:host([data-mobile=true]) .employee-chips>[data-add]{margin-left:calc(12px * var(--s24-native-icon-scale))}
:host([data-mobile=true]) .employee-chips>[data-add]:first-child{margin-left:0}
:host([data-mobile=true]) .employee-overflow{margin-inline:8px 0;padding:1px 4px;border:1px solid var(--s24-muted);border-radius:4px;font-size:var(--s24-type-caption-size)}
`;

// Web attachment and voice layout follows shared/ui/FileAttachmentPicker and VoiceRecorder.
export const recorderStyles = `
:host(:not([data-mobile=true])) .attachments-head .widget-label{font-size:20px;line-height:26px}
.attachment-web-add::part(button){min-height:42px;height:42px;padding:0 16px;border-radius:16px;background:color-mix(in srgb,var(--s24-accent) 14%,transparent);border-color:color-mix(in srgb,var(--s24-accent) 38%,transparent);color:var(--s24-accent);font-weight:700}
:host(:not([data-mobile=true])) .voice-play{width:42px;height:42px;border-radius:12px}
:host(:not([data-mobile=true])) .voice-web-record{background:color-mix(in srgb,var(--s24-accent) 14%,transparent);border-color:color-mix(in srgb,var(--s24-accent) 38%,transparent);color:var(--s24-accent)}
.voice-delete{width:42px;height:42px;min-height:0;padding:0;border-radius:12px;background:var(--s24-button-bg);border:1px solid var(--s24-border);color:var(--s24-muted)}
:host([data-mobile=true]) .voice-delete{width:32px;height:32px;min-height:0;border:0;background:transparent}

.attachment-help{display:none}.attachment-preview:not(img){display:flex;flex-direction:column;gap:4px;background:color-mix(in srgb,var(--s24-accent) 12%,transparent)}.attachment-format{font-size:11px;text-transform:uppercase}
:host([data-mobile=true]) .attachments[data-kind=file] .widget-description{display:none}
:host([data-mobile=true]) .attachments[data-kind=file] .attachment-help{display:block;font-size:var(--s24-type-callout-size);color:var(--s24-muted);margin:0}
:host([data-mobile=true]) .attachments[data-kind=file] .attachments-list:not(:empty){display:block;border-radius:16px;overflow:hidden;box-shadow:0 0 0 1px var(--s24-island-border);margin:0 0 12px}
:host([data-mobile=true]) .attachments[data-kind=file] .attachments-list[data-single=true]{border-radius:50px}
:host([data-mobile=true]) .attachments[data-kind=file] .attachment-item{padding:10px 12px;border:0;border-radius:0;background:var(--s24-island-bg);gap:8px}
:host([data-mobile=true]) .attachments[data-kind=file] .attachment-item+.attachment-item{border-top:1px solid var(--s24-border)}
:host([data-mobile=true]) .attachments[data-kind=file] .attachment-preview{width:38px;height:38px;border-radius:50%;color:white}
:host([data-mobile=true]) .attachment-format{text-transform:none;font-size:var(--s24-type-caption-size)}
:host([data-mobile=true]) .attachments[data-kind=file] .attachment-meta strong{font-weight:400;font-size:var(--s24-type-callout-size)}
:host([data-mobile=true]) .attachments[data-kind=file] .attachment-meta small{display:none}
.attachment-remove{padding:0;min-height:32px;width:32px;border:0;background:transparent;color:var(--s24-error)}

:host(:not([data-mobile=true])) .attachments{position:relative}
:host(:not([data-mobile=true])) .attachments-head{padding-right:132px;min-height:42px}
:host(:not([data-mobile=true])) .attachments-head .file-add,:host(:not([data-mobile=true])) .photo-add{display:none}
.attachment-web-add{position:absolute;right:16px;top:16px}
:host([data-mobile=true]) .attachment-web-add{display:none}
:host(:not([data-mobile=true])) .attachments[data-kind=photo]:not([data-empty=true]) .attachments-list{grid-template-columns:1fr;margin:14px 0 0}
:host(:not([data-mobile=true])) .attachments[data-kind=photo] .attachment-item{display:grid;grid-template-columns:auto minmax(0,1fr) auto;aspect-ratio:auto;padding:12px;overflow:visible}
:host(:not([data-mobile=true])) .attachments[data-kind=photo] .attachment-preview{width:48px;height:48px;border-radius:var(--s24-item-radius)}
:host(:not([data-mobile=true])) .attachments[data-kind=photo] .attachment-meta{display:block}
:host(:not([data-mobile=true])) .attachments[data-kind=photo] .attachment-item s24-circle-button{position:static;background:transparent}
.voice-widget{padding:16px;background:var(--s24-surface);border:1px solid var(--s24-border);border-radius:24px}
.voice-head{display:flex;align-items:center;justify-content:space-between;gap:16px}.voice-heading{display:block;font-size:20px;line-height:26px;margin:0}.voice-description{display:block;font-size:14px;color:var(--s24-muted);margin-top:4px}
.voice-web-record{display:flex;gap:8px;min-height:42px;padding:0 16px;border:1px solid var(--s24-button-border);border-radius:16px;background:var(--s24-button-bg);font-size:14px;color:var(--s24-text);font-weight:700}.voice-web-record[data-recording=true]{background:var(--s24-danger-bg);border-color:var(--s24-danger-border);color:var(--s24-error)}
.voice-result{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:14px;padding:14px;margin-top:14px;border:1px solid var(--s24-border);border-radius:24px;background:var(--s24-field-bg)}
.voice-play{width:52px;height:52px;min-height:0;padding:0;border-radius:16px;background:color-mix(in srgb,var(--s24-accent) 12%,transparent);border:1px solid color-mix(in srgb,var(--s24-accent) 22%,transparent);color:var(--s24-accent)}.voice-main{min-width:0}.voice-bars{height:38px;display:flex;align-items:center;gap:5px;overflow:hidden}.voice-bars i{flex:1;min-width:3px;max-width:9px;border-radius:999px;background:color-mix(in srgb,var(--s24-accent) 42%,transparent)}.voice-bars i[data-played=true]{background:var(--s24-accent)}.voice-time{display:block;margin-top:7px;color:var(--s24-muted);font-size:14px}.voice-speed{display:none}.voice-widget audio{display:none}
:host([data-mobile=true]) .voice-widget{padding:0;border:0;background:transparent;border-radius:100px}
:host([data-mobile=true]) .voice-description,:host([data-mobile=true]) .voice-web-record{display:none}
:host([data-mobile=true]) .voice-head{margin-bottom:12px}
:host([data-mobile=true]) .voice-rail{display:block;padding:5px;min-height:0;border-radius:100px;background:var(--s24-island-bg)}
.voice-track{position:relative;height:calc(50px * var(--s24-native-icon-scale));border-radius:100px;background:var(--s24-background);overflow:hidden}
.voice-start{position:absolute;left:0;top:0;width:50px;height:50px;min-height:0;padding:0;touch-action:none;user-select:none;z-index:2;border-radius:50%;background:var(--s24-button-bg);color:var(--s24-native-warning);box-shadow:0 0 0 1px var(--s24-island-border)}
:host([data-mobile=true]) .voice-start{width:calc(50px * var(--s24-native-icon-scale));height:calc(50px * var(--s24-native-icon-scale));background:var(--s24-surface)}
.voice-hint{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:var(--s24-type-body-size);padding-left:42px;pointer-events:none}
.voice-live{position:absolute;left:16px;top:14px;color:var(--s24-error);font-size:var(--s24-type-body-size)}
:host([data-mobile=true]) .voice-result{display:flex;align-items:center;gap:0;margin:0;padding:6px;background:var(--s24-island-bg);border-radius:100px;box-shadow:0 0 0 1px var(--s24-island-border)}
:host([data-mobile=true]) .voice-play{width:38px;height:38px;min-height:0;border:0;background:transparent;color:var(--s24-muted);border-radius:50%}
:host([data-mobile=true]) .voice-speed{display:block;width:44px;min-width:44px;min-height:0;margin-left:6px;border:1px solid var(--s24-muted);border-radius:4px;padding:2px 0;background:transparent;color:var(--s24-muted);font-size:var(--s24-type-body-size)}
:host([data-mobile=true]) .voice-main{flex:1;margin-inline:12px;display:flex;align-items:center;gap:12px}.voice-main .voice-bars{flex:1}
:host([data-mobile=true]) .voice-bars{height:40px;gap:2px}:host([data-mobile=true]) .voice-bars i{height:max(4px,calc(15px * var(--bar,.3)))!important;max-width:3px;min-width:2px;background:var(--s24-muted)}:host([data-mobile=true]) .voice-bars i[data-played=true]{background:var(--s24-accent)}
:host([data-mobile=true]) .voice-time{min-width:56px;margin:0;font-size:var(--s24-type-callout-size)}
:host(:not([data-mobile=true])) .voice-play{width:42px;height:42px;border-radius:12px}
:host(:not([data-mobile=true])) .voice-web-record[data-recording=true]{min-height:36px;border-radius:12px;background:var(--s24-danger-bg);border-color:var(--s24-danger-border);color:var(--s24-error)}
`;
