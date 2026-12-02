/** Native references: components/Info and components/ProgressBar. Web: shared ProgressBar and DialogChrome. */
export function feedbackComponents({ Component, contextFor, mobile }) {
  class Info extends Component {
    static observedAttributes = ["heading", "description", "label", "disabled"];
    constructor() {
      super(
        `<style>:host{display:inline-flex;vertical-align:middle}.info-trigger{width:28px;height:28px;min-height:0;padding:2px;border:0;background:transparent;color:var(--s24-muted);border-radius:var(--s24-item-radius)}:host([data-native=true]) .info-trigger{width:calc(28px * var(--s24-native-icon-scale));height:calc(28px * var(--s24-native-icon-scale));border-radius:50%;background:var(--s24-island-bg);box-shadow:0 0 0 1px var(--s24-island-border)}.info-copy{white-space:pre-wrap;color:var(--s24-muted);font-size:var(--s24-body-size);font-weight:400}</style><button type="button" class="info-trigger"><s24-icon name="info" size="24"></s24-icon></button><s24-dialog><div class="info-copy"></div></s24-dialog><slot hidden></slot>`
      );
      this.shadowRoot
        .querySelector("button")
        .addEventListener("click", () => void this.open());
      this.shadowRoot
        .querySelector("slot")
        .addEventListener("slotchange", () => this.sync());
      this.shadowRoot
        .querySelector("s24-dialog")
        .addEventListener("s24-close", () => this.event("s24-close", {}));
    }
    connectedCallback() {
      this.sync();
    }
    attributeChangedCallback() {
      this.sync();
    }
    _applyPlatform(runtime) {
      super._applyPlatform(runtime);
      this.dataset.native = String(runtime === "mobile");
    }
    sync() {
      this.shadowRoot.querySelector("button").disabled =
        this.hasAttribute("disabled");
      this.shadowRoot
        .querySelector("button")
        .setAttribute(
          "aria-label",
          this.getAttribute("label") ||
            this.getAttribute("heading") ||
            "Информация"
        );
      this.shadowRoot
        .querySelector("s24-dialog")
        .setAttribute("heading", this.getAttribute("heading") || "Информация");
      this.text(
        ".info-copy",
        this.getAttribute("description") || this.textContent.trim()
      );
    }
    async open() {
      if (this.hasAttribute("disabled") || this.opening) return;
      this.opening = true;
      try {
        const sdk = contextFor(this)?.sdk;
        if (mobile(this) && sdk) {
          if (!sdk.showInfo)
            throw new Error(
              "Для просмотра информации обновите приложение Synchra24"
            );
          const result = await sdk.showInfo({
            title: this.getAttribute("heading") || "",
            description:
              this.getAttribute("description") || this.textContent.trim(),
          });
          if (result?.supported === false)
            throw new Error(
              "Для просмотра информации обновите приложение Synchra24"
            );
          this.event("s24-close", {});
          return;
        }
        this.sync();
        this.shadowRoot.querySelector("s24-dialog").showModal();
      } catch (error) {
        this.event("s24-error", {
          message:
            error instanceof Error
              ? error.message
              : "Не удалось открыть информацию",
        });
      } finally {
        this.opening = false;
      }
    }
  }
  class Progress extends Component {
    static observedAttributes = [
      "value",
      "max",
      "state",
      "steps",
      "height",
      "label",
      "color",
    ];
    constructor() {
      super(
        `<style>:host{display:block;width:100%}.progress{height:10px;border-radius:999px;background:var(--s24-border);overflow:hidden}.fill{display:block;height:100%;width:0;border-radius:inherit;background:var(--s24-accent);transition:width 200ms linear}:host([data-native=true]) .progress{height:calc(12px * var(--s24-native-icon-scale))}@media(prefers-reduced-motion:reduce){.fill{transition:none}}</style><div class="progress" role="progressbar"><i class="fill"></i></div>`
      );
    }
    connectedCallback() {
      this.sync();
    }
    attributeChangedCallback() {
      this.sync();
    }
    _applyPlatform(runtime) {
      super._applyPlatform(runtime);
      this.dataset.native = String(runtime === "mobile");
      this.sync();
    }
    get value() {
      return Number(
        this.getAttribute("value") ?? this.getAttribute("state") ?? 0
      );
    }
    set value(v) {
      this.setAttribute("value", String(v));
    }
    sync() {
      const raw = this.value,
        value = Number.isFinite(raw) ? Math.max(0, raw) : 0;
      const rawMax = Number(
          this.getAttribute("max") ?? this.getAttribute("steps") ?? 100
        ),
        max = Number.isFinite(rawMax) && rawMax > 0 ? rawMax : 0;
      const ratio = max ? Math.min(1, value / max) : value > 0 ? 1 : 0;
      const track = this.shadowRoot.querySelector(".progress"),
        fill = this.shadowRoot.querySelector(".fill");
      track.setAttribute("aria-valuemin", "0");
      track.setAttribute("aria-valuemax", String(max || 1));
      track.setAttribute(
        "aria-valuenow",
        String(max ? Math.min(max, value) : ratio)
      );
      track.setAttribute(
        "aria-label",
        this.getAttribute("label") || "Прогресс"
      );
      const height = Number(this.getAttribute("height"));
      track.style.height =
        height > 0 && Number.isFinite(height) ? `${height}px` : "";
      fill.style.width = `${ratio * 100}%`;
      fill.style.backgroundColor = this.getAttribute("color") || "";
    }
  }
  return { "s24-info": Info, "s24-progress": Progress };
}
