<template>
    <div>
        <!-- BEGIN breadcrumb -->
        <ol class="breadcrumb float-xl-end">
            <li class="breadcrumb-item">
                <nuxt-link to="/">{{$t('TITLE_MAIN')}}</nuxt-link>
            </li>
            <li class="breadcrumb-item active">{{$t('EVENTS')}}</li>
        </ol>
        <!-- END breadcrumb -->
        <div class="h1 page-header">{{$t('EVENTS')}}</div>
        <client-only>
            <div class="mb-50px">
                <b-overlay :show="loaded" variant="gray" rounded="sm">
                    <div class="row">
                        <template v-for="item in itemsList">
                            <div class="col-12 col-sm-6 col-lg-4 col-xl-3" :key="item.id + '_events'">
                                <nuxt-link :to="'/events/' + item.id" class="card bg-dark border-0 text-white mb-3">
                                    <div class="card-img-wrap">
                                        <b-img-lazy class="card-img" :src="item.image" alt=""/>
                                    </div>
                                    <div class="card-img-overlay bg-black-transparent-5 rounded">
                                        <h4 class="card-title">{{item.name}}</h4>
                                        <p class="card-text">{{item.date_from}}{{item.date_from && item.date_to ? ' - ' :
                                            ''}}{{item.date_to}}</p>
                                        <div class="card-text">{{item.preview_text}}</div>
                                    </div>
                                </nuxt-link>
                            </div>
                        </template>
                    </div>
                </b-overlay>
                <div class="pagination mt-3" v-if="pages.length">
                    <div :class="'page-item' + (prevPage ? '' : ' disabled')">
                        <a href="#" @click.prevent="pageChange(prevPage)" class="page-link">«</a>
                    </div>
                    <div :class="'page-item' + (page.active ? ' active' : '')" v-for="(page, index) in pages"
                         :key="index + '_page'">
                        <a href="#" @click.prevent="pageChange(page.page)" class="page-link">{{page.page}}</a>
                    </div>
                    <div :class="'page-item' + (nextPage ? '' : ' disabled')">
                        <a href="#" @click.prevent="pageChange(nextPage)" class="page-link">»</a>
                    </div>
                </div>
            </div>
            <notifications group="foo"/>
        </client-only>
    </div>
</template>

<script>
    import {mapGetters} from 'vuex';
    import error from '~/mixins/error.js';
    import text from '~/mixins/text.js';

    export default {
        mixins: [error, text],
        data() {
            return {
                loaded: false,
                serverParams: {
                    page: 1,
                    perPage: 20
                },
            }
        },
        computed: {
            ...mapGetters({
                items: 'events/items',
                count_pages: 'events/count_pages',
                count_elements: 'events/count_elements',
            }),
            pages() {
                let items = [], count = Math.ceil(this.count_elements / this.serverParams.perPage);
                if (count > 1) {
                    for (let i = 1, l = count; i <= l; i++) {
                        items.push({
                            page: i,
                            active: i === this.serverParams.page
                        });
                    }
                }

                return items;
            },
            prevPage() {
                return this.serverParams.page > 1 ? this.serverParams.page - 1 : false;
            },
            nextPage() {
                return this.serverParams.page < this.pages.length ? this.serverParams.page + 1 : false;
            },
            itemsList() {
                let items = this.items;
                items = items && items.length ? items.map(item => {
                    return {
                        ...item,
                        date_from: item.date_from ? this.$moment(item.date_from, 'YYYY-DD-MM HH:mm:ss').format('DD.MM.YYYY') : '',
                        date_to: item.date_to ? this.$moment(item.date_to, 'YYYY-DD-MM HH:mm:ss').format('DD.MM.YYYY') : ''
                    }
                }) : [];
                return items;
            }
        },
        fetch() {
        },
        mounted() {
            if (this.$auth && this.$auth.loggedIn) {
                this.loadItems();
            }
        },
        methods: {
            updateParams(newProps) {
                this.serverParams = Object.assign({}, this.serverParams, newProps);
            },
            pageChange(page) {
                this.updateParams({page: page});
                this.loadItems();
            },
            onPageChange(params) {
                this.updateParams({page: params.currentPage});
                this.loadItems();
            },
            onPerPageChange(params) {
                this.updateParams({perPage: params.currentPerPage});
                this.loadItems();
            },

            loadItems() {
                let params = {
                    "page": this.serverParams.page,
                    "token": this.$auth.strategy.token.get()
                };
                this.loaded = true;
                this.$store.dispatch('events/fetchEventsList', params).then(res => {
                    this.loaded = false;
                    this.checkErr(res.error);
                });
            },
        }
    }
</script>
