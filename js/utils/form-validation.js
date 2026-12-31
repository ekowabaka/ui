const FIELD_SELECTOR = 'input, select, textarea';

function getOrCreateAnnouncer() {
    let el = document.querySelector('[data-fz-validation-announcer]');
    if (!el) {
        el = document.createElement('div');
        el.setAttribute('aria-live', 'polite');
        el.setAttribute('data-fz-validation-announcer', '');
        el.className = 'fz-visually-hidden';
        document.body.appendChild(el);
    }
    return el;
}

function getFieldLabel(field) {
    if (field.labels && field.labels.length > 0) {
        return field.labels[0].textContent.trim();
    }
    const ariaLabel = field.getAttribute('aria-label');
    if (ariaLabel) return ariaLabel.trim();
    const labelledBy = field.getAttribute('aria-labelledby');
    if (labelledBy) {
        const labelEl = document.getElementById(labelledBy);
        if (labelEl) return labelEl.textContent.trim();
    }
    return field.name || 'Field';
}

function getSpokenErrorText(node) {
    if (!node) return '';
    const clone = node.cloneNode(true);
    clone.querySelectorAll?.('[aria-hidden="true"]').forEach((n) => n.remove());
    clone.querySelectorAll?.('[role="img"][aria-label]').forEach((n) => {
        n.replaceWith(`${n.getAttribute('aria-label')}: `);
    });
    return (clone.textContent || '').replace(/\s+/g, ' ').trim();
}

function toggleDescribedBy(field, id, add) {
    if (!id) return;
    const current = (field.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter(Boolean);
    const has = current.includes(id);
    if (add && !has) {
        current.push(id);
        field.setAttribute('aria-describedby', current.join(' '));
    } else if (!add && has) {
        const next = current.filter((token) => token !== id);
        if (next.length > 0) {
            field.setAttribute('aria-describedby', next.join(' '));
        } else {
            field.removeAttribute('aria-describedby');
        }
    }
}

/**
 * Synchronize programmatic ARIA error states (`aria-invalid`, dynamic
 * `aria-describedby` from `[data-error]`, and a single polite live region)
 * with visual `:user-invalid` feedback. Includes a lightweight WeakMap fallback
 * when `:user-invalid` is not natively supported.
 *
 * @param {ParentNode} [root=document]
 * @returns {{ destroy: () => void }}
 */
export function enhanceFormValidation(root = document) {
    if (typeof document === 'undefined' || !root) {
        return { destroy() {} };
    }

    const supportsUserInvalid =
        typeof CSS !== 'undefined' &&
        typeof CSS.supports === 'function' &&
        CSS.supports('selector(:user-invalid)');
    const supportsHas =
        typeof CSS !== 'undefined' &&
        typeof CSS.supports === 'function' &&
        CSS.supports('selector(:has(a))');

    const announcer = getOrCreateAnnouncer();
    const interactionState = new WeakMap();
    const flagged = new WeakSet();
    const announced = new WeakSet();
    const timers = new WeakMap();

    const getErrorEl = (field) => {
        const errorId = field.getAttribute('data-error');
        return errorId ? document.getElementById(errorId) : null;
    };

    const isFieldUserInvalid = (field) => {
        if (supportsUserInvalid) {
            return field.matches(':user-invalid');
        }
        return field.classList.contains('user-invalid-fallback');
    };

    const syncParentHasFallback = (field) => {
        if (supportsHas) return;
        const container = field.closest?.('.form-element');
        if (!container) return;
        const hasErr = Boolean(
            container.querySelector(':is(:user-invalid, .user-invalid-fallback)')
        );
        container.classList.toggle('has-error-fallback', hasErr);
    };

    const updateFallbackClasses = (field, { forceShow = false } = {}) => {
        if (supportsUserInvalid || !('validity' in field)) return;
        let state = interactionState.get(field);
        if (!state) {
            state = { hasInteracted: false, hasBlurred: false };
            interactionState.set(field, state);
        }
        if (forceShow) {
            state.hasInteracted = true;
            state.hasBlurred = true;
        }
        const shouldShow = state.hasInteracted && state.hasBlurred;
        if (!shouldShow) {
            field.classList.remove('user-invalid-fallback', 'user-valid-fallback');
            return;
        }
        if (field.validity.valid) {
            field.classList.remove('user-invalid-fallback');
            field.classList.add('user-valid-fallback');
        } else {
            field.classList.add('user-invalid-fallback');
            field.classList.remove('user-valid-fallback');
        }
    };

    const clearTimer = (field) => {
        const id = timers.get(field);
        if (id !== undefined) {
            clearTimeout(id);
            timers.delete(field);
        }
    };

    const syncAria = (field, { announce = false } = {}) => {
        if (!field || !field.matches?.(FIELD_SELECTOR)) return;
        const errorId = field.getAttribute('data-error');
        const errorEl = getErrorEl(field);
        const invalid = isFieldUserInvalid(field);

        if (invalid) {
            field.setAttribute('aria-invalid', 'true');
            flagged.add(field);
            if (errorId) toggleDescribedBy(field, errorId, true);

            if (announce && !announced.has(field)) {
                clearTimer(field);
                const msg = getSpokenErrorText(errorEl) || field.validationMessage || 'Invalid value.';
                const label = getFieldLabel(field);
                const timerId = setTimeout(() => {
                    if (isFieldUserInvalid(field)) {
                        announcer.textContent = '';
                        announcer.textContent = `${label}: ${msg}`;
                        announced.add(field);
                    }
                    timers.delete(field);
                }, 500);
                timers.set(field, timerId);
            }
        } else if (flagged.has(field)) {
            clearTimer(field);
            field.setAttribute('aria-invalid', 'false');
            flagged.delete(field);
            announced.delete(field);
            if (errorId) toggleDescribedBy(field, errorId, false);
            announcer.textContent = '';
        }

        syncParentHasFallback(field);
    };

    // Initialize fields without overwriting server-set aria-invalid="true"
    root.querySelectorAll(FIELD_SELECTOR).forEach((field) => {
        if (!field.hasAttribute('aria-invalid')) {
            field.setAttribute('aria-invalid', 'false');
        }
    });

    const onInput = (event) => {
        const field = event.target;
        if (!field?.matches?.(FIELD_SELECTOR)) return;
        if (!supportsUserInvalid) {
            let state = interactionState.get(field);
            if (!state) {
                state = { hasInteracted: false, hasBlurred: false };
                interactionState.set(field, state);
            }
            state.hasInteracted = true;
            updateFallbackClasses(field);
        }
        syncAria(field, { announce: false });
    };

    const onChange = (event) => {
        const field = event.target;
        if (!field?.matches?.(FIELD_SELECTOR)) return;
        if (!supportsUserInvalid) {
            let state = interactionState.get(field);
            if (!state) {
                state = { hasInteracted: false, hasBlurred: false };
                interactionState.set(field, state);
            }
            state.hasInteracted = true;
            state.hasBlurred = true;
            updateFallbackClasses(field);
        }
        syncAria(field, { announce: true });
    };

    const onBlur = (event) => {
        const field = event.target;
        if (!field?.matches?.(FIELD_SELECTOR)) return;
        if (!supportsUserInvalid) {
            let state = interactionState.get(field);
            if (!state) {
                state = { hasInteracted: false, hasBlurred: false };
                interactionState.set(field, state);
            }
            state.hasBlurred = true;
            updateFallbackClasses(field);
        }
        syncAria(field, { announce: true });
    };

    const onInvalid = (event) => {
        const field = event.target;
        if (!field?.matches?.(FIELD_SELECTOR)) return;
        announced.add(field);
        if (!supportsUserInvalid) {
            updateFallbackClasses(field, { forceShow: true });
        }
        syncAria(field, { announce: false });
    };

    const onReset = (event) => {
        const form = event.target;
        if (!(form instanceof HTMLFormElement)) return;
        setTimeout(() => {
            form.querySelectorAll(FIELD_SELECTOR).forEach((field) => {
                interactionState.delete(field);
                field.classList.remove('user-invalid-fallback', 'user-valid-fallback');
                announced.delete(field);
                clearTimer(field);
                if (flagged.has(field)) {
                    field.setAttribute('aria-invalid', 'false');
                    flagged.delete(field);
                    const errorId = field.getAttribute('data-error');
                    if (errorId) toggleDescribedBy(field, errorId, false);
                }
                syncParentHasFallback(field);
            });
            announcer.textContent = '';
        }, 0);
    };

    root.addEventListener('input', onInput);
    root.addEventListener('change', onChange, true);
    root.addEventListener('blur', onBlur, true);
    root.addEventListener('invalid', onInvalid, true);
    root.addEventListener('reset', onReset, true);

    return {
        destroy() {
            root.removeEventListener('input', onInput);
            root.removeEventListener('change', onChange, true);
            root.removeEventListener('blur', onBlur, true);
            root.removeEventListener('invalid', onInvalid, true);
            root.removeEventListener('reset', onReset, true);
        }
    };
}
