// Turns a few hand-placed points into a brush stroke: a filled outline that swells in
// the middle, thins at the ends and never runs perfectly straight. Runs at build time only.

export type Point = [number, number];

/** Reads "x,y x,y ..." into points. */
export const parse = (points: string): Point[] =>
    points
        .trim()
        .split(/\s+/)
        .map((pair) => pair.split(',').map(Number) as Point);

/** Points for an oval drawn by hand: it starts at `from` degrees and overshoots where it closes. */
export function oval(cx: number, cy: number, rx: number, ry = rx, from = -110): string {
    const steps = 13;
    return Array.from({ length: steps + 1 }, (_, i) => {
        const angle = ((from + (i / steps) * 385) * Math.PI) / 180;
        const drift = 1 + 0.035 * (i / steps);
        return `${cx + Math.cos(angle) * rx * drift},${cy + Math.sin(angle) * ry * drift}`;
    }).join(' ');
}

const round = (n: number) => Math.round(n * 10) / 10;

/** Evenly walks a Catmull-Rom curve through the points. */
function walk(points: Point[]): Point[] {
    const out: Point[] = [];
    for (let i = 0; i < points.length - 1; i++) {
        const a = points[i - 1] ?? points[i];
        const b = points[i];
        const c = points[i + 1];
        const d = points[i + 2] ?? c;
        const steps = Math.max(3, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / 4));
        for (let s = i === 0 ? 0 : 1; s <= steps; s++) {
            const t = s / steps;
            const at = (k: 0 | 1) =>
                0.5 *
                (2 * b[k] +
                    (c[k] - a[k]) * t +
                    (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t +
                    (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t);
            out.push([at(0), at(1)]);
        }
    }
    return out;
}

/** Smooth path through points, using them as control points between midpoints. */
function smooth(points: Point[]): string {
    const mid = (p: Point, q: Point) => `${round((p[0] + q[0]) / 2)} ${round((p[1] + q[1]) / 2)}`;
    const last = points.length - 1;
    let d = `M${mid(points[last], points[0])}`;
    points.forEach((p, i) => {
        d += `Q${round(p[0])} ${round(p[1])} ${mid(p, points[i === last ? 0 : i + 1])}`;
    });
    return d + 'Z';
}

/** Outline of one brush stroke. `seed` keeps neighbouring strokes from wobbling alike. */
export function brush(points: string, width: number, seed: number): string {
    const line = walk(parse(points));
    const wobble = Math.min(width * 0.16, 0.6);
    const left: Point[] = [];
    const right: Point[] = [];
    let travelled = 0;

    line.forEach((p, i) => {
        const before = line[i - 1] ?? p;
        const after = line[i + 1] ?? p;
        travelled += Math.hypot(p[0] - before[0], p[1] - before[1]);
        const length = Math.hypot(after[0] - before[0], after[1] - before[1]) || 1;
        const nx = -(after[1] - before[1]) / length;
        const ny = (after[0] - before[0]) / length;

        const t = i / (line.length - 1);
        const pressure = 0.5 + 0.5 * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.12)) ** 0.6;
        const grain = 1 + 0.14 * Math.sin(travelled * 0.21 + seed * 1.7);
        const half = (width / 2) * pressure * grain;
        const shift = wobble * (Math.sin(travelled * 0.13 + seed * 2.3) + 0.5 * Math.sin(travelled * 0.31 + seed));

        left.push([p[0] + nx * (shift + half), p[1] + ny * (shift + half)]);
        right.unshift([p[0] + nx * (shift - half), p[1] + ny * (shift - half)]);
    });
    return smooth([...left, ...right]);
}

/** A flat patch of colour. Straight-edged unless `soft`. */
export function patch(points: string, soft = false): string {
    const list = parse(points);
    return soft ? smooth(walk([...list, list[0]])) : `M${list.map((p) => `${round(p[0])} ${round(p[1])}`).join('L')}Z`;
}
