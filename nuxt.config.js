import {i18n} from './locales/i18n-nuxt-config';

const isDev = process.env.NODE_ENV !== 'production';

export default {
    debug: true,

    cache: false,

    mode: 'universal',
    ...(!isDev && {
        modern: 'client'
    }),
    /*
    **Global page headers (https://go.nuxtjs.dev/config-head)
    */
    server: {
        port: /*isDev ? 3000 : */5555,
        host: /*isDev ? 'localhost' :*/ '168.119.78.158' // default: localhost
    },
    // Global page headers: https://go.nuxtjs.dev/config-head
    head: {
        title: 'Trader',
        htmlAttrs: {
            lang: 'ru'
        },
        meta: [
            {charset: 'utf-8'},
            {name: 'viewport', content: 'width=device-width, initial-scale=1'},
            {hid: 'description', name: 'description', content: ''},
            {name: 'format-detection', content: 'telephone=no'},
            {name: 'robots', content: 'noindex, nofollow'}
        ],
        link: [
            {rel: 'icon', type: 'image/x-icon', href: '/favicon.ico'}
        ]
    },
    /*
       ** Customize the progress-bar color
       */
    loading: false/*{color: '#00acac'}*/,

    router: {
        middleware: ['auth-user'],
        prefetchLinks: false,
        base: '/'
    },

    // Global CSS: https://go.nuxtjs.dev/config-css
    css: [
        '~/assets/scss/vue',
    ],

    // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
    plugins: [
        {src: '~/plugins/vue-plugins', ssr: false},
        {src: '~/plugins/axios', ssr: true},
    ],

    // Auto import components: https://go.nuxtjs.dev/config-components
    components: true,

    // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
    buildModules: [
        ['@nuxtjs/google-fonts', {
            families: {
                'Open Sans': [300, 400, 500, 600, 700, 800, 900],
            },
            display: 'swap'
        }],
        ['@aceforth/nuxt-optimized-images', {
            optimizeImagesInDev: true
        }],
        /* ['@nuxtjs/redirect-module', {
             // Redirect option here
         }],*/
        '@nuxtjs/moment',
        '@nuxtjs/device',
    ],

    device: {
        refreshOnResize: true
    },

    moment: {
        timezone: true,
        defaultLocale: 'ru',
        locales: ['ru']
    },

    optimizedImages: {
        optimizeImages: true
    },

    // Modules: https://go.nuxtjs.dev/config-modules
    modules: [
        '@nuxtjs/axios',
        '@nuxtjs/auth-next',
        '@nuxtjs/proxy',
        //'nuxt-trailingslash-module',
        'cookie-universal-nuxt',
        'nuxt-fingerprint2',
        '@nuxtjs/style-resources',
        'bootstrap-vue/nuxt',
        ['nuxt-validate', {
            lang: 'ru'
        }],
        ['@nuxtjs/i18n', i18n]
    ],

    auth: {
        redirect: {
            login: '/auth/',
            logout: '/',
            callback: '/',
            home: '/'
        },
        watchLoggedIn: true,
        rewriteRedirects: true,
        strategies: {
            local: {
                endpoints: {
                    login: {url: 'https://api.trader.dev17.ru/api/v1/api.php', method: 'post'},
                    logout: false,
                    user: false
                },
                token: {
                    property: 'token',
                    // required: true,
                    type: '',
                    maxAge: 60 * 60 * 24 * 30,
                },
                refreshToken: {
                    property: 'refresh_token',
                    data: 'refresh_token',
                    maxAge: 60 * 60 * 24 * 30
                },
                user: {
                    autoFetch: false
                },
                // tokenRequired: true,
                // tokenType: 'bearer',
                // globalToken: true,
                // autoFetchUser: true
            }
        }
    },

    axios: {
        proxy: true,
        credentials: true,
        baseURL: 'https://api.trader.dev17.ru', // Used as fallback if no runtime config is provided
    },

    proxy: {
        '/api/v1/api.php': {
            target: 'https://api.trader.dev17.ru',
            changeOrigin: true,
        },
    },

    render: {
        // http2: {
        //     push: true,
        //     pushAssets: (req, res, publicPath, preloadFiles) => preloadFiles
        //     .map(f => `<${publicPath}${f.file}>; rel=preload; as=${f.asType}`)
        //   },
        // compressor: false,
        resourceHints: false,
        etag: false,
        static: {
            etag: false
        }
    },

    // Build Configuration: https://go.nuxtjs.dev/config-build
    build: {
        transpile: ['vue-lazy-hydration', 'intersection-observer'],
        filenames: {
            app: ({isDev}) => isDev ? '[name].js' : 'js/[contenthash].js',
            chunk: ({isDev}) => isDev ? '[name].js' : 'js/[contenthash].js',
            css: ({isDev}) => isDev ? '[name].css' : 'css/[contenthash].css',
            img: ({isDev}) => isDev ? '[path][name].[ext]' : 'img/[contenthash:7].[ext]',
            video: ({isDev}) => isDev ? '[path][name].[ext]' : 'videos/[contenthash:7].[ext]'
        },
        ...(!isDev && {
            html: {
                minify: {
                    collapseBooleanAttributes: true,
                    decodeEntities: true,
                    minifyCSS: true,
                    minifyJS: true,
                    processConditionalComments: true,
                    removeEmptyAttributes: true,
                    removeRedundantAttributes: true,
                    trimCustomFragments: true,
                    useShortDoctype: true
                }
            }
        }),
        splitChunks: {
            layouts: true,
            pages: true,
            commons: true
        },
        optimization: {
            minimize: !isDev
        },
        ...(!isDev && {
            extractCSS: {
                ignoreOrder: true
            }
        })
    },
    /*hooks: {
        render: {
            errorMiddleware(app) {
                app.use((error, _req, _res, next) => {
                    if (error) {
                        console.log("Logged in errorMiddleware", error);
                    }
                    next(error);
                });
            },
        },
    },*/
}
