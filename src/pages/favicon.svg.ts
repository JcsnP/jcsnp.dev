import type { APIRoute } from 'astro';
import { getDrawing, type Colour } from '../drawings';
import { brush, patch } from '../drawings/brush';

// Browser tabs can't see the site's CSS, so the colours are fixed here.
// The ink stays on top of the orange, so the icon reads on both light and dark tabs.
// After changing the drawing, export public/favicon.ico again (the fallback for older browsers).
const colours: Partial<Record<Colour, string>> = {
    ink: '#1b2442',
    sunlight: '#f6923f',
};

export const GET: APIRoute = () => {
    const { width = 2.8, marks } = getDrawing('favicon');
    const paths = marks.map((mark, i) => {
        const d = 'ink' in mark ? brush(mark.ink, mark.width ?? width, i + 1) : patch(mark.fill, mark.soft);
        return `<path fill="${colours[mark.colour ?? 'ink']}" d="${d}"/>`;
    });
    return new Response(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${paths.join('')}</svg>`, {
        headers: { 'Content-Type': 'image/svg+xml' },
    });
};
