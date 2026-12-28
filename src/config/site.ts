// Single source of truth for site-wide identity and contact details.
// Change values here instead of editing the pages.

import type { DrawingName } from '../drawings';

export const site = {
    /** Home page title in the browser tab and search results. */
    title: 'Chitsanupong Paenyoi (JcsnP) | Software developer',
    /** Text under the title in search results. */
    description:
        'Chitsanupong Paenyoi, also known as JcsnP, is a software developer who makes apps, websites and browser extensions. See projects and get in touch.',

    owner: {
        /** Full name, used in the hero heading and the copyright line. */
        name: 'Chitsanupong Paenyoi',
        /** Handle / alias. */
        alias: 'JcsnP',
    },

    /** Public contact address shown on the site. */
    contactEmail: 'jcsnpch@gmail.com',

    socials: {
        x: {
            label: 'X',
            handle: '@_jcsnp',
            url: 'https://x.com/_jcsnp',
        },
        github: {
            label: 'GitHub',
            url: 'https://github.com/JcsnP',
        },
        kofi: {
            label: 'Ko-fi',
            url: 'https://ko-fi.com/jcsnp',
        },
    },
} as const;

interface Project {
    title: string;
    /** One short sentence saying what it is. */
    subtitle?: string;
    /** Month the project went live, e.g. 'Nov 2026'. */
    start: string;
    /** Month it stopped being active. Leave out while it is active, and the site shows "Since <start>". */
    end?: string;
    href: string;
    /** Which drawing from src/drawings stands for it. */
    drawing: DrawingName;
    /** Every place to find it, each shown with a small drawing. */
    links: { label: string; href: string; drawing: DrawingName }[];
}

/** Projects listed on the Projects page, newest first. Add new ones at the top. */
export const projects: Project[] = [
    {
        title: 'History Manager',
        subtitle: 'Open source Chrome extension that pauses browser history for the sites you choose.',
        start: 'Dec 2026',
        href: 'https://github.com/JcsnP/history-manager',
        drawing: 'pausedWindow',
        links: [
            {
                label: 'GitHub',
                drawing: 'github',
                href: 'https://github.com/JcsnP/history-manager',
            },
        ],
    },
    {
        title: 'Rock Paper Nations',
        subtitle: 'Rock paper scissors against other players. If you lose, your country loses.',
        start: 'Dec 2026',
        href: 'https://rockpapernations.jcsnpch.workers.dev/',
        drawing: 'fist',
        links: [
            {
                label: 'Website',
                drawing: 'globe',
                href: 'https://rockpapernations.jcsnpch.workers.dev/',
            },
        ],
    },
    {
        title: 'Coordinate Map',
        subtitle: 'Zoom into a map grid to find coordinates, one decimal place at a time.',
        start: 'Dec 2026',
        href: 'https://coordinate-map.pages.dev/',
        drawing: 'pin',
        links: [{ label: 'Website', drawing: 'globe', href: 'https://coordinate-map.pages.dev/' }],
    },
    {
        title: 'Minutely',
        subtitle: 'Daily time log app.',
        start: 'Nov 2026',
        href: 'https://tryminutely.com/',
        drawing: 'clock',
        links: [
            { label: 'Website', drawing: 'globe', href: 'https://tryminutely.com/' },
            {
                label: 'App Store',
                drawing: 'phone',
                href: 'https://apps.apple.com/us/app/minutely-daily-time-log/id6835016205',
            },
        ],
    },
];
