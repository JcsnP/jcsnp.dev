// Single source of truth for site-wide identity and contact details.
// Change values here instead of editing the pages.

export const site = {
    /** Domain shown in the brand and titles. */
    domain: 'jcsnp',
    /** Browser-tab and meta description. */
    description: 'Personal site of Chitsanupong Paenyoi: projects and contact.',

    owner: {
        /** Full name, used in the copyright line. */
        name: 'Chitsanupong Paenyoi',
        /** Handle / alias. */
        alias: 'JcsnP',
        /** First name, used in the hero heading. */
        firstName: 'Chitsanupong',
    },

    /** Public contact address shown on the site. */
    contactEmail: 'jcsnpch@gmail.com',

    socials: {
        x: {
            label: 'X',
            handle: '@_jcsnp',
            url: 'https://x.com/_jcsnp',
        },
        kofi: {
            label: 'Ko-fi',
            url: 'https://ko-fi.com/jcsnp',
        },
    },
} as const;

/** Projects listed in the Projects section, in display order. */
export const projects = [
    {
        title: 'Minutely',
        description: 'Daily time log app. Active since Nov 2026.',
        tags: ['mobile'],
        href: 'https://tryminutely.com/',
        logo: '/minutely.svg',
        links: [
            { label: 'Website', href: 'https://tryminutely.com/' },
            { label: 'App Store', href: 'https://apps.apple.com/us/app/minutely-daily-time-log/id6835016205' },
        ],
    },
    {
        title: 'Coordinate Map',
        description: 'Active since Dec 2026.',
        tags: ['website'],
        href: 'https://coordinate-map.pages.dev/',
        logo: '/coordinate-map.svg',
        links: [{ label: 'Website', href: 'https://coordinate-map.pages.dev/' }],
    },
] as const;
