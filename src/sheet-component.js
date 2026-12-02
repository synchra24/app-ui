import { parseSheetDefinition } from './sheet-schema.js';
/** Schema content is rendered by the real mobile host or by the ordinary web dialog. */
export function sheetComponents({ Component, contextFor, mobile }) {
  class Sheet extends Component {
    constructor() {
      super('<style>:host{display:contents}</style><slot></slot>');
      this.dialog = this.ownerDocument.createElement('s24-dialog');
      this.dialog.addEventListener('s24-close', event => { event.stopPropagation(); if (!this._settled && this._resolve) this._finish({supported:true,cancelled:true}); });
    }
    connectedCallback() { if (!this.dialog.parentNode) this.append(this.dialog); }
    disconnectedCallback() { this.close(); }
    async show(definition) {
      if (this._resolve) throw new Error('Sheet is already open');
      const parsed = parseSheetDefinition(definition);
      if (!parsed) throw new TypeError('Invalid sheet definition version 1');
      this._definition = parsed;
      this._values = {};
      this._fields = [];
      const visit = nodes => nodes.forEach(node => { if (node.type === 'section') visit(node.children); else if (node.name) { this._fields.push(node); this._values[node.name] = node.value ?? (node.type === 'toggle' ? false : ''); } });
      visit(this._definition.content);
      this._settled = false;
      const result = new Promise(resolve => { this._resolve = resolve; });
      const sdk = contextFor(this)?.sdk;
      if (mobile(this) && sdk?.getCapabilities?.().nativeSheet === 1 && sdk.openSheet) {
        const id = 'sheet_' + (globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2));
        this._native = { sdk, id };
        // No DOM dialog, focus movement or scroll lock takes place in the service.
        Promise.resolve(sdk.openSheet(this._definition,{id})).then(reply => {
          if (this._native?.id !== id) return;
          if (reply.supported === false) { this._native = null; this._renderWeb(); }
          else this._finish(reply);
        }).catch(error => { if (this._native?.id !== id) return; this._finish({supported:true,cancelled:true}); this.event('s24-error',{message:error.message}); });
      } else this._renderWeb();
      return result;
    }
    _renderWeb() {
      const doc = this.ownerDocument, definition = this._definition;
      this.dialog.replaceChildren();
      this.dialog.setAttribute('heading',definition.title);
      if (definition.description) this.dialog.setAttribute('description',definition.description); else this.dialog.removeAttribute('description');
      const render = (nodes,parent) => {
        for (const node of nodes) {
          let element;
          if (node.type === 'section') {
            element = doc.createElement('s24-stack');
            const title = doc.createElement('s24-text'); title.setAttribute('bold',''); title.textContent = node.title; element.append(title);
            if (node.description) { const description = doc.createElement('s24-text'); description.setAttribute('muted',''); description.textContent = node.description; element.append(description); }
            render(node.children,element);
          } else if (node.type === 'text') { element = doc.createElement('s24-text'); element.textContent = node.text; if (node.tone === 'secondary') element.setAttribute('muted',''); }
          else if (node.type === 'divider') element = doc.createElement('s24-divider');
          else {
            element = doc.createElement(node.type === 'select' ? 's24-select' : node.type === 'toggle' ? 's24-switch' : node.multiline ? 's24-textarea' : 's24-input');
            for (const attr of ['label','description','placeholder']) if (node[attr]) element.setAttribute(attr,node[attr]);
            for (const attr of ['disabled','required']) if (node[attr]) element.setAttribute(attr,'');
            if (node.maxLength) element.setAttribute('maxlength',String(node.maxLength));
            if (node.type === 'select') element.options = node.options;
            if (node.type === 'toggle') element.checked = this._values[node.name]; else element.value = this._values[node.name];
            element.dataset.sheetField = node.name;
            element.addEventListener(node.type === 'input' ? 's24-input' : 's24-change',event => { this._values[node.name] = node.type === 'toggle' ? event.detail.checked : event.detail.value; element.removeAttribute('error'); });
          }
          parent.append(element);
        }
      };
      const stack = doc.createElement('s24-stack'); render(definition.content,stack); this.dialog.append(stack);
      for (const action of definition.actions) {
        const button = doc.createElement('s24-button'); button.slot = 'footer'; button.textContent = action.label; button.setAttribute('variant',action.primary ? 'primary' : 'secondary');
        button.addEventListener('click',() => {
          if (action.kind === 'cancel') { this.close(); return; }
          if (action.kind === 'reset') {
            for (const field of this._fields) this._values[field.name] = field.disabled ? field.value ?? (field.type === 'toggle' ? false : '') : definition.resetValues?.[field.name] ?? field.value ?? (field.type === 'toggle' ? false : '');
            this._renderWeb(); return;
          }
          let valid = true;
          for (const field of this._fields) if (field.required && !String(this._values[field.name] ?? '').trim()) {
            [...this.dialog.querySelectorAll('[data-sheet-field]')].find(el => el.dataset.sheetField === field.name)?.setAttribute('error','Заполните поле'); valid = false;
          }
          if (valid) this._finish({supported:true,cancelled:false,action:action.id,values:{...this._values}});
        });
        this.dialog.append(button);
      }
      this.dialog.showModal();
    }
    _finish(result) {
      if (!this._resolve || this._settled) return;
      this._settled = true;
      const resolve = this._resolve; this._resolve = null; this._native = null;
      this.dialog.close();
      if (!result.cancelled) this.event('s24-submit',result);
      this.event('s24-close',result);
      resolve(result);
    }
    close() {
      if (this._native) this._native.sdk.closeSheet?.(this._native.id).catch(() => {});
      if (this._resolve) this._finish({supported:true,cancelled:true});
    }
  }
  return { 's24-sheet': Sheet };
}
