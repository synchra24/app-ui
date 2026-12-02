import { editorComponents } from "./editor-component.js";
import { feedbackComponents } from "./feedback-components.js";
import { geometry, mobilePalettes, typography } from "./platform-tokens.js";
import { styles } from "./styles.js";
import { mobileStyles, mobileExtras } from "./mobile-styles.js";
import { fontFaces } from "./fonts.js";
import { nativeEmptySVG } from "./native-empty.js";
import { searchStyles } from "./search-styles.js";
import { segmentedStyles } from "./segmented-styles.js";
import { sheetComponents } from "./sheet-component.js";
import { widgetComponents } from "./widget-components.js";

export const version = "0.3.0";
export { geometry, typography };
import {
  coreIcon,
  coreSVG,
  materialIcon,
  safeIcon,
  catalogCount,
} from "./material-symbols.js";
export { catalogCount };
const sessions = new WeakMap();
const contextKey = Symbol.for("synchra24.ui.context.v1");
function contextFor(element) {
  for (
    let node = element;
    node;
    node = node.parentElement ?? node.getRootNode()?.host
  )
    if (node[contextKey]) return node[contextKey];
  return null;
}
const roleKeys = {
  background: "primary",
  surface: "secondary",
  text: "text",
  title: "title",
  muted: "elements",
  fieldBg: "inputGrey",
  border: "border",
  accent: "controlPrimary",
  error: "error",
  success: "success",
};
const kebab = (value) => value.replace(/[A-Z]/g, (x) => "-" + x.toLowerCase());

/** One context per service root. Never modifies the parent workspace or other widgets. */
export function connect(
  root,
  {
    sdk,
    runtime = sdk?.getRuntime?.() ?? "web",
    theme = sdk?.getSynchraTheme?.(),
  } = {},
) {
  if (!root) throw new Error("Synchra UI needs a service root");
  root[contextKey]?.dispose();
  let currentTheme = theme,
    activeRuntime = runtime === "mobile" ? "mobile" : "web";
  const doc = root.ownerDocument;
  if (!doc.head.querySelector(`style[data-s24-fonts="${activeRuntime}"]`)) {
    const fonts = doc.createElement("style");
    fonts.dataset.s24Fonts = activeRuntime;
    fonts.textContent = fontFaces[activeRuntime];
    doc.head.append(fonts);
  }
  const previous = new Map();
  const oldRuntime = root.getAttribute("data-s24-runtime");
  const oldTheme = root.getAttribute("data-s24-theme");
  const set = (key, value) => {
    const name = "--s24-" + kebab(key);
    if (!previous.has(name))
      previous.set(name, [
        root.style.getPropertyValue(name),
        root.style.getPropertyPriority(name),
      ]);
    root.style.setProperty(name, String(value));
  };
  function update(next = currentTheme) {
    currentTheme = next;
    const active = next?.active === "light" ? "light" : "dark";
    const mobile = activeRuntime === "mobile";
    const fallback = mobile
      ? mobilePalettes[active]
      : {
          primary: active === "dark" ? "#171b20" : "#f5f6f7",
          secondary: active === "dark" ? "#262c33" : "#fff",
          text: active === "dark" ? "#f5f3ea" : "#15181c",
          title: active === "dark" ? "#f5f3ea" : "#15181c",
          elements: active === "dark" ? "#9ca6b3" : "#626b75",
          inputGrey: active === "dark" ? "#ffffff0b" : "#e9edf1",
          border: active === "dark" ? "#ffffff14" : "#1118272b",
          controlPrimary: active === "dark" ? "#ffbf3f" : "#242930",
          error: "#e55b66",
          success: "#36a978",
        };
    const colors = { ...fallback, ...next?.current };
    for (const [key, value] of Object.entries(geometry[activeRuntime]))
      set(key, value);
    set("radioSize", mobile ? geometry.mobile.choiceSize : "18px");
    set("radioInset", mobile ? geometry.mobile.radioInset : "3px");
    set("dateIconColor", mobile ? colors.elements : (next?.tokens?.["--neo-accent"] ?? colors.controlPrimary));
    for (const [key, role] of Object.entries(roleKeys)) set(key, colors[role]);
    set("islandBg", mobile ? colors.greyMiddle : colors.secondary);
    set("islandBorder", mobile ? colors.outline : colors.border);
    set(
      "circleBg",
      mobile
        ? colors.greyMiddle
        : (next?.tokens?.["--ui-button-secondary-bg"] ??
            colors.button ??
            colors.secondary),
    );
    set(
      "fieldTextSize",
      !mobile && active === "light" ? "16px" : "var(--s24-control-size)",
    );
    set(
      "pickerSurface",
      mobile ? colors.primary : colors.button || colors.secondary,
    );
    set("sliderThumbBg", mobile ? colors.light : colors.controlPrimary);
    set("sliderThumbBorder", mobile ? colors.controlPrimary : colors.secondary);
    set("sliderRest", mobile ? colors.controlPrimary : colors.border);
    set("wellBg", mobile ? colors.greyMiddle : colors.secondary);
    set("wellDarkBg", mobile ? colors.elements : colors.primary);
    set("wellOutline", mobile ? colors.outline : colors.border);
    set("choiceBorder", mobile ? colors.button : colors.elements);
    set(
      "switchBg",
      mobile
        ? colors.inputGrey
        : `color-mix(in srgb, ${colors.elements} 30%, transparent)`,
    );
    set(
      "switchActiveBg",
      mobile
        ? colors.controlPrimary
        : `color-mix(in srgb, ${colors.controlPrimary} 25%, transparent)`,
    );
    set("switchThumbColor", mobile ? colors.light : colors.elements);
    set(
      "switchActiveThumbColor",
      mobile ? colors.light : colors.controlPrimary,
    );
    set(
      "overlaySurface",
      mobile
        ? colors.primary
        : (next?.tokens?.["--ui-popover-surface"] ??
            (active === "dark" ? "#242a32" : "#ffffff")),
    );
    set(
      "primaryBg",
      mobile
        ? colors.button
        : (next?.tokens?.["--ui-button-primary-bg"] ?? colors.controlPrimary),
    );
    set(
      "primaryText",
      mobile
        ? colors.buttonText
        : (next?.tokens?.["--ui-button-primary-text"] ??
            (active === "dark" ? "#171b20" : "#ffffff")),
    );
    set("accentText", mobile || active === "dark" ? "#242424" : "#ffffff");
    set(
      "buttonBg",
      mobile
        ? colors.button
        : (next?.tokens?.["--ui-button-secondary-bg"] ??
            (active === "dark" ? "rgba(255,255,255,.065)" : "#f1f3f5")),
    );
    set(
      "buttonText",
      mobile
        ? colors.buttonText
        : (next?.tokens?.["--ui-button-secondary-text"] ?? colors.text),
    );
    set(
      "controlBorder",
      mobile
        ? colors.outline
        : (next?.tokens?.["--ui-control-border"] ??
            (active === "dark" ? "#4b535d" : "#c8d0d8")),
    );
    set(
      "buttonBorder",
      mobile
        ? colors.outline
        : (next?.tokens?.["--ui-button-secondary-border"] ?? colors.border),
    );
    set(
      "selectBg",
      mobile
        ? colors.inputGrey
        : active === "dark"
          ? "rgba(20,24,29,.64)"
          : colors.inputGrey,
    );
    set("selectPadding", mobile ? "0 12px" : "0 20px 0 22px");
    set("fieldText", !mobile && active === "light" ? (next?.tokens?.["--text"] ?? "#111418") : colors.text);
    set("selectShadow", active === "dark" ? "0 24px 70px rgba(0,0,0,.44)" : "0 14px 38px rgba(17,24,39,.12)");
    set("segmentBg", active === "dark" ? "rgba(255,255,255,.035)" : "rgba(0,0,0,.035)");
    set("searchBg", active === "dark" ? "#171c22" : colors.inputGrey);
    set("searchBorder", active === "dark" ? "#373f49" : "#c8d0d8");
    set("searchFocusBorder", active === "dark" ? "#515d6b" : "#c8d0d8");
    set("optionSelectedBg", active === "dark" ? "rgba(250,192,76,.14)" : "#eef1f4");
    set("optionSelectedBorder", active === "dark" ? "rgba(250,192,76,.38)" : "#c4ccd4");
    set("optionSelectedText", active === "dark" ? colors.controlPrimary : "#20252b");
    set("dangerBg", !mobile && next?.tokens?.["--ui-button-danger-bg"] || (active === "dark" ? "rgba(224,82,82,.12)" : "#fff1f1"));
    set("dangerText", mobile ? colors.error : (next?.tokens?.["--ui-button-danger-text"] ?? (active === "dark" ? "#f29393" : "#b72e36")));
    set("dangerBorder", mobile ? colors.error : (next?.tokens?.["--ui-button-danger-border"] ?? (active === "dark" ? "rgba(224,82,82,.4)" : "#e4aeb2")));
    set(
      "activeBg",
      mobile
        ? colors.inputGrey
        : active === "dark"
          ? "rgba(255,194,71,.16)"
          : "#20252b",
    );
    set(
      "activeText",
      mobile
        ? colors.controlPrimary
        : active === "dark"
          ? "#ffc342"
          : "#ffffff",
    );
    set(
      "fieldBg",
      mobile ? (colors.inputLight ?? colors.inputGrey) : colors.inputGrey,
    );
    const view = root.ownerDocument.defaultView;
    const layout = next?.layout;
    const width = layout?.width || view.innerWidth,
      height = layout?.height || view.innerHeight;
    const scale = mobile ? Math.min(width, height, 480) / 402 : 1;
    const fontScale =
      mobile && layout?.allowFontScaling === true ? layout.fontScale || 1 : 1;
    set("nativeIconScale", mobile ? 1 + (scale - 1) * 0.5 : 1);
    set(
      "nativeTitleFont",
      mobile
        ? '"S24 Mobile Heading", "Manrope", sans-serif'
        : geometry.web.headingFont,
    );
    set("nativeTitleTracking", mobile ? "0.6px" : "0px");
    set("inverse", colors.white);
    set("nativeSecondaryBg", colors.overlay_tour || "transparent");
    set("nativeSecondaryBorder", colors.button);
    set("nativeFieldGrey", colors.inputGrey);
    set("nativePlaceholder", colors.placeholder || colors.elements);
    set("nativeWarning", colors.controlSecondary || colors.controlPrimary);
    set("nativeInfo", colors.info || colors.success);
    for (const [role, values] of Object.entries(typography[activeRuntime])) {
      set(
        `type-${role}-size`,
        `${values.fontSize * (mobile ? scale * fontScale : 1)}px`,
      );
      set(
        `type-${role}-line-height`,
        `${values.lineHeight * (mobile ? scale * fontScale : 1)}px`,
      );
    }
    for (const [name, value] of Object.entries({
      xxxxs: 1,
      xxxs: 2,
      xxs: 4,
      xs: 6,
      s: 12,
      md: 16,
      xmd: 20,
      lg: 24,
      xlg: 32,
      xxlg: 42,
    }))
      set(`space-${name}`, `${value * scale}px`);
    // Match native type scaling without changing the runtime based on viewport width.
    if (mobile) {
      for (const key of [
        "bodySize",
        "controlSize",
        "captionSize",
        "titleSize",
        "pageSize",
        "labelSize",
        "bodyLineHeight",
        "controlLineHeight",
        "labelLineHeight",
        "captionLineHeight",
        "titleLineHeight",
        "pageLineHeight",
      ])
        set(key, `${parseFloat(geometry.mobile[key]) * scale * fontScale}px`);
      set("fieldLabelInset", `${12 * scale}px`);
      set("fieldLabelGap", `${6 * scale}px`);
      set(
        "inputFont",
        layout?.platform === "android"
          ? "Roboto, system-ui, sans-serif"
          : geometry.mobile.font,
      );

      for (const key of [
        "buttonRadius",
        "fieldRadius",
        "islandRadius",
        "tabRadius",
        "wellRadius",
        "wellSmallRadius",
        "wellMediumRadius",
        "wellLargeRadius",
        "wellRoundedRadius",
      ])
        set(
          key,
          `${parseFloat(geometry.mobile[key]) * (1 + (scale - 1) * 0.5)}px`,
        );
      set("fieldTextSize", "var(--s24-control-size)");
    }
    if (!mobile) set("inputFont", geometry.web.font);
    root.dataset.s24Runtime = activeRuntime;
    root.dataset.s24Theme = active;
    if (root[contextKey]) root[contextKey].runtime = activeRuntime;
    const apply = (parent) => parent.querySelectorAll("*").forEach(element => {
      element._applyPlatform?.(activeRuntime);
      if (element.shadowRoot) apply(element.shadowRoot);
    });
    apply(root);
    root
      .querySelectorAll("s24-input,s24-textarea,s24-text,s24-typography")
      .forEach((field) => field.sync?.());
  }
  update();
  const unsubscribe = sdk?.onSynchraThemeChange?.(update) ?? (() => {});
  const view = root.ownerDocument.defaultView;
  const resize = () => update();
  view?.addEventListener("resize", resize);
  const observer =
    typeof view?.ResizeObserver === "function"
      ? new view.ResizeObserver(resize)
      : null;
  observer?.observe(root);
  const dispose = () => {
    unsubscribe();
    view?.removeEventListener("resize", resize);
    observer?.disconnect();
    for (const [name, [value, priority]] of previous)
      value
        ? root.style.setProperty(name, value, priority)
        : root.style.removeProperty(name);
    for (const [name, value] of [
      ["data-s24-runtime", oldRuntime],
      ["data-s24-theme", oldTheme],
    ])
      value === null
        ? root.removeAttribute(name)
        : root.setAttribute(name, value);
    if (sessions.get(root) === dispose) sessions.delete(root);
    if (root[contextKey]?.dispose === dispose) delete root[contextKey];
  };
  sessions.set(root, dispose);
  root[contextKey] = { sdk, runtime: activeRuntime, dispose };
  return dispose;
}

// Pure definitions: multiple widget instances can share the registry without sharing SDKs.
export function defineComponents(registry = globalThis.customElements) {
  if (!registry || typeof HTMLElement === "undefined") return;
  if (registry.get("s24-button")) return;
  let sequence = 0;
  const emit = (element, type, detail) =>
    element.dispatchEvent(
      new CustomEvent(type, { detail, bubbles: true, composed: true }),
    );
  const mobile = (element) => {
    const context = contextFor(element);
    if (context) return context.runtime === "mobile";
    return (
      getComputedStyle(element).getPropertyValue("--s24-icon-radius").trim() ===
      "50%"
    );
  };
  const chevron = coreSVG("chevron_right", "chevron");
  class Component extends HTMLElement {
    constructor(template = "") {
      super();
      this.attachShadow({ mode: "open" }).innerHTML =
        `<style>${styles}</style>${template}<style data-s24-platform></style>`;
    }
    _applyPlatform(runtime) {
      this._runtime = runtime;
      const style = this.shadowRoot.querySelector("style[data-s24-platform]");
      const value = (runtime === "mobile" ? mobileStyles + mobileExtras : "") + segmentedStyles + searchStyles;
      this.toggleAttribute("data-segment-mobile", runtime === "mobile");
      if (style.textContent !== value) style.textContent = value;
    }
    text(selector, value) {
      this.shadowRoot.querySelector(selector).textContent = value ?? "";
    }
    event(type, detail) {
      return emit(this, type, detail);
    }
  }
  class Button extends Component {
    static observedAttributes = ["disabled", "loading", "label", "type"];
    constructor() {
      super('<button part="button" type="button"><slot></slot></button>');
      this.shadowRoot.querySelector("button").addEventListener("click", () => {
        if (this.hasAttribute("disabled") || this.hasAttribute("loading"))
          return;
        const form = this.closest("form");
        // A hosted iframe deliberately has no allow-forms. Deliver the normal
        // cancellable event after validation; persistence remains the service's job.
        if (this.getAttribute("type") === "submit" && form?.reportValidity())
          form.dispatchEvent(
            new SubmitEvent("submit", { bubbles: true, cancelable: true }),
          );
        if (this.getAttribute("type") === "reset") form?.reset();
      });
      this.addEventListener(
        "click",
        (e) => {
          if (this.hasAttribute("disabled") || this.hasAttribute("loading")) {
            e.preventDefault();
            e.stopImmediatePropagation();
          }
        },
        true,
      );
    }
    connectedCallback() {
      this.sync();
    }
    get disabled() {
      return this.hasAttribute("disabled");
    }
    set disabled(v) {
      this.toggleAttribute("disabled", Boolean(v));
    }
    get loading() {
      return this.hasAttribute("loading");
    }
    set loading(v) {
      this.toggleAttribute("loading", Boolean(v));
    }
    attributeChangedCallback() {
      this.sync();
    }
    sync() {
      const b = this.shadowRoot.querySelector("button");
      b.disabled =
        this.hasAttribute("disabled") || this.hasAttribute("loading");
      b.setAttribute("aria-busy", String(this.hasAttribute("loading")));
      const label = this.getAttribute("label");
      if (label) b.setAttribute("aria-label", label);
      else b.removeAttribute("aria-label");
    }
    focus(options) {
      this.shadowRoot.querySelector("button").focus(options);
    }
  }
  class CircleButton extends Button {
    static observedAttributes = [...Button.observedAttributes, "icon", "size"];
    sync() {
      super.sync();
      const fallback = this.shadowRoot.querySelector("s24-icon");
      if (fallback) {
        fallback.setAttribute("name", this.getAttribute("icon") || "");
        if (this._icon) fallback.icon = this._icon;
      }
    }
    get icon() {
      return this._icon;
    }
    set icon(value) {
      this._icon = value;
      this.sync();
    }
    constructor() {
      super();
      const fallback = this.ownerDocument.createElement("s24-icon");
      this.shadowRoot.querySelector("slot").append(fallback);
      this.shadowRoot.querySelector("style").textContent += `
        :host{--s24-glyph-size:var(--s24-glyph-large);--s24-icon-scale:var(--s24-native-icon-scale,1)}
        :host([size=small]){--s24-glyph-size:var(--s24-glyph-small)}:host([size=medium]){--s24-glyph-size:var(--s24-glyph-medium)}
        ::slotted(svg){width:calc(var(--s24-glyph-size)*var(--s24-native-icon-scale));height:calc(var(--s24-glyph-size)*var(--s24-native-icon-scale))}
        :host button{padding:0;width:var(--s24-circle-large-size);height:var(--s24-circle-large-size);min-height:var(--s24-circle-large-size);border-radius:var(--s24-icon-radius)}
        :host(:not([variant])) button,:host([variant=secondary]) button{background:var(--s24-circle-bg);color:var(--s24-muted)}
        :host([size=small]) button{width:var(--s24-circle-small-size);height:var(--s24-circle-small-size);min-height:var(--s24-circle-small-size)}
        :host([size=medium]) button{width:var(--s24-circle-medium-size);height:var(--s24-circle-medium-size);min-height:var(--s24-circle-medium-size)}
        :host([light-grey]) button{background:var(--s24-surface)}
      `;
    }
  }
  class FormControl extends Component {
    static formAssociated = true;
    static observedAttributes = [
      "value",
      "label",
      "description",
      "error",
      "placeholder",
      "disabled",
      "required",
      "name",
      "checked",
      "type",
      "min",
      "max",
      "step",
      "maxlength",
    ];
    constructor(template) {
      super(template);
      this.internals = this.attachInternals?.();
      this.formDisabled = false;
    }
    get value() {
      return this._value ?? this.getAttribute("value") ?? "";
    }
    set value(value) {
      this._value = String(value ?? "");
      this.sync();
    }
    get disabled() {
      return this.formDisabled || this.hasAttribute("disabled");
    }
    set disabled(v) {
      this.toggleAttribute("disabled", Boolean(v));
    }
    get checked() {
      return this._checked ?? this.hasAttribute("checked");
    }
    set checked(v) {
      this._checked = Boolean(v);
      this.sync();
    }
    connectedCallback() {
      this.sync();
    }
    attributeChangedCallback(name) {
      if (name === "value") this._value = this.getAttribute("value") ?? "";
      if (name === "checked") this._checked = this.hasAttribute("checked");
      this.sync();
    }
    formDisabledCallback(value) {
      this.formDisabled = value;
      this.sync();
    }
    formResetCallback() {
      this._value = undefined;
      this._checked = undefined;
      this.sync();
    }
    formStateRestoreCallback(state) {
      this.value = state;
    }
    setForm(value, missing = false) {
      this.internals?.setFormValue(this.disabled ? null : value);
      this.internals?.setValidity(
        missing ? { valueMissing: true } : {},
        missing ? this.getAttribute("error") || "Заполните поле" : "",
        this.control,
      );
    }
    labels() {
      for (const [selector, attr] of [
        [".label", "label"],
        [".hint", "description"],
        [".error", "error"],
      ]) {
        const el = this.shadowRoot.querySelector(selector);
        if (el) {
          el.textContent = this.getAttribute(attr) ?? "";
          el.hidden = !el.textContent;
        }
      }
    }
    focus(options) {
      this.control?.focus(options);
    }
  }
  class Search extends FormControl {
    static observedAttributes = [...FormControl.observedAttributes, "small", "maxlength"];
    constructor() {
      super(`<div class="field"><span class="label"></span><div class="search-field" part="field"><s24-icon class="search-leading" name="search" size="18" aria-hidden="true"></s24-icon><input type="search" enterkeyhint="search" part="input"><button class="search-action" type="button" aria-label="Очистить поиск"><s24-icon name="close" size="26" aria-hidden="true"></s24-icon></button></div><small class="hint"></small><small class="error"></small></div>`);
      this.control = this.shadowRoot.querySelector('input');
      this.action = this.shadowRoot.querySelector('.search-action');
      this.control.addEventListener('input', () => {
        this._value = this.control.value; this.sync(); this.event('s24-input', {value:this.value});
      });
      this.control.addEventListener('change', () => this.event('s24-change',{value:this.value}));
      this.control.addEventListener('keydown', e => {if(e.key === 'Enter') {e.preventDefault();this.event('s24-submit',{value:this.value});}});
      this.action.addEventListener('click', () => {
        if(this.disabled)return;
        if(this.value){this.value='';this.event('s24-input',{value:''});this.event('s24-change',{value:''});}
        this.control.focus();
      });
    }
    _applyPlatform(runtime) { super._applyPlatform(runtime); this.sync(); }
    sync() {
      if(!this.control)return;
      this.labels(); this.control.value = this.value; this.control.disabled = this.disabled;
      this.control.placeholder=this.getAttribute('placeholder')||'Поиск…';
      this.control.setAttribute('aria-label',this.getAttribute('label')||this.getAttribute('aria-label')||this.control.placeholder);
      this.control.setAttribute('aria-invalid',String(!!this.getAttribute('error')));
      const max=this.getAttribute('maxlength');if(max!==null)this.control.setAttribute('maxlength',max);else this.control.removeAttribute('maxlength');
      this.action.disabled=this.disabled;this.action.dataset.empty=String(!this.value);
      this.action.setAttribute('aria-label',this.value?'Очистить поиск':'Поиск');
      this.action.querySelector('s24-icon').setAttribute('name',this.value?'close':'search');
      this.setForm(this.value);
    }
  }
  // The picker remains inside the service's document and owns no application data.
  class DateTimeField extends FormControl {
    static observedAttributes = [
      ...FormControl.observedAttributes,
      "locale",
      "minute-step",
    ];
    constructor(kind) {
      super(
        `<div class="field"><span class="label"></span><button class="select-trigger date-time-trigger" part="input" type="button" aria-haspopup="dialog" aria-expanded="false"><span class="selected"></span><span class="picker-symbol" aria-hidden="true">${coreSVG(kind === "date" ? "calendar_month" : "schedule")}</span></button><small class="hint"></small><small class="error"></small></div><div class="picker date-time-picker" popover="auto" role="dialog"></div>`,
      );
      this.kind = kind;
      this.control = this.shadowRoot.querySelector(".select-trigger");
      this.control.dataset.kind = kind;
      this.picker = this.shadowRoot.querySelector(".picker");
      this.control.addEventListener("click", () => this.open());
      this.control.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          this.open();
        }
      });
      this.picker.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          this.close();
        }
      });
      this.picker.addEventListener("toggle", (e) =>
        this.control.setAttribute(
          "aria-expanded",
          String(e.newState === "open"),
        ),
      );
      this.onViewport = () => {
        if (this.picker.matches(":popover-open")) this.position();
      };
    }
    get locale() {
      const value =
        this.getAttribute("locale") ||
        this.ownerDocument.documentElement.lang ||
        "ru-RU";
      try {
        new Intl.DateTimeFormat(value);
        return value;
      } catch {
        return "ru-RU";
      }
    }
    connectedCallback() {
      this.sync();
      this.ownerDocument.defaultView.addEventListener(
        "resize",
        this.onViewport,
      );
      this.ownerDocument.addEventListener("scroll", this.onViewport, true);
    }
    disconnectedCallback() {
      this.picker.hidePopover();
      this.ownerDocument.defaultView.removeEventListener(
        "resize",
        this.onViewport,
      );
      this.ownerDocument.removeEventListener("scroll", this.onViewport, true);
    }
    sync() {
      if (!this.control) return;
      this.labels();
      this.control.disabled = this.disabled;
      const text = this.displayValue();
      this.text(".selected", text);
      const label =
        this.getAttribute("label") ||
        this.getAttribute("aria-label") ||
        (this.kind === "date" ? "Дата" : "Время");
      this.control.setAttribute("aria-label", `${label}: ${text}`);
      this.control.setAttribute(
        "aria-invalid",
        String(Boolean(this.getAttribute("error"))),
      );
      this.picker.setAttribute("aria-label", label);
      this.setForm(this.value, this.hasAttribute("required") && !this.value);
      if (this.value && !this.valid(this.value))
        this.internals?.setValidity(
          { customError: true },
          this.getAttribute("error") || "Проверьте выбранное значение",
          this.control,
        );
      if (this.disabled && this.picker.matches(":popover-open")) this.close();
    }
    displayValue() {
      return (
        this.value ||
        this.getAttribute("placeholder") ||
        (this.kind === "date" ? "Выберите дату" : "Выберите время")
      );
    }
    valid(value) {
      return !value;
    }
    choose(value) {
      this.value = value;
      this.event("s24-change", { value: this.value });
    }
    button(text, fn, attrs = {}) {
      const b = this.ownerDocument.createElement("button");
      b.type = "button";
      b.textContent = text;
      for (const [k, v] of Object.entries(attrs)) b.setAttribute(k, String(v));
      b.addEventListener("click", fn);
      return b;
    }
    position() {
      const view = this.ownerDocument.defaultView,
        r = this.control.getBoundingClientRect();
      this.picker.dataset.mobile = String(mobile(this));
      const width = Math.min(
        this.kind === "date" ? 360 : 280,
        view.innerWidth - 24,
      );
      this.picker.style.width = `${width}px`;
      this.picker.style.left = `${Math.max(12, Math.min(r.left, view.innerWidth - width - 12))}px`;
      this.picker.style.top = `${r.bottom + 10}px`;
      const h = this.picker.getBoundingClientRect().height;
      const top =
        r.bottom + h + 22 > view.innerHeight && r.top > h + 12
          ? r.top - h - 10
          : r.bottom + 10;
      this.picker.style.top = `${Math.max(12, Math.min(top, view.innerHeight - h - 12))}px`;
    }
    async open() {
      if (this.disabled || this.opening) return;
      const sdk = contextFor(this)?.sdk;
      const nativeAllowed =
        mobile(this) &&
        sdk?.getCapabilities?.().nativePickers === 1 &&
        (this.kind === "date" ||
          (!this.getAttribute("min") &&
            !this.getAttribute("max") &&
            this.minuteStep === 1));
      const method = this.kind === "date" ? "selectDate" : "selectTime";
      if (nativeAllowed && typeof sdk[method] === "function") {
        this.opening = true;
        try {
          const result = await sdk[method](
            this.kind === "date"
              ? {
                  date: this.value || undefined,
                  min_date: this.getAttribute("min") || undefined,
                  max_date: this.getAttribute("max") || undefined,
                }
              : { time: this.value || undefined },
          );
          if (result?.cancelled || !this.isConnected || this.disabled) return;
          if (result?.supported !== false) {
            const value =
              (this.kind === "date" ? result?.date : result?.time) || "";
            if (value && !this.valid(value))
              throw new Error("Выбранное значение выходит за ограничения поля");
            this.choose(value);
            return;
          }
        } catch (error) {
          this.event("s24-error", {
            message:
              error instanceof Error
                ? error.message
                : "Не удалось открыть выбор",
          });
          return;
        } finally {
          this.opening = false;
        }
      }
      this.renderPicker();
      this.picker.showPopover();
      this.position();
      this.picker
        .querySelector(
          "[aria-pressed=true], [aria-selected=true], button:not(:disabled)",
        )
        ?.focus();
    }
    close() {
      this.picker.hidePopover();
      if (!this.disabled) this.control.focus();
    }
  }
  const dateKey = (date) =>
    `${String(date.getFullYear()).padStart(4, "0")}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  const parseDate = (value) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
    const [y, m, d] = value.split("-").map(Number);
    if (y < 1 || m < 1 || m > 12 || d < 1 || d > 31) return null;
    const date = new Date(y, m - 1, d, 12);
    date.setFullYear(y);
    return dateKey(date) === value ? date : null;
  };
  class DatePicker extends DateTimeField {
    constructor() {
      super("date");
      this.viewDate = null;
    }
    displayValue() {
      const date = parseDate(this.value);
      return date
        ? new Intl.DateTimeFormat(this.locale, {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
          }).format(date)
        : super.displayValue();
    }
    valid(value) {
      return (
        Boolean(parseDate(value)) &&
        (!this.getAttribute("min") || value >= this.getAttribute("min")) &&
        (!this.getAttribute("max") || value <= this.getAttribute("max"))
      );
    }
    open() {
      this.viewDate =
        parseDate(this.value) ||
        parseDate(this.getAttribute("min") || "") ||
        new Date();
      super.open();
    }
    renderPicker() {
      const date = this.viewDate || new Date(),
        year = date.getFullYear(),
        month = date.getMonth();
      this.picker.replaceChildren();
      const head = this.ownerDocument.createElement("div");
      head.className = "calendar-head";
      const title = this.ownerDocument.createElement("strong");
      title.textContent = new Intl.DateTimeFormat(this.locale, {
        month: "long",
        year: "numeric",
      }).format(date);
      head.append(title);
      for (const [offset, label, icon] of [
        [-1, "Предыдущий месяц", "chevron_left"],
        [1, "Следующий месяц", "chevron_right"],
      ]) {
        const navigation = this.button(
          "",
          () => {
            this.viewDate = new Date(year, month + offset, 1, 12);
            this.renderPicker();
            this.position();
          },
          { "aria-label": label },
        );
        navigation.classList.add("calendar-nav");
        navigation.innerHTML = coreSVG(icon);
        head.append(navigation);
      }
      this.picker.append(head);
      const weekdays = this.ownerDocument.createElement("div");
      weekdays.className = "calendar-weekdays";
      for (let i = 0; i < 7; i++) {
        const span = this.ownerDocument.createElement("span");
        span.textContent = new Intl.DateTimeFormat(this.locale, {
          weekday: "short",
        }).format(new Date(2024, 0, 1 + i));
        weekdays.append(span);
      }
      this.picker.append(weekdays);
      const grid = this.ownerDocument.createElement("div");
      grid.className = "calendar-grid";
      grid.setAttribute("aria-label", title.textContent);
      grid.setAttribute("role", "group");
      const first = new Date(year, month, 1, 12),
        start = new Date(first);
      start.setDate(1 - ((first.getDay() + 6) % 7));
      for (let i = 0; i < 42; i++) {
        const day = new Date(start);
        day.setDate(start.getDate() + i);
        const key = dateKey(day);
        const b = this.button(
          String(day.getDate()),
          () => {
            this.choose(key);
            this.close();
          },
          {
            "aria-label": new Intl.DateTimeFormat(this.locale, {
              day: "numeric",
              month: "long",
              year: "numeric",
            }).format(day),
            "aria-pressed": key === this.value,
            "data-date": key,
            "data-current": day.getMonth() === month,
          },
        );
        b.disabled = !this.valid(key);
        if (key === dateKey(new Date())) b.dataset.today = "true";
        grid.append(b);
      }
      grid.addEventListener("keydown", (e) => {
        const key = e.target.dataset.date;
        if (!key) return;
        const offset = {
          ArrowRight: 1,
          ArrowLeft: -1,
          ArrowDown: 7,
          ArrowUp: -7,
        }[e.key];
        if (offset === undefined) return;
        e.preventDefault();
        const next = parseDate(key);
        next.setDate(next.getDate() + offset);
        const value = dateKey(next);
        if (!this.valid(value)) return;
        if (next.getMonth() !== month || next.getFullYear() !== year) {
          this.viewDate = next;
          this.renderPicker();
        }
        this.picker.querySelector(`[data-date="${value}"]`)?.focus();
      });
      this.picker.append(grid);
      const footer = this.ownerDocument.createElement("div");
      footer.className = "picker-footer";
      const today = dateKey(new Date()),
        todayButton = this.button("Сегодня", () => {
          this.choose(today);
          this.close();
        });
      todayButton.disabled = !this.valid(today);
      footer.append(todayButton);
      if (!this.hasAttribute("required"))
        footer.append(
          this.button("Очистить", () => {
            this.choose("");
            this.close();
          }),
        );
      this.picker.append(footer);
    }
  }
  const parseTime = (value) =>
    /^([01]\d|2[0-3]):[0-5]\d$/.test(value) ? value : null;
  class TimePicker extends DateTimeField {
    constructor() {
      super("time");
    }
    get minuteStep() {
      const step = Number(this.getAttribute("minute-step") || 1);
      return Number.isInteger(step) && step > 0 && step <= 60 ? step : 1;
    }
    valid(value) {
      return (
        Boolean(parseTime(value)) &&
        Number(value.slice(3)) % this.minuteStep === 0 &&
        (!this.getAttribute("min") || value >= this.getAttribute("min")) &&
        (!this.getAttribute("max") || value <= this.getAttribute("max"))
      );
    }
    renderPicker() {
      this.picker.replaceChildren();
      const head = this.ownerDocument.createElement("div");
      head.className = "calendar-head";
      const title = this.ownerDocument.createElement("strong");
      title.textContent = this.getAttribute("label") || "Выбрать время";
      head.append(title);
      this.picker.append(head);
      const selected = parseTime(this.value) || "00:00",
        parts = selected.split(":");
      const columns = this.ownerDocument.createElement("div");
      columns.className = "time-columns";
      for (let col = 0; col < 2; col++) {
        const list = this.ownerDocument.createElement("div");
        list.className = "time-column";
        list.setAttribute("role", "listbox");
        list.setAttribute("aria-label", col === 0 ? "Часы" : "Минуты");
        for (
          let n = 0;
          n < (col === 0 ? 24 : 60);
          n += col === 0 ? 1 : this.minuteStep
        ) {
          const value = String(n).padStart(2, "0");
          let next =
            col === 0 ? `${value}:${parts[1]}` : `${parts[0]}:${value}`;
          if (col === 0 && !this.valid(next)) {
            next = "";
            for (let m = 0; m < 60; m += this.minuteStep) {
              const candidate = `${value}:${String(m).padStart(2, "0")}`;
              if (this.valid(candidate)) {
                next = candidate;
                break;
              }
            }
          }
          const b = this.button(
            value,
            () => {
              this.choose(next);
              this.renderPicker();
              this.position();
              this.picker
                .querySelector(
                  `.time-column:nth-child(${col + 1}) [data-time="${value}"]`,
                )
                ?.focus();
            },
            {
              role: "option",
              "aria-selected": value === parts[col],
              "data-time": value,
            },
          );
          b.disabled = !next || !this.valid(next);
          list.append(b);
        }
        list.addEventListener("keydown", (e) => {
          if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
          e.preventDefault();
          const items = [...list.querySelectorAll("button:not(:disabled)")],
            i = items.indexOf(this.shadowRoot.activeElement);
          const next =
            e.key === "Home"
              ? 0
              : e.key === "End"
                ? items.length - 1
                : Math.max(
                    0,
                    Math.min(
                      items.length - 1,
                      i + (e.key === "ArrowDown" ? 1 : -1),
                    ),
                  );
          items[next]?.focus();
        });
        columns.append(list);
      }
      this.picker.append(columns);
      const footer = this.ownerDocument.createElement("div");
      footer.className = "picker-footer";
      if (!this.hasAttribute("required"))
        footer.append(
          this.button("Очистить", () => {
            this.choose("");
            this.close();
          }),
        );
      footer.append(this.button("Готово", () => this.close()));
      this.picker.append(footer);
      queueMicrotask(() =>
        this.picker
          .querySelectorAll("[aria-selected=true]")
          .forEach((el) => el.scrollIntoView({ block: "nearest" })),
      );
    }
  }
  class Slider extends FormControl {
    static observedAttributes = [
      ...FormControl.observedAttributes,
      "suffix",
      "hide-value",
      "start-label",
      "middle-label",
      "end-label",
      "locale",
    ];
    constructor() {
      super(
        '<div class="slider"><div class="slider-heading"><span class="label"></span><output aria-hidden="true"></output></div><div class="slider-controls"><div class="slider-track"></div><input type="range" part="input"></div><div class="slider-scale"><span></span><span hidden></span><span></span></div><small class="hint"></small><small class="error"></small></div>',
      );
      this.control = this.shadowRoot.querySelector("input");
      this.control.addEventListener("input", () => {
        this._value = this.control.value;
        this.sync();
        this.event("s24-input", { value: this.valueAsNumber });
      });
      this.control.addEventListener("change", () =>
        this.event("s24-change", { value: this.valueAsNumber }),
      );
    }
    get value() {
      return (
        this._value ??
        this.getAttribute("value") ??
        this.getAttribute("min") ??
        "0"
      );
    }
    set value(v) {
      this._value = String(v ?? 0);
      this.sync();
    }
    get valueAsNumber() {
      return Number(this.value);
    }
    set valueAsNumber(v) {
      this.value = v;
    }
    sync() {
      if (!this.control) return;
      this.labels();
      const min = Number(this.getAttribute("min") ?? 0),
        max = Number(this.getAttribute("max") ?? 100),
        step = Number(this.getAttribute("step") ?? 1);
      this.control.min = String(Number.isFinite(min) ? min : 0);
      this.control.max = String(
        Number.isFinite(max) ? Math.max(min, max) : 100,
      );
      this.control.step = String(step > 0 && Number.isFinite(step) ? step : 1);
      this.control.value = this.value;
      this._value = this.control.value;
      this.control.disabled = this.disabled || min === max;
      this.control.setAttribute(
        "aria-label",
        this.getAttribute("label") ||
          this.getAttribute("aria-label") ||
          "Значение",
      );
      let formatter;
      try {
        formatter = new Intl.NumberFormat(
          this.getAttribute("locale") ||
            this.ownerDocument.documentElement.lang ||
            "ru-RU",
        );
      } catch {
        formatter = new Intl.NumberFormat("ru-RU");
      }
      const format = (v) =>
        formatter.format(v) + (this.getAttribute("suffix") || "");
      const text = format(this.valueAsNumber);
      this.control.setAttribute("aria-valuetext", text);
      this.text("output", text);
      const scale = this.shadowRoot.querySelectorAll(".slider-scale span");
      scale[0].textContent =
        this.getAttribute("start-label") ?? format(Number(this.control.min));
      scale[1].textContent = this.getAttribute("middle-label") || "";
      scale[1].hidden = !this.hasAttribute("middle-label");
      scale[2].textContent =
        this.getAttribute("end-label") ?? format(Number(this.control.max));
      this.shadowRoot.querySelector("output").hidden =
        this.hasAttribute("hide-value");
      const span = Number(this.control.max) - Number(this.control.min);
      this.shadowRoot
        .querySelector(".slider-track")
        .style.setProperty(
          "--fill",
          `${span > 0 ? ((this.valueAsNumber - Number(this.control.min)) / span) * 100 : 0}%`,
        );
      this.setForm(this.value);
    }
  }

  class Input extends FormControl {
    static observedAttributes = [
      ...FormControl.observedAttributes,
      "len",
      "hide-native-label",
    ];
    constructor(multiline = false) {
      super(
        `<label class="field"><span class="label"></span>${multiline ? '<textarea part="input"></textarea>' : `<span class="field-control"><input part="input"><button type="button" class="field-clear" aria-label="Очистить" hidden>${coreSVG("close")}</button><button type="button" class="field-reveal" aria-label="Показать пароль" hidden>${coreSVG("visibility")}</button></span>`}<small class="hint"></small><small class="error"></small><small class="field-count" hidden></small></label>`,
      );
      this.control = this.shadowRoot.querySelector("input,textarea");
      this.shadowRoot
        .querySelector(".field-clear")
        ?.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (!this.disabled) this.applyEdit("");
        });
      this.shadowRoot
        .querySelector(".field-reveal")
        ?.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.passwordVisible = !this.passwordVisible;
          this.sync();
        });
      this.control.addEventListener("input", () => {
        this._value = this.control.value;
        this.updateCounter();
        this.validate();
        this.event("s24-input", { value: this.value });
      });
      this.control.addEventListener("change", () =>
        this.event("s24-change", { value: this.value }),
      );
      this.control.addEventListener("click", () => {
        if (mobile(this)) void this.edit();
      });
      this.control.addEventListener("keydown", (e) => {
        if (mobile(this) && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          void this.edit();
        }
      });
    }
    sync() {
      if (!this.control) return;
      this.labels();
      const input = this.control;
      input.value = this.value;
      input.disabled = this.disabled;
      input.required = this.hasAttribute("required");
      input.readOnly = mobile(this);
      if (mobile(this)) input.setAttribute("aria-haspopup", "dialog");
      else input.removeAttribute("aria-haspopup");
      input.setAttribute(
        "aria-label",
        this.getAttribute("label") ||
          this.getAttribute("aria-label") ||
          this.getAttribute("placeholder") ||
          "",
      );
      input.setAttribute(
        "aria-invalid",
        String(Boolean(this.getAttribute("error"))),
      );
      for (const attr of ["placeholder", "min", "max", "step", "maxlength"]) {
        const value = this.getAttribute(attr);
        value === null
          ? input.removeAttribute(attr)
          : input.setAttribute(attr, value);
      }
      if (input.localName === "input")
        input.type = [
          "text",
          "email",
          "tel",
          "url",
          "password",
          "number",
          "search",
          "date",
          "time",
        ].includes(this.getAttribute("type"))
          ? this.getAttribute("type")
          : "text";
      this.updateCounter();
      if (mobile(this) && this.hasAttribute("hide-native-label"))
        this.shadowRoot.querySelector(".label").hidden = true;
      const reveal = this.shadowRoot.querySelector(".field-reveal"),
        clear = this.shadowRoot.querySelector(".field-clear");
      const password = this.getAttribute("type") === "password";
      if (reveal) {
        reveal.hidden = !mobile(this) || !password || this.disabled;
        reveal.setAttribute(
          "aria-label",
          this.passwordVisible ? "Скрыть пароль" : "Показать пароль",
        );
        reveal.innerHTML = coreSVG(
          this.passwordVisible ? "visibility_off" : "visibility",
        );
        if (password && this.passwordVisible) input.type = "text";
      }
      if (clear)
        clear.hidden =
          !mobile(this) ||
          password ||
          this.disabled ||
          !this.value ||
          this.value === "0";
      this.validate();
    }
    updateCounter() {
      const counter = this.shadowRoot.querySelector(".field-count");
      if (!counter) return;
      counter.hidden = !this.hasAttribute("len");
      const limit = Number(this.getAttribute("len"));
      counter.textContent = `${this.value.length}/${limit}`;
      counter.style.color = this.value.length > limit ? "var(--s24-error)" : "";
    }
    validate() {
      this.setForm(this.value);
      if (!this.control) return;
      const readOnly = this.control.readOnly;
      this.control.readOnly = false;
      const flags = {};
      for (const key of [
        "valueMissing",
        "typeMismatch",
        "patternMismatch",
        "tooLong",
        "tooShort",
        "rangeUnderflow",
        "rangeOverflow",
        "stepMismatch",
        "badInput",
        "customError",
      ])
        if (this.control.validity[key]) flags[key] = true;
      const message = this.control.validationMessage;
      this.control.readOnly = readOnly;
      this.internals?.setValidity(flags, message, this.control);
    }
    async edit() {
      if (this.disabled || this.editing) return;
      this.editing = true;
      const inputType = [
        "text",
        "number",
        "email",
        "tel",
        "url",
        "password",
        "search",
      ].includes(this.getAttribute("type"))
        ? this.getAttribute("type")
        : "text";
      const options = {
        value: this.value,
        label: this.getAttribute("label") ?? "",
        description: this.getAttribute("description") ?? "",
        placeholder: this.getAttribute("placeholder") ?? "",
        multiline: this.control.localName === "textarea",
        inputType,
        ...(this.hasAttribute("maxlength")
          ? { maxLength: Number(this.getAttribute("maxlength")) }
          : {}),
      };
      try {
        const context = contextFor(this);
        if (
          context?.sdk?.getCapabilities?.().inputEditor === 1 &&
          context.sdk.editText
        ) {
          const result = await context.sdk.editText(options);
          if (result?.supported) {
            if (!result.cancelled && this.isConnected && !this.disabled)
              this.applyEdit(result.value);
            return;
          }
        }
        this.openWebEditor(options);
      } catch (error) {
        this.event("s24-error", {
          message:
            error instanceof Error ? error.message : "Не удалось открыть ввод",
        });
      } finally {
        this.editing = false;
      }
    }
    applyEdit(value) {
      this.value = value;
      this.event("s24-input", { value: this.value });
      this.event("s24-change", { value: this.value });
    }
    openWebEditor(options) {
      if (this.editor?.open) return;
      const doc = this.ownerDocument,
        view = doc.defaultView;
      const dialog = doc.createElement("dialog");
      dialog.className = "field-editor";
      dialog.setAttribute("aria-label", options.label || "Ввод текста");
      const done = doc.createElement("button");
      done.type = "button";
      done.className = "editor-done";
      done.setAttribute("aria-label", "Завершить ввод");
      done.innerHTML = coreSVG("keyboard_hide");
      const area = doc.createElement("div");
      area.className = "editor-area";
      const heading = doc.createElement("h2");
      heading.textContent = options.label || "Ввод текста";
      const input = doc.createElement(options.multiline ? "textarea" : "input");
      input.value = options.value;
      if (!options.multiline) input.type = options.inputType;
      input.placeholder = options.placeholder;
      input.setAttribute("aria-label", options.label || "Ввод текста");
      if (options.maxLength) input.maxLength = options.maxLength;
      const hint = doc.createElement("p");
      hint.className = "description";
      hint.textContent = options.description;
      area.append(heading, input, hint);
      dialog.append(done, area);
      this.shadowRoot.append(dialog);
      this.editor = dialog;
      const viewport = view.visualViewport;
      const resize = () => {
        dialog.style.height = `${viewport?.height ?? view.innerHeight}px`;
        dialog.style.top = `${viewport?.offsetTop ?? 0}px`;
      };
      const finish = () => {
        this.applyEdit(input.value);
        input.blur();
        dialog.close();
      };
      done.addEventListener("click", finish);
      dialog.addEventListener("cancel", (e) => {
        e.preventDefault();
        finish();
      });
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !options.multiline) {
          e.preventDefault();
          finish();
        }
      });
      dialog.addEventListener("close", () => {
        viewport?.removeEventListener("resize", resize);
        viewport?.removeEventListener("scroll", resize);
        view.removeEventListener("resize", resize);
        dialog.remove();
        this.editor = null;
      });
      viewport?.addEventListener("resize", resize);
      viewport?.addEventListener("scroll", resize);
      view.addEventListener("resize", resize);
      resize();
      dialog.showModal();
      input.focus();
    }
    disconnectedCallback() {
      this.editor?.close();
    }
  }
  class Textarea extends Input {
    constructor() {
      super(true);
    }
  }
  class Choice extends FormControl {
    constructor(kind = "checkbox") {
      super(
        `<label class="choice ${kind === "switch" ? "switch" : ""}"><input type="${kind === "radio" ? "radio" : "checkbox"}" ${kind === "switch" ? 'role="switch"' : ""}><span class="choice-copy"><slot></slot><small class="hint"></small></span></label>`,
      );
      this.kind = kind;
      this.shadowRoot
        .querySelector("slot")
        .addEventListener("slotchange", () => this.sync());
      this.control = this.shadowRoot.querySelector("input");
      if (kind === "checkbox") {
        const mark = this.ownerDocument.createElement("span");
        mark.className = "choice-mark";
        mark.setAttribute("aria-hidden", "true");
        mark.innerHTML = coreSVG("check");
        this.control.after(mark);
      }
      this.control.addEventListener("change", () => {
        this._checked = this.control.checked;
        if (kind === "radio" && this.checked) {
          const group = this.closest("form") ?? this.getRootNode();
          for (const peer of group.querySelectorAll("s24-radio"))
            if (
              peer !== this &&
              peer.getAttribute("name") === this.getAttribute("name")
            )
              peer.checked = false;
        }
        this.sync();
        this.event("s24-change", { checked: this.checked, value: this.value });
      });
    }
    sync() {
      if (!this.control) return;
      this.control.checked = this.checked;
      this.control.disabled = this.disabled;
      this.control.required = this.hasAttribute("required");
      this.control.setAttribute(
        "aria-label",
        this.getAttribute("label") || this.textContent.trim(),
      );
      this.text(".hint", this.getAttribute("description"));
      this.shadowRoot.querySelector(".choice-copy").hidden =
        !this.textContent.trim() && !this.getAttribute("description");
      this.setForm(
        this.checked ? this.value || "on" : null,
        this.hasAttribute("required") && !this.checked,
      );
    }
    formStateRestoreCallback(state) {
      this.checked = state !== null;
    }
  }
  class Switch extends Choice {
    constructor() {
      super("switch");
    }
  }
  class Radio extends Choice {
    constructor() {
      super("radio");
    }
  }
  class Island extends Component {
    static observedAttributes = ["heading", "description"];
    constructor() {
      super(
        '<section class="island" part="island"><header class="island-header"><div><h2 class="island-title"></h2><p class="description"></p></div><slot name="actions"></slot></header><slot></slot><footer class="island-footer"><slot name="footer"></slot></footer></section>',
      );
      this.shadowRoot
        .querySelector("slot[name=footer]")
        .addEventListener("slotchange", () => this.sync());
    }
    connectedCallback() {
      this.sync();
    }
    attributeChangedCallback() {
      this.sync();
    }
    sync() {
      this.text("h2", this.getAttribute("heading"));
      this.text("p", this.getAttribute("description"));
      this.shadowRoot.querySelector("header").hidden =
        !this.hasAttribute("heading") && !this.hasAttribute("description");
      this.shadowRoot.querySelector("p").hidden =
        !this.hasAttribute("description");
      this.shadowRoot.querySelector("footer").hidden =
        !this.querySelector("[slot=footer]");
    }
  }
  class Badge extends Component {
    constructor() {
      super(
        '<style>:host{display:inline-flex;flex-shrink:0;max-width:100%}</style><span class="badge" part="badge"><span class="badge-label"><slot></slot></span></span>',
      );
    }
  }
  class Stack extends Component {
    static observedAttributes = ["direction", "gap", "columns"];
    constructor() {
      super(
        `<style>:host{display:block;container-type:inline-size}.layout{display:grid;gap:var(--s24-gap)}:host([direction=row]) .layout{display:flex;align-items:center;flex-wrap:wrap}::slotted(*){min-width:0}@container(max-width:580px){:host([columns]) .layout{grid-template-columns:1fr!important}}</style><div class="layout"><slot></slot></div>`,
      );
    }
    connectedCallback() {
      this.sync();
    }
    attributeChangedCallback() {
      this.sync();
    }
    sync() {
      const layout = this.shadowRoot.querySelector(".layout");
      layout.style.gap =
        { none: "0", small: "8px", large: "24px" }[this.getAttribute("gap")] ??
        "var(--s24-gap)";
      const n = Number(this.getAttribute("columns"));
      layout.style.gridTemplateColumns =
        Number.isInteger(n) && n > 0 && n <= 6
          ? `repeat(${n},minmax(0,1fr))`
          : "";
    }
  }
  class Well extends Component {
    constructor() {
      super(`<style>
        :host{display:flex;flex-direction:column;min-height:var(--s24-well-min-height);padding:var(--s24-well-padding);border-radius:var(--s24-well-radius);background:var(--s24-well-bg);box-shadow:0 0 0 1px var(--s24-well-outline);overflow:hidden}
        :host([dark]){background:var(--s24-well-dark-bg)}
        :host([no-padding]){padding:0}:host([row]){flex-direction:row}:host([center-y]){align-items:center}:host([space-between]){justify-content:space-between}
        :host([radius=small]){border-radius:var(--s24-well-small-radius)}:host([radius=medium]){border-radius:var(--s24-well-medium-radius)}:host([radius=large]){border-radius:var(--s24-well-large-radius)}:host([radius=rounded]){border-radius:var(--s24-well-rounded-radius)}
        :host([radius=noBorderTopMedium]){border-radius:0 0 var(--s24-well-medium-radius) var(--s24-well-medium-radius)}:host([radius=noBorderBottomMedium]){border-radius:var(--s24-well-medium-radius) var(--s24-well-medium-radius) 0 0}
        ::slotted(*){min-width:0}
      </style><slot></slot>`);
    }
  }
  class Space extends Component {
    static observedAttributes = [
      "top",
      "bottom",
      "left",
      "right",
      "type",
      "flex",
    ];
    constructor() {
      super(
        `<style>:host{display:flex;flex-direction:column;min-width:0}:host([row]){flex-direction:row}:host([center-y]){align-items:center}:host([center-x]){justify-content:center}:host([space-between]){justify-content:space-between}::slotted(*){min-width:0}</style><slot></slot>`,
      );
    }
    connectedCallback() {
      this.sync();
    }
    attributeChangedCallback() {
      this.sync();
    }
    sync() {
      const factors = {
        xxxxs: 1,
        xxxs: 2,
        xxs: 4,
        xs: 6,
        s: 12,
        md: 16,
        xmd: 20,
        lg: 24,
        xlg: 32,
        xxlg: 42,
      };
      const type = ["inner", "padding"].includes(this.getAttribute("type"))
        ? "padding"
        : "margin";
      for (const side of ["top", "bottom", "left", "right"]) {
        const value = this.getAttribute(side);
        const factor = Object.hasOwn(factors, value)
          ? value
          : Object.keys(factors).find((key) => String(factors[key]) === value);
        for (const prefix of ["margin", "padding"])
          this.style.removeProperty(`${prefix}-${side}`);
        if (factor)
          this.style.setProperty(
            `${type}-${side}`,
            `var(--s24-space-${factor})`,
          );
        else if (value === "0")
          this.style.setProperty(`${type}-${side}`, "0px");
      }
      const flex = Number(this.getAttribute("flex"));
      this.style.flex =
        Number.isFinite(flex) && flex > 0 ? String(Math.min(flex, 100)) : "";
    }
  }
  class Screen extends Component {
    constructor() {
      super(
        `<style>:host{display:block;width:100%;min-height:100dvh;background:var(--s24-background);color:var(--s24-text)}:host([padding=standard]){padding:var(--s24-gutter)}:host([tone=surface]){background:var(--s24-well-bg)}</style><slot></slot>`,
      );
    }
  }
  class Icon extends Component {
    static observedAttributes = ["name", "size", "label", "color"];
    constructor() {
      super(
        `<style>:host{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;width:calc(var(--s24-glyph-size,24px)*var(--s24-icon-scale,1));height:calc(var(--s24-glyph-size,24px)*var(--s24-icon-scale,1));line-height:0;color:inherit}svg{display:block;width:100%;height:100%;fill:currentColor}</style><span style="display:contents"></span>`,
      );
      this.request = 0;
    }
    connectedCallback() {
      this.sync();
    }
    attributeChangedCallback() {
      this.sync();
    }
    get icon() {
      return this._icon;
    }
    set icon(value) {
      this._icon = value;
      this.sync();
    }
    sync() {
      const request = ++this.request,
        size = Number(this.getAttribute("size"));
      if (size > 0 && size <= 128)
        this.style.setProperty("--s24-glyph-size", `${size}px`);
      else this.style.removeProperty("--s24-glyph-size");
      const label = this.getAttribute("label");
      if (label) {
        this.setAttribute("role", "img");
        this.setAttribute("aria-label", label);
        this.removeAttribute("aria-hidden");
      } else {
        this.setAttribute("aria-hidden", "true");
        this.removeAttribute("role");
        this.removeAttribute("aria-label");
      }
      const color = this.getAttribute("color");
      this.style.color = color && CSS.supports("color", color) ? color : "";
      const target = this.shadowRoot.querySelector("span"),
        name = this.getAttribute("name");
      const apply = (xml) => {
        if (request !== this.request) return;
        target.innerHTML = safeIcon(xml);
      };
      if (this._icon?.xml) {
        apply(this._icon.xml);
        return;
      }
      const core = coreIcon(name);
      if (core) {
        apply(core);
        return;
      }
      target.replaceChildren();
      if (name)
        materialIcon(name)
          .then(apply)
          .catch(() => {});
    }
  }
  class Typography extends Component {
    static observedAttributes = [
      "variant",
      "variants",
      "text",
      "bold",
      "medium",
      "thin",
      "black",
      "italic",
      "title",
      "inversion",
      "grey",
      "green",
      "blue",
      "red",
      "color",
      "align",
      "left",
      "right",
      "center",
      "list-item",
    ];
    constructor() {
      super(
        `<style>:host{display:block;font-family:var(--s24-font);font-weight:400;color:var(--s24-text);min-width:0}.copy{min-width:0}.list{display:flex;align-items:flex-start;margin-bottom:12px}.list .copy{flex:1}.dot{flex-shrink:0;width:8px;height:8px;border-radius:8px;background:var(--s24-accent);margin-top:6px;margin-right:10px}::slotted(*){font:inherit}</style><div class="content"><span class="dot" hidden></span><span class="copy"><span class="plain" hidden></span><slot></slot></span></div>`,
      );
    }
    connectedCallback() {
      this.sync();
    }
    attributeChangedCallback() {
      this.sync();
    }
    sync() {
      const input =
          this.getAttribute("variants") ||
          this.getAttribute("variant") ||
          "body",
        aliases = { page: "title1", title: "title3" };
      const variant = aliases[input] || input,
        role = Object.hasOwn(typography.mobile, variant) ? variant : "body";
      this.style.fontSize = `var(--s24-type-${kebab(role)}-size)`;
      this.style.lineHeight = `var(--s24-type-${kebab(role)}-line-height)`;
      let weight =
        this.localName === "s24-text" && ["page", "title"].includes(input)
          ? 700
          : 400;
      if (this.hasAttribute("bold")) weight = 700;
      if (this.hasAttribute("medium")) weight = 500;
      if (this.hasAttribute("thin")) weight = 200;
      if (this.hasAttribute("black")) weight = 900;
      const title = this.hasAttribute("title");
      const webHeading =
        this._runtime === "web" &&
        (role.startsWith("title") || role === "largeTitle");
      if (
        webHeading &&
        !this.hasAttribute("medium") &&
        !this.hasAttribute("thin")
      )
        weight = 700;
      if (title) weight = this._runtime === "mobile" ? 800 : 700;
      this.style.fontFamily = title
        ? "var(--s24-native-title-font)"
        : webHeading
          ? "var(--s24-heading-font)"
          : "var(--s24-font)";
      this.style.fontWeight = String(weight);
      this.style.letterSpacing = title
        ? "var(--s24-native-title-tracking)"
        : "0px";
      this.style.fontStyle = this.hasAttribute("italic") ? "italic" : "normal";
      let color =
        (this.localName === "s24-text" && ["page", "title"].includes(input)) ||
        title
          ? "var(--s24-title)"
          : "var(--s24-text)";
      if (this.hasAttribute("inversion")) color = "var(--s24-inverse)";
      if (this.hasAttribute("green") || this.hasAttribute("blue"))
        color = "var(--s24-success)";
      if (this.hasAttribute("red")) color = "var(--s24-error)";
      const custom = this.getAttribute("color");
      if (custom && CSS.supports("color", custom)) color = custom;
      this.style.color = color;
      this.style.opacity = this.hasAttribute("grey") ? ".7" : "";
      this.style.textAlign = this.hasAttribute("left")
        ? "left"
        : this.hasAttribute("right")
          ? "right"
          : this.hasAttribute("center")
            ? "center"
            : ["left", "right", "center"].includes(this.getAttribute("align"))
              ? this.getAttribute("align")
              : "left";
      const list = this.hasAttribute("list-item");
      this.shadowRoot.querySelector(".content").className =
        `content ${list ? "list" : ""}`;
      this.shadowRoot.querySelector(".dot").hidden = !list;
      const text = this.getAttribute("text");
      this.shadowRoot.querySelector(".plain").hidden = text === null;
      this.shadowRoot.querySelector(".plain").textContent = text || "";
      this.shadowRoot.querySelector("slot").hidden = text !== null;
    }
  }
  class Text extends Typography {
    static observedAttributes = [...Typography.observedAttributes, "muted"];
    sync() {
      super.sync();
      if (this.hasAttribute("muted")) {
        this.style.color = "var(--s24-muted)";
        if (this._runtime === "mobile") this.style.opacity = ".7";
      }
    }
  }
  class Divider extends Component {
    constructor() {
      super(
        "<style>:host{display:block;border-top:1px solid var(--s24-border);margin-block:var(--s24-gap)}</style>",
      );
    }
  }
  class Row extends Component {
    static observedAttributes = [
      "heading",
      "description",
      "disabled",
      "interactive",
    ];
    constructor() {
      super(
        `<button class="row" type="button" part="row"><slot name="leading"></slot><span class="row-copy"><span class="row-title"></span><span class="row-description" style="display:block"></span><slot></slot></span><slot name="trailing"></slot>${chevron}</button>`,
      );
    }
    connectedCallback() {
      this.sync();
    }
    attributeChangedCallback() {
      this.sync();
    }
    sync() {
      this.text(".row-title", this.getAttribute("heading"));
      this.text(".row-description", this.getAttribute("description"));
      const b = this.shadowRoot.querySelector("button");
      b.disabled = this.hasAttribute("disabled");
      this.shadowRoot.querySelector(".chevron").hidden =
        !this.hasAttribute("interactive");
    }
  }
  class Empty extends Component {
    static observedAttributes = ["heading", "description", "size"];
    constructor() {
      super(
        `<div class="empty-state"><slot name="icon"><span class="empty-box" aria-hidden="true">${nativeEmptySVG}</span></slot><strong></strong><p></p><slot></slot></div>`,
      );
    }
    connectedCallback() {
      this.sync();
    }
    attributeChangedCallback() {
      this.sync();
    }
    sync() {
      this.text("strong", this.getAttribute("heading"));
      this.text("p", this.getAttribute("description"));
      const size = Number(this.getAttribute("size"));
      if (size > 0) this.style.setProperty("--s24-empty-size", `${size}px`);
      else this.style.removeProperty("--s24-empty-size");
    }
  }
  class Tab extends Component {
    static observedAttributes = ["count"];
    _applyPlatform(runtime) { super._applyPlatform(runtime); this.sync(); }
    connectedCallback() { this.sync(); }
    attributeChangedCallback() { this.sync(); }
    sync() {
      const badge = this.shadowRoot.querySelector('.tab-count');
      if (!badge) return;
      const count = this.getAttribute('count');
      badge.hidden = count === null || count === '';
      badge.textContent = this._runtime === 'mobile' ? `(${count})` : count || '';
    }
    constructor() {
      super(
        '<style>.tab-inner{display:contents}:host{display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--s24-border);border-radius:var(--s24-tab-radius);padding:var(--s24-tab-padding);color:var(--s24-muted);font-size:var(--s24-control-size);white-space:nowrap;flex-shrink:0;cursor:pointer}:host([aria-selected=true]){background:var(--s24-active-bg);border-color:var(--s24-accent);color:var(--s24-active-text)}:host(:focus-visible){outline:2px solid var(--s24-accent);outline-offset:2px}:host([disabled]){opacity:.45;cursor:not-allowed}</style><span class="tab-inner"><slot></slot><span class="tab-count" hidden></span></span>',
      );
    }
  }
  class Tabs extends Component {
    static observedAttributes = ["value", "variant"];
    constructor() {
      super(
        "<style>:host{display:flex;min-width:0;max-width:100%;gap:var(--s24-tab-gap);overflow-x:auto;overflow-y:hidden;overscroll-behavior-x:contain;scrollbar-width:none;padding:3px 0}:host::-webkit-scrollbar{display:none}</style><slot></slot>",
      );
      this.shadowRoot
        .querySelector("slot")
        .addEventListener("slotchange", () => this.sync());
      this.addEventListener("click", (e) => {
        const tab = e.target.closest("s24-tab");
        if (tab && !tab.hasAttribute("disabled")) this.select(tab);
      });
      this.addEventListener("keydown", (e) => this.keydown(e));
    }
    connectedCallback() {
      this.setAttribute("role", "tablist");
      this.setAttribute("aria-orientation", "horizontal");
      this.sync();
    }
    attributeChangedCallback() {
      this.sync();
    }
    get value() {
      return this.getAttribute("value") ?? "";
    }
    set value(v) {
      this.setAttribute("value", v);
    }
    get tabs() {
      return [...this.children].filter((el) => el.localName === "s24-tab");
    }
    sync() {
      const tabs = this.tabs;
      const selected =
        tabs.find(
          (el) =>
            el.getAttribute("value") === this.value &&
            !el.hasAttribute("disabled"),
        ) ?? tabs.find((el) => !el.hasAttribute("disabled"));
      for (const tab of tabs) {
        tab.toggleAttribute("data-segmented", this.getAttribute("variant") === "segmented");
        tab.setAttribute("role", "tab");
        tab.setAttribute("aria-disabled", String(tab.hasAttribute("disabled")));
        tab.setAttribute("aria-selected", String(tab === selected));
        tab.tabIndex = tab === selected ? 0 : -1;
        tab.id ||= `s24-tab-${++sequence}`;
        const id = tab.getAttribute("panel");
        const panel = id ? this.getRootNode().getElementById?.(id) : null;
        if (panel) {
          tab.setAttribute("aria-controls", id);
          panel.setAttribute("role", "tabpanel");
          panel.setAttribute("aria-labelledby", tab.id);
          panel.hidden = tab !== selected;
        }
      }
      if (selected)
        this.ownerDocument.defaultView?.requestAnimationFrame(() => {
          if (this.isConnected && selected.isConnected) this.reveal(selected);
        });
    }
    reveal(tab) {
      if (tab === this.tabs[0]) {
        this.scrollLeft = 0;
        return;
      }
      const area = this.getBoundingClientRect(),
        item = tab.getBoundingClientRect();
      if (item.left < area.left) this.scrollLeft += item.left - area.left;
      else if (item.right > area.right)
        this.scrollLeft += item.right - area.right;
    }
    select(tab) {
      this.value = tab.getAttribute("value") ?? "";
      this.event("s24-change", { value: this.value });
    }
    keydown(e) {
      const tabs = this.tabs.filter((el) => !el.hasAttribute("disabled"));
      let index = tabs.indexOf(e.target);
      if (
        !["ArrowRight", "ArrowLeft", "Home", "End", "Enter", " "].includes(
          e.key,
        )
      )
        return;
      e.preventDefault();
      if (e.key === "Home") index = 0;
      else if (e.key === "End") index = tabs.length - 1;
      else if (e.key === "ArrowRight") index = (index + 1) % tabs.length;
      else if (e.key === "ArrowLeft")
        index = (index - 1 + tabs.length) % tabs.length;
      const tab = tabs[index];
      if (tab) {
        this.select(tab);
        tab.focus();
        this.reveal(tab);
      }
    }
  }
  class Dialog extends Component {
    static observedAttributes = [
      "heading",
      "description",
      "close-label",
      "open",
    ];
    constructor() {
      super(
        `<dialog part="dialog"><header class="dialog-head"><div><h2 id="title"></h2><p class="description" id="description"></p></div><button class="dialog-close" type="button">${coreSVG("close")}</button></header><div class="dialog-body"><slot></slot></div><footer class="dialog-footer"><slot name="footer"></slot></footer></dialog>`,
      );
      this.dialog = this.shadowRoot.querySelector("dialog");
      this.dialog.setAttribute("aria-labelledby", "title");
      this.dialog.setAttribute("aria-describedby", "description");
      this.shadowRoot
        .querySelector("button")
        .addEventListener("click", () => this.close());
      this.dialog.addEventListener("close", () => {
        this.removeAttribute("open");
        this.event("s24-close", { returnValue: this.dialog.returnValue });
      });
      this.dialog.addEventListener("click", (e) => {
        if (e.target === this.dialog) {
          const r = this.dialog.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          )
            this.close();
        }
      });
      this.shadowRoot
        .querySelector("slot[name=footer]")
        .addEventListener("slotchange", () => this.sync());
    }
    connectedCallback() {
      this.sync();
    }
    disconnectedCallback() {
      this.dialog.close();
    }
    attributeChangedCallback() {
      this.sync();
    }
    sync() {
      this.text("h2", this.getAttribute("heading"));
      this.text(".description", this.getAttribute("description"));
      this.shadowRoot.querySelector(".description").hidden =
        !this.hasAttribute("description");
      this.shadowRoot
        .querySelector("button")
        .setAttribute(
          "aria-label",
          this.getAttribute("close-label") || "Закрыть",
        );
      this.shadowRoot.querySelector("footer").hidden =
        !this.querySelector("[slot=footer]");
      if (this.hasAttribute("open") && this.isConnected && !this.dialog.open)
        this.showModal();
      else if (!this.hasAttribute("open") && this.dialog.open)
        this.dialog.close();
    }
    showModal() {
      if (!this.isConnected) return;
      this.dialog.dataset.mobile = String(mobile(this));
      if (!this.dialog.open) this.dialog.showModal();
      if (!this.hasAttribute("open")) this.setAttribute("open", "");
    }
    close(value = "") {
      this.dialog.close(value);
      this.removeAttribute("open");
    }
  }
  class Select extends FormControl {
    constructor() {
      super(
        `<div class="field"><span class="label"></span><button class="select-trigger" type="button" aria-haspopup="listbox" aria-expanded="false"><slot name="leading"></slot><span class="selected"></span>${coreSVG("expand_more", "select-desktop")}${coreSVG("format_list_bulleted", "select-symbol")}${coreSVG("keyboard_arrow_down", "select-dropdown-symbol")}</button><small class="hint"></small><small class="error"></small></div><div class="picker select-picker" popover="auto"><div class="select-search">${coreSVG("search", "search-icon")}<input type="search" class="search" aria-label="Поиск" placeholder="Поиск…"></div><div class="options" role="listbox"></div><div class="empty" hidden></div></div>`,
      );
      this.control = this.shadowRoot.querySelector(".select-trigger");
      this.picker = this.shadowRoot.querySelector(".picker");
      this.search = this.shadowRoot.querySelector(".search");
      this._options = [];
      this.control.addEventListener("click", () => this.open());
      this.search.addEventListener("input", () => this.renderOptions());
      this.picker.addEventListener("toggle", (e) => {
        this.control.setAttribute(
          "aria-expanded",
          String(e.newState === "open"),
        );
      });
      this.picker.addEventListener("keydown", (e) => {
        const buttons = [
          ...this.shadowRoot.querySelectorAll(".option:not(:disabled)"),
        ];
        if (e.key === "Escape") {
          e.preventDefault();
          this.close();
          return;
        }
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          const i = buttons.indexOf(this.shadowRoot.activeElement);
          buttons[
            (i + (e.key === "ArrowDown" ? 1 : -1) + buttons.length) %
              buttons.length
          ]?.focus();
        }
      });
      this.picker.addEventListener("click", (e) => {
        const b = e.target.closest(".option");
        if (b && !b.disabled) {
          this.value = b.dataset.value;
          this.close();
          this.event("s24-change", { value: this.value });
        }
      });
      this.onViewport = () => {
        if (this.picker.matches(":popover-open")) this.position();
      };
    }
    get options() {
      return this._options;
    }
    set options(v) {
      this._options = Array.isArray(v)
        ? v.map((x) => ({ ...x, value: String(x.value) }))
        : [];
      this.sync();
    }
    connectedCallback() {
      this.sync();
      this.ownerDocument.defaultView.addEventListener(
        "resize",
        this.onViewport,
      );
      this.ownerDocument.addEventListener("scroll", this.onViewport, true);
    }
    disconnectedCallback() {
      this.picker.hidePopover();
      this.ownerDocument.defaultView.removeEventListener(
        "resize",
        this.onViewport,
      );
      this.ownerDocument.removeEventListener("scroll", this.onViewport, true);
    }
    sync() {
      if (!this.control) return;
      this.labels();
      this.control.disabled = this.disabled;
      const selectedLabel =
        this.options.find((o) => o.value === this.value)?.label ??
        this.getAttribute("placeholder") ??
        "Выберите значение";
      const fieldLabel =
        this.getAttribute("label") || this.getAttribute("aria-label");
      this.control.setAttribute(
        "aria-label",
        fieldLabel ? `${fieldLabel}: ${selectedLabel}` : selectedLabel,
      );
      this.control.setAttribute(
        "aria-invalid",
        String(Boolean(this.getAttribute("error"))),
      );
      this.text(
        ".selected",
        this.options.find((o) => o.value === this.value)?.label ??
          this.getAttribute("placeholder") ??
          "Выберите значение",
      );
      this.setForm(this.value, this.hasAttribute("required") && !this.value);
      if (this.picker.matches(":popover-open")) this.renderOptions();
    }
    renderOptions() {
      const query = this.search.value.trim().toLocaleLowerCase();
      const list = this.shadowRoot.querySelector(".options");
      list.replaceChildren();
      for (const item of this.options.filter((o) =>
        `${o.label} ${o.description ?? ""}`.toLocaleLowerCase().includes(query),
      )) {
        const b = this.ownerDocument.createElement("button");
        b.type = "button";
        b.className = "option";
        b.dataset.value = item.value;
        b.setAttribute("role", "option");
        b.setAttribute("aria-selected", String(item.value === this.value));
        b.disabled = Boolean(item.disabled);
        const text = this.ownerDocument.createElement("span");
        const label = this.ownerDocument.createElement("span");
        label.className = "option-label";
        label.textContent = item.label;
        text.append(label);
        b.append(text);
        if (item.description) {
          const small = this.ownerDocument.createElement("small");
          small.textContent = item.description;
          text.append(small);
        }
        list.append(b);
      }
      this.text(
        ".empty",
        this.getAttribute("empty-text") || "Ничего не найдено",
      );
      this.shadowRoot.querySelector(".empty").hidden = Boolean(
        list.children.length,
      );
    }
    position() {
      const r = this.control.getBoundingClientRect();
      const view = this.ownerDocument.defaultView;
      this.picker.dataset.mobile = String(mobile(this));
      this.picker.style.width = `${Math.min(r.width, view.innerWidth - 24)}px`;
      this.picker.style.left = `${Math.max(12, Math.min(r.left, view.innerWidth - r.width - 12))}px`;
      this.picker.style.top = `${r.bottom + 8}px`;
      const height = this.picker.getBoundingClientRect().height;
      if (r.bottom + height + 20 > view.innerHeight && r.top > height + 12)
        this.picker.style.top = `${r.top - height - 8}px`;
    }
    async open() {
      if (this.disabled || this.selecting) return;
      const context = contextFor(this);
      if (
        mobile(this) &&
        context?.sdk?.getCapabilities?.().nativeSelect === 1 &&
        context.sdk.selectOption
      ) {
        this.selecting = true;
        this.control.setAttribute("aria-expanded", "true");
        try {
          const result = await context.sdk.selectOption({
            value: this.value,
            label:
              this.getAttribute("label") ||
              this.getAttribute("aria-label") ||
              "",
            description: this.getAttribute("description") || "",
            options: this.options.map((o) => ({
              value: String(o.value),
              label: String(o.label ?? ""),
              ...(o.description == null
                ? {}
                : { description: String(o.description) }),
              disabled: Boolean(o.disabled),
            })),
          });
          if (result?.supported) {
            if (
              !result.cancelled &&
              this.isConnected &&
              !this.disabled &&
              this.options.some((o) => o.value === result.value && !o.disabled)
            ) {
              this.value = result.value;
              this.event("s24-change", { value: this.value });
            }
            return;
          }
        } catch (error) {
          this.event("s24-error", {
            message:
              error instanceof Error
                ? error.message
                : "Не удалось открыть выбор",
          });
          return;
        } finally {
          this.selecting = false;
          this.control.setAttribute("aria-expanded", "false");
        }
      }
      this.search.value = "";
      this.renderOptions();
      this.picker.dataset.mobile = String(mobile(this));
      this.picker.showPopover();
      this.position();
      this.search.focus();
    }
    close() {
      this.picker.hidePopover();
      this.control.focus();
    }
  }
  const components = {
    ...widgetComponents({ Component, contextFor, mobile, coreSVG }),
    ...feedbackComponents({ Component, contextFor, mobile }),
    ...sheetComponents({ Component, contextFor, mobile }),
    ...editorComponents({ Component, contextFor, mobile }),
    "s24-icon": Icon,
    "s24-typography": Typography,
    "s24-button": Button,
    "s24-circle-button": CircleButton,
    "s24-search": Search,
    "s24-input": Input,
    "s24-textarea": Textarea,
    "s24-checkbox": Choice,
    "s24-radio": Radio,
    "s24-switch": Switch,
    "s24-select": Select,
    "s24-date-picker": DatePicker,
    "s24-time-picker": TimePicker,
    "s24-slider": Slider,
    "s24-island": Island,
    "s24-well": Well,
    "s24-space": Space,
    "s24-screen": Screen,
    "s24-stack": Stack,
    "s24-text": Text,
    "s24-badge": Badge,
    "s24-divider": Divider,
    "s24-row": Row,
    "s24-empty": Empty,
    "s24-tabs": Tabs,
    "s24-tab": Tab,
    "s24-dialog": Dialog,
  };
  for (const [name, component] of Object.entries(components))
    if (!registry.get(name))
      registry.define(
        name,
        class extends component {
          connectedCallback() {
            this._applyPlatform(contextFor(this)?.runtime);
            super.connectedCallback?.();
          }
        },
      );
}
