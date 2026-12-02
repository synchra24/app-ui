// SearchFlex/styles.ts (mobile), SearchField + design-system/button-system (web).
export const searchStyles = `
:host(s24-search){display:block;width:100%;min-width:0}
:host(s24-search) .search-field{position:relative;display:flex;align-items:center;gap:12px;border:1px solid var(--s24-control-border);border-radius:var(--s24-field-radius);background:var(--s24-search-bg);padding:0 14px;height:var(--s24-control-height);min-height:var(--s24-control-height);box-sizing:border-box}
:host(s24-search) .search-field:focus-within{border-color:var(--s24-search-focus-border)}
:host(s24-search) .search-field input[type=search]{flex:1;min-width:0;width:100%;height:100%;min-height:0;padding:0;margin:0;border:0;border-radius:0;outline:none;box-shadow:none;background:transparent;font-family:var(--s24-input-font);font-size:var(--s24-control-size);line-height:normal;font-weight:400;color:var(--s24-text);appearance:none}
:host(s24-search) input[type=search]::-webkit-search-cancel-button{display:none}
:host(s24-search) .search-leading{flex-shrink:0;color:var(--s24-muted)}
:host(s24-search) .search-action{display:flex;align-items:center;justify-content:center;flex-shrink:0;min-width:0;min-height:0;width:26px;height:26px;border:0;border-radius:var(--s24-item-radius);padding:0;background:transparent;color:var(--s24-muted);box-shadow:none}
:host(s24-search) .search-action[data-empty=true]{display:none}
:host(s24-search) input::placeholder{color:var(--s24-muted);opacity:1}
:host(s24-search[data-segment-mobile]) .search-field{height:var(--s24-control-height);min-height:var(--s24-control-height);border:0;border-radius:calc(50px * var(--s24-native-icon-scale));padding:0 calc(12px * var(--s24-native-icon-scale));background:var(--s24-native-field-grey);box-shadow:inset 0 0 0 1px var(--s24-control-border)}
:host(s24-search[data-segment-mobile][small]) .search-field{height:calc(36px * var(--s24-native-icon-scale));min-height:calc(36px * var(--s24-native-icon-scale))}
:host(s24-search[data-segment-mobile]) .search-field input[type=search]{padding-right:calc(34px * var(--s24-native-icon-scale));font-size:var(--s24-control-size)}
:host(s24-search[data-segment-mobile]) .search-leading{display:none}
:host(s24-search[data-segment-mobile]) .search-action{display:flex;position:absolute;right:calc(7px * var(--s24-native-icon-scale));top:50%;transform:translateY(-50%);border-radius:0;width:calc(26px * var(--s24-native-icon-scale));height:calc(26px * var(--s24-native-icon-scale));padding:0}
:host(s24-search[data-segment-mobile]) input::placeholder{color:var(--s24-text);opacity:1}
:host(s24-search[disabled]){opacity:.5}
`;
