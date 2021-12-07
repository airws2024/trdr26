import * as data from './locales.json';

export const i18n = {
    strategy: 'no_prefix',
    locales: data.locales,
    lazy: true,
    langDir: 'locales/',
    defaultLocale: 'en',
    detectBrowserLanguage: {
        alwaysRedirect: true,
        fallbackLocale: 'en',
        onlyOnRoot: true,
    },
}
