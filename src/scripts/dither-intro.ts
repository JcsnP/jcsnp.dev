/**
 * Page-load intro: the page sharpens out of a dither pattern, top to bottom.
 *
 * The inline script in <head> sets `data-intro="waiting"` on <html>, which hides
 * the page before first paint. It becomes "playing" once the dots cover the page
 * and is removed at the end.
 */
import { createDither } from './dither';

/** Seconds the bottom of the page starts after the top. */
const SWEEP = 0.5;
/** Seconds for one row to go from blank to fully visible. */
const FADE = 0.9;
/** Longest wait for the web font, in milliseconds. */
const FONT_WAIT = 800;

declare global {
    interface Window {
        introTimeout?: number;
    }
}

const root = document.documentElement;

function finish() {
    delete root.dataset.intro;
}

async function play() {
    // Lay the page out so its font starts loading, then give it a moment to
    // arrive, so the lettering doesn't change halfway through the fade.
    void document.body.offsetHeight;
    await Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, FONT_WAIT))]);

    // The <head> script gave up waiting and already showed the page.
    if (!('intro' in root.dataset)) return;

    const dither = createDither();
    const paint = (time: number) => {
        // Read every frame, so switching theme mid-intro recolours the dots too.
        const color = getComputedStyle(document.body).backgroundColor;
        dither.paint(color, (row) => 1 - (time - row * SWEEP) / FADE);
    };

    // Cover the page first, then un-hide it underneath. The canvas sits outside
    // <body>, which is still transparent at this point.
    paint(0);
    root.append(dither.canvas);
    clearTimeout(window.introTimeout);
    root.dataset.intro = 'playing';

    let startedAt: number | undefined;
    const frame = (now: number) => {
        startedAt ??= now;
        const time = (now - startedAt) / 1000;
        if (time >= SWEEP + FADE || !dither.fits()) {
            dither.canvas.remove();
            finish();
            return;
        }
        paint(time);
        requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
}

if ('intro' in root.dataset) play().catch(finish);
