import { Accessor } from '../Accessor'

// The indicator a story draws, and the state it reports.
export class LoadingIndicatorAccessor extends Accessor {
    get Get() {
        return { ...super.Get, isLoading: () => true as const }
    }
}
