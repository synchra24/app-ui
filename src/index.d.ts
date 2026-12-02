export type SheetValues = Record<string, string | boolean>;
export type SheetNode =
    | { type: 'text'; text: string; tone?: 'default' | 'secondary' }
    | { type: 'divider' }
    | { type: 'section'; title: string; description?: string; children: SheetNode[] }
    | { type: 'input'; name: string; label: string; description?: string; placeholder?: string; value?: string; required?: boolean; disabled?: boolean; multiline?: boolean; maxLength?: number }
    | { type: 'select'; name: string; label: string; description?: string; placeholder?: string; value?: string; required?: boolean; disabled?: boolean; options: { value: string; label: string; disabled?: boolean }[] }
    | { type: 'toggle'; name: string; label: string; description?: string; value?: boolean; disabled?: boolean };
export interface SheetDefinition {
    version: 1;
    title: string;
    description?: string;
    content: SheetNode[];
    actions: { id: string; label: string; kind: 'submit' | 'cancel' | 'reset'; primary?: boolean }[];
    resetValues?: SheetValues;
}
export interface SheetResult { supported: boolean; cancelled?: boolean; action?: string; values?: SheetValues; sheet_id?: string }
export interface SheetElement extends HTMLElement {
  show(definition: SheetDefinition): Promise<SheetResult>;
  close(): void;
}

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
    nativeSheet?: number;
    serviceWidgets?: number;
  };
  openSheet?(definition: SheetDefinition, options?: { id?: string }): Promise<SheetResult>;
  closeSheet?(id: string): Promise<{ supported: boolean; closed?: boolean }>;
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
    options: Record<string, unknown>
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
  options?: { sdk?: SDK; runtime?: Runtime; theme?: Theme | null }
): () => void;
export const geometry: Record<Runtime, Record<string, string>>;
declare global {
  interface HTMLElementTagNameMap {
    "s24-button": ButtonElement;
    "s24-circle-button": CircleButtonElement;
    "s24-search": ValueElement;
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
    "s24-sheet": SheetElement;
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

/** Employee IDs are company profile IDs, never account user IDs. */
export interface EmployeeItem {
  profile_id: number;
  name: string;
  position?: string;
  avatar?: string;
}
export interface AttachmentItem {
  id?: string;
  file?: string;
  bucket?: string;
  name: string;
  type?: string;
  size?: number;
  /** Preview data URL, or a safe URL provided by the integration. Do not persist preview data. */
  preview?: string;
  url?: string;
  localFile?: File;
  duration_ms?: number;
  bars?: number[];
}
export interface WidgetResult {
  supported: boolean;
  cancelled?: boolean;
  items?: AttachmentItem[];
}
export interface SDK {
  setNavigationState?(state: { canGoBack: boolean; title?: string }): Promise<{ supported: boolean }>;
  onBack?(callback: () => void | Promise<void>): () => void;
  selectEmployees?(options?: {
    profile_ids?: number[];
    all_users?: boolean;
    max_selected?: number;
  }): Promise<{
    supported?: boolean;
    cancelled?: boolean;
    profile_ids?: number[];
    employees?: EmployeeItem[];
  }>;
  selectEmployeeProfiles?(options?: {
    profile_ids?: number[];
    all_users?: boolean;
  }): Promise<{
    supported?: boolean;
    cancelled?: boolean;
    profile_ids?: number[];
  }>;
  capturePhoto?(options?: {
    max_files?: number;
    max_size?: number;
  }): Promise<WidgetResult>;
  attachFiles?(options?: {
    max_files?: number;
    max_size?: number;
  }): Promise<WidgetResult>;
  showInfo?(options: {
    title?: string;
    description: string;
  }): Promise<{ supported: boolean }>;
  editRichText?(options: {
    value: string;
    label?: string;
    placeholder?: string;
  }): Promise<{ supported: boolean; cancelled?: boolean; value?: string }>;
  startVoiceRecording?(options: {
    session_id: string;
    max_duration?: number;
  }): Promise<{ supported: boolean; started?: boolean }>;
  stopVoiceRecording?(options: { session_id: string }): Promise<WidgetResult>;
  cancelVoiceRecording?(options: { session_id: string }): Promise<WidgetResult>;
  recordVoice?(options?: { max_duration?: number }): Promise<WidgetResult>;
}
export interface EmployeesElement extends HTMLElement {
  value: number[];
  employees: EmployeeItem[];
  disabled: boolean;
  open(): Promise<void>;
}
export interface AttachmentsElement extends HTMLElement {
  value: AttachmentItem[];
  disabled: boolean;
  /** Browser/standalone upload adapter. Without it, s24-change contains localFile. */
  upload?: (file: File) => Promise<AttachmentItem>;
  add(): Promise<void>;
}
export interface VoiceRecorderElement extends HTMLElement {
  value: AttachmentItem | null;
  disabled: boolean;
  upload?: (file: File) => Promise<AttachmentItem>;
  record(): Promise<void>;
  stop(): Promise<void>;
  cancel(): Promise<void>;
}
declare global {
  interface HTMLElementTagNameMap {
    "s24-info": InfoElement;
    "s24-progress": ProgressElement;
    "s24-text-editor": TextEditorElement;
    "s24-employees": EmployeesElement;
    "s24-photos": AttachmentsElement;
    "s24-files": AttachmentsElement;
    "s24-voice-recorder": VoiceRecorderElement;
  }
}

export interface InfoElement extends HTMLElement {
  open(): Promise<void>;
}
export interface ProgressElement extends HTMLElement {
  value: number;
}
export interface TextEditorElement extends HTMLElement {
  value: string;
  open(): Promise<void>;
}
