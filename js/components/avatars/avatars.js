import style from './avatars.scss';
import { attachComponentShadow, createStyleSheet, createTemplate } from '../../utils/shadow.js';

const sheet = createStyleSheet(style);
const getTemplate = createTemplate(`
    <div class="avatar" part="avatar">
        <span class="avatar__image" part="image">
            <slot name="image"></slot>
        </span>
        <span class="avatar__name" part="name">
            <slot name="name"></slot>
        </span>
        <span class="avatar__subname" part="subname">
            <slot name="subname"></slot>
        </span>
    </div>
`);

export class AvatarComponent extends HTMLElement {
    constructor() {
        super();
        attachComponentShadow(this, {
            template: getTemplate,
            sheet,
            cssText: style
        });
    }
}
