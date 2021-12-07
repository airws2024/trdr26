<template>
    <div>
        <!-- BEGIN #header -->
        <div id="header" class="app-header" v-bind:class="{ 'app-header-inverse': appOptions.appHeaderInverse }">
            <!-- BEGIN navbar-header -->
            <div class="navbar-header">
                <button type="button" class="navbar-mobile-toggler" @click="toggleSidebarEndMobile" v-if="appOptions.appSidebarTwo">
                    <span class="icon-bar"></span>
                    <span class="icon-bar"></span>
                    <span class="icon-bar"></span>
                </button>
                <nuxt-link to="/" class="navbar-brand"><span class="navbar-logo"></span> <b>Trader</b></nuxt-link>
                <button type="button" class="navbar-mobile-toggler" @click="toggleTopMenuMobile"
                        v-if="appOptions.appTopMenu && !appOptions.appSidebarNone">
					<span class="fa-stack fa-lg text-inverse">
						<i class="far fa-square fa-stack-2x"></i>
						<i class="fa fa-cog fa-stack-1x"></i>
					</span>
                </button>
                <button type="button" class="navbar-mobile-toggler" @click="toggleTopMenuMobile"
                        v-if="appOptions.appTopMenu && appOptions.appSidebarNone">
                    <span class="icon-bar"></span>
                    <span class="icon-bar"></span>
                    <span class="icon-bar"></span>
                </button>
                <button type="button" class="navbar-mobile-toggler" @click="toggleHeaderMegaMenuMobile"
                        v-if="appOptions.appHeaderMegaMenu">
					<span class="fa-stack fa-lg text-inverse m-t-2">
						<i class="far fa-square fa-stack-2x"></i>
						<i class="fa fa-cog fa-stack-1x"></i>
					</span>
                </button>
                <button type="button" class="navbar-mobile-toggler" @click="toggleSidebarMobile" v-if="!appOptions.appSidebarNone">
                    <span class="icon-bar"></span>
                    <span class="icon-bar"></span>
                    <span class="icon-bar"></span>
                </button>
            </div>
            <!-- END navbar-header -->


            <!-- BEGIN header-nav -->
            <div class="navbar-nav">
                <header-mega-menu v-if="appOptions.appHeaderMegaMenu"></header-mega-menu>

                <div class="nav-item navbar-item navbar-item--button d-flex align-items-center">
                    <span class="fs-16px fw-bold me-3">{{sum}}</span>
                    <Apply :is-header="true" :postfix="'_header'"/>
                </div>

                <div class="navbar-item navbar-form" v-if="appOptions.appHeaderSearchBar">
                    <form action="" method="POST" name="search">
                        <div class="form-group">
                            <input type="text" class="form-control" placeholder="Enter keyword"/>
                            <button type="submit" class="btn btn-search"><i class="fa fa-search"></i></button>
                        </div>
                    </form>
                </div>

                <b-nav-item-dropdown v-if="appOptions.appHeaderNotificationsBar"
                                     class="navbar-item" menu-class="dropdown-menu media-list dropdown-menu-end"
                                     toggle-class="navbar-link dropdown-toggle icon" no-caret>
                    <template slot="button-content">
                        <i class="fa fa-bell"></i>
                        <span class="badge">5</span>
                    </template>
                    <div class="dropdown-header">NOTIFICATIONS (5)</div>
                    <a href="javascript:;" class="dropdown-item media">
                        <div class="media-left">
                            <i class="fa fa-bug media-object bg-gray-500"></i>
                        </div>
                        <div class="media-body">
                            <h6 class="media-heading">Server Error Reports <i class="fa fa-exclamation-circle text-danger"></i></h6>
                            <div class="text-muted fs-10px">3 minutes ago</div>
                        </div>
                    </a>
                    <a href="javascript:;" class="dropdown-item media">
                        <div class="media-left">
                            <img src="/assets/img/user/user-1.jpg" class="media-object" alt=""/>
                            <i class="fab fa-facebook-messenger text-blue media-object-icon"></i>
                        </div>
                        <div class="media-body">
                            <h6 class="media-heading">John Smith</h6>
                            <p>Quisque pulvinar tellus sit amet sem scelerisque tincidunt.</p>
                            <div class="text-muted fs-10px">25 minutes ago</div>
                        </div>
                    </a>
                    <a href="javascript:;" class="dropdown-item media">
                        <div class="media-left">
                            <img src="/assets/img/user/user-2.jpg" class="media-object" alt=""/>
                            <i class="fab fa-facebook-messenger text-blue media-object-icon"></i>
                        </div>
                        <div class="media-body">
                            <h6 class="media-heading">Olivia</h6>
                            <p>Quisque pulvinar tellus sit amet sem scelerisque tincidunt.</p>
                            <div class="text-muted fs-10px">35 minutes ago</div>
                        </div>
                    </a>
                    <a href="javascript:;" class="dropdown-item media">
                        <div class="media-left">
                            <i class="fa fa-plus media-object bg-gray-500"></i>
                        </div>
                        <div class="media-body">
                            <h6 class="media-heading"> New User Registered</h6>
                            <div class="text-muted fs-10px">1 hour ago</div>
                        </div>
                    </a>
                    <a href="javascript:;" class="dropdown-item media">
                        <div class="media-left">
                            <i class="fa fa-envelope media-object bg-gray-500"></i>
                            <i class="fab fa-google text-warning media-object-icon fs-14px"></i>
                        </div>
                        <div class="media-body">
                            <h6 class="media-heading"> New Email From John</h6>
                            <div class="text-muted fs-10px">2 hour ago</div>
                        </div>
                    </a>
                    <div class="dropdown-footer text-center">
                        <a href="javascript:;" class="text-decoration-none">View more</a>
                    </div>
                </b-nav-item-dropdown>

                <b-nav-item-dropdown class="navbar-item navbar-item--lang" toggle-class="navbar-link dropdown-toggle" right no-caret
                                     v-if="appOptions.appHeaderLanguageBar">
                    <template slot="button-content">
                        <span :class="'flag-icon flag-icon-'+(locale === 'en' ? 'us' : locale)+' me-1'" :title="locale"></span>
                        <span class="name d-none d-sm-inline me-1">{{locale.toUpperCase()}}</span> <b class="caret"></b>
                    </template>
                    <b-dropdown-item v-for="item in availableLocales"
                                     :key="item.code"
                                     @click.prevent.stop="$i18n.setLocale(item.code)">
                      <span :class="'me-1 flag-icon flag-icon-' + (item.code === 'en' ? 'us' : item.code)" :title="item.code"></span> {{ item.name }}
                    </b-dropdown-item>
                </b-nav-item-dropdown>

                <b-nav-item-dropdown v-if="user" menu-class="dropdown-menu-start me-1" right class="navbar-item navbar-user dropdown"
                                     toggle-class="navbar-link dropdown-toggle d-flex align-items-center" no-caret>
                    <template slot="button-content">
                        <span v-if="user.avatar" class="bd-placeholder-img rounded-circle"><img :src="user.avatar" alt="" /> </span>
                        <span v-else class="bd-placeholder-img bg-silver rounded-circle d-flex align-items-center justify-content-center fs-14px">{{user.first_name && typeof user.first_name === 'string' ? user.first_name[0] : ''}}</span>
                        <span class="d-none d-md-inline fs-13px me-1">{{fullName}}</span>
                        <b class="caret"></b>
                    </template>
                    <nuxt-link to="/profile/" class="dropdown-item">{{$t('HEADER_MENU_PROFILE')}}</nuxt-link>
                    <div class="dropdown-divider"></div>
                    <a href="javascript:;" class="dropdown-item" @click="onLogout()">{{$t('HEADER_MENU_LOGOUT')}}</a>
                </b-nav-item-dropdown>
                <div class="navbar-divider d-none d-md-block" v-if="appOptions.appSidebarTwo"></div>
                <div class="navbar-item d-none d-md-block" v-if="appOptions.appSidebarTwo">
                    <a href="javascript:;" v-on:click="toggleSidebarEnd" class="navbar-link icon">
                        <i class="fa fa-th"></i>
                    </a>
                </div>
            </div>
            <!-- end header navigation right -->
        </div>
        <!-- end #header -->
    </div>
</template>

<script>
    //import AppOptions from '../../config/options'
    import Apply from '../Apply'
    import HeaderMegaMenu from './HeaderMegaMenu.vue'
    import {mapGetters} from 'vuex';

    export default {
        name: 'Header',
        components: {
            HeaderMegaMenu,
            Apply
        },
        computed: {
            ...mapGetters({
                user: 'user/user',
                appOptions: 'options/appOptions'
            }),
            locale() {
                return this.$i18n.locale
            },
            availableLocales() {
                return this.$i18n.locales.filter(i => i.code !== this.$i18n.locale)
            },
            fullName() {
                let name = [], user = this.user;
                if (user) {
                    if (user.first_name) name.push(user.first_name);
                    if (user.name) name.push(user.name);
                    if (user.last_name) name.push(user.last_name);
                }
                if (name.length) {
                    name = name.join(' ');
                    if (name.length > 64) name.slice(0, 63) + '...';
                } else {
                    name = '';
                }
                return name;
            },
            sum() {
                return (this.user && this.user.sum ? this.user.sum : 1100).toString().replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1 ") + ' USDT';
            }
        },
        data() {
            return {
                //appOptions: AppOptions
            }
        },
        methods: {
            async onLogout() {
                await this.$auth.logout();
                window.location.reload(false);
            },
            toggleSidebarMobile() {
                //console.log('toggleSidebarMobile')
                this.$store.dispatch('options/setOption', {option: 'appSidebarMobileToggled', value: !this.appOptions.appSidebarMobileToggled});
                //this.appOptions.appSidebarMobileToggled = !this.appOptions.appSidebarMobileToggled;
            },
            toggleSidebarEnd() {
                //console.log('toggleSidebarEnd')
                this.$store.dispatch('options/setOption', {option: 'appSidebarEndToggled', value: !this.appOptions.appSidebarEndToggled});
                //this.appOptions.appSidebarEndToggled = !this.appOptions.appSidebarEndToggled;
            },
            toggleSidebarEndMobile() {
                //console.log('toggleSidebarEndMobile')
                this.$store.dispatch('options/setOption', {option: 'appSidebarEndMobileToggled', value: !this.appOptions.appSidebarEndMobileToggled});
                //this.appOptions.appSidebarEndMobileToggled = !this.appOptions.appSidebarEndMobileToggled;
            },
            toggleTopMenuMobile() {
                //console.log('toggleTopMenuMobile')
                this.$store.dispatch('options/setOption', {option: 'appTopMenuMobileToggled', value: !this.appOptions.appTopMenuMobileToggled});
                //this.appOptions.appTopMenuMobileToggled = !this.appOptions.appTopMenuMobileToggled;
            },
            toggleHeaderMegaMenuMobile() {
                //console.log('toggleHeaderMegaMenuMobile')
                this.$store.dispatch('options/setOption', {option: 'appHeaderMegaMenuMobileToggled', value: !this.appOptions.appHeaderMegaMenuMobileToggled});
                //this.appOptions.appHeaderMegaMenuMobileToggled = !this.appOptions.appHeaderMegaMenuMobileToggled;
            },
        }
    }
</script>
