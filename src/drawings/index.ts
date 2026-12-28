// Every drawing on the site. Each one is a list of marks, painted in order:
//   ink:  a brush stroke through the points
//   fill: a patch of colour, set slightly off the ink like a cheap print
// Neighbouring marks that share a `part` are grouped under that class name, so CSS can move them.
// Points are "x,y" pairs inside the drawing's viewBox (64 x 64 unless `size` says otherwise).
import { oval } from './brush';

export type Colour = 'red' | 'yellow' | 'blue' | 'green' | 'white' | 'ink' | 'glow' | 'paper' | 'line';
export type Mark = { part?: string } & (
    { ink: string; width?: number; colour?: Colour } | { fill: string; colour: Colour; soft?: boolean }
);

interface Drawing {
    size?: [number, number];
    /** Default brush width. */
    width?: number;
    /** How many times to redraw it, each a little different, for CSS to flick through. */
    frames?: number;
    marks: Mark[];
}

const drawings = {
    // Hero: a desk with the lamp on. The light only shows in dark mode.
    desk: {
        size: [480, 212],
        width: 4,
        frames: 3,
        marks: [
            // light: runs past the desk so it still reaches when the lamp tilts; the paper patch trims it
            { part: 'light', fill: '116,72 86,96 33,204 246,204 142,80', colour: 'glow' },
            { fill: '-20,193 500,193 500,226 -20,226', colour: 'paper' },
            // laptop
            { fill: '170,58 334,58 338,168 172,170', colour: 'white' },
            { fill: '150,174 358,173 348,188 162,189', colour: 'blue' },
            { ink: '168,170 166,120 165,57' },
            { ink: '163,55 250,53 332,55' },
            { ink: '331,53 333,110 334,171' },
            { ink: '146,172 250,171 360,172' },
            { ink: '147,172 152,184 164,189' },
            { ink: '360,171 356,184 344,189' },
            { ink: '228,173 234,179 268,179 274,173', width: 3 },
            // what it is typing
            { part: 'code code-1', ink: '184,76 216,75', colour: 'red', width: 6 },
            { part: 'code code-2', ink: '226,76 268,75', width: 5 },
            { part: 'code code-3', ink: '198,94 232,93', width: 5 },
            { part: 'code code-4', ink: '242,94 300,93', colour: 'blue', width: 6 },
            { part: 'code code-5', ink: '198,112 262,111', width: 5 },
            { part: 'code code-6', ink: '184,130 206,129', colour: 'red', width: 6 },
            { ink: '184,148 190,148', width: 5 },
            { part: 'caret', ink: '198,141 198,154', width: 4 },
            // lamp
            { fill: '36,184 48,178 82,178 92,190 36,190', colour: 'red' },
            { ink: '34,189 42,178 62,175 82,178 90,189' },
            { ink: '62,175 50,146 36,116' },
            { ink: '35,118 58,84 84,54' },
            { ink: oval(35, 117, 5), width: 3.4 },
            { part: 'shade', fill: '88,40 116,34 146,78 84,100 78,62', colour: 'red' },
            { part: 'shade', ink: '82,98 74,74 82,50 98,37 112,36' },
            { part: 'shade', ink: '111,35 128,54 146,76' },
            { part: 'shade', ink: '80,99 114,90 148,75' },
            { part: 'shade', ink: '99,95 108,105 122,99 124,87', width: 3.4 },
            // plant
            { part: 'leaf leaf-left', fill: '418,140 392,122 378,92 400,98 416,118', colour: 'green', soft: true },
            { part: 'leaf leaf-left', ink: '417,141 408,114 376,89' },
            { part: 'leaf leaf-left', ink: '376,89 377,116 396,134 416,141' },
            { part: 'leaf leaf-mid', fill: '420,138 410,96 424,56 438,92 432,122', colour: 'green', soft: true },
            { part: 'leaf leaf-mid', ink: '419,140 406,96 423,53' },
            { part: 'leaf leaf-mid', ink: '423,53 443,92 422,140' },
            { part: 'leaf leaf-mid', ink: '421,118 422,98 423,80', width: 2.6 },
            { part: 'leaf leaf-right', fill: '424,140 436,112 464,98 460,124 444,138', colour: 'green', soft: true },
            { part: 'leaf leaf-right', ink: '424,140 434,108 467,95' },
            { part: 'leaf leaf-right', ink: '467,95 466,124 446,138 425,141' },
            { fill: '392,146 446,146 438,190 402,190', colour: 'yellow' },
            { ink: '386,143 418,141 450,143' },
            { ink: '390,144 395,168 400,189' },
            { ink: '447,144 442,168 437,189' },
            // desk
            { ink: '2,192 120,190 250,192 370,190 478,192', width: 5 },
        ],
    },

    toolbox: {
        marks: [
            { fill: '9,31 58,31 57,56 10,56', colour: 'red' },
            { fill: '13,22 54,22 58,31 9,31', colour: 'yellow' },
            { ink: '7,30 32,29 58,30' },
            { ink: '8,30 8,44 10,56' },
            { ink: '57,29 57,44 55,56' },
            { ink: '9,55 32,56 56,55' },
            { ink: '8,30 12,21' },
            { ink: '11,21 32,20 53,21' },
            { ink: '53,20 57,30' },
            { ink: '22,20 23,11 32,9 41,11 42,20', width: 3.2 },
            { fill: '27,27 38,27 38,38 27,38', colour: 'white' },
            { ink: '27,27 27,38 37,38 38,27', width: 2.4 },
        ],
    },

    envelope: {
        marks: [
            { fill: '8,18 58,17 59,51 9,52', colour: 'white' },
            { ink: '6,16 32,15 57,15' },
            { ink: '7,15 6,34 8,50' },
            { ink: '57,14 58,32 57,50' },
            { ink: '7,49 32,50 58,49' },
            { ink: '7,17 20,29 32,36' },
            { ink: '57,16 45,28 31,36' },
            { ink: '8,48 16,41 23,35', width: 2.2 },
            { ink: '56,48 49,41 42,35', width: 2.2 },
            {
                fill: '33,43 26,36 26,30 31,29 33,32 36,29 41,31 40,37',
                colour: 'red',
                soft: true,
            },
        ],
    },

    mug: {
        marks: [
            { fill: '13,27 46,27 44,55 16,55', colour: 'blue' },
            { ink: oval(29, 26, 18, 4.5), width: 2.4 },
            { ink: '11,27 12,42 16,55' },
            { ink: '47,27 46,42 42,55' },
            { ink: '15,54 29,57 43,54' },
            { ink: '47,32 57,31 58,41 53,47 45,47' },
            { ink: '22,17 19,13 23,9 21,4', width: 2.2 },
            { ink: '34,17 31,13 35,9 33,4', width: 2.2 },
        ],
    },

    // Minutely: an alarm clock.
    clock: {
        marks: [
            { fill: oval(33, 37, 20), colour: 'red', soft: true },
            { fill: oval(33, 37, 13.5), colour: 'white', soft: true },
            { fill: '8,20 11,11 19,8 25,13', colour: 'yellow', soft: true },
            { fill: '41,13 47,8 55,12 57,20', colour: 'yellow', soft: true },
            { ink: oval(32, 36, 20) },
            { ink: oval(32, 36, 13.5, 13.5, 40), width: 2 },
            { ink: '9,21 9,12 17,8 24,13 9,21', width: 2.4 },
            { ink: '55,21 55,12 47,8 40,13 55,21', width: 2.4 },
            { ink: '32,27 32,37' },
            { ink: '32,37 39,40' },
            { ink: '19,52 14,59' },
            { ink: '45,52 50,59' },
        ],
    },

    // Coordinate Map: its pin, standing on a corner of the grid.
    pin: {
        marks: [
            { fill: '6,49 24,43 58,46 50,61 12,61', colour: 'white' },
            { ink: '6,48 24,43', width: 2.2 },
            { ink: '40,43 59,47', width: 2.2 },
            { ink: '6,48 11,61', width: 2.2 },
            { ink: '59,46 52,61', width: 2.2 },
            { ink: '10,60 32,59 53,60', width: 2.2 },
            {
                fill: '33,55 18,36 14,22 21,9 33,5 46,9 52,22 47,37',
                colour: 'green',
                soft: true,
            },
            { ink: '32,55 17,36 12,21 19,8 32,4 45,8 51,21 46,36 31,55' },
            { fill: oval(25, 22, 5.6), colour: 'white', soft: true },
            { fill: oval(40, 22, 5.6), colour: 'white', soft: true },
            { ink: oval(24.5, 21.5, 5.6), width: 1.8 },
            { ink: oval(39.5, 21.5, 5.6, 5.6, 30), width: 1.8 },
            { fill: oval(26, 22.5, 2), colour: 'ink', soft: true },
            { fill: oval(38, 22.5, 2), colour: 'ink', soft: true },
            { ink: '26,33 32,36 38,33', width: 2.2 },
        ],
    },

    // Rock Paper Nations: a rock hand carrying a flag.
    fist: {
        marks: [
            { fill: '39,5 60,9 58,22 39,19', colour: 'red' },
            { ink: '37,3 37,16 37,28' },
            { ink: '37,4 47,8 60,7', width: 2.4 },
            { ink: '59,7 57,14 59,21', width: 2.4 },
            { ink: '38,19 48,22 60,21', width: 2.4 },
            {
                fill: '12,33 20,27 46,27 53,34 51,48 44,52 44,61 21,61 20,52 12,46',
                colour: 'yellow',
            },
            { ink: '20,52 11,45 10,33 15,27 21,31' },
            { ink: '20,32 21,25 28,24 31,30' },
            { ink: '30,31 31,24 39,24 41,30' },
            { ink: '40,31 42,25 50,26 52,34 50,46 43,52' },
            { ink: '20,31 21,39', width: 2.4 },
            { ink: '30,30 31,38', width: 2.4 },
            { ink: '41,30 41,37', width: 2.4 },
            { ink: '12,41 24,40 36,39 40,43 35,47 25,47' },
            { ink: '20,51 20,61' },
            { ink: '43,51 44,61' },
        ],
    },

    // History Manager: a browser window on pause.
    pausedWindow: {
        marks: [
            { fill: '8,13 59,13 59,54 8,54', colour: 'white' },
            { fill: '8,12 59,12 59,23 8,23', colour: 'blue' },
            { ink: '6,11 32,10 58,11' },
            { ink: '7,10 6,32 7,53' },
            { ink: '58,10 58,32 57,53' },
            { ink: '6,52 32,53 58,52' },
            { ink: '7,22 32,21 58,22', width: 2.4 },
            { ink: '12,16.5 16,16.5', width: 3.4 },
            { ink: '21,16.5 25,16.5', width: 3.4 },
            { ink: '27,30 27,45', colour: 'red', width: 7 },
            { ink: '39,30 39,45', colour: 'red', width: 7 },
        ],
    },

    // Small ones: a wider brush so they hold up at text size.
    x: {
        width: 7,
        marks: [{ ink: '11,8 32,33 53,57', width: 12 }, { ink: '53,7 32,31 10,57' }],
    },
    github: {
        width: 5.5,
        marks: [
            { ink: '14,27 11,16 13,6 24,12' },
            { ink: '23,12 32,10 41,12' },
            { ink: '40,12 51,6 53,16 50,27' },
            { ink: '14,24 11,33 18,43 32,45 46,43 53,33 50,24' },
            { ink: '25,45 23,52 24,60' },
            { ink: '39,45 41,52 40,60' },
            { ink: '24,54 15,55 11,49 5,48', width: 4.5 },
            { ink: '24,26 24,32', width: 6 },
            { ink: '40,26 40,32', width: 6 },
        ],
    },
    globe: {
        width: 5,
        marks: [
            { fill: oval(34, 34, 25), colour: 'blue', soft: true },
            { ink: oval(32, 32, 25) },
            { ink: '32,8 21,19 20,33 23,47 32,56', width: 4.5 },
            { ink: '33,8 43,19 45,32 42,46 33,56', width: 4.5 },
            { ink: '8,32 32,34 56,31', width: 4.5 },
        ],
    },
    phone: {
        width: 5.5,
        marks: [
            { fill: '19,8 49,7 50,59 20,60', colour: 'yellow' },
            { ink: '17,7 16,32 17,57' },
            { ink: '15,6 32,5 48,6' },
            { ink: '47,5 48,32 47,58' },
            { ink: '16,57 32,58 49,57' },
            { ink: '28,48 36,48', width: 5 },
        ],
    },
    back: {
        width: 6.5,
        marks: [{ ink: '58,36 44,29 28,29 8,33' }, { ink: '25,15 17,25 7,33' }, { ink: '7,32 17,39 28,49' }],
    },
    sun: {
        width: 5,
        marks: [
            { fill: oval(33, 33, 13), colour: 'yellow', soft: true },
            { ink: oval(32, 32, 13) },
            { ink: '32,4 32,11' },
            { ink: '32,53 32,60' },
            { ink: '4,32 11,32' },
            { ink: '53,32 60,32' },
            { ink: '12,12 17,17' },
            { ink: '47,47 52,52' },
            { ink: '52,12 47,17' },
            { ink: '17,47 12,52' },
        ],
    },
    moon: {
        width: 5,
        marks: [
            {
                fill: '38,9 22,13 13,28 17,46 32,56 48,51 56,41 40,40 30,28',
                colour: 'yellow',
                soft: true,
            },
            { ink: '38,7 20,12 10,28 15,46 31,56 48,51 57,39' },
            { ink: '37,7 29,18 32,32 43,39 57,38' },
        ],
    },
} satisfies Record<string, Drawing>;

export type DrawingName = keyof typeof drawings;
export const getDrawing = (name: DrawingName): Drawing => drawings[name];
