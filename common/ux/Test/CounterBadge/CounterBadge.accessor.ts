import { Accessor } from '../Accessor'

// The badge a story draws, and the count it shows.
export class CounterBadgeAccessor extends Accessor {
    get Get() {
        return {
            ...super.Get,
            text: () => this.element.textContent,
        }
    }

    get Do() {
        return {
            ...super.Do,
        }
    }
}
