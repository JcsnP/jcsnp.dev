/**
 * A full-screen ordered-dither overlay, like an old black-and-white Macintosh.
 * Shared by the page-load intro and the theme switch.
 */

/** Size of one dot, in CSS px. */
const CELL = 3;

/** 8×8 Bayer matrix: the order in which the dots of each tile disappear. */
// prettier-ignore
const BAYER = [
     0, 32,  8, 40,  2, 34, 10, 42,
    48, 16, 56, 24, 50, 18, 58, 26,
    12, 44,  4, 36, 14, 46,  6, 38,
    60, 28, 52, 20, 62, 30, 54, 22,
     3, 35, 11, 43,  1, 33,  9, 41,
    51, 19, 59, 27, 49, 17, 57, 25,
    15, 47,  7, 39, 13, 45,  5, 37,
    63, 31, 55, 23, 61, 29, 53, 21,
];

/** Creates the overlay. Throws if the browser has no 2D canvas. */
export function createDither() {
    const pageWidth = window.innerWidth;
    const width = Math.ceil(pageWidth / CELL);
    const height = Math.ceil(window.innerHeight / CELL);

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText =
        `position:fixed;top:0;left:0;width:${width * CELL}px;height:${height * CELL}px;` +
        'pointer-events:none;z-index:10;image-rendering:pixelated;';
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) throw new Error('2D canvas is not available');

    return {
        canvas,

        /** The dots only fit the width they were made for. */
        fits: () => window.innerWidth === pageWidth,

        /**
         * Draws one frame. `coverage` gets a row's position, from 0 at the top to 1
         * at the bottom, and returns how much of it is covered: 0 is clear, 1 is solid.
         */
        paint(color: string, coverage: (row: number) => number) {
            ctx.fillStyle = color;
            ctx.fillRect(0, 0, width, height);
            const image = ctx.getImageData(0, 0, width, height);
            for (let y = 0; y < height; y++) {
                const clear = 1 - coverage(y / height);
                for (let x = 0; x < width; x++) {
                    const threshold = (BAYER[(y & 7) * 8 + (x & 7)] + 0.5) / 64;
                    if (threshold <= clear) image.data[(y * width + x) * 4 + 3] = 0;
                }
            }
            ctx.putImageData(image, 0, 0);
        },
    };
}
