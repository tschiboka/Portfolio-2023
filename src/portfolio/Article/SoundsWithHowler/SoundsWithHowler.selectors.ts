/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import E2MP3 from '@portfolio/assets/blog/files/sounds_with_howler/guitar-sounds/E2.mp3'
import F2MP3 from '@portfolio/assets/blog/files/sounds_with_howler/guitar-sounds/F2.mp3'
import Fs2MP3 from '@portfolio/assets/blog/files/sounds_with_howler/guitar-sounds/Fs2.mp3'
import G2MP3 from '@portfolio/assets/blog/files/sounds_with_howler/guitar-sounds/G2.mp3'
import Gs2MP3 from '@portfolio/assets/blog/files/sounds_with_howler/guitar-sounds/Gs2.mp3'
import A2MP3 from '@portfolio/assets/blog/files/sounds_with_howler/guitar-sounds/A2.mp3'
import As2MP3 from '@portfolio/assets/blog/files/sounds_with_howler/guitar-sounds/As2.mp3'
import B2MP3 from '@portfolio/assets/blog/files/sounds_with_howler/guitar-sounds/B2.mp3'
import C3MP3 from '@portfolio/assets/blog/files/sounds_with_howler/guitar-sounds/C3.mp3'
import Cs3MP3 from '@portfolio/assets/blog/files/sounds_with_howler/guitar-sounds/Cs3.mp3'
import D3MP3 from '@portfolio/assets/blog/files/sounds_with_howler/guitar-sounds/D3.mp3'
import Ds3MP3 from '@portfolio/assets/blog/files/sounds_with_howler/guitar-sounds/Ds3.mp3'
import E3MP3 from '@portfolio/assets/blog/files/sounds_with_howler/guitar-sounds/E3.mp3'
import G3MP3 from '@portfolio/assets/blog/files/sounds_with_howler/guitar-sounds/G3.mp3'
import B3MP3 from '@portfolio/assets/blog/files/sounds_with_howler/guitar-sounds/B3.mp3'
import E4MP3 from '@portfolio/assets/blog/files/sounds_with_howler/guitar-sounds/E4.mp3'
import A3MP3 from '@portfolio/assets/blog/files/sounds_with_howler/guitar-sounds/A3.mp3'
import C4MP3 from '@portfolio/assets/blog/files/sounds_with_howler/guitar-sounds/C4.mp3'
import D4MP3 from '@portfolio/assets/blog/files/sounds_with_howler/guitar-sounds/D4.mp3'
import Fs4MP3 from '@portfolio/assets/blog/files/sounds_with_howler/guitar-sounds/Fs4.mp3'
import G4MP3 from '@portfolio/assets/blog/files/sounds_with_howler/guitar-sounds/G4.mp3'
import { Howl } from 'howler'

/**
 * A Howl for every note the article's fretboard plays.
 *
 * @returns the notes, keyed by the names the fretboard uses.
 */
const buildAudioObject = () => ({
    E2: new Howl({ src: E2MP3, html5: true }),
    F2: new Howl({ src: F2MP3, html5: true }),
    Fs2: new Howl({ src: Fs2MP3, html5: true }),
    G2: new Howl({ src: G2MP3, html5: true }),
    Gs2: new Howl({ src: Gs2MP3, html5: true }),
    A2: new Howl({ src: A2MP3, html5: true }),
    As2: new Howl({ src: As2MP3, html5: true }),
    B2: new Howl({ src: B2MP3, html5: true }),
    C3: new Howl({ src: C3MP3, html5: true }),
    Cs3: new Howl({ src: Cs3MP3, html5: true }),
    D3: new Howl({ src: D3MP3, html5: true }),
    Ds3: new Howl({ src: Ds3MP3, html5: true }),
    E3: new Howl({ src: E3MP3, html5: true }),
    G3: new Howl({ src: G3MP3, html5: true }),
    B3: new Howl({ src: B3MP3, html5: true }),
    E4: new Howl({ src: E4MP3, html5: true }),
    A3: new Howl({ src: A3MP3, html5: true }),
    C4: new Howl({ src: C4MP3, html5: true }),
    D4: new Howl({ src: D4MP3, html5: true }),
    Fs4: new Howl({ src: Fs4MP3, html5: true }),
    G4: new Howl({ src: G4MP3, html5: true }),
})

export const SoundsWithHowlerSelectors = { buildAudioObject }
