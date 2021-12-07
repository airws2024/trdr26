<template>
    <!-- begin sidebar nav -->
    <div class="menu pt-3" v-if="menus">
        <div class="menu-search mb-n3" v-if="appOptions.appSidebarSearch">
            <input type="text" v-on:keyup="handleSidebarFilter" class="form-control" placeholder="Sidebar menu filter..."/>
        </div>
        <!--<div class="menu-header">Navigation</div>-->
        <template v-for="menu in menus">
            <sidebar-nav-list
                    ref="sidebarNavList"
                    v-bind:menu="menu"
                    v-bind:scrollTop="scrollTop"
                    v-bind:key="menu.path"
                    v-bind:status="menu.status"
                    v-on:collapse-other="handleCollapseOther(menu)"
                    v-on:show-float-submenu="handleShowFloatSubmenu"
                    v-on:hide-float-submenu="handleHideFloatSubmenu"></sidebar-nav-list>
        </template>

        <div class="menu mt-4">
            <div class="menu-item menu-inner mb-2">
                <nuxt-link to="/robots/" class="btn btn-default btn-teal w-100">{{$t('MENU_BUY_ROBOT')}}</nuxt-link>
            </div>
            <div class="menu-item">
                <a href="#" class="menu-link" @click.prevent="generateReferralLink()">
                    <div class="menu-icon"><i class="fas fa-copy"></i></div>
                    <div class="menu-text">
                        {{$t('MENU_REFERRAL_LINK')}}
                    </div>
                </a>
            </div>
            <div class="menu-item" v-if="user && user.curator_tg">
                <a :href="user.curator_tg.indexOf('http') >= 0 ? user.curator_tg : 'https://t.me/' + user.curator_tg" target="_blank" class="menu-link">
                    <div class="menu-icon">
                        <i class="fab fa-telegram-plane"></i>
                    </div>
                    <div class="menu-text">{{$t('MENU_WRITE_TELEGRAM')}}</div>
                </a>
            </div>
        </div>

        <!-- BEGIN minify-button -->
        <div class="menu-item d-flex">
            <a href="javascript:;" class="app-sidebar-minify-btn ms-auto" v-on:click="handleSidebarMinify()"><i
                    class="fa fa-angle-double-left"></i></a>
        </div>
        <!-- END minify-button -->

        <b-modal id="modalReferralAside" size="sm" centered>
            <template slot="modal-header">
                <h4 class="modal-title w-100 text-center px-4">{{$t('REFERRALS_LINK_COPIED')}}</h4>
                <a class="btn-close" @click="$bvModal.hide('modalReferralAside')"></a>
            </template>
            <div class="d-flex flex-nowrap align-items-center justify-content-between" ref="modalReferralAside">
                <span class="text-decoration-underline">{{referralLink}}</span>
                <button type="button" class="btn btn-link fs-14px">
                    <i class="fas fa-paste" @click="copyReferralLink"></i>
                </button>
            </div>
            <div slot="modal-footer" class="w-100">
                <a class="btn btn-primary w-100" @click="$bvModal.hide('modalReferralAside')">{{$t('CLOSE')}}</a>
            </div>
        </b-modal>
    </div>
    <!-- end sidebar nav -->
</template>

<script>
    import SidebarNavList from './SidebarNavList.vue'
    //import AppOptions from '../../config/options'
    import {mapGetters} from 'vuex';

    export default {
        name: 'SidebarNav',
        props: ['scrollTop'],
        components: {
            SidebarNavList
        },
        data() {
            return {
                referralLink: '',
                //appOptions: AppOptions
            }
        },
        computed: {
            ...mapGetters({
                user: 'user/user',
                appOptions: 'options/appOptions'
            }),
            menus() {
                let items = [
                    {
                        path: '/', icon: 'fa fa-user', title: this.$t('SIDEBAR_MENU_PERSONAL'),
                    },
                    {
                        path: '/wallet', icon: 'fas fa-wallet', title: this.$t('SIDEBAR_MENU_FINANCE'),
                        children: [
                            {path: '/wallet', title: this.$t('SIDEBAR_MENU_WALLET')},
                            {path: '/accruals/', title: this.$t('SIDEBAR_MENU_REFERRAL')},
                            {path: '/transfers/', title: this.$t('SIDEBAR_MENU_TRANSFERS')}
                        ]
                    },
                    {
                        path: '/referrals/', icon: 'fa fa-users', title: this.$t('SIDEBAR_MENU_TEAM'),
                    },
                    {
                        path: '/robots/', icon: 'fas fa-robot', title: this.$t('SIDEBAR_MENU_ROBOTS'),
                    },
                    {
                        path: '/news/', icon: 'fa fa-rss', title: this.$t('SIDEBAR_MENU_NEWS'),
                    },
                    {
                        path: '/events/', icon: 'fa fa-calendar-alt', title: this.$t('SIDEBAR_MENU_EVENTS'),
                    },
                    {
                        path: '/faq', icon: 'fa fa-question-circle', title: this.$t('SIDEBAR_MENU_FAQ'),
                    }
                ].slice();
                let item = {
                    path: '/settings/', icon: 'fa fa-cogs', title: this.$t('SIDEBAR_MENU_GLOBAL_SETTINGS'),
                };
                if (this.user && this.user.type && this.user.type.indexOf('admin') >= 0) {
                    items.push(item);
                }
                return items;
            }
        },
        created() {
        },
        methods: {
            copyReferralLink() {
                this.$copyText(this.referralLink, this.$refs.modalReferralAside).then((e) => {
                    this.$notify({
                        group: 'foo',
                        title: this.$t('REFERRALS_LINK_COPIED')
                    });
                    console.log('ok')
                }, (e) => {
                    this.$notify({
                        group: 'foo',
                        title: this.$t('REFERRALS_LINK_NOT_COPIED')
                    });
                    console.log('fail')
                })
            },
            generateReferralLink: function () {
                let params = {
                    "token": this.$auth.strategy.token.get()
                };
                this.fetchReferralLink(params).then((res) => {
                    if (res.result) {
                        this.referralLink = window ? window.location.origin + '/register/?code=' + res.result : res.result;
                        this.$copyText(this.referralLink, this.$refs.modalReferralAside).then((e) => {
                            this.$bvModal.show('modalReferralAside');
                            console.log('ok')
                        }, (e) => {
                            this.$notify({
                                group: 'foo',
                                title: this.$t('REFERRALS_LINK_NOT_COPIED')
                            });
                            console.log('fail')
                        })
                    }
                })
            },
            async fetchReferralLink(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "referral.generate",
                        "params": {
                            ...params
                        }
                    });
                } catch (err) {
                    return err
                    //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
                }
            },
            handleShowFloatSubmenu: function (menu, offset) {
                this.$emit('show-float-submenu', menu, offset);
            },
            handleHideFloatSubmenu: function () {
                this.$emit('hide-float-submenu');
            },
            handleCollapseOther: function (menu) {
                for (var i = 0; i < this.menus.length; i++) {
                    this.$refs.sidebarNavList[i].collapse(menu);
                }
            },
            handleSidebarMinify: function () {
                this.$store.dispatch('options/setOption', {option: 'appSidebarMinified', value: !this.appOptions.appSidebarMinified});
                //this.appOptions.appSidebarMinified = !this.appOptions.appSidebarMinified;
            },
            handleSidebarFilter: function (e) {
                var value = e.target.value;
                value = value.toLowerCase();

                if (value) {
                    for (var x = 0; x < this.menus.length; x++) {
                        var title = (this.menus[x].title).toLowerCase();
                        var children = this.menus[x].children;

                        if (title.search(value) > -1) {
                            this.$refs.sidebarNavList[x].show();

                            if (children) {
                                this.$refs.sidebarNavList[x].searchExpand();
                            }
                        } else {
                            if (children) {
                                var hasActive = false;
                                for (var y = 0; y < children.length; y++) {
                                    var title2 = (children[y].title).toLowerCase();

                                    if (title2.search(value) > -1) {
                                        hasActive = true;
                                        this.$refs.sidebarNavList[x].$refs.sidebarNavList[y].show();
                                        this.$refs.sidebarNavList[x].searchExpand();
                                    } else {
                                        if (hasActive) {
                                            this.$refs.sidebarNavList[x].searchExpand();
                                        } else {
                                            this.$refs.sidebarNavList[x].hide();
                                        }
                                        this.$refs.sidebarNavList[x].$refs.sidebarNavList[y].hide();
                                    }
                                }
                            } else {
                                this.$refs.sidebarNavList[x].hide();
                            }
                        }
                    }
                } else {
                    for (var a = 0; a < this.menus.length; a++) {
                        this.$refs.sidebarNavList[a].show();

                        var submenu = this.menus[a].children;
                        if (submenu) {
                            for (var b = 0; b < submenu.length; b++) {
                                this.$refs.sidebarNavList[a].$refs.sidebarNavList[b].show();
                            }
                        }
                    }
                }
                console.log('------');
            }
        }
    }
</script>
