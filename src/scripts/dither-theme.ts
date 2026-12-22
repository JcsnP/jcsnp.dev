/**
 * Theme toggle: the page dissolves, top to bottom, into dots of the next theme's
 * background colour. The theme swaps while they cover everything, then the page
 * sharpens back out of them, just like the page-load intro.
 */
import { createDither } from './dither';

/** Seconds the bottom of the page lags behind the top. */
const SWEEP = 0.2;
/** Seconds for one row to dissolve. */
const FADE_OUT = 0.25;
/** Seconds for one row to sharpen again. */
const FADE_IN = 0.45;

type Theme = 'light' | 'dark';

const root = document.documentElement;
const button = document.getElementById('theme-toggle')!;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let running = false;

function setTheme(theme: Theme) {
    root.dataset.theme = theme;
    button.setAttribute('aria-pressed', String(theme === 'dark'));
}

/** Reads the other theme's background from the stylesheet, without it ever being painted. */
function backgroundOf(theme: Theme) {
    const current = root.dataset.theme;
    root.dataset.theme = theme;
    const color = getComputedStyle(document.body).backgroundColor;
    root.dataset.theme = current;
    return color;
}

function dissolve(theme: Theme) {
    const dither = createDither();
    const color = backgroundOf(theme);
    root.append(dither.canvas);
    running = true;

    let startedAt: number | undefined;
    let swapped = false;
    const frame = (now: number) => {
        startedAt ??= now;
        const time = (now - startedAt) / 1000;

        if (!dither.fits() || (swapped && time >= SWEEP + FADE_IN)) {
            setTheme(theme);
            dither.canvas.remove();
            running = false;
            return;
        }
        if (swapped) {
            dither.paint(color, (row) => 1 - (time - row * SWEEP) / FADE_IN);
        } else if (time < SWEEP + FADE_OUT) {
            dither.paint(color, (row) => (time - row * SWEEP) / FADE_OUT);
        } else {
            // Always draw one fully covered frame, so the swap itself is never seen.
            dither.paint(color, () => 1);
            setTheme(theme);
            swapped = true;
            startedAt = now;
        }
        requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
}

button.addEventListener('click', () => {
    if (running) return;
    const next: Theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', next);
    // The page-load intro is already covering the screen with dots: just swap.
    if (reducedMotion.matches || 'intro' in root.dataset) return setTheme(next);
    try {
        dissolve(next);
    } catch {
        setTheme(next);
    }
});

setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
