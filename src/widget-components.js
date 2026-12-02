import { widgetStyles, recorderStyles } from "./widget-styles.js";

let localSequence = 0;
const attachmentID = () =>
  globalThis.crypto?.randomUUID?.() ||
  `attachment-${Date.now()}-${++localSequence}`;
const positiveIDs = (value) => [
  ...new Set(
    (Array.isArray(value) ? value : []).filter(
      (id) => Number.isSafeInteger(id) && id > 0
    )
  ),
];
const limit = (element, name, fallback) => {
  const n = Number(element.getAttribute(name));
  return Number.isSafeInteger(n) && n > 0 ? n : fallback;
};
const safeURL = (value) =>
  typeof value === "string" &&
  /^(https?:\/\/|blob:|data:image\/(png|jpeg|webp|gif);base64,)/i.test(value)
    ? value
    : "";
const copy = (value) => ({ ...value });

export function widgetComponents({ Component, contextFor, mobile, coreSVG }) {
  class Widget extends Component {
    static observedAttributes = [
      "disabled",
      "label",
      "description",
      "error",
      "max",
      "max-size",
    ];
    constructor(template) {
      super(
        `<style>${widgetStyles}${recorderStyles}</style>${template}<p class="widget-error" role="alert" hidden></p>`
      );
      this.busy = false;
      this.generation = 0;
    }
    _applyPlatform(runtime) {
      super._applyPlatform(runtime);
      this.dataset.mobile = String(runtime === "mobile");
      this.sync?.();
    }
    get disabled() {
      return this.hasAttribute("disabled");
    }
    set disabled(value) {
      this.toggleAttribute("disabled", !!value);
    }
    get sdk() {
      return contextFor(this)?.sdk;
    }
    connectedCallback() {
      this.sync();
    }
    disconnectedCallback() {
      this.generation++;
    }
    attributeChangedCallback() {
      this.sync();
    }
    clearError() {
      this.text(".widget-error", this.getAttribute("error"));
      this.shadowRoot.querySelector(".widget-error").hidden =
        !this.getAttribute("error");
    }
    fail(error) {
      const message =
        error instanceof Error
          ? error.message
          : "Не удалось выполнить действие";
      this.text(".widget-error", message);
      this.shadowRoot.querySelector(".widget-error").hidden = false;
      this.event("s24-error", { message });
    }
    async run(action) {
      if (this.busy || this.disabled) return;
      this.busy = true;
      this.clearError();
      const generation = this.generation;
      this.sync();
      this.event("s24-busy", { busy: true });
      try {
        await action(
          () =>
            this.isConnected && generation === this.generation && !this.disabled
        );
      } catch (error) {
        if (this.isConnected && generation === this.generation)
          this.fail(error);
      } finally {
        this.busy = false;
        if (this.isConnected) {
          this.sync();
          this.event("s24-busy", { busy: false });
        }
      }
    }
    labels() {
      const heading = this.shadowRoot.querySelector(".widget-label");
      if (heading) {
        heading.textContent = this.getAttribute("label") || this.defaultLabel;
        heading.hidden = !heading.textContent;
      }
      const desc = this.shadowRoot.querySelector(".widget-description");
      if (desc) {
        desc.textContent = this.getAttribute("description") || "";
        desc.hidden = !desc.textContent;
      }
      this.setAttribute("aria-busy", String(this.busy));
      for (const b of this.shadowRoot.querySelectorAll(
        "button,s24-circle-button"
      ))
        b.disabled = this.busy || this.disabled;
    }
  }
  class Employees extends Widget {
    constructor() {
      super(
        `<div class="employee-head"><div><div class="widget-label"></div><strong class="employee-summary"></strong></div><s24-button class="employee-web-add" variant="secondary"><s24-icon name="group" size="18"></s24-icon>Выбрать</s24-button></div><div class="employee-chips"></div><p class="employee-empty">Исполнители пока не выбраны.</p><p class="widget-description" hidden></p><s24-dialog heading="Выбрать сотрудников"><div class="employee-search"><s24-search placeholder="Поиск по сотрудникам…" aria-label="Поиск по сотрудникам"></s24-search></div><div class="employee-options"></div><s24-button slot="footer" rounded block>Применить</s24-button></s24-dialog>`
      );
      this._value = [];
      this._employees = [];
      this.defaultLabel = "Сотрудники";
      this.shadowRoot
        .querySelector(".employee-web-add")
        .addEventListener("click", () => void this.open());
      this.shadowRoot
        .querySelector(".employee-chips")
        .addEventListener("click", (e) => {
          const remove = e.target.closest("[data-remove]");
          if (remove && !this.busy && !this.disabled) {
            this.value = this.value.filter(
              (id) => id !== Number(remove.dataset.remove)
            );
            this.changed();
          } else if (
            e.target.closest("[data-add]") ||
            e.target.closest(".employee-chip")
          )
            void this.open();
        });
      this.shadowRoot
        .querySelector("s24-search")
        .addEventListener("s24-input", (e) => {
          e.stopPropagation();
          this.options();
        });
      this.shadowRoot
        .querySelector("s24-dialog s24-button")
        .addEventListener("click", () => {
          if (this.disabled) return;
          this.value = this.draft;
          this.shadowRoot.querySelector("s24-dialog").close();
          this.changed();
        });
    }
    get value() {
      return [...this._value];
    }
    set value(value) {
      this._value = positiveIDs(value);
      this.sync();
    }
    get employees() {
      return this._employees.map(copy);
    }
    set employees(value) {
      this._employees = (Array.isArray(value) ? value : [])
        .filter((p) => Number.isSafeInteger(p.profile_id) && p.profile_id > 0)
        .map(copy);
      this.sync();
    }
    changed() {
      this.event("s24-change", {
        value: this.value,
        employees: this.employees.filter((p) =>
          this._value.includes(p.profile_id)
        ),
      });
    }
    sync() {
      if (!this.shadowRoot || !this._value) return;
      this.labels();
      this.shadowRoot.querySelector(".employee-web-add").disabled =
        this.disabled || this.busy;
      const chips = this.shadowRoot.querySelector(".employee-chips");
      chips.replaceChildren();
      const native = mobile(this);
      this.shadowRoot.querySelector(".widget-label").textContent = native
        ? `${this.getAttribute("label") || this.defaultLabel} (${
            this._value.length
          })`
        : this.getAttribute("label") || this.defaultLabel;
      this.text(
        ".employee-summary",
        this._value.length
          ? `${this._value.length} выбрано`
          : "Выберите сотрудников"
      );
      this.shadowRoot.querySelector(".employee-empty").hidden =
        native || !!this._value.length;
      for (const [index, id] of this._value.entries()) {
        if (native && index >= 5) break;
        const person = this._employees.find((p) => p.profile_id === id);
        const chip = document.createElement("span");
        chip.className = "employee-chip";
        if (native) {
          chip.setAttribute("role", "button");
          chip.tabIndex = this.disabled || this.busy ? -1 : 0;
          chip.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              void this.open();
            }
          });
        }
        const avatar = document.createElement("span");
        avatar.className = "employee-avatar";
        const name = person?.name || `Сотрудник № ${id}`;
        chip.setAttribute("aria-label", name);
        avatar.textContent = name
          .split(/\s+/)
          .slice(0, 2)
          .map((s) => s[0] || "")
          .join("");
        const url = safeURL(person?.avatar);
        if (url) {
          const img = document.createElement("img");
          img.src = url;
          img.alt = "";
          avatar.replaceChildren(img);
        }
        const text = document.createElement("span");
        text.className = "employee-copy";
        const title = document.createElement("strong");
        const parts = name.split(/\s+/);
        title.textContent =
          native && this._value.length === 1 && parts.length >= 2
            ? `${parts[0]} ${parts
                .slice(1, 3)
                .map((p) => p[0] + ".")
                .join("")}`
            : name;
        const position = document.createElement("small");
        position.textContent = person?.position || "";
        text.append(title, position);
        if (native && this._value.length !== 1) text.hidden = true;
        chip.append(avatar, text);
        chips.append(chip);
      }
      if (native && this._value.length > 5) {
        const count = document.createElement("span");
        count.className = "employee-overflow";
        count.textContent = `+${this._value.length - 5}`;
        chips.append(count);
      }
      const button = document.createElement("s24-circle-button");
      button.setAttribute("icon", "add");
      button.setAttribute("size", "medium");
      button.setAttribute("label", "Добавить сотрудников");
      button.dataset.add = "";
      button.disabled = this.disabled || this.busy;
      chips.append(button);
    }
    options() {
      const root = this.shadowRoot.querySelector(".employee-options");
      root.replaceChildren();
      const query = this.shadowRoot
        .querySelector("s24-search")
        .value.toLocaleLowerCase();
      const people = this._employees.filter((p) =>
        `${p.name} ${p.position || ""}`.toLocaleLowerCase().includes(query)
      );
      for (const person of people) {
        const row = document.createElement("s24-checkbox");
        row.setAttribute("label", person.name);
        row.textContent = person.name;
        row.setAttribute("description", person.position || "");
        row.checked = this.draft.includes(person.profile_id);
        row.disabled =
          this.disabled ||
          (!row.checked && this.draft.length >= limit(this, "max", 500));
        row.addEventListener("s24-change", (e) => {
          e.stopPropagation();
          this.draft = e.detail.checked
            ? positiveIDs([...this.draft, person.profile_id])
            : this.draft.filter((id) => id !== person.profile_id);
          this.options();
        });
        root.append(row);
      }
      if (!people.length) {
        const p = document.createElement("p");
        p.textContent = this._employees.length
          ? "Ничего не найдено"
          : "Передайте список сотрудников в свойство employees или откройте сервис в Synchra24.";
        root.append(p);
      }
    }
    async open() {
      return this.run(async (active) => {
        if (this.sdk?.selectEmployees) {
          const result = await this.sdk.selectEmployees({
            profile_ids: this.value,
            all_users: !this.hasAttribute("subordinates-only"),
            max_selected: limit(this, "max", 500),
          });
          if (result?.supported !== false) {
            if (active() && !result?.cancelled) {
              const ids = positiveIDs(result.profile_ids);
              if (ids.length > limit(this, "max", 500))
                throw new Error("Превышено допустимое число сотрудников");
              if (result.employees) {
                const byID = new Map(
                  this._employees.map((p) => [p.profile_id, p])
                );
                for (const p of result.employees) byID.set(p.profile_id, p);
                this.employees = [...byID.values()];
              }
              this.value = ids;
              this.changed();
            }
            return;
          }
        } else if (mobile(this) && this.sdk?.selectEmployeeProfiles) {
          const result = await this.sdk.selectEmployeeProfiles({
            profile_ids: this.value,
            all_users: !this.hasAttribute("subordinates-only"),
          });
          if (
            active() &&
            !result?.cancelled &&
            Array.isArray(result?.profile_ids)
          ) {
            this.value = result.profile_ids;
            this.changed();
          }
          return;
        }
        if (active()) {
          this.draft = this.value;
          this.options();
          this.shadowRoot.querySelector("s24-dialog").showModal();
        }
      });
    }
  }
  class Attachments extends Widget {
    constructor(kind = "file") {
      super(
        `<section class="attachments"><div class="attachments-head"><div><div class="widget-label"></div><p class="widget-description" hidden></p></div><s24-circle-button icon="add" label="Добавить файл" size="medium" class="file-add"></s24-circle-button></div><s24-button class="attachment-web-add" size="small" variant="secondary"><s24-icon name="attach_file" size="18"></s24-icon>Добавить</s24-button><div class="attachments-list"></div><button type="button" class="photo-add"><span class="photo-symbol"><s24-icon name="photo_camera" size="30"></s24-icon></span><span>Добавить фото</span></button><input type="file" hidden><div class="attachment-empty">Файлы пока не добавлены</div><p class="attachment-help"></p></section>`
      );
      this.kind = kind;
      this._value = [];
      this.urls = new Set();
      this.defaultLabel = kind === "photo" ? "" : "Прикрепленные файлы";
      this.shadowRoot
        .querySelector(".attachment-web-add")
        .addEventListener("click", () => void this.add());
      this.shadowRoot
        .querySelector(".file-add")
        .addEventListener("click", () => void this.add());
      this.shadowRoot
        .querySelector(".photo-add")
        .addEventListener("click", () => void this.add());
      this.input = this.shadowRoot.querySelector("input");
      this.input.accept = kind === "photo" ? "image/*" : "";
      this.input.multiple = true;
      this.input.addEventListener("change", () => {
        const files = [...(this.input.files || [])];
        this.input.value = "";
        void this.run(async (active) => {
          const next = [];
          for (const file of files) next.push(await this.localFile(file));
          if (active()) this.append(next);
        });
      });
      this.shadowRoot
        .querySelector(".attachments-list")
        .addEventListener("click", (e) => {
          const b = e.target.closest("[data-remove]");
          if (b && !this.disabled && !this.busy) {
            this.value = this._value.filter(
              (_, i) => i !== Number(b.dataset.remove)
            );
            this.changed();
          }
        });
    }
    get value() {
      return this._value.map(copy);
    }
    set value(value) {
      this._value = Array.isArray(value) ? value.map(copy) : [];
      this.sync();
    }
    disconnectedCallback() {
      super.disconnectedCallback();
      for (const url of this.urls) URL.revokeObjectURL(url);
      this.urls.clear();
    }
    async localFile(file) {
      if (file.size > limit(this, "max-size", 30 * 1024 * 1024))
        throw new Error("Размер файла превышает допустимый лимит");
      if (this.kind === "photo" && !/^image\//.test(file.type))
        throw new Error("Выберите изображение");
      if (this.upload) return this.upload(file);
      const url = URL.createObjectURL(file);
      this.urls.add(url);
      return {
        id: attachmentID(),
        name: file.name,
        size: file.size,
        type: file.type,
        localFile: file,
        url,
      };
    }
    append(items) {
      if (
        this._value.length + items.length >
        limit(this, "max", this.kind === "photo" ? 20 : 50)
      )
        throw new Error("Превышено допустимое число вложений");
      for (const item of items)
        if (item.size > limit(this, "max-size", 30 * 1024 * 1024))
          throw new Error("Размер файла превышает допустимый лимит");
      this.value = [...this._value, ...items];
      this.changed();
    }
    changed() {
      this.event("s24-change", { value: this.value });
    }
    sync() {
      if (!this._value || !this.kind) return;
      this.labels();
      const photo = this.kind === "photo";
      const root = this.shadowRoot.querySelector(".attachments");
      root.dataset.kind = this.kind;
      root.dataset.empty = String(!this._value.length);
      this.shadowRoot.querySelector(".attachments-head").hidden =
        mobile(this) && photo && !this.getAttribute("label");
      if (photo && !mobile(this))
        this.text(
          ".attachments-head .widget-label",
          this.getAttribute("label") || "Фотографии"
        );
      this.shadowRoot.querySelector(".file-add").hidden = photo;
      this.shadowRoot.querySelector(".photo-add").hidden = !photo;
      this.shadowRoot.querySelector(".attachment-empty").hidden =
        (mobile(this) && photo) || !!this._value.length;
      const full = this._value.length >= limit(this, "max", photo ? 20 : 50);
      this.shadowRoot.querySelector(".photo-add").disabled =
        this.disabled || this.busy || full;
      this.shadowRoot.querySelector(".file-add").disabled =
        this.disabled || this.busy || full;
      this.shadowRoot.querySelector(".attachment-web-add").disabled =
        this.disabled || this.busy || full;
      const list = this.shadowRoot.querySelector(".attachments-list");
      list.replaceChildren();
      list.dataset.single = String(this._value.length === 1);
      this.shadowRoot
        .querySelector(".file-add")
        .setAttribute("icon", mobile(this) ? "add_circle" : "add");
      this.text(
        ".attachment-help",
        this.getAttribute("description") ||
          "Вы можете загрузить любые файлы размером до 30 MB."
      );
      for (const [i, item] of this._value.entries()) {
        const row = document.createElement("div");
        row.className = "attachment-item";
        const preview = document.createElement(photo ? "img" : "span");
        preview.className = "attachment-preview";
        if (photo) {
          preview.src = safeURL(item.preview || item.url);
          preview.alt = item.name || "Фотография";
        } else {
          const extension = (item.name || item.file || "")
            .split(".")
            .pop()
            .toLowerCase()
            .slice(0, 8);
          const format = document.createElement("span");
          format.className = "attachment-format";
          format.textContent = extension || "--";
          preview.append(format);
          if (mobile(this)) {
            const groups = [
              ["png jpg jpeg svg gif tiff raw bmp", "#ffb703"],
              ["pdf", "#e63946"],
              ["xlsx xlsm xlsb xltx xls csv", "#52b788"],
              ["mp3 aac ogg wav wma flac alac aiff", "#fb8b24"],
              ["mp4 mov avi mkv wmv", "#ef476f"],
              ["docs doc docx dotx dot rtf txt odt", "#3a86ff"],
              ["xml json css html", "#fb5607"],
              ["zip rar 7z tar", "#00b4d8"],
            ];
            preview.style.background =
              groups.find(([keys]) =>
                keys.split(" ").includes(extension)
              )?.[1] || "var(--s24-muted)";
          } else {
            const icon = document.createElement("s24-icon");
            icon.setAttribute("name", "description");
            icon.setAttribute("size", "16");
            preview.prepend(icon);
          }
        }
        const meta = document.createElement("div");
        meta.className = "attachment-meta";
        const name = document.createElement("strong");
        name.textContent = item.name || item.file || "Вложение";
        const size = document.createElement("small");
        size.textContent = item.size
          ? `${(item.size / 1048576).toFixed(1)} МБ`
          : item.file
          ? "Загружен"
          : "";
        meta.append(name, size);
        const remove = document.createElement(
          !photo && mobile(this) ? "button" : "s24-circle-button"
        );
        if (!photo && mobile(this)) {
          remove.type = "button";
          remove.className = "attachment-remove";
          remove.innerHTML = '<s24-icon name="delete" size="32"></s24-icon>';
          remove.setAttribute("aria-label", `Удалить ${name.textContent}`);
        }
        remove.setAttribute("icon", "delete");
        remove.setAttribute("label", `Удалить ${name.textContent}`);
        remove.setAttribute("size", "small");
        remove.dataset.remove = String(i);
        remove.disabled = this.disabled || this.busy;
        row.append(preview, meta, remove);
        list.append(row);
      }
    }
    async add() {
      return this.run(async (active) => {
        const method = this.kind === "photo" ? "capturePhoto" : "attachFiles";
        if (this.sdk?.[method]) {
          const result = await this.sdk[method]({
            max_files: Math.max(
              1,
              limit(this, "max", this.kind === "photo" ? 20 : 50) -
                this._value.length
            ),
            max_size: limit(this, "max-size", 30 * 1024 * 1024),
          });
          if (result?.supported !== false) {
            if (active() && !result?.cancelled) this.append(result.items || []);
            return;
          }
        }
        if (
          mobile(this) &&
          this.sdk?.[this.kind === "photo" ? "takePhoto" : "pickFile"]
        ) {
          const result = await this.sdk[
            this.kind === "photo" ? "takePhoto" : "pickFile"
          ]({ upload: true });
          if (result?.supported !== false) {
            if (active() && !result?.cancelled && result?.file)
              this.append([
                {
                  ...result,
                  preview: result.base64
                    ? `data:${result.type || "image/jpeg"};base64,${
                        result.base64
                      }`
                    : undefined,
                },
              ]);
            return;
          }
        }
        if (active()) this.input.click();
      });
    }
  }
  class Photos extends Attachments {
    constructor() {
      super("photo");
    }
  }
  class Voice extends Attachments {
    constructor() {
      super("voice");
      this.defaultLabel = "Голосовое сообщение";
      this.shadowRoot.querySelector(".attachments").hidden = true;
      const wrap = document.createElement("section");
      wrap.className = "voice-widget";
      wrap.innerHTML = `<div class="voice-head"><div><strong class="voice-heading"></strong><span class="voice-description">Запишите голосовое сообщение.</span></div><button class="voice-web-record" type="button"><s24-icon name="mic" size="18"></s24-icon><span>Записать</span></button></div><div class="voice-rail"><div class="voice-track"><span class="voice-hint">Смахните вправо для записи</span><span class="voice-live" hidden></span><button class="voice-start" type="button" aria-label="Смахните вправо для записи"><s24-icon name="mic" size="32"></s24-icon></button></div></div><div class="voice-result"><button class="voice-play" type="button" aria-label="Воспроизвести"><s24-icon name="play_arrow" size="24"></s24-icon></button><button class="voice-speed" type="button" aria-label="Скорость воспроизведения">×1</button><div class="voice-main"><div class="voice-bars"></div><span class="voice-time">00:00</span></div><button class="voice-delete" type="button" aria-label="Удалить запись"><s24-icon name="delete" size="18"></s24-icon></button></div><audio preload="metadata"></audio>`;
      this.shadowRoot.insertBefore(
        wrap,
        this.shadowRoot.querySelector(".widget-error")
      );
      this.thumb = wrap.querySelector(".voice-start");
      this.thumb.addEventListener("pointerdown", (e) => {
        if (this.disabled || this.busy || this.value || this.recording) return;
        e.preventDefault();
        this.drag = { id: e.pointerId, start: e.clientX };
        this.thumb.setPointerCapture(e.pointerId);
      });
      this.thumb.addEventListener("pointermove", (e) => {
        if (!this.drag || e.pointerId !== this.drag.id) return;
        const track = wrap.querySelector(".voice-track");
        const max = Math.max(1, track.clientWidth - this.thumb.offsetWidth);
        const x = Math.max(0, Math.min(max, e.clientX - this.drag.start));
        this.thumb.style.transform = `translateX(${x}px)`;
        if (x >= max * 0.8 && !this.recording && !this.starting) {
          this.swiped = true;
          void this.record();
        }
      });
      const release = () => {
        if (!this.drag) return;
        this.drag = null;
        this.thumb.style.transform = "";
        if (this.swiped) {
          this.swiped = false;
          this.stopRequested = true;
          void this.stop();
        }
      };
      this.thumb.addEventListener("pointerup", release);
      this.thumb.addEventListener("pointercancel", release);
      this.thumb.addEventListener("lostpointercapture", release);
      this.thumb.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (this.recording) void this.stop();
          else void this.record();
        }
      });
      wrap.querySelector(".voice-web-record").addEventListener("click", () => {
        if (this.recording) void this.stop();
        else void this.record();
      });
      const audio = wrap.querySelector("audio");
      this.audio = audio;
      audio.addEventListener("timeupdate", () => this.updatePlayback());
      const wave = wrap.querySelector(".voice-bars");
      const seek = (e) => {
        if (!this.value || !Number.isFinite(audio.duration)) return;
        const box = wave.getBoundingClientRect();
        audio.currentTime =
          Math.max(0, Math.min(1, (e.clientX - box.left) / box.width)) *
          audio.duration;
        this.updatePlayback();
      };
      wave.addEventListener("pointerdown", (e) => {
        if (this.disabled) return;
        wave.setPointerCapture(e.pointerId);
        this.seeking = true;
        seek(e);
      });
      wave.addEventListener("pointermove", (e) => {
        if (this.seeking) seek(e);
      });
      wave.addEventListener("pointerup", () => {
        this.seeking = false;
      });
      wave.addEventListener("pointercancel", () => {
        this.seeking = false;
      });

      audio.addEventListener("ended", () => this.sync());
      audio.addEventListener("pause", () => this.sync());
      audio.addEventListener("play", () => this.sync());
      wrap.querySelector(".voice-play").addEventListener("click", () => {
        if (!this.value || this.recording) return;
        if (audio.paused) void audio.play().catch((e) => this.fail(e));
        else audio.pause();
      });
      wrap.querySelector(".voice-speed").addEventListener("click", () => {
        audio.playbackRate =
          audio.playbackRate >= 2 ? 1 : audio.playbackRate + 0.5;
        this.text(".voice-speed", `×${audio.playbackRate}`);
      });
      wrap.querySelector(".voice-delete").addEventListener("click", () => {
        if (this.disabled || this.busy || this.recording) return;
        audio.pause();
        this.value = null;
        this.changed();
      });
    }
    get value() {
      return this._value[0] ? copy(this._value[0]) : null;
    }
    set value(value) {
      this._value = value ? [copy(value)] : [];
      this.sync();
    }
    clock(ms) {
      const s = Math.max(0, Math.floor((ms || 0) / 1000));
      return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(
        s % 60
      ).padStart(2, "0")}`;
    }
    updatePlayback() {
      const duration =
        this.value?.duration_ms || this.audio.duration * 1000 || 0;
      const ratio = duration ? (this.audio.currentTime * 1000) / duration : 0;
      this.shadowRoot
        .querySelectorAll(".voice-bars i")
        .forEach(
          (bar, i, all) => (bar.dataset.played = String(i / all.length < ratio))
        );
      this.text(
        ".voice-time",
        this.clock(
          this.audio.currentTime ? this.audio.currentTime * 1000 : duration
        )
      );
    }
    sync() {
      if (!this.shadowRoot.querySelector(".voice-widget")) return;
      this.labels();
      const item = this.value,
        native = mobile(this),
        recording = !!this.recording;
      this.text(
        ".voice-heading",
        this.getAttribute("label") || this.defaultLabel
      );
      this.shadowRoot.querySelector(".voice-head").hidden =
        native && !this.getAttribute("label");
      this.shadowRoot.querySelector(".voice-rail").hidden = !native || !!item;
      this.shadowRoot.querySelector(".voice-result").hidden = native && !item;
      this.shadowRoot.querySelector(".voice-hint").hidden = recording;
      this.shadowRoot.querySelector(".voice-live").hidden = !recording;
      this.text(
        ".voice-live",
        `● ${this.clock(recording ? Date.now() - this.started : 0)}`
      );
      this.thumb.disabled = this.disabled || this.busy;
      this.thumb.setAttribute(
        "aria-label",
        recording
          ? "Отпустите, чтобы остановить запись"
          : "Смахните вправо для записи"
      );
      const button = this.shadowRoot.querySelector(".voice-web-record");
      button.disabled = this.disabled || this.busy;
      button.dataset.recording = String(recording);
      button
        .querySelector("s24-icon")
        .setAttribute("name", recording ? "stop" : "mic");
      button.querySelector("span").textContent = recording
        ? "Остановить"
        : "Записать";
      this.shadowRoot
        .querySelector(".voice-play s24-icon")
        .setAttribute("size", native ? "38" : "18");
      this.shadowRoot
        .querySelector(".voice-delete s24-icon")
        .setAttribute("size", native ? "32" : "18");
      this.shadowRoot
        .querySelector(".voice-play")
        .setAttribute(
          "aria-label",
          this.audio?.paused ? "Воспроизвести" : "Пауза"
        );
      this.shadowRoot.querySelector(".voice-play").disabled =
        this.disabled || !item || recording;
      this.shadowRoot
        .querySelector(".voice-play s24-icon")
        .setAttribute(
          "name",
          item
            ? this.audio?.paused
              ? native
                ? "play_circle"
                : "play_arrow"
              : native
              ? "pause_circle"
              : "pause"
            : "graphic_eq"
        );
      this.shadowRoot.querySelector(".voice-delete").hidden =
        !item || recording;
      this.shadowRoot.querySelector(".voice-speed").hidden = !native || !item;
      this.shadowRoot.querySelector(".voice-widget").dataset.recording =
        String(recording);
      const url =
        safeURL(item?.url) ||
        (/^data:audio\/[\w.+-]+;base64,/.test(item?.preview || "")
          ? item.preview
          : "");
      if (this.audio && this.audio.getAttribute("src") !== url) {
        if (url) this.audio.src = url;
        else this.audio.removeAttribute("src");
      }
      const bars = this.shadowRoot.querySelector(".voice-bars");
      const values = item?.bars?.length
        ? item.bars
        : Array.from({ length: 40 }, () => 0.16);
      if (this.renderedBars !== values) {
        bars.replaceChildren(
          ...values.slice(0, 120).map((value) => {
            const b = document.createElement("i");
            b.style.setProperty(
              "--bar",
              String(Math.max(0, Math.min(1, Number(value) || 0)))
            );
            b.style.height = `${Math.max(
              3,
              Math.min(1, Number(value) || 0) * 38
            )}px`;
            return b;
          })
        );
        this.renderedBars = values;
      }
      if (!recording) this.updatePlayback();
      else this.text(".voice-time", this.clock(Date.now() - this.started));
    }
    disconnectedCallback() {
      void this.cancel();
      this.audio?.pause();
      super.disconnectedCallback();
    }
    async cancel() {
      clearTimeout(this.recordTimer);
      clearInterval(this.tick);
      this.cancelRecording = true;
      if (this.session && this.sdk?.cancelVoiceRecording)
        await this.sdk
          .cancelVoiceRecording({ session_id: this.session })
          .catch(() => {});
      this.session = null;
      if (this.recorder?.state === "recording") this.recorder.stop();
      this.stream?.getTracks().forEach((t) => t.stop());
      this.recording = false;
    }
    async stop() {
      this.stopRequested = true;
      if (this.starting || this.stopping || !this.recording) return;
      this.stopping = true;
      clearTimeout(this.recordTimer);
      clearInterval(this.tick);
      this.busy = true;
      this.sync();
      try {
        let item;
        if (this.session) {
          const result = await this.sdk.stopVoiceRecording({
            session_id: this.session,
          });
          if (result?.supported === false)
            throw new Error("Запись голоса недоступна");
          item = result.items?.[0];
        } else if (this.recorder?.state === "recording") {
          const blob = await new Promise((resolve, reject) => {
            this.recorder.onstop = () =>
              resolve(
                new Blob(this.chunks, {
                  type: this.recorder.mimeType || "audio/webm",
                })
              );
            this.recorder.onerror = () =>
              reject(new Error("Не удалось записать звук"));
            this.recorder.stop();
          });
          if (blob.size) {
            const ext = blob.type.includes("mp4")
              ? "m4a"
              : blob.type.includes("ogg")
              ? "ogg"
              : "webm";
            item = {
              ...(await this.localFile(
                new File([blob], `voice_${Date.now()}.${ext}`, {
                  type: blob.type,
                })
              )),
              duration_ms: Date.now() - this.started,
              bars: this.liveBars,
            };
          }
        }
        if (this.isConnected && !this.cancelRecording && item) {
          this.value = item;
          this.changed();
        }
      } catch (error) {
        if (this.isConnected) this.fail(error);
      } finally {
        this.stream?.getTracks().forEach((t) => t.stop());
        this.stream = null;
        this.session = null;
        this.recording = false;
        this.busy = false;
        this.stopping = false;
        this.audioContext?.close().catch(() => {});
        this.event("s24-recording", { recording: false });
        if (this.isConnected) this.sync();
      }
    }
    async record() {
      if (this.disabled || this.busy || this.starting || this.recording) return;
      this.starting = true;
      this.stopRequested = false;
      this.cancelRecording = false;
      this.clearError();
      const generation = this.generation;
      try {
        if (this.sdk?.startVoiceRecording) {
          this.session = attachmentID();
          const result = await this.sdk.startVoiceRecording({
            session_id: this.session,
            max_duration: Math.min(limit(this, "max-duration", 300), 300),
          });
          if (result?.supported === false) {
            this.session = null;
            throw new Error("Для записи голоса обновите приложение Synchra24");
          }
        } else {
          if (this.sdk)
            throw new Error("Для записи голоса обновите приложение Synchra24");
          if (
            !navigator.mediaDevices?.getUserMedia ||
            typeof MediaRecorder === "undefined"
          )
            throw new Error("Запись голоса не поддерживается этим браузером");
          this.stream = await navigator.mediaDevices.getUserMedia({
            audio: true,
          });
          if (!this.isConnected || generation !== this.generation) {
            this.stream.getTracks().forEach((t) => t.stop());
            return;
          }
          this.chunks = [];
          this.liveBars = [];
          this.recorder = new MediaRecorder(this.stream);
          this.recorder.ondataavailable = (e) => {
            if (e.data.size) this.chunks.push(e.data);
          };
          this.recorder.start();
          if (globalThis.AudioContext) {
            this.audioContext = new AudioContext();
            const source = this.audioContext.createMediaStreamSource(
              this.stream
            );
            this.analyser = this.audioContext.createAnalyser();
            source.connect(this.analyser);
            this.analyser.fftSize = 64;
          }
        }
        if (!this.isConnected || generation !== this.generation) {
          await this.cancel();
          return;
        }
        this.value = null;
        this.started = Date.now();
        this.recording = true;
        this.event("s24-recording", { recording: true });
        this.tick = setInterval(() => {
          if (this.analyser) {
            const bins = new Uint8Array(this.analyser.frequencyBinCount);
            this.analyser.getByteFrequencyData(bins);
            this.liveBars.push(Math.max(0.08, Math.max(...bins) / 255));
            if (this.liveBars.length > 120) this.liveBars.shift();
          }
          this.sync();
        }, 200);
        this.recordTimer = setTimeout(
          () => void this.stop(),
          Math.min(limit(this, "max-duration", 300), 300) * 1000
        );
      } catch (error) {
        if (this.isConnected) this.fail(error);
        this.stream?.getTracks().forEach((t) => t.stop());
        this.session = null;
      } finally {
        this.starting = false;
        if (this.isConnected) this.sync();
        if (this.stopRequested && this.recording) void this.stop();
      }
    }
  }
  return {
    "s24-employees": Employees,
    "s24-photos": Photos,
    "s24-files": Attachments,
    "s24-voice-recorder": Voice,
  };
}
