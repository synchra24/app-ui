import { sanitizeRichText } from "./rich-text.js";
export function editorComponents({ Component, contextFor, mobile }) {
  class TextEditor extends Component {
    static formAssociated = true;
    static observedAttributes = [
      "value",
      "label",
      "placeholder",
      "disabled",
      "readonly",
      "name",
    ];
    constructor() {
      super(
        `<style>:host{display:block}.label{padding:0;margin-bottom:10px;font-size:var(--s24-label-size);color:var(--s24-muted)}.editor-shell{border:1px solid var(--s24-border);border-radius:var(--s24-island-radius);overflow:hidden;background:var(--s24-field-bg)}.editor-toolbar{display:flex;flex-wrap:wrap;gap:6px;padding:10px;border-bottom:1px solid var(--s24-border);background:var(--s24-surface)}.editor-toolbar button{width:36px;height:36px;min-height:0;padding:0;border:1px solid transparent;border-radius:12px;background:var(--s24-button-bg);color:var(--s24-muted)}.editor-toolbar button:hover{color:var(--s24-accent);border-color:var(--s24-accent)}.editor-content{min-height:240px;padding:18px 22px;font-size:var(--s24-body-size);line-height:1.62;outline:none;overflow:auto;overflow-wrap:anywhere}.editor-content:empty:before{content:attr(data-placeholder);color:var(--s24-muted);pointer-events:none}.editor-content p{margin:0 0 12px}.editor-content img{max-width:100%;height:auto}.editor-content table{border-collapse:collapse;width:100%}.editor-content td,.editor-content th{border:1px solid var(--s24-border);padding:8px}:host([data-native=true]) .editor-toolbar{display:none}:host([data-native=true]) .editor-shell{border:0;border-radius:calc(20px * var(--s24-native-icon-scale));background:var(--s24-native-field-grey);box-shadow:0 0 0 1px var(--s24-island-border)}:host([data-native=true]) .editor-content{min-height:calc(140px * var(--s24-native-icon-scale));padding:10px;font-size:var(--s24-type-body-size);line-height:var(--s24-type-body-line-height);cursor:text}.editor-error{color:var(--s24-error);font-size:var(--s24-caption-size)}</style><div class="label"></div><div class="editor-shell"><div class="editor-toolbar" role="toolbar" aria-label="Форматирование документа"></div><div class="editor-content" role="textbox" aria-multiline="true"></div></div><p class="editor-error" role="alert" hidden></p>`
      );
      this.internals = this.attachInternals?.();
      this._value = "";
      this.control = this.shadowRoot.querySelector(".editor-content");
      const tools = [
        ["formatBlock", "h1", "format_h1", "Заголовок 1"],
        ["formatBlock", "h2", "format_h2", "Заголовок 2"],
        ["bold", "", "format_bold", "Жирный"],
        ["italic", "", "format_italic", "Курсив"],
        ["underline", "", "format_underlined", "Подчеркнутый"],
        ["strikeThrough", "", "format_strikethrough", "Зачеркнутый"],
        ["justifyLeft", "", "format_align_left", "По левому краю"],
        ["justifyCenter", "", "format_align_center", "По центру"],
        ["justifyRight", "", "format_align_right", "По правому краю"],
        [
          "insertUnorderedList",
          "",
          "format_list_bulleted",
          "Маркированный список",
        ],
        [
          "insertOrderedList",
          "",
          "format_list_numbered",
          "Нумерованный список",
        ],
        ["createLink", "", "link", "Ссылка"],
        ["image", "", "add_photo_alternate", "Изображение"],
        ["table", "", "table", "Таблица"],
        ["formatBlock", "blockquote", "format_quote", "Цитата"],
        ["formatBlock", "pre", "code", "Код"],
        ["removeFormat", "", "ink_eraser", "Очистить форматирование"],
      ];
      for (const [command, value, icon, label] of tools) {
        const button = document.createElement("button");
        button.type = "button";
        button.title = label;
        button.setAttribute("aria-label", label);
        const glyph = document.createElement("s24-icon");
        glyph.setAttribute("name", icon);
        glyph.setAttribute("size", "17");
        button.append(glyph);
        button.addEventListener("mousedown", (e) => e.preventDefault());
        button.addEventListener(
          "click",
          () => void this.command(command, value)
        );
        this.shadowRoot.querySelector(".editor-toolbar").append(button);
      }
      this.control.addEventListener("click", () => {
        if (mobile(this)) void this.open();
      });
      this.control.addEventListener("keydown", (e) => {
        if (mobile(this) && ["Enter", " "].includes(e.key)) {
          e.preventDefault();
          void this.open();
        }
      });
      this.control.addEventListener("input", () => {
        this._value = sanitizeRichText(this.control.innerHTML);
        this.renderedValue = this._value;
        this.internals?.setFormValue(this._value);
        this.event("s24-input", { value: this._value });
      });
      this.control.addEventListener("blur", () => {
        if (!mobile(this)) {
          this._value = this.value;
          this.internals?.setFormValue(this.value);
          this.event("s24-change", { value: this.value });
        }
      });
      this.control.addEventListener("paste", (e) => {
        if (mobile(this)) return;
        e.preventDefault();
        const html = e.clipboardData?.getData("text/html");
        const plain = e.clipboardData?.getData("text/plain") || "";
        document.execCommand(
          html ? "insertHTML" : "insertText",
          false,
          html ? sanitizeRichText(html) : plain
        );
      });
    }
    connectedCallback() {
      if (this.hasAttribute("value"))
        this._value = sanitizeRichText(this.getAttribute("value"));
      this.sync();
    }
    attributeChangedCallback(name) {
      if (name === "value")
        this._value = sanitizeRichText(this.getAttribute("value"));
      this.sync();
    }
    _applyPlatform(runtime) {
      super._applyPlatform(runtime);
      this.dataset.native = String(runtime === "mobile");
      this.sync();
    }
    get value() {
      return this.control && !mobile(this)
        ? sanitizeRichText(this.control.innerHTML)
        : this._value;
    }
    set value(value) {
      this._value = sanitizeRichText(value);
      this.renderedValue = undefined;
      this.sync();
    }
    formResetCallback() {
      this.value = this.getAttribute("value") || "";
    }
    formDisabledCallback(disabled) {
      this.formDisabled = disabled;
      this.sync();
    }
    sync() {
      if (!this.control) return;
      const native = mobile(this),
        disabled = this.hasAttribute("disabled") || this.formDisabled,
        readonly = this.hasAttribute("readonly");
      this.text(".label", this.getAttribute("label"));
      this.shadowRoot.querySelector(".label").hidden =
        !this.hasAttribute("label");
      this.control.setAttribute(
        "aria-label",
        this.getAttribute("label") || "Текстовый редактор"
      );
      this.control.setAttribute("aria-disabled", String(!!disabled));
      this.control.setAttribute("aria-readonly", String(!!readonly));
      this.control.dataset.placeholder =
        this.getAttribute("placeholder") || "Добавьте описание…";
      this.control.contentEditable = String(!native && !disabled && !readonly);
      this.control.tabIndex = disabled ? -1 : 0;
      if (this.renderedValue !== this._value) {
        this.control.innerHTML = this._value;
        this.renderedValue = this._value;
      }
      for (const button of this.shadowRoot.querySelectorAll("button"))
        button.disabled = disabled || readonly;
      this.internals?.setFormValue(disabled ? null : this.value);
    }
    async open() {
      if (
        this.hasAttribute("disabled") ||
        this.hasAttribute("readonly") ||
        this.opening
      )
        return;
      const sdk = contextFor(this)?.sdk;
      if (!mobile(this)) {
        this.control.focus();
        return;
      }
      this.opening = true;
      try {
        if (!sdk?.editRichText)
          throw new Error(
            sdk
              ? "Для редактирования обновите приложение Synchra24"
              : "Нативный редактор доступен внутри приложения Synchra24"
          );
        const result = await sdk.editRichText({
          value: this.value,
          label: this.getAttribute("label") || "Текстовый редактор",
          placeholder: this.getAttribute("placeholder") || "",
        });
        if (result?.supported === false)
          throw new Error("Для редактирования обновите приложение Synchra24");
        if (
          this.isConnected &&
          !this.hasAttribute("disabled") &&
          !result?.cancelled
        ) {
          this.value = result.value || "";
          this.event("s24-change", { value: this.value });
        }
      } catch (error) {
        this.text(".editor-error", error.message);
        this.shadowRoot.querySelector(".editor-error").hidden = false;
        this.event("s24-error", { message: error.message });
      } finally {
        this.opening = false;
      }
    }
    async command(command, value) {
      if (this.hasAttribute("disabled") || this.hasAttribute("readonly"))
        return;
      this.control.focus();
      if (command === "createLink") {
        value = prompt("Вставьте ссылку") || "";
        if (!/^(https?:\/\/|mailto:|tel:|\/|#)/i.test(value)) return;
      }
      if (command === "image") {
        const sdk = contextFor(this)?.sdk;
        if (sdk?.capturePhoto) {
          const result = await sdk.capturePhoto({ max_files: 1 });
          const item = result.items?.[0];
          const src = item?.preview || item?.url;
          if (src)
            document.execCommand(
              "insertHTML",
              false,
              sanitizeRichText(`<img src="${src}">`)
            );
        } else {
          this.event("s24-error", {
            message: "Добавление изображений доступно внутри Synchra24",
          });
        }
        return;
      }
      if (command === "table") {
        const rows = Math.max(
            1,
            Math.min(12, Number(prompt("Количество строк", "3")) || 3)
          ),
          cols = Math.max(
            1,
            Math.min(8, Number(prompt("Количество столбцов", "3")) || 3)
          );
        document.execCommand(
          "insertHTML",
          false,
          `<table><tbody>${Array.from(
            { length: rows },
            () => `<tr>${"<td><br></td>".repeat(cols)}</tr>`
          ).join("")}</tbody></table><p><br></p>`
        );
      } else document.execCommand(command, false, value);
      this._value = sanitizeRichText(this.control.innerHTML);
      this.renderedValue = this._value;
      this.internals?.setFormValue(this.value);
      this.event("s24-change", { value: this.value });
    }
  }
  return { "s24-text-editor": TextEditor };
}
