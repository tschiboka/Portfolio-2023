import { Accessor } from '../Accessor'

// The link styled as a button, and where it points.
export class LinkButtonAccessor extends Accessor {
    get Get() {
        return {
            ...super.Get,
            href: () => (this.element as HTMLAnchorElement).href,
            hasDownload: () => (this.element as HTMLAnchorElement).hasAttribute('download'),
            target: () => (this.element as HTMLAnchorElement).target,
            rel: () => (this.element as HTMLAnchorElement).rel,
        }
    }

    get Do() {
        return {
            ...super.Do,
        }
    }
}
