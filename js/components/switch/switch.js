import style from './switch.scss';
import { attachComponentShadow, createStyleSheet, createTemplate } from '../../utils/shadow.js';

function hasAssignedContent(slot) {
    if (!slot) return false;
    return slot.assignedNodes({ flatten: true }).some((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) return true;
        if (node.nodeType === Node.TEXT_NODE) return node.textContent.trim().length > 0;
        return false;
    });
}

let uidCounter = 0;

const sheet = createStyleSheet(style);
const getTemplate = createTemplate(`
    <div class="switch" part="base">
        <button type="button" role="switch" class="switch__control" part="control" aria-checked="false">
            <span class="switch__track-on" aria-hidden="true"></span>
            <span class="switch__track-off" aria-hidden="true"></span>
            <span class="switch__thumb" part="thumb">
                <span class="switch__spinner" aria-hidden="true"></span>
            </span>
        </button>
        <span class="switch__label switch__label--empty" part="label">
            <slot></slot>
        </span>
    </div>
`);

export class SwitchComponent extends HTMLElement {
    static formAssociated = true;

    static get observedAttributes() {
        return [
            'checked',
            'disabled',
            'readonly',
            'required',
            'name',
            'value',
            'loading',
            'on-label',
            'off-label',
            'label',
            'aria-label'
        ];
    }

    #internals;
    #wrapper;
    #control;
    #onText;
    #offText;
    #labelEl;
    #labelSlot;
    #defaultChecked = false;
    #hasInitialized = false;
    #formDisabled = false;
    #labelId = `fz-switch-label-${++uidCounter}`;

    constructor() {
        super();
        this.#internals = typeof this.attachInternals === 'function' ? this.attachInternals() : null;

        const shadow = attachComponentShadow(this, {
            template: getTemplate,
            sheet,
            cssText: style,
            delegatesFocus: true
        });

        this.#wrapper = shadow.querySelector('.switch');
        this.#control = shadow.querySelector('.switch__control');
        this.#onText = shadow.querySelector('.switch__track-on');
        this.#offText = shadow.querySelector('.switch__track-off');
        this.#labelEl = shadow.querySelector('.switch__label');
        this.#labelEl.id = this.#labelId;
        this.#labelSlot = shadow.querySelector('slot');

        this.#labelSlot.addEventListener('slotchange', () => this.#sync());

        this.#wrapper.addEventListener('click', (event) => {
            event.preventDefault();
            if (this.#isEffectivelyDisabled() || this.readonly || this.loading) return;
            this.#control.focus();
            this.toggle();
            this.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true }));
            this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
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

    get checked() {
        return this.hasAttribute('checked');
    }

    set checked(value) {
        this.toggleAttribute('checked', Boolean(value));
    }

    get disabled() {
        return this.hasAttribute('disabled');
    }

    set disabled(value) {
        this.toggleAttribute('disabled', Boolean(value));
    }

    get readonly() {
        return this.hasAttribute('readonly');
    }

    set readonly(value) {
        this.toggleAttribute('readonly', Boolean(value));
    }

    get required() {
        return this.hasAttribute('required');
    }

    set required(value) {
        this.toggleAttribute('required', Boolean(value));
    }

    get loading() {
        return this.hasAttribute('loading');
    }

    set loading(value) {
        this.toggleAttribute('loading', Boolean(value));
    }

    get name() {
        return this.getAttribute('name') || '';
    }

    set name(value) {
        if (value === null || value === undefined || value === '') {
            this.removeAttribute('name');
        } else {
            this.setAttribute('name', String(value));
        }
    }

    get value() {
        return this.getAttribute('value') ?? 'on';
    }

    set value(val) {
        if (val === null || val === undefined) {
            this.removeAttribute('value');
        } else {
            this.setAttribute('value', String(val));
        }
    }

    connectedCallback() {
        if (!this.#hasInitialized) {
            this.#defaultChecked = this.checked;
            this.#hasInitialized = true;
        }
        this.#sync();
    }

    attributeChangedCallback() {
        this.#sync();
    }

    formResetCallback() {
        this.checked = this.#defaultChecked;
        this.#sync();
    }

    formDisabledCallback(disabled) {
        // Store separately so re-enabling an ancestor <fieldset> works cleanly
        this.#formDisabled = Boolean(disabled);
        this.#sync();
    }

    formStateRestoreCallback(state) {
        if (state === null || state === undefined) {
            this.checked = false;
        } else {
            this.checked = true;
        }
        this.#sync();
    }

    toggle() {
        if (this.#isEffectivelyDisabled() || this.readonly) return this.checked;
        this.checked = !this.checked;
        return this.checked;
    }

    focus(options) {
        this.#control?.focus(options);
    }

    checkValidity() {
        return this.#internals ? this.#internals.checkValidity() : !(this.required && !this.checked);
    }

    reportValidity() {
        return this.#internals ? this.#internals.reportValidity() : this.checkValidity();
    }

    #isEffectivelyDisabled() {
        return this.disabled || this.#formDisabled;
    }

    #sync() {
        if (!this.#control) return;

        const isChecked = this.checked;
        const isDisabled = this.#isEffectivelyDisabled();
        const isReadonly = this.readonly;
        const isLoading = this.loading;

        this.#control.setAttribute('aria-checked', isChecked ? 'true' : 'false');
        this.#control.disabled = isDisabled;
        this.#wrapper.classList.toggle('switch--disabled', isDisabled);

        if (isDisabled) {
            this.#control.setAttribute('aria-disabled', 'true');
        } else {
            this.#control.removeAttribute('aria-disabled');
        }

        if (isReadonly) {
            this.#control.setAttribute('aria-readonly', 'true');
        } else {
            this.#control.removeAttribute('aria-readonly');
        }

        if (isLoading) {
            this.#control.setAttribute('aria-busy', 'true');
        } else {
            this.#control.removeAttribute('aria-busy');
        }

        if (this.#internals?.states) {
            this.#internals.states[isChecked ? 'add' : 'delete']('checked');
            this.#internals.states[isDisabled ? 'add' : 'delete']('disabled');
            this.#internals.states[isLoading ? 'add' : 'delete']('loading');
        }

        const onLabel = this.getAttribute('on-label') || '';
        const offLabel = this.getAttribute('off-label') || '';
        this.#onText.textContent = onLabel;
        this.#offText.textContent = offLabel;

        const hasSlotLabel = hasAssignedContent(this.#labelSlot);
        this.#labelEl.classList.toggle('switch__label--empty', !hasSlotLabel);

        const attrLabel = this.getAttribute('label') || this.getAttribute('aria-label');
        if (hasSlotLabel) {
            this.#control.setAttribute('aria-labelledby', this.#labelId);
            this.#control.removeAttribute('aria-label');
        } else if (attrLabel) {
            this.#control.removeAttribute('aria-labelledby');
            this.#control.setAttribute('aria-label', attrLabel);
        } else {
            this.#control.removeAttribute('aria-labelledby');
            this.#control.removeAttribute('aria-label');
        }

        if (this.#internals) {
            this.#internals.setFormValue(isChecked && !isDisabled ? this.value : null);
            if (this.required && !isChecked && !isDisabled) {
                this.#internals.setValidity(
                    { valueMissing: true },
                    'Please toggle this switch on to continue.',
                    this.#control
                );
            } else {
                this.#internals.setValidity({});
            }
        }
    }
}
