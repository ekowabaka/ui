import style from './skeleton.scss';

function hasAssignedContent(slot) {
    if (!slot) return false;
    return slot.assignedNodes({ flatten: true }).some((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) return true;
        if (node.nodeType === Node.TEXT_NODE) return node.textContent.trim().length > 0;
        return false;
    });
}

const SIZE_VAR_MAP = [
    ['width', '--fz-skeleton-width'],
    ['height', '--fz-skeleton-height'],
    ['gap', '--fz-skeleton-gap'],
    ['last-line-width', '--fz-skeleton-last-line-width'],
    ['aspect-ratio', '--fz-skeleton-aspect-ratio']
];

export class SkeletonComponent extends HTMLElement {
    static get observedAttributes() {
        return [
            'variant',
            'text',
            'rect',
            'block',
            'circle',
            'avatar',
            'button',
            'lines',
            'width',
            'height',
            'gap',
            'last-line-width',
            'aspect-ratio',
            'effect',
            'shimmer',
            'pulse',
            'static',
            'no-animation',
            'loading',
            'label',
            'aria-label'
        ];
    }

    #root;
    #bones;
    #contentWrap;
    #slot;
    #srOnly;

    constructor() {
        super();
        this.attachShadow({ mode: 'open' }).innerHTML = `
            <style>${style}</style>
            <div class="skeleton" part="base" data-variant="text" data-effect="shimmer">
                <div class="skeleton__bones" part="bones" aria-hidden="true"></div>
                <span class="sr-only"></span>
            </div>
            <div class="skeleton__content skeleton__content--hidden" part="content">
                <slot></slot>
            </div>
        `;

        this.#root = this.shadowRoot.querySelector('.skeleton');
        this.#bones = this.shadowRoot.querySelector('.skeleton__bones');
        this.#contentWrap = this.shadowRoot.querySelector('.skeleton__content');
        this.#slot = this.shadowRoot.querySelector('slot');
        this.#srOnly = this.shadowRoot.querySelector('.sr-only');

        this.#slot.addEventListener('slotchange', () => this.#sync());
    }

    get loading() {
        return this.hasAttribute('loading');
    }

    set loading(value) {
        this.toggleAttribute('loading', Boolean(value));
    }

    get variant() {
        const attr = this.getAttribute('variant')?.toLowerCase();
        if (attr === 'rect' || attr === 'block' || this.hasAttribute('rect') || this.hasAttribute('block')) {
            return 'rect';
        }
        if (attr === 'circle' || attr === 'avatar' || this.hasAttribute('circle') || this.hasAttribute('avatar')) {
            return 'circle';
        }
        if (attr === 'button' || this.hasAttribute('button')) {
            return 'button';
        }
        return 'text';
    }

    set variant(value) {
        if (!value || value === 'text') {
            this.removeAttribute('variant');
        } else {
            this.setAttribute('variant', String(value));
        }
    }

    get effect() {
        const attr = this.getAttribute('effect')?.toLowerCase();
        if (attr === 'none' || attr === 'static' || this.hasAttribute('static') || this.hasAttribute('no-animation')) {
            return 'none';
        }
        if (attr === 'pulse' || this.hasAttribute('pulse')) {
            return 'pulse';
        }
        return 'shimmer';
    }

    set effect(value) {
        if (!value || value === 'shimmer') {
            this.removeAttribute('effect');
        } else {
            this.setAttribute('effect', String(value));
        }
    }

    get lines() {
        const attr = this.getAttribute('lines');
        if (attr === null || attr === '') return 1;
        const parsed = Math.floor(Number(attr));
        if (!Number.isFinite(parsed)) return 1;
        return Math.max(1, Math.min(50, parsed));
    }

    set lines(value) {
        const parsed = Math.max(1, Math.min(50, Math.floor(Number(value) || 1)));
        this.setAttribute('lines', String(parsed));
    }

    connectedCallback() {
        this.#sync();
    }

    attributeChangedCallback() {
        this.#sync();
    }

    #sync() {
        if (!this.#root) return;

        for (const [attr, cssVar] of SIZE_VAR_MAP) {
            const val = this.getAttribute(attr);
            if (val !== null && val.trim() !== '') {
                this.style.setProperty(cssVar, val);
            } else {
                this.style.removeProperty(cssVar);
            }
        }

        const hasSlottedContent = hasAssignedContent(this.#slot);
        const showSkeleton = !hasSlottedContent || this.loading;

        this.#root.classList.toggle('skeleton--hidden', !showSkeleton);
        this.#contentWrap.classList.toggle('skeleton__content--hidden', !hasSlottedContent || showSkeleton);

        const variant = this.variant;
        this.#root.setAttribute('data-variant', variant);
        this.#root.setAttribute('data-effect', this.effect);

        const boneCount = variant === 'text' ? this.lines : 1;
        if (this.#bones.childElementCount !== boneCount) {
            this.#bones.replaceChildren();
            for (let i = 0; i < boneCount; i++) {
                const bone = document.createElement('span');
                bone.className = 'skeleton__bone';
                bone.setAttribute('part', 'bone');
                this.#bones.appendChild(bone);
            }
        }

        const label = this.getAttribute('label') || this.getAttribute('aria-label') || '';
        if (showSkeleton) {
            if (hasSlottedContent) {
                this.setAttribute('aria-busy', 'true');
            } else {
                this.removeAttribute('aria-busy');
            }
            if (label) {
                this.#root.setAttribute('role', 'status');
                this.#srOnly.textContent = label;
            } else {
                this.#root.removeAttribute('role');
                this.#srOnly.textContent = '';
            }
        } else {
            this.removeAttribute('aria-busy');
            this.#root.removeAttribute('role');
            this.#srOnly.textContent = '';
        }
    }
}
