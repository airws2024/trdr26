<template>
    <div>
        <!-- BEGIN breadcrumb -->
        <ol class="breadcrumb float-xl-end">
            <li class="breadcrumb-item">
                <nuxt-link to="/">{{$t('TITLE_MAIN')}}</nuxt-link>
            </li>
            <li class="breadcrumb-item active">{{$t('NEWS')}}</li>
        </ol>
        <!-- END breadcrumb -->
        <div class="h1 page-header">{{$t('NEWS')}}</div>
        <client-only>
            <div class="mb-50px">
                <b-overlay :show="loaded" variant="gray" rounded="sm">
                    <div class="row">
                        <div class="col-12 col-sm-6 col-lg-4 col-xl-3" v-for="item in itemsList" :key="item.id + '_news'">
                            <nuxt-link :to="'/news/' + item.id" class="card bg-dark border-0 text-white mb-3">
                                <div class="card-img-wrap">
                                    <b-img-lazy class="card-img" :src="item.image" alt=""/>
                                </div>
                                <div class="card-img-overlay bg-black-transparent-5 rounded">
                                    <h4 class="card-title">{{item.name}}</h4>
                                    <p class="card-text">{{item.date}}</p>
                                    <div class="card-text">{{item.preview_text}}</div>
                                </div>
                            </nuxt-link>
                        </div>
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
                items: 'news/items',
                count_pages: 'news/count_pages',
                count_elements: 'news/count_elements',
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
                        date: item.date ? this.$moment(item.date, 'YYYY-DD-MM HH:mm:ss').format('DD.MM.YYYY') : '',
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
                this.$store.dispatch('news/fetchNewsList', params).then(res => {
                    this.loaded = false;
                    this.checkErr(res.error);
                });
            },
        }
    }
</script>
