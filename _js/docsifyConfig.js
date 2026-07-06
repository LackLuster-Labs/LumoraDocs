window.$docsify = {
    catchPluginErrors: true,
    name: 'LumoraVR Docs',
    repo: 'https://github.com/LackLuster-Labs/LumoraDocs/',
    // causes routing issues
    // routerMode: 'history',
    auto2top: true,
    loadSidebar: true,
    // loadNavbar: true,
    logo: 'https://www.lumoravr.com/long-logo.svg',
    formatUpdated: '{YYYY}-{MM}-{DD} {HH}:{mm}',
    alias: {
        '/.*/_sidebar.md': '/_sidebar.md',
        '/.*/_navbar.md': '/_navbar.md'
    },
    nameLink: '#/',
    toc: {
        tocMaxLevel: 3,
        target: 'h2, h3, h4, h5, h6',
        ignoreHeaders:  ['<!-- {docsify-ignore} -->', '<!-- {docsify-ignore-all} -->']
    },
    tabs: {
        persist: true,
        sync: true,
        theme: 'material',
        tabComments: true,
        tabHeadings: true,
    },
    // Search config https://github.com/docsifyjs/docsify/blob/141ac96add9892fcb345551906770c4e9b2265b0/docs/index.html#L105
    search: 'auto',
    progress: {
        position: 'top',
        color: 'var(--accent)',
        height: '2px',
    },
    'flexible-alerts': {
        important: {
            label: 'Important',
            icon: 'icon-important',
            className: 'important'
        },
        caution: {
            label: 'Caution',
            icon: 'icon-attention',
            className: 'attention'
        }
    }
};
