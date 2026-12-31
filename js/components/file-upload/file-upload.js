import style from './file-upload.scss';
import { attachComponentShadow, createStyleSheet, createTemplate } from '../../utils/shadow.js';
import { setSafeHTML } from '../../utils/sanitize.js';

const UPLOAD_ICON = `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>`;
const FILE_ICON = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>`;
const REMOVE_ICON = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

const sheet = createStyleSheet(style);
const getTemplate = createTemplate(`
    <div class="upload" part="base">
        <input type="file" class="upload__input" tabindex="-1" aria-hidden="true" />
        <div class="upload__dropzone" role="button" tabindex="0" part="dropzone">
            <span class="upload__icon" part="icon">
                <slot name="icon">${UPLOAD_ICON}</slot>
            </span>
            <div class="upload__text">
                <span class="upload__label" part="label">
                    <slot><span class="upload__label-fallback"></span></slot>
                </span>
                <span class="upload__hint upload__hint--empty" part="hint"></span>
            </div>
        </div>
        <ul class="upload__errors upload__errors--empty" role="alert" part="errors"></ul>
        <ul class="upload__list upload__list--empty" part="list"></ul>
    </div>
`);

function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

function matchesAccept(file, acceptAttr) {
    if (!acceptAttr) return true;
    const rules = acceptAttr.split(',').map((r) => r.trim().toLowerCase()).filter(Boolean);
    if (rules.length === 0) return true;

    const name = (file.name || '').toLowerCase();
    const type = (file.type || '').toLowerCase();

    return rules.some((rule) => {
        if (rule.startsWith('.')) return name.endsWith(rule);
        if (rule.endsWith('/*')) return type.startsWith(rule.slice(0, -1));
        return type === rule;
    });
}

export class FileUploadComponent extends HTMLElement {
    static formAssociated = true;

    static get observedAttributes() {
        return ['name', 'accept', 'multiple', 'disabled', 'required', 'max-size', 'max-files', 'label', 'hint', 'compact'];
    }

    #internals;
    #input;
    #dropzone;
    #labelEl;
    #hintEl;
    #errorsEl;
    #listEl;
    #files = [];
    #objectUrls = new Map();
    #dragDepth = 0;
    #formDisabled = false;

    constructor() {
        super();
        this.#internals = typeof this.attachInternals === 'function' ? this.attachInternals() : null;

        const shadow = attachComponentShadow(this, {
            template: getTemplate,
            sheet,
            cssText: style,
            delegatesFocus: true
        });

        this.#input = shadow.querySelector('.upload__input');
        this.#dropzone = shadow.querySelector('.upload__dropzone');
        this.#labelEl = shadow.querySelector('.upload__label-fallback');
        this.#hintEl = shadow.querySelector('.upload__hint');
        this.#errorsEl = shadow.querySelector('.upload__errors');
        this.#listEl = shadow.querySelector('.upload__list');

        this.#dropzone.addEventListener('click', () => this.openPicker());
        this.#dropzone.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.openPicker();
            } else if (e.key === ' ') {
                e.preventDefault();
            }
        });
        this.#dropzone.addEventListener('keyup', (e) => {
            if (e.key === ' ') {
                e.preventDefault();
                this.openPicker();
            }
        });

        this.#dropzone.addEventListener('dragenter', (e) => {
            e.preventDefault();
            if (this.#isEffectivelyDisabled()) return;
            this.#dragDepth += 1;
            this.#dropzone.classList.add('upload__dropzone--dragging');
        });

        this.#dropzone.addEventListener('dragover', (e) => {
            e.preventDefault();
        });

        this.#dropzone.addEventListener('dragleave', (e) => {
            e.preventDefault();
            this.#dragDepth = Math.max(0, this.#dragDepth - 1);
            if (this.#dragDepth === 0) {
                this.#dropzone.classList.remove('upload__dropzone--dragging');
            }
        });

        this.#dropzone.addEventListener('drop', (e) => {
            e.preventDefault();
            this.#dragDepth = 0;
            this.#dropzone.classList.remove('upload__dropzone--dragging');
            if (this.#isEffectivelyDisabled()) return;
            const dropped = Array.from(e.dataTransfer?.files || []);
            if (dropped.length > 0) this.#addFiles(dropped);
        });

        this.#input.addEventListener('change', () => {
            const picked = Array.from(this.#input.files || []);
            this.#input.value = '';
            if (picked.length > 0) this.#addFiles(picked);
        });
    }

    get form() {
        return this.#internals?.form ?? null;
    }

    get validity() {
        return this.#internals?.validity;
    }

    get validationMessage() {
        return this.#internals?.validationMessage ?? '';
    }

    get willValidate() {
        return this.#internals?.willValidate ?? false;
    }

    get files() {
        return [...this.#files];
    }

    get disabled() {
        return this.hasAttribute('disabled');
    }

    set disabled(val) {
        this.toggleAttribute('disabled', Boolean(val));
    }

    get multiple() {
        return this.hasAttribute('multiple');
    }

    set multiple(val) {
        this.toggleAttribute('multiple', Boolean(val));
    }

    get required() {
        return this.hasAttribute('required');
    }

    set required(val) {
        this.toggleAttribute('required', Boolean(val));
    }

    get name() {
        return this.getAttribute('name') || '';
    }

    set name(val) {
        if (val === null || val === undefined || val === '') this.removeAttribute('name');
        else this.setAttribute('name', String(val));
    }

    connectedCallback() {
        this.#sync();
    }

    disconnectedCallback() {
        this.#revokeAllUrls();
    }

    attributeChangedCallback() {
        this.#sync();
    }

    formResetCallback() {
        this.clear();
    }

    formDisabledCallback(disabled) {
        this.#formDisabled = Boolean(disabled);
        this.#sync();
    }

    formStateRestoreCallback() {
        this.#syncFormValue();
    }

    checkValidity() {
        return this.#internals ? this.#internals.checkValidity() : !(this.required && this.#files.length === 0);
    }

    reportValidity() {
        return this.#internals ? this.#internals.reportValidity() : this.checkValidity();
    }

    openPicker() {
        if (this.#isEffectivelyDisabled()) return;
        this.#input?.click();
    }

    clear() {
        this.#revokeAllUrls();
        this.#files = [];
        this.#setErrors([]);
        this.#renderList();
        this.#syncFormValue();
        this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
    }

    removeFile(index) {
        if (index < 0 || index >= this.#files.length) return;
        const [removed] = this.#files.splice(index, 1);
        if (removed && this.#objectUrls.has(removed)) {
            if (typeof URL !== 'undefined' && URL.revokeObjectURL) {
                URL.revokeObjectURL(this.#objectUrls.get(removed));
            }
            this.#objectUrls.delete(removed);
        }
        this.#renderList();
        this.#syncFormValue();
        this.dispatchEvent(new CustomEvent('file-remove', {
            bubbles: true,
            composed: true,
            detail: { file: removed, files: this.files }
        }));
        this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
    }

    #isEffectivelyDisabled() {
        return this.disabled || this.#formDisabled;
    }

    #revokeAllUrls() {
        if (typeof URL !== 'undefined' && URL.revokeObjectURL) {
            for (const url of this.#objectUrls.values()) {
                URL.revokeObjectURL(url);
            }
        }
        this.#objectUrls.clear();
    }

    #addFiles(incoming) {
        const accept = this.getAttribute('accept') || '';
        const maxSizeRaw = this.getAttribute('max-size');
        const maxSize = maxSizeRaw !== null && maxSizeRaw !== '' ? Number(maxSizeRaw) : NaN;
        const maxFilesRaw = this.getAttribute('max-files');
        const maxFiles = maxFilesRaw !== null && maxFilesRaw !== '' ? Math.floor(Number(maxFilesRaw)) : NaN;

        const baseList = this.multiple ? [...this.#files] : [];
        if (!this.multiple) {
            this.#revokeAllUrls();
        }

        const accepted = [];
        const errors = [];

        for (const file of incoming) {
            if (!matchesAccept(file, accept)) {
                errors.push(`${file.name}: file type not accepted.`);
                continue;
            }
            if (!Number.isNaN(maxSize) && file.size > maxSize) {
                errors.push(`${file.name}: exceeds maximum size of ${formatBytes(maxSize)}.`);
                continue;
            }
            if (!this.multiple && accepted.length >= 1) {
                break;
            }
            if (this.multiple && !Number.isNaN(maxFiles) && baseList.length + accepted.length >= maxFiles) {
                errors.push(`Maximum of ${maxFiles} file${maxFiles === 1 ? '' : 's'} allowed.`);
                break;
            }
            accepted.push(file);
        }

        this.#files = [...baseList, ...accepted];
        this.#setErrors(errors);
        this.#renderList();
        this.#syncFormValue();

        if (errors.length > 0) {
            this.dispatchEvent(new CustomEvent('file-error', {
                bubbles: true,
                composed: true,
                detail: { errors }
            }));
        }

        if (accepted.length > 0) {
            this.dispatchEvent(new CustomEvent('file-add', {
                bubbles: true,
                composed: true,
                detail: { added: accepted, files: this.files }
            }));
            this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
        }
    }

    #setErrors(errors) {
        this.#errorsEl.replaceChildren();
        this.#errorsEl.classList.toggle('upload__errors--empty', errors.length === 0);
        for (const msg of errors) {
            const li = document.createElement('li');
            li.textContent = msg;
            this.#errorsEl.appendChild(li);
        }
    }

    #renderList() {
        this.#listEl.replaceChildren();
        this.#listEl.classList.toggle('upload__list--empty', this.#files.length === 0);

        this.#files.forEach((file, index) => {
            const li = document.createElement('li');
            li.className = 'upload__item';

            const preview = document.createElement('span');
            preview.className = 'upload__preview';
            if (file.type?.startsWith('image/') && typeof URL !== 'undefined' && URL.createObjectURL) {
                let url = this.#objectUrls.get(file);
                if (!url) {
                    url = URL.createObjectURL(file);
                    this.#objectUrls.set(file, url);
                }
                const img = document.createElement('img');
                img.src = url;
                img.alt = '';
                preview.appendChild(img);
            } else {
                setSafeHTML(preview, FILE_ICON, { allowSvg: true });
            }

            const meta = document.createElement('div');
            meta.className = 'upload__meta';
            const nameEl = document.createElement('div');
            nameEl.className = 'upload__name';
            nameEl.textContent = file.name;
            const sizeEl = document.createElement('div');
            sizeEl.className = 'upload__size';
            sizeEl.textContent = formatBytes(file.size);
            meta.appendChild(nameEl);
            meta.appendChild(sizeEl);

            const removeBtn = document.createElement('button');
            removeBtn.type = 'button';
            removeBtn.className = 'upload__remove';
            removeBtn.setAttribute('aria-label', `Remove ${file.name}`);
            setSafeHTML(removeBtn, REMOVE_ICON, { allowSvg: true });
            removeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.removeFile(index);
            });

            li.appendChild(preview);
            li.appendChild(meta);
            li.appendChild(removeBtn);
            this.#listEl.appendChild(li);
        });
    }

    #syncFormValue() {
        const isDisabled = this.#isEffectivelyDisabled();
        if (!this.#internals) return;
        if (isDisabled || this.#files.length === 0) {
            this.#internals.setFormValue(null);
        } else if (this.multiple && this.name && typeof FormData !== 'undefined') {
            const fd = new FormData();
            for (const file of this.#files) fd.append(this.name, file);
            this.#internals.setFormValue(fd);
        } else {
            this.#internals.setFormValue(this.#files[0] ?? null);
        }

        if (this.required && this.#files.length === 0 && !isDisabled) {
            this.#internals.setValidity({ valueMissing: true }, 'Please select a file.', this.#dropzone);
        } else {
            this.#internals.setValidity({});
        }
    }

    #sync() {
        if (!this.#input) return;

        const isDisabled = this.#isEffectivelyDisabled();
        const accept = this.getAttribute('accept');
        if (accept) this.#input.setAttribute('accept', accept);
        else this.#input.removeAttribute('accept');

        this.#input.multiple = this.multiple;
        this.#input.disabled = isDisabled;

        this.#dropzone.classList.toggle('upload__dropzone--disabled', isDisabled);
        this.#dropzone.setAttribute('tabindex', isDisabled ? '-1' : '0');
        this.#dropzone.setAttribute('aria-disabled', isDisabled ? 'true' : 'false');

        if (this.#internals?.states) {
            this.#internals.states[isDisabled ? 'add' : 'delete']('disabled');
        }

        const labelText = this.getAttribute('label') || 'Click to upload or drag and drop';
        this.#labelEl.textContent = labelText;

        const hint = this.getAttribute('hint') || '';
        this.#hintEl.textContent = hint;
        this.#hintEl.classList.toggle('upload__hint--empty', hint.trim().length === 0);

        this.#syncFormValue();
    }
}
