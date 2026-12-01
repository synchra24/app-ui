export const version: string;
export type Runtime = "web" | "mobile";
export interface Theme {
  active: "light" | "dark";
  current: Record<string, string>;
  /** Native window dimensions (not the widget size); forwarded by Synchra24. */
  layout?: {
    width: number;
    height: number;
    fontScale?: number;
    allowFontScaling?: boolean;
    platform?: "ios" | "android";
  };
  tokens?: Record<string, string>;
}
export interface SDK {
  getRuntime?(): Runtime;
  getSynchraTheme?(): Theme | null;
  onSynchraThemeChange?(callback: (theme: Theme) => void): () => void;
  getCapabilities?(): {
    inputEditor?: number;
    nativePickers?: number;
    nativeSelect?: number;
  };
  selectOption?(options: {
    value?: string;
    label?: string;
    description?: string;
    options: SelectOption[];
  }): Promise<{ supported: boolean; cancelled?: boolean; value?: string }>;
  selectDate?(options?: {
    date?: string;
    min_date?: string;
    max_date?: string;
  }): Promise<{
    date?: string | null;
    cancelled?: boolean;
    supported?: boolean;
  }>;
  selectTime?(options?: {
    time?: string;
  }): Promise<{ time?: string; cancelled?: boolean; supported?: boolean }>;
  editText?(
    options: Record<string, unknown>,
  ): Promise<
    | { supported: false }
    | { supported: true; cancelled?: boolean; value: string }
  >;
}
export interface SelectOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}
export interface ValueElement extends HTMLElement {
  value: string;
  disabled: boolean;
}
export interface MaterialIconDefinition {
  xml: string;
  [key: string]: unknown;
}
export interface IconElement extends HTMLElement {
  icon?: MaterialIconDefinition;
}
export type TypographyVariant =
  | "caption"
  | "footnote"
  | "callout"
  | "body"
  | "title3"
  | "title2"
  | "title1"
  | "largeTitle";
export const typography: Record<
  Runtime,
  Record<TypographyVariant, { fontSize: number; lineHeight: number }>
>;
export const catalogCount: number;
export interface ButtonElement extends HTMLElement {
  disabled: boolean;
  loading: boolean;
}
export interface CircleButtonElement extends ButtonElement {
  icon?: MaterialIconDefinition;
}
export interface TabsElement extends HTMLElement {
  value: string;
}
export interface ChoiceElement extends ValueElement {
  checked: boolean;
}
export interface SelectElement extends ValueElement {
  options: SelectOption[];
  open(): Promise<void>;
  close(): void;
}
export interface PickerElement extends ValueElement {
  open(): void;
  close(): void;
}
export interface SliderElement extends ValueElement {
  valueAsNumber: number;
}
export interface DialogElement extends HTMLElement {
  showModal(): void;
  close(returnValue?: string): void;
}
export function defineComponents(registry?: CustomElementRegistry): void;
export function connect(
  root: HTMLElement,
  options?: { sdk?: SDK; runtime?: Runtime; theme?: Theme | null },
): () => void;
export const geometry: Record<Runtime, Record<string, string>>;
declare global {
  interface HTMLElementTagNameMap {
    "s24-button": ButtonElement;
    "s24-circle-button": CircleButtonElement;
    "s24-input": ValueElement;
    "s24-textarea": ValueElement;
    "s24-checkbox": ChoiceElement;
    "s24-radio": ChoiceElement;
    "s24-switch": ChoiceElement;
    "s24-select": SelectElement;
    "s24-date-picker": PickerElement;
    "s24-time-picker": PickerElement;
    "s24-slider": SliderElement;
    "s24-dialog": DialogElement;
    "s24-tabs": TabsElement;
    "s24-tab": HTMLElement;
    "s24-island": HTMLElement;
    "s24-well": HTMLElement;
    "s24-space": HTMLElement;
    "s24-screen": HTMLElement;
    "s24-stack": HTMLElement;
    "s24-text": HTMLElement;
    "s24-typography": HTMLElement;
    "s24-icon": IconElement;
    "s24-row": HTMLElement;
    "s24-badge": HTMLElement;
    "s24-divider": HTMLElement;
    "s24-empty": HTMLElement;
  }
}
