// Native source: components/TabMenu/styles.ts segmented; web source: .vacations-tabs.
export const segmentedStyles = `
:host(s24-tabs[variant=segmented]){display:flex;gap:6px;padding:5px;background:var(--s24-segment-bg);border:1px solid var(--s24-control-border);border-radius:var(--s24-field-radius);width:100%;overflow:auto;min-height:50px;align-items:stretch}
:host(s24-tab[data-segmented]){flex:1 0 0;min-width:max-content;min-height:38px;display:flex;align-items:center;justify-content:center;padding:0 12px;gap:7px;border:1px solid transparent;border-radius:var(--s24-button-radius);color:var(--s24-muted);background:transparent;font-weight:var(--s24-button-weight);font-size:var(--s24-control-size);box-shadow:none;white-space:nowrap}
:host(s24-tab[data-segmented]) .tab-inner{display:flex;gap:7px;align-items:center;justify-content:center;border:0;padding:0}
:host(s24-tab[data-segmented][aria-selected=true]){background:var(--s24-active-bg);border-color:color-mix(in srgb,var(--s24-accent) 38%,transparent);color:var(--s24-accent);font-weight:var(--s24-button-weight);box-shadow:none}
:host(s24-tab[data-segmented][aria-selected=true]) .tab-inner{border:0;padding:0}
:host(s24-tabs[variant=segmented][data-segment-mobile]){padding:calc(3px * var(--s24-native-icon-scale));min-height:calc(38px * var(--s24-native-icon-scale));margin-top:10px;border:0;border-radius:calc(50px * var(--s24-native-icon-scale));background:var(--s24-native-field-grey);box-shadow:0 0 0 1px var(--s24-control-border)}
:host(s24-tab[data-segmented][data-segment-mobile]){min-height:calc(32px * var(--s24-native-icon-scale));border:0;border-radius:calc(50px * var(--s24-native-icon-scale));font-size:var(--s24-type-body-size);line-height:var(--s24-type-body-line-height);font-weight:400;color:var(--s24-text);padding:0 12px;background:transparent;box-shadow:none}
:host(s24-tab[data-segmented][data-segment-mobile][aria-selected=true]){background:var(--s24-island-bg);color:var(--s24-text);font-weight:700;box-shadow:0 0 0 1px var(--s24-control-border)}
:host(s24-tab[data-segment-mobile]) .tab-inner{gap:0}
.tab-inner slot{display:contents}
:host(s24-tab) .tab-count{display:inline-flex;align-items:center;justify-content:center;flex:0 0 24px;width:24px;height:20px;margin-left:0;border-radius:8px;background:color-mix(in srgb,var(--s24-accent) 16%,transparent);color:var(--s24-accent);font-size:var(--s24-caption-size);line-height:1}
:host(s24-tab[data-segment-mobile]) .tab-count{display:inline;font-size:inherit;line-height:inherit;font-weight:inherit;flex:initial;width:auto;height:auto;background:transparent;border:0;border-radius:0;padding:0;margin-left:4px;color:inherit}
`;

