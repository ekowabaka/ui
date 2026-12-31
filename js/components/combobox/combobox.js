import style from './combobox.scss';
import {
    attachComponentShadow,
    clearFloatingFallback,
    createStyleSheet,
    createTemplate,
    positionFloatingFallback,
    supportsAnchorPositioning,
    supportsPopover
} from '../../utils/shadow.js';
import { setSafeHTML } from '../../utils/sanitize.js';

const CHEVRON_ICON = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>`;
const CLOSE_ICON = `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
const CHECK_ICON = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

let uidCounter = 0;

const sheet = createStyleSheet(style);
const getTemplate = createTemplate(`
    <div class="combobox" part="base">
        <div class="combobox__control" part="control">
            <div class="combobox__values" part="values">
                <input
                    type="text"
                    class="combobox__input"
                    part="input"
                    role="combobox"
                    autocomplete="off"
                    aria-autocomplete="list"
                    aria-expanded="false"
                />
            </div>
            <span class="combobox__actions">
                <button type="button" class="combobox__clear" part="clear" tabindex="-1" aria-label="Clear selection">
                    ${CLOSE_ICON}
                </button>
                <button type="button" class="combobox__caret" part="caret" tabindex="-1" aria-label="Toggle options">
                    ${CHEVRON_ICON}
                </button>
            </span>
        </div>
        <ul class="combobox__listbox" role="listbox" part="listbox"></ul>
        <div class="combobox__source" aria-hidden="true"><slot></slot></div>
    </div>
`);

export class ComboboxComponent extends HTMLElement {
    static formAssociated = true;

    static get observedAttributes() {
        return [
            'value',
            'name',
            'placeholder',
            'multiple',
            'clearable',
            'disabled',
            'readonly',
            'required',
            'open',
            'no-results-text',
            'label',
            'aria-label'
        ];
    }

    #internals;
    #root;
    #control;
    #valuesWrap;
    #input;
    #clearBtn;
    #caretBtn;
    #listbox;
    #items = [];
    #filtered = [];
    #selected = [];
    #defaultSelected = [];
    #highlightIndex = -1;
    #query = '';
    #isOpen = false;
    #isSyncing = false;
    #observer = null;
    #hasInitialized = false;
    #formDisabled = false;
    #useNativePopover = false;
    #listboxId = `fz-combobox-list-${++uidCounter}`;

    #onDocumentClick = (event) => {
        if (!event.composedPath().includes(this)) {
            this.close();
        }
    };

    #onReposition = () => {
        if (this.#useNativePopover && !supportsAnchorPositioning() && this.#isOpen) {
            positionFloatingFallback(this.#control, this.#listbox, 'bottom-start', 4, { matchWidth: true });
        }
    };

    constructor() {
        super();
        this.#internals = typeof this.attachInternals === 'function' ? this.attachInternals() : null;

        const shadow = attachComponentShadow(this, {
            template: getTemplate,
            sheet,
            cssText: style,
            delegatesFocus: true
        });

        this.#root = shadow.querySelector('.combobox');
        this.#control = shadow.querySelector('.combobox__control');
        this.#valuesWrap = shadow.querySelector('.combobox__values');
        this.#input = shadow.querySelector('.combobox__input');
        this.#clearBtn = shadow.querySelector('.combobox__clear');
        this.#caretBtn = shadow.querySelector('.combobox__caret');
        this.#listbox = shadow.querySelector('.combobox__listbox');

        this.#listbox.id = this.#listboxId;
        this.#input.setAttribute('aria-controls', this.#listboxId);

        this.#useNativePopover = supportsPopover();
        if (this.#useNativePopover) {
            this.#listbox.setAttribute('popover', 'manual');
        }

        this.#control.addEventListener('click', (e) => {
            if (this.#isEffectivelyDisabled() || this.readonly) return;
            if (e.target.closest('.combobox__clear') || e.target.closest('.combobox__caret') || e.target.closest('.combobox__chip-remove')) return;
            this.#input.focus();
            if (!this.#isOpen) this.open();
        });

        this.#caretBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (this.#isEffectivelyDisabled() || this.readonly) return;
            this.toggle();
            this.#input.focus();
        });

        this.#clearBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (this.#isEffectivelyDisabled() || this.readonly) return;
            this.#selected = [];
            this.#query = '';
            this.#input.value = '';
            this.#syncSelection();
            this.#emitChange();
            this.#renderList();
            this.#input.focus();
        });

        this.#input.addEventListener('input', () => {
            if (this.#isEffectivelyDisabled() || this.readonly) return;
            this.#query = this.#input.value;
            if (!this.#isOpen) this.open();
            this.#filterAndRender(true);
            this.#onReposition();
            this.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true }));
        });

        this.#input.addEventListener('focus', () => {
            if (this.#isEffectivelyDisabled() || this.readonly) return;
            if (!this.multiple && this.#selected.length > 0 && !this.#isOpen) {
                this.#input.select();
            }
        });

        this.#input.addEventListener('keydown', (e) => this.#onKeyDown(e));

        this.#listbox.addEventListener('mousedown', (e) => {
            e.preventDefault();
        });

        this.#listbox.addEventListener('click', (e) => {
            const optionEl = e.target.closest?.('.combobox__option');
            if (!optionEl || optionEl.classList.contains('combobox__option--disabled')) return;
            const idx = Number(optionEl.dataset.index);
            const item = this.#filtered[idx];
            if (item) this.#selectOption(item);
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

    get multiple() {
        return this.hasAttribute('multiple');
    }

    set multiple(val) {
        this.toggleAttribute('multiple', Boolean(val));
    }

    get clearable() {
        return this.hasAttribute('clearable');
    }

    set clearable(val) {
        this.toggleAttribute('clearable', Boolean(val));
    }

    get disabled() {
        return this.hasAttribute('disabled');
    }

    set disabled(val) {
        this.toggleAttribute('disabled', Boolean(val));
    }

    get readonly() {
        return this.hasAttribute('readonly');
    }

    set readonly(val) {
        this.toggleAttribute('readonly', Boolean(val));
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

    get value() {
        return this.multiple ? this.#selected.join(',') : (this.#selected[0] ?? '');
    }

    set value(val) {
        if (Array.isArray(val)) {
            this.#selected = val.map(String);
        } else if (val === null || val === undefined || val === '') {
            this.#selected = [];
        } else if (this.multiple) {
            this.#selected = String(val).split(',').map((s) => s.trim()).filter(Boolean);
        } else {
            this.#selected = [String(val)];
        }
        this.#syncSelection();
        if (this.#isOpen) this.#renderList();
    }

    get selectedValues() {
        return [...this.#selected];
    }

    set selectedValues(arr) {
        this.#selected = Array.isArray(arr) ? arr.map(String) : [];
        this.#syncSelection();
        if (this.#isOpen) this.#renderList();
    }

    get options() {
        return this.#items.map((o) => ({ ...o }));
    }

    set options(list) {
        if (!Array.isArray(list)) return;
        this.#items = list.map((item) => {
            if (typeof item === 'string') {
                return { value: item, label: item, group: '', disabled: false };
            }
            return {
                value: String(item.value ?? item.label ?? ''),
                label: String(item.label ?? item.value ?? ''),
                group: item.group ? String(item.group) : '',
                disabled: Boolean(item.disabled)
            };
        });
        this.#syncSelection();
        this.#filterAndRender(false);
    }

    connectedCallback() {
        if (this.#items.length === 0) {
            this.#readLightDomOptions();
        }
        if (!this.#hasInitialized) {
            const valueAttr = this.getAttribute('value');
            if (valueAttr !== null && valueAttr !== '') {
                this.value = valueAttr;
            } else if (!this.multiple) {
                const preselected = this.#items.find((o) => o.selected);
                if (preselected) this.#selected = [preselected.value];
            } else {
                this.#selected = this.#items.filter((o) => o.selected).map((o) => o.value);
            }
            this.#defaultSelected = [...this.#selected];
            this.#hasInitialized = true;
        }
        this.#syncState();
        this.#syncSelection();

        if (typeof MutationObserver !== 'undefined') {
            this.#observer = new MutationObserver(() => {
                this.#readLightDomOptions();
                this.#syncSelection();
                if (this.#isOpen) this.#filterAndRender(false);
            });
            this.#observer.observe(this, { childList: true, subtree: true, attributes: true, attributeFilter: ['value', 'label', 'disabled', 'selected'] });
        }

        if (this.hasAttribute('open')) {
            this.open();
        }
    }

    disconnectedCallback() {
        this.#observer?.disconnect();
        this.#observer = null;
        document.removeEventListener('click', this.#onDocumentClick);
        this.#cleanupRepositionListeners();
        if (this.#useNativePopover && this.#listbox.matches?.(':popover-open')) {
            try { this.#listbox.hidePopover(); } catch { /* ignore */ }
        }
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (this.#isSyncing || oldValue === newValue) return;
        if (name === 'value') {
            this.value = newValue ?? '';
        } else if (name === 'open') {
            if (this.hasAttribute('open')) this.open();
            else this.close();
        } else {
            this.#syncState();
            this.#syncSelection();
        }
    }

    formResetCallback() {
        this.#selected = [...this.#defaultSelected];
        this.#query = '';
        this.#syncSelection();
    }

    formDisabledCallback(disabled) {
        this.#formDisabled = Boolean(disabled);
        this.#syncState();
        this.#syncSelection();
    }

    formStateRestoreCallback(state) {
        if (state === null || state === undefined) return;
        if (state instanceof FormData) {
            this.selectedValues = state.getAll(this.name).map(String);
        } else {
            this.value = String(state);
        }
    }

    checkValidity() {
        return this.#internals ? this.#internals.checkValidity() : !(this.required && this.#selected.length === 0);
    }

    reportValidity() {
        return this.#internals ? this.#internals.reportValidity() : this.checkValidity();
    }

    open() {
        if (this.#isEffectivelyDisabled() || this.readonly || this.#isOpen) return;
        this.#isOpen = true;
        this.#root.classList.add('combobox--open');
        this.#input.setAttribute('aria-expanded', 'true');
        if (this.#internals?.states) this.#internals.states.add('open');
        this.#isSyncing = true;
        this.setAttribute('open', '');
        this.#isSyncing = false;
        this.#filterAndRender(true);

        if (this.#useNativePopover && this.isConnected) {
            try {
                if (!this.#listbox.matches?.(':popover-open')) {
                    this.#listbox.showPopover();
                }
                if (!supportsAnchorPositioning()) {
                    positionFloatingFallback(this.#control, this.#listbox, 'bottom-start', 4, { matchWidth: true });
                    window.addEventListener('scroll', this.#onReposition, true);
                    window.addEventListener('resize', this.#onReposition);
                }
            } catch {
                // Fallback to regular positioning
            }
        }

        document.addEventListener('click', this.#onDocumentClick);
        this.dispatchEvent(new CustomEvent('open', { bubbles: true, composed: true }));
    }

    close() {
        if (!this.#isOpen) return;
        this.#isOpen = false;
        this.#root.classList.remove('combobox--open');
        this.#input.setAttribute('aria-expanded', 'false');
        this.#input.removeAttribute('aria-activedescendant');
        if (this.#internals?.states) this.#internals.states.delete('open');
        this.#highlightIndex = -1;
        this.#query = '';
        this.#syncInputText();
        this.#isSyncing = true;
        this.removeAttribute('open');
        this.#isSyncing = false;

        if (this.#useNativePopover && this.#listbox.matches?.(':popover-open')) {
            try { this.#listbox.hidePopover(); } catch { /* ignore */ }
        }
        this.#cleanupRepositionListeners();
        clearFloatingFallback(this.#listbox);

        document.removeEventListener('click', this.#onDocumentClick);
        this.dispatchEvent(new CustomEvent('close', { bubbles: true, composed: true }));
    }

    toggle() {
        if (this.#isOpen) this.close();
        else this.open();
    }

    #isEffectivelyDisabled() {
        return this.disabled || this.#formDisabled;
    }

    #cleanupRepositionListeners() {
        if (typeof window !== 'undefined') {
            window.removeEventListener('scroll', this.#onReposition, true);
            window.removeEventListener('resize', this.#onReposition);
        }
    }

    #readLightDomOptions() {
        const parsed = [];
        for (const child of Array.from(this.children)) {
            if (child.tagName === 'OPTGROUP') {
                const group = child.getAttribute('label') || '';
                const groupDisabled = child.hasAttribute('disabled');
                for (const opt of Array.from(child.querySelectorAll('option'))) {
                    parsed.push({
                        value: opt.hasAttribute('value') ? opt.getAttribute('value') : opt.textContent.trim(),
                        label: opt.getAttribute('label') || opt.textContent.trim(),
                        group,
                        disabled: groupDisabled || opt.hasAttribute('disabled'),
                        selected: opt.hasAttribute('selected')
                    });
                }
            } else if (child.tagName === 'OPTION') {
                parsed.push({
                    value: child.hasAttribute('value') ? child.getAttribute('value') : child.textContent.trim(),
                    label: child.getAttribute('label') || child.textContent.trim(),
                    group: '',
                    disabled: child.hasAttribute('disabled'),
                    selected: child.hasAttribute('selected')
                });
            }
        }
        this.#items = parsed;
    }

    #syncState() {
        if (!this.#input) return;
        const isDisabled = this.#isEffectivelyDisabled();
        this.#input.disabled = isDisabled;
        this.#input.readOnly = this.readonly;
        this.#clearBtn.disabled = isDisabled;
        this.#caretBtn.disabled = isDisabled;
        this.#control.classList.toggle('combobox__control--disabled', isDisabled);

        if (this.#internals?.states) {
            this.#internals.states[isDisabled ? 'add' : 'delete']('disabled');
        }

        const placeholder = this.getAttribute('placeholder') || 'Select…';
        this.#input.placeholder = (this.multiple && this.#selected.length > 0) ? '' : placeholder;

        const ariaLabel = this.getAttribute('label') || this.getAttribute('aria-label');
        if (ariaLabel) this.#input.setAttribute('aria-label', ariaLabel);
        else this.#input.removeAttribute('aria-label');

        this.#listbox.setAttribute('aria-multiselectable', this.multiple ? 'true' : 'false');
    }

    #syncSelection() {
        if (!this.#valuesWrap) return;
        const isDisabled = this.#isEffectivelyDisabled();

        this.#valuesWrap.querySelectorAll('.combobox__chip').forEach((el) => el.remove());
        if (this.multiple) {
            for (const val of this.#selected) {
                const item = this.#items.find((o) => o.value === val);
                const chip = document.createElement('span');
                chip.className = 'combobox__chip';
                const text = document.createElement('span');
                text.className = 'combobox__chip-text';
                text.textContent = item ? item.label : val;
                const removeBtn = document.createElement('button');
                removeBtn.type = 'button';
                removeBtn.className = 'combobox__chip-remove';
                removeBtn.setAttribute('aria-label', `Remove ${text.textContent}`);
                setSafeHTML(removeBtn, CLOSE_ICON, { allowSvg: true });
                removeBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (this.#isEffectivelyDisabled() || this.readonly) return;
                    this.#selected = this.#selected.filter((v) => v !== val);
                    this.#syncSelection();
                    this.#emitChange();
                    if (this.#isOpen) this.#renderList();
                    this.#input.focus();
                });
                chip.appendChild(text);
                chip.appendChild(removeBtn);
                this.#valuesWrap.insertBefore(chip, this.#input);
            }
        }

        const placeholder = this.getAttribute('placeholder') || 'Select…';
        this.#input.placeholder = (this.multiple && this.#selected.length > 0) ? '' : placeholder;

        if (!this.#isOpen) {
            this.#syncInputText();
        }

        this.#clearBtn.classList.toggle('combobox__clear--visible', this.clearable && this.#selected.length > 0 && !isDisabled);

        this.#isSyncing = true;
        if (this.#selected.length > 0) {
            this.setAttribute('value', this.value);
        } else {
            this.removeAttribute('value');
        }
        this.#isSyncing = false;

        if (this.#internals) {
            if (isDisabled || this.#selected.length === 0) {
                this.#internals.setFormValue(null);
            } else if (this.multiple && this.name && typeof FormData !== 'undefined') {
                const fd = new FormData();
                for (const val of this.#selected) fd.append(this.name, val);
                this.#internals.setFormValue(fd);
            } else {
                this.#internals.setFormValue(this.#selected[0] ?? null);
            }

            const isInvalid = this.required && this.#selected.length === 0 && !isDisabled;
            if (isInvalid) {
                this.#internals.setValidity({ valueMissing: true }, 'Please select an option.', this.#input);
            } else {
                this.#internals.setValidity({});
            }
            if (this.#internals.states) {
                this.#internals.states[isInvalid ? 'add' : 'delete']('invalid');
            }
        }
    }

    #syncInputText() {
        if (this.multiple) {
            this.#input.value = '';
        } else {
            const selectedVal = this.#selected[0];
            const item = selectedVal !== undefined ? this.#items.find((o) => o.value === selectedVal) : null;
            this.#input.value = item ? item.label : (selectedVal ?? '');
        }
    }

    #filterAndRender(resetHighlight) {
        const needle = this.#query.trim().toLowerCase();
        this.#filtered = needle
            ? this.#items.filter((o) => o.label.toLowerCase().includes(needle) || o.value.toLowerCase().includes(needle))
            : [...this.#items];

        if (resetHighlight) {
            this.#highlightIndex = this.#filtered.findIndex((o) => !o.disabled);
        } else if (this.#highlightIndex >= this.#filtered.length) {
            this.#highlightIndex = this.#filtered.length - 1;
        }
        this.#renderList();
    }

    #renderList() {
        this.#listbox.replaceChildren();

        if (this.#filtered.length === 0) {
            const empty = document.createElement('li');
            empty.className = 'combobox__empty';
            empty.textContent = this.getAttribute('no-results-text') || 'No matching options';
            this.#listbox.appendChild(empty);
            this.#input.removeAttribute('aria-activedescendant');
            return;
        }

        let lastGroup = null;
        this.#filtered.forEach((item, index) => {
            if (item.group && item.group !== lastGroup) {
                const groupEl = document.createElement('li');
                groupEl.className = 'combobox__group-label';
                groupEl.setAttribute('role', 'presentation');
                groupEl.textContent = item.group;
                this.#listbox.appendChild(groupEl);
                lastGroup = item.group;
            }

            const isSelected = this.#selected.includes(item.value);
            const isHighlighted = index === this.#highlightIndex;

            const li = document.createElement('li');
            li.id = `${this.#listboxId}-opt-${index}`;
            li.className = 'combobox__option';
            li.setAttribute('role', 'option');
            li.setAttribute('aria-selected', isSelected ? 'true' : 'false');
            li.dataset.index = String(index);

            if (isSelected) li.classList.add('combobox__option--selected');
            if (isHighlighted) {
                li.classList.add('combobox__option--highlighted');
                this.#input.setAttribute('aria-activedescendant', li.id);
            }
            if (item.disabled) {
                li.classList.add('combobox__option--disabled');
                li.setAttribute('aria-disabled', 'true');
            }

            const labelSpan = document.createElement('span');
            labelSpan.textContent = item.label;

            const checkSpan = document.createElement('span');
            checkSpan.className = 'combobox__check';
            setSafeHTML(checkSpan, CHECK_ICON, { allowSvg: true });

            li.appendChild(labelSpan);
            li.appendChild(checkSpan);
            this.#listbox.appendChild(li);
        });

        const highlightedEl = this.#listbox.querySelector('.combobox__option--highlighted');
        highlightedEl?.scrollIntoView?.({ block: 'nearest' });
    }

    #selectOption(item) {
        if (item.disabled) return;

        if (this.multiple) {
            if (this.#selected.includes(item.value)) {
                this.#selected = this.#selected.filter((v) => v !== item.value);
            } else {
                this.#selected = [...this.#selected, item.value];
            }
            this.#query = '';
            this.#input.value = '';
            this.#syncSelection();
            this.#emitChange();
            this.#filterAndRender(false);
            this.#onReposition();
        } else {
            const changed = this.#selected[0] !== item.value;
            this.#selected = [item.value];
            this.#syncSelection();
            this.close();
            if (changed) this.#emitChange();
        }
    }

    #emitChange() {
        this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
    }

    #moveHighlight(delta) {
        if (this.#filtered.length === 0) return;
        const len = this.#filtered.length;
        let idx = this.#highlightIndex;
        for (let step = 0; step < len; step++) {
            idx = (idx + delta + len) % len;
            if (!this.#filtered[idx].disabled) {
                this.#highlightIndex = idx;
                this.#renderList();
                return;
            }
        }
    }

    #onKeyDown(event) {
        if (this.#isEffectivelyDisabled() || this.readonly) return;

        if (event.key === 'ArrowDown') {
            event.preventDefault();
            if (!this.#isOpen) this.open();
            else this.#moveHighlight(1);
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            if (!this.#isOpen) this.open();
            else this.#moveHighlight(-1);
        } else if (event.key === 'Home' && this.#isOpen) {
            event.preventDefault();
            this.#highlightIndex = this.#filtered.findIndex((o) => !o.disabled);
            this.#renderList();
        } else if (event.key === 'End' && this.#isOpen) {
            event.preventDefault();
            for (let i = this.#filtered.length - 1; i >= 0; i--) {
                if (!this.#filtered[i].disabled) {
                    this.#highlightIndex = i;
                    break;
                }
            }
            this.#renderList();
        } else if (event.key === 'Enter' && this.#isOpen) {
            // IME-safe: ignore Enter confirming composition text
            if (event.isComposing) return;
            event.preventDefault();
            const item = this.#filtered[this.#highlightIndex];
            if (item && !item.disabled) this.#selectOption(item);
        } else if (event.key === 'Escape' && this.#isOpen) {
            event.preventDefault();
            event.stopPropagation();
            this.close();
        } else if (event.key === 'Tab' && this.#isOpen) {
            this.close();
        } else if (event.key === 'Backspace' && this.multiple && this.#input.value === '' && this.#selected.length > 0) {
            this.#selected = this.#selected.slice(0, -1);
            this.#syncSelection();
            this.#emitChange();
            if (this.#isOpen) this.#renderList();
        }
    }
}
