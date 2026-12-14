import { Accessor } from '../Accessor'

// The link a story draws, and where it points.
export class LinkAccessor extends Accessor {
    get Get() {
        return {
            ...super.Get,
            href: () => this.element.getAttribute('href'),
            target: () => this.element.getAttribute('target'),
            rel: () => this.element.getAttribute('rel'),
            hasDownload: () => this.element.hasAttribute('download'),
            isExternal: () => this.element.getAttribute('target') === '_blank',
        }
    }

    get Do() {
        return {
            ...super.Do,
        }
    }
}
