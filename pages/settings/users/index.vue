<template>
    <div>
        <!-- BEGIN breadcrumb -->
        <ol class="breadcrumb float-xl-end">
            <li class="breadcrumb-item">
                <nuxt-link to="/">{{$t('TITLE_MAIN')}}</nuxt-link>
            </li>
            <li class="breadcrumb-item active">{{$t('TITLE_USERS_AND_SETTINGS')}}</li>
        </ol>
        <!-- END breadcrumb -->
        <div class="d-flex flex-wrap align-items-center">
            <div class="h1 page-header me-5">{{$t('TITLE_USERS_AND_SETTINGS')}}</div>
            <nuxt-link to="/settings/" class="h1 page-header"><small class="text-blue">{{$t('SIDEBAR_MENU_GLOBAL_SETTINGS')}}</small>
            </nuxt-link>
        </div>
        <div class="mb-50px">
            <panel v-if="users && Object.keys(users).length">
                <form class="mb-2" style="max-width: 300px" action="" method="POST" name="search" @submit.prevent="sendSearch()">
                    <div class="input-group">
                        <input type="text" class="form-control" @input="searched = false" :placeholder="$t('USERS_SETTINGS_SEARCH_USER')"
                               v-model="search"/>
                        <button type="button" class="btn btn-red" v-if="searchItems.length || searched"
                                @click="searchItems=[],searched=false,search=''"><i class="fa fa-times"></i></button>
                        <button type="submit" class="btn btn-default"><i class="fa fa-search"></i></button>
                    </div>
                </form>
                <div class="fs-14px text-gray" v-if="searched">
                    {{$t('USERS_SETTINGS_NO_MATCH_FOUND')}}
                </div>
                <div class="table-responsive">
                    <table class="table table-hover align-middle mb-0" v-if="searchItems.length">
                        <thead>
                        <tr>
                            <th>#</th>
                            <th>{{$t('USERS_SETTINGS_NICK')}}</th>
                            <th>{{$t('USERS_SETTINGS_ACCOUNT')}}</th>
                            <th>{{$t('USERS_SETTINGS_LOGIN')}}</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="user in searchItems" :key="user.id + '_user'">
                            <td>
                                <img v-if="user.avatar" :src="user.avatar" class="rounded h-30px">
                                <span v-else
                                      class="bd-placeholder-img bg-silver rounded-circle d-flex align-items-center justify-content-center fs-14px">{{user.name && typeof user.name === 'string' ? user.name[0] : ''}}</span>
                            </td>
                            <td>
                                <nuxt-link :to="'/settings/users/' + user.id + '_' + user.account">{{user.name}}</nuxt-link>
                            </td>
                            <td>
                                <nuxt-link :to="'/settings/users/' + user.id + '_' + user.account">{{user.account}}</nuxt-link>
                            </td>
                            <td>
                                <nuxt-link :to="'/settings/users/' + user.id + '_' + user.account">{{user.login}}</nuxt-link>
                            </td>
                        </tr>
                        </tbody>
                    </table>
                    <table class="table table-hover align-middle mb-0" v-if="users && Object.keys(users).length && !searchItems.length && !searched">
                        <thead>
                        <tr>
                            <th>#</th>
                            <th>{{$t('USERS_SETTINGS_NICK')}}</th>
                            <th>{{$t('USERS_SETTINGS_ACCOUNT')}}</th>
                            <th>{{$t('USERS_SETTINGS_LOGIN')}}</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="user in users" :key="user.id + '_user'">
                            <td>
                                <img v-if="user.avatar" :src="user.avatar" class="rounded h-30px">
                                <span v-else
                                      class="bd-placeholder-img bg-silver rounded d-flex align-items-center justify-content-center fs-14px">{{user.name && typeof user.name === 'string' ? user.name[0] : ''}}</span>
                            </td>
                            <td>
                                <nuxt-link :to="'/settings/users/' + user.id + '_' + user.account">{{user.name}}</nuxt-link>
                            </td>
                            <td>
                                <nuxt-link :to="'/settings/users/' + user.id + '_' + user.account">{{user.account}}</nuxt-link>
                            </td>
                            <td>
                                <nuxt-link :to="'/settings/users/' + user.id + '_' + user.account">{{user.login}}</nuxt-link>
                            </td>
                        </tr>
                        </tbody>
                    </table>
                </div>

                <div class="pagination mt-20px" v-if="pagination && pagination.length > 1">
                    <div :class="'page-item' + (page && page > 1 ? '' : ' disabled')">
                        <button class="page-link rounded-pill px-3" @click="getPage(page - 1)">{{$t('PAGINATION_PREV')}}</button>
                    </div>
                    <div :class="'page-item' + (item.page === page ? ' active' : '') " v-for="item in pagination"
                         :key="page.item + '_page'">
                        <button class="page-link rounded-pill" @click="getPage(item.page)">{{item.page}}</button>
                    </div>
                    <div :class="'page-item' + (page && page < count_pages ? '' : ' disabled')">
                        <button class="page-link rounded-pill px-3" @click="getPage(page + 1)">{{$t('PAGINATION_NEXT')}}</button>
                    </div>
                </div>
            </panel>
        </div>
    </div>
</template>

<script>
    import {mapGetters} from 'vuex';
    import 'vue-select/dist/vue-select.css';
    import error from '~/mixins/error.js';

    export default {
        mixins: [error],
        data() {
            return {
                search: '',
                searched: false,
                searchItems: []
            }
        },
        computed: {
            ...mapGetters({
                users: 'settings/users',
                page: 'settings/page',
                count_pages: 'settings/count_pages',
                count_elements: 'settings/count_elements',
            }),
            pagination() {
                let paging = [];
                for (let i = 1, l = this.count_pages; i <= l; i++) {
                    paging.push({
                        page: i,
                        active: i === this.page
                    });
                }
                return paging
            }
        },
        fetch() {
        },
        destroyed() {
        },
        mounted() {
            if (this.$auth && this.$auth.loggedIn) {
                let params = {
                    "id": 1,
                    "jsonrpc": "2.0",
                    "method": "settings.users.list",
                    "params": {
                        "token": this.$auth.strategy.token.get()
                    }
                };
                if (this.$route.query && this.$route.query.page) {
                    params["params"]["page"] = this.$route.query.page;
                }
                if (this.$route.query && this.$route.query.param_id) {
                    params["params"]["param_id"] = this.$route.query.param_id;
                }
                if (this.$route.query && this.$route.query.value) {
                    params["params"]["value"] = this.$route.query.value;
                }
                return this.$store.dispatch('settings/fetchUsers', params).then((res) => {
                    if (res.error && res.error.code === 31001) {
                        this.checkErr(res.error);
                    } else {
                        if (this.$route.query && this.$route.query.page) {
                            this.$store.commit('settings/SET_PAGE', this.$route.query.page);
                        }
                    }
                })
            }
        },
        methods: {
            getPage(page) {
                let params = {
                    "id": 1,
                    "jsonrpc": "2.0",
                    "method": "settings.users.list",
                    "params": {
                        "token": this.$auth.strategy.token.get(),
                        "page": page
                    }
                };
                this.$store.dispatch('settings/fetchUsers', params).then((res) => {
                    if (res.error && res.error.code === 31001) {
                        this.checkErr(res.error);
                    } else {
                        this.$store.commit('settings/SET_PAGE', page);
                        //if (window) history.replaceState({}, null, window.location + '?page=' + page);
                    }
                })

            },
            sendSearch() {
                if (this.search !== '') {
                    this.fetchSearch({
                        "token": this.$auth.strategy.token.get(),
                        "query": this.search
                    }).then((res) => {
                        if (res.result && res.result.length) {
                            this.searchItems = res.result;
                        } else {
                            if (res.error && res.error.code === 31001) {
                                this.$auth.logout();
                            } else {
                                this.searched = true;
                            }
                        }
                    })
                }
            },
            async fetchSearch(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "settings.users.search",
                        "params": params
                    });
                } catch (err) {
                    return err
                    //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
                }
            },
        },
    }
</script>
