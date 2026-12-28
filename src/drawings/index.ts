// Every drawing on the site. Each one is a list of marks, painted in order:
//   ink:  a brush stroke through the points
//   fill: a patch of colour, set slightly off the ink like a cheap print
// Neighbouring marks that share a `part` are grouped under that class name, so CSS can move them.
// Points are "x,y" pairs inside the drawing's viewBox (64 x 64 unless `size` says otherwise).
import { oval } from './brush';

export type Colour = 'red' | 'yellow' | 'blue' | 'green' | 'white' | 'ink' | 'paper' | 'line' | Daylight;
/** Colours that change with the time of day. Only set inside Mountains.astro. */
type Daylight =
    | 'sky'
    | 'sunlight'
    | 'moonlight'
    | 'glint'
    | 'water'
    | 'far'
    | 'slope-left'
    | 'slope-right'
    | 'snow'
    | 'grass';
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
    // Hero: mountains over a lake. The sun, the moon and their glints are drawn at x = 240 and
    // moved to where the time puts them; the mountains are solid, so both can set behind them.
    mountains: {
        size: [480, 212],
        width: 4,
        frames: 3,
        marks: [
            { fill: '22,30 70,12 190,16 300,8 424,14 460,30 468,80 472,130 473,158 466,164 340,164 140,164 14,164 7,158 9,130 13,80', colour: 'sky', soft: true },
            // sun
            { part: 'sun rays', ink: '240,12 240,18', width: 3.4 },
            { part: 'sun rays', ink: '240,62 240,68', width: 3.4 },
            { part: 'sun rays', ink: '212,40 218,40', width: 3.4 },
            { part: 'sun rays', ink: '262,40 268,40', width: 3.4 },
            { part: 'sun rays', ink: '220,20 224,24', width: 3.4 },
            { part: 'sun rays', ink: '256,56 260,60', width: 3.4 },
            { part: 'sun rays', ink: '260,20 256,24', width: 3.4 },
            { part: 'sun rays', ink: '224,56 220,60', width: 3.4 },
            { part: 'sun', fill: oval(241.5, 41.5, 16), colour: 'sunlight', soft: true },
            { part: 'sun', ink: oval(240, 40, 16) },
            // stars
            { part: 'star star-1', ink: '52,30 52,38', colour: 'moonlight', width: 2.4 },
            { part: 'star star-1', ink: '48,34 56,34', colour: 'moonlight', width: 2.4 },
            { part: 'star star-2', ink: '150,26 150,34', colour: 'moonlight', width: 2.4 },
            { part: 'star star-2', ink: '146,30 154,30', colour: 'moonlight', width: 2.4 },
            { part: 'star star-3', ink: '206,24 206,32', colour: 'moonlight', width: 2.4 },
            { part: 'star star-3', ink: '202,28 210,28', colour: 'moonlight', width: 2.4 },
            { part: 'star star-1', ink: '262,42 262,50', colour: 'moonlight', width: 2.4 },
            { part: 'star star-1', ink: '258,46 266,46', colour: 'moonlight', width: 2.4 },
            { part: 'star star-2', ink: '322,20 322,28', colour: 'moonlight', width: 2.4 },
            { part: 'star star-2', ink: '318,24 326,24', colour: 'moonlight', width: 2.4 },
            { part: 'star star-3', ink: '438,32 438,40', colour: 'moonlight', width: 2.4 },
            { part: 'star star-3', ink: '434,36 442,36', colour: 'moonlight', width: 2.4 },
            { part: 'star star-2', ink: '286,78 286,86', colour: 'moonlight', width: 2.4 },
            { part: 'star star-2', ink: '282,82 290,82', colour: 'moonlight', width: 2.4 },
            { part: 'star star-3', ink: '108,80 108,88', colour: 'moonlight', width: 2.4 },
            { part: 'star star-3', ink: '104,84 112,84', colour: 'moonlight', width: 2.4 },
            { part: 'star star-1', ink: '424,68 424,76', colour: 'moonlight', width: 2.4 },
            { part: 'star star-1', ink: '420,72 428,72', colour: 'moonlight', width: 2.4 },
            // moon
            { part: 'moon', fill: '247,24 232,26 224,38 227,52 239,58 252,54 258,45 246,45 239,36', colour: 'moonlight', soft: true },
            { part: 'moon', ink: '245,22 230,25 222,38 226,52 239,57 251,53 258,43' },
            { part: 'moon', ink: '245,22 238,31 241,41 249,45 258,43' },
            // clouds
            { part: 'cloud cloud-1', fill: '62,62 70,50 84,50 94,40 110,46 116,54 130,56 134,64', colour: 'snow', soft: true },
            { part: 'cloud cloud-1', ink: '58,63 64,50 80,50 90,38 108,42 114,53 128,52 134,63', width: 3 },
            { part: 'cloud cloud-1', ink: '70,65 96,64 122,65', width: 2.6 },
            { part: 'cloud cloud-2', fill: '350,54 356,44 370,44 380,36 394,42 400,50 412,54', colour: 'snow', soft: true },
            { part: 'cloud cloud-2', ink: '346,55 352,43 366,44 377,34 392,39 397,49 412,54', width: 3 },
            // birds
            { part: 'bird bird-1', ink: '286,40 292,34 298,41', width: 2.8 },
            { part: 'bird bird-1', ink: '298,41 304,33 311,38', width: 2.8 },
            { part: 'bird bird-2', ink: '314,54 319,49 324,55', width: 2.6 },
            { part: 'bird bird-2', ink: '324,55 329,48 335,52', width: 2.6 },
            // far range
            { fill: '8,164 8,120 34,102 58,108 88,90 126,116 190,130 300,120 356,112 392,92 424,106 446,98 474,118 474,164', colour: 'far' },
            { ink: '4,121 20,109 34,99 46,104 57,106 72,96 87,87 104,99 124,114', width: 3.2 },
            { ink: '360,108 376,97 391,89 408,98 424,104 435,99 446,95 462,107 477,117', width: 3.2 },
            // right peak
            { fill: '330,82 316,104 324,124 312,142 318,164 246,164 288,120', colour: 'slope-left' },
            { fill: '330,82 316,104 324,124 312,142 318,164 424,164 372,122', colour: 'slope-right' },
            { ink: '258,146 286,116 308,96 328,79' },
            { ink: '327,78 346,96 372,120 398,142 422,161' },
            { ink: '327,80 315,103 323,123 312,140', width: 2.6 },
            // main peak
            { fill: '196,64 184,88 194,108 178,130 186,164 80,164 120,124 150,102', colour: 'slope-left' },
            { fill: '196,64 184,88 194,108 178,130 186,164 304,164 262,122 230,96', colour: 'slope-right' },
            { fill: '196,64 226,92 214,90 206,102 196,92 184,104 176,92 160,96', colour: 'snow' },
            { ink: '76,162 104,136 132,112 164,86 194,60' },
            { ink: '193,59 212,78 240,102 272,132 302,161' },
            { ink: '158,93 175,90 183,102 195,90 205,100 213,88 225,90', width: 2.8 },
            { ink: '190,106 178,129 184,148', width: 2.6 },
            // lake
            { fill: '6,164 474,163 468,196 440,207 40,208 12,196', colour: 'water' },
            { ink: '2,163 120,161 250,163 370,161 478,163', width: 5 },
            { part: 'glint glint-1', ink: '218,172 240,171 262,172', colour: 'glint', width: 5 },
            { part: 'glint glint-2', ink: '226,182 242,181 256,182', colour: 'glint', width: 5 },
            { part: 'glint glint-3', ink: '232,192 241,191 250,192', colour: 'glint', width: 4.5 },
            { part: 'ripple', ink: '150,184 166,183 184,184', width: 2.6 },
            { part: 'ripple', ink: '300,196 320,195 338,196', width: 2.6 },
            { part: 'ripple', ink: '352,176 366,175 382,176', width: 2.6 },
            // near bank, with pines
            { fill: '4,176 40,174 84,184 118,206 4,208', colour: 'grass' },
            { ink: '2,175 40,172 84,182 120,207' },
            { ink: '38,174 38,164', width: 3.4 },
            { part: 'pine pine-1', fill: '40,102 56,132 50,132 64,166 14,166 28,132 22,132', colour: 'grass' },
            { part: 'pine pine-1', ink: '38,99 30,116 20,132 28,131 20,148 11,165' },
            { part: 'pine pine-1', ink: '38,99 46,116 55,131 48,131 56,148 64,164' },
            { part: 'pine pine-1', ink: '11,165 38,167 64,164' },
            { ink: '80,180 80,172', width: 3.2 },
            { part: 'pine pine-2', fill: '82,130 94,152 89,152 99,174 63,174 74,152 69,152', colour: 'grass' },
            { part: 'pine pine-2', ink: '80,127 74,140 67,151 73,151 61,173', width: 3.4 },
            { part: 'pine pine-2', ink: '80,127 86,140 93,151 88,151 99,172', width: 3.4 },
            { part: 'pine pine-2', ink: '61,173 80,175 99,172', width: 3.4 },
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
    // Browser tab icon: an abstract sun, one spiral of ink on a loose patch of colour.
    // Rendered by src/pages/favicon.svg.ts with fixed colours.
    favicon: {
        width: 7.5,
        marks: [
            { fill: '32,13 42,15 50,23 52,33 48,43 40,50 30,51 20,47 13,38 13,27 19,18', colour: 'sunlight', soft: true },
            { ink: '32,1 33,9', colour: 'sunlight' },
            { ink: '54,9 49,15', colour: 'sunlight' },
            { ink: '63,31 56,32', colour: 'sunlight' },
            { ink: '55,54 49,49', colour: 'sunlight' },
            { ink: '33,63 32,55', colour: 'sunlight' },
            { ink: '10,55 15,49', colour: 'sunlight' },
            { ink: '1,33 8,32', colour: 'sunlight' },
            { ink: '9,10 15,15', colour: 'sunlight' },
            { ink: '32,33 35,29 31,25 25,27 22,33 25,40 33,43 41,39 44,31 41,23', width: 5.4 },
        ],
    },
} satisfies Record<string, Drawing>;

export type DrawingName = keyof typeof drawings;
export const getDrawing = (name: DrawingName): Drawing => drawings[name];
