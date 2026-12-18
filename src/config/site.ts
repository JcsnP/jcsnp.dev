// Single source of truth for site-wide identity and contact details.
// Change values here instead of editing the pages.

export const site = {
    /** Domain shown in the brand and titles. */
    domain: 'jcsnp.dev',
    /** Browser-tab and meta description. */
    description: 'Personal site of Chitsanupong Paenyoi: projects, writing and contact.',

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
    },
} as const;
