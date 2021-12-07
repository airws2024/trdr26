<template>
    <div class="app app-header-fixed app-sidebar-fixed" v-if="!appOptions.appEmpty" v-bind:class="{
		'app-sidebar-minified': appOptions.appSidebarMinified,
		'app-content-full-height': appOptions.appContentFullHeight,
		'app-without-sidebar': appOptions.appSidebarNone,
		'app-with-end-sidebar': appOptions.appSidebarEnd,
		'app-with-two-sidebar': appOptions.appSidebarTwo,
		'app-with-wide-sidebar': appOptions.appSidebarWide,
		'app-with-light-sidebar': appOptions.appSidebarLight,
		'app-sidebar-mobile-toggled': appOptions.appSidebarMobileToggled,
		'app-sidebar-end-toggled': appOptions.appSidebarEndToggled,
		'app-sidebar-end-collapsed': !appOptions.appSidebarEndToggled,
		'app-sidebar-end-mobile-toggled': appOptions.appSidebarEndMobileToggled,
		'app-header-fixed': !appOptions.appHeaderNone,
		'app-without-header': appOptions.appHeaderNone,
		'app-with-top-menu': appOptions.appTopMenu,
		'has-scroll': appOptions.appBodyScrollTop
	}">
        <Header/>
        <TopMenu v-if="appOptions.appTopMenu"/>
        <Sidebar v-if="!appOptions.appSidebarNone"/>
        <SidebarRight v-if="appOptions.appSidebarTwo"/>
        <div id="content" class="app-content" v-bind:class="appOptions.appContentClass">
            <Nuxt/>
            <vue-ins-progress-bar v-if="vieBar"></vue-ins-progress-bar>
        </div>
    </div>
    <div class="h-100" v-else>
        <Nuxt/>
        <vue-ins-progress-bar v-if="vieBar"></vue-ins-progress-bar>
    </div>
</template>

<script>
    import Sidebar from '../components/sidebar/Sidebar.vue'
    import SidebarRight from '../components/sidebar-right/SidebarRight.vue'
    import Header from '../components/header/Header.vue'
    import TopMenu from '../components/top-menu/TopMenu.vue'
    //import AppOptions from '../config/options'
    import {mapGetters} from 'vuex';
    // plugins css
    import 'bootstrap-vue/dist/bootstrap-vue.css'
    import 'simple-line-icons/css/simple-line-icons.css'
    import 'flag-icon-css/css/flag-icon.min.css'
    import 'font-awesome/scss/font-awesome.scss'
    import locale from '~/mixins/locale.js';
    //import 'ionicons/dist/css/ionicons.min.css'

    // color admin css
    import 'bootstrap-social/bootstrap-social.css'
    import hash from '~/mixins/hash.js';
    import error from '~/mixins/error.js';

    export default {
        mixins: [hash, locale, error],
        middleware: 'auth',
        components: {
            Sidebar,
            SidebarRight,
            Header,
            TopMenu
        },
        data() {
            return {
                vieBar: true,
                timer: null,
                //appOptions: AppOptions
            }
        },
        fetch() {
        },
        mounted() {
            this.setLocaleByIP();
            if (this.$auth && this.$auth.loggedIn) {
                this.startCheck();
                let values = Object.keys(this.$nuxt.$fingerprint).map(key => this.$nuxt.$fingerprint[key].value)
                let hash = this.x64hash128(values.join(''), 31);
                this.$axios.setHeader('User-Fingerprint', hash);
                this.$axios.onRequest(config => {
                    config.headers.common['User-Fingerprint'] = hash;
                });
                let params = {
                    "id": 1,
                    "jsonrpc": "2.0",
                    "method": "user.info",
                    "params": {
                        "token": this.$auth.strategy.token.get()
                    }
                };
                return this.$store.dispatch('user/fetchUser', params).then(res => {
                    console.log('USER', res);
                    if (this.$insProgress) this.$insProgress.finish();
                    this.checkErr(res.error);
                })
            }
            if (this.$insProgress) this.$insProgress.finish();
        },
        destroyed() {
            this.stopCheck()
        },
        beforeCreate() {
            if (!this.$auth.loggedIn) {
                if (this.$route.path !== '/register/') {
                    this.$router.push('/auth/');
                }
            }
        },
        created() {
            /*if (process.client) {
                 AppOptions.appBodyScrollTop = window.scrollY;

                 window.addEventListener('scroll', this.handleScroll);
             }*/

            if (this.$insProgress) this.$insProgress.start()

            /*this.$router.beforeEach((to, from, next) => {
                this.$insProgress.start()
                next()
            })
            this.$router.afterEach(() => {
                this.$insProgress.finish()
            })*/
        },
        head() {
            const canonical = `https://trader.dev17.ru${this.$route.path
                .toLowerCase()
                .replace(/\/$/, '')}`
            return {
                meta: [
                    ...this.meta

                ],
                script: [
                    // { src: 'https://markknol.github.io/console-log-viewer/console-log-viewer.js' }
                ],
                link: [{rel: 'canonical', href: canonical}]
            }
        },
        computed: {
            ...mapGetters({
                appOptions: 'options/appOptions'
            }),
            meta() {
                return [
                    {hid: 'description', name: 'description', content: 'Главная'}
                ]
            }
        },
        methods: {
            startCheck() {
                console.log('start check token')
                this.timer = setInterval(() => {
                    //console.log('check token')
                    let params = {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "user.check_token",
                        "params": {
                            "token": this.$auth.strategy.token.get()
                        }
                    };
                    this.fetchCheck(params).then(res => {
                        if (!res.result) {
                            this.stopCheck();
                            this.$auth.logout();
                            this.$router.push('/auth/');
                            if (this.$swal) {
                                this.$swal({
                                    text: this.$t('ERR_31001'),
                                    icon: 'error',
                                    type: 'error',
                                    showCancelButton: false,
                                    buttonsStyling: false,
                                    confirmButtonText: 'OK',
                                    confirmButtonClass: 'btn btn-danger',
                                }).then((result) => {
                                })
                            }
                        }
                    })
                }, 5000);
            },
            stopCheck() {
                console.log('end check token')
                clearInterval(this.timer);
            },
            async fetchCheck(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', params);
                } catch (err) {
                    return err
                    //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
                }
            },
            handleScroll() {
                //AppOptions.appBodyScrollTop = window.scrollY;
            }
        },
    }
</script>
