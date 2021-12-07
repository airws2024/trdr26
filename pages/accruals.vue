<template>
    <div>
        <!-- BEGIN breadcrumb -->
        <ol class="breadcrumb float-xl-end">
            <li class="breadcrumb-item">
                <nuxt-link to="/">{{$t('TITLE_MAIN')}}</nuxt-link>
            </li>
            <li class="breadcrumb-item active">{{$t('ACCRUALS')}}</li>
        </ol>
        <!-- END breadcrumb -->
        <div class="h1 page-header">{{$t('ACCRUALS')}}</div>
        <client-only>
            <div class="mb-50px">
                <panel :title="total && total > 0 ? total + ' USDT' : ''" v-if="items" @reload="reload()" :reload="reloaded">
                    <div class="vgt-wrap panel-body p-0">
                        <div class="vgt-inner-wrap">
                            <div class="vgt-global-search px-0 pt-0 align-items-center flex-wrap justify-content-between">
                                <b-form-group v-slot="{ ariaDescribedby }" class="me-auto">
                                    <b-form-radio-group
                                            v-model="serverParams.columnFilters.level"
                                            :options="[
                                            {text: $t('ACCRUALS_ALL'), value: ''},
                                            {text: $t('ACCRUALS_LEVEL_1'), value: 1},
                                            {text: $t('ACCRUALS_LEVEL_2'), value: 2},
                                        ]"
                                            button-variant="outline-default"
                                            name="radios-btn-default"
                                            @change="serverParams.page = 1,changeCheckboxes()"
                                            buttons
                                    ></b-form-radio-group>
                                </b-form-group>
                                <div class="d-md-none  w-100 mt-15px"></div>
                                <div class="me-4 fw-bold fs-13px">{{$t('ACCRUALS_LOGIN_SEARCH')}}:</div>
                                <div class="w-100 w-sm-25">
                                    <div class="vgt-global-search__input">
                                        <form role="search" @submit.prevent="serverParams.page = 1,onSearch()">
                                            <button><span aria-hidden="true" class="input__icon">
                                            <div class="magnifying-glass"></div></span></button>
                                            <input type="text" v-model="serverParams.columnFilters.search" class="vgt-input vgt-pull-left">
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <vue-good-table mode="remote"
                                        styleClass="table table-hover mb-0 text-inverse"
                                        :columns="[
                                        {
                                            label: $t('ACCRUALS_SOURCE'),
                                            field: 'source',
                                        },
                                        {
                                            label: $t('ACCRUALS_CHAIN_REFERRALS'),
                                            field: 'referrals',
                                        },
                                        {
                                            label: $t('ACCRUALS_BASIS'),
                                            field: 'basis',
                                        },
                                        {
                                            label: $t('ACCRUALS_DATE'),
                                            field: 'date',
                                            type: 'date',
                                            dateInputFormat: 'MM.dd.yyyy HH:mm:ss',
                                            dateOutputFormat: 'MM.dd.yyyy',
                                            formatFn: (value) => {
                                                return value != null && value !== '-' ? $moment(value, 'DD.MM.YYYY HH:mm:ss').format('DD.MM.YYYY в HH:mm') : null
                                            }
                                        },
                                        {
                                            label: $t('ACCRUALS_SUM'),
                                            field: 'sum',
                                            formatFn: value => value + ' USDT'
                                        },
                                    ]"
                                        :rows="rows && rows.length ? rows : []"
                                        :sort-options="{
                                        enabled: false
                                    }"
                                        :totalRows="count_elements"
                                        :pagination-options="{
                                        enabled: true,
                                        perPage: this.serverParams.perPage,
                                        position: 'bottom',
                                        perPageDropdownEnabled: false,
                                        setCurrentPage: this.serverParams.page,
                                        jumpFirstOrLast : true,
                                        firstLabel : $t('PAGINATION_FIRST_PAGE'),
                                            lastLabel : $t('PAGINATION_LAST_PAGE'),
                                        nextLabel: $t('PAGINATION_NEXT'),
                                        prevLabel: $t('PAGINATION_PREV'),
                                        rowsPerPageLabel: $t('PAGINATION_ROWS_PER_PAGE'),
                                        ofLabel: $t('PAGINATION_OF'),
                                        pageLabel: $t('PAGINATION_PAGE'), // for 'pages' mode
                                        allLabel: $t('PAGINATION_ALL'),
                                    }"
                                        @on-page-change="onPageChange"
                                        @on-sort-change="onSortChange"
                                        @on-column-filter="onColumnFilter"
                                        @on-per-page-change="onPerPageChange">
                            <template slot="table-row" slot-scope="props">
                            <span v-if="props.column.field === 'telegram'">
                              <a v-if="props.row.telegram !== '-'" target="_blank" :href="'https://t.me/' + props.row.telegram">@{{props.row.telegram}}</a>
                                <span v-else>-</span>
                            </span>
                                <span v-else-if="props.column.field === 'source'">
                                <template v-if="props.row.source">
                                    <span class="badge bg-light text-black fs-12px"
                                          :id="'tooltip-target-' + props.row.source.id + '_' + props.row.random">{{props.row.source.login}}</span>
                                    <b-tooltip :target="'tooltip-target-' + props.row.source.id + '_' + props.row.random" triggers="hover">
                                        <div v-if="props.row.source.fio">{{props.row.source.fio}}</div>
                                        <div v-if="props.row.source.email">{{props.row.source.email}}</div>
                                        <div v-if="props.row.source.phone">{{props.row.source.phone}}</div>
                                        <div v-if="props.row.source.date_register">{{$t('ACCRUALS_REGISTER')}}: {{props.row.source.date_register}}</div>
                                    </b-tooltip>
                                </template>
                            </span>
                                <span v-else-if="props.column.field === 'referrals'">
                                <template v-if="props.row.referrals && props.row.referrals.length">
                                    <span class="referral-item" v-for="(item, index) in props.row.referrals">
                                        <span class="badge bg-light text-black fs-12px" :key="'tooltip-target-' + index"
                                              :id="'tooltip-target-referral-' + item.id + '_' + props.row.random">{{item.login}}</span>
                                        <b-tooltip :target="'tooltip-target-referral-' + item.id + '_' + props.row.random" triggers="hover">
                                            <div v-if="item.fio">{{item.fio}}</div>
                                            <div v-if="item.email">{{item.email}}</div>
                                            <div v-if="item.phone">{{item.phone}}</div>
                                            <div v-if="item.date_register">{{$t('ACCRUALS_REGISTER')}}: {{item.date_register}}</div>
                                        </b-tooltip>
                                        <i v-if="index < props.row.referrals.length - 1" class="fas fa-chevron-right mx-1"></i>
                                    </span>
                                    <!-- <template v-if="props.row.source">
                                         <span class="badge bg-light text-black fs-12px" :id="'tooltip-target-' + props.row.source.id">{{props.row.source.login}}</span>
                                         <b-tooltip :target="'tooltip-target-' + props.row.source.id" triggers="hover">
                                             <div v-if="props.row.source.fio">{{props.row.source.fio}}</div>
                                             <div v-if="props.row.source.email">{{props.row.source.email}}</div>
                                             <div v-if="props.row.source.phone">{{props.row.source.phone}}</div>
                                             <div v-if="props.row.source.date_register">{{$t('ACCRUALS_REGISTER')}}: {{props.row.source.date_register}}</div>
                                         </b-tooltip>
                                     </template>-->
                                </template>
                            </span>
                                <span v-else>
                              {{props.formattedRow[props.column.field]}}
                            </span>
                            </template>
                            <template slot="pagination-bottom" slot-scope="props">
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
                                <span v-else></span>
                            </template>
                        </vue-good-table>
                    </div>
                </panel>
            </div>
            <notifications group="foo"/>
        </client-only>
    </div>
</template>

<script>
    import {mapGetters} from 'vuex';
    import error from '~/mixins/error.js';

    export default {
        mixins: [error],
        data() {
            return {
                reloaded: false,
                perPageDropdown: [20, 50, 100],
                serverParams: {
                    columnFilters: {
                        level: "",
                        search: "",
                    },
                    page: 1,
                    perPage: 20
                },
            }
        },
        computed: {
            ...mapGetters({
                total: 'finance.accruals/total',
                items: 'finance.accruals/items',
                count_pages: 'finance.accruals/count_pages',
                count_elements: 'finance.accruals/count_elements',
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
            rows() {
                let items = this.items;
                items = items && items.length ? items.map(item => {
                    return {
                        ...item,
                        date: item.date ? item.date : '-',
                        random: Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
                    }
                }) : [];
                return items;
            }
        },
        fetch() {
        },
        mounted() {
            if (this.$auth && this.$auth.loggedIn) {
                this.loadItems(true);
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
            onSortChange(params) {
                if (this.columns[params.columnIndex]) {
                    this.updateParams({
                        sort: [{
                            type: params.sortType,
                            field: this.columns[params.columnIndex].field,
                        }],
                    });
                    this.loadItems();
                }
            },
            onSearch() {
                this.loadItems();
            },

            onColumnFilter(params) {
                this.updateParams(params);
                this.loadItems();
            },

            loadItems(firstLoad) {
                let params;
                if (firstLoad) {
                    params = {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "finance.accruals.list",
                        "params": {
                            "token": this.$auth.strategy.token.get()
                        }
                    };
                } else {
                    params = {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "finance.accruals.list",
                        "params": {
                            "filter": {
                                "level": this.serverParams.columnFilters.level,
                                "search": this.serverParams.columnFilters.search
                            },
                            "page": this.serverParams.page,
                            "token": this.$auth.strategy.token.get()
                        }
                    };
                }
                this.reloaded = true;
                this.$store.dispatch('finance.accruals/fetchAccruals', params).then(res => {
                    this.reloaded = false;
                    this.checkErr(res.error);
                });
            },

            changeCheckboxes() {
                if (this.serverParams.columnFilters.level.length <= 0) this.serverParams.columnFilters.level = [''];
                this.loadItems();
            },

            reload() {
                this.serverParams = {
                    columnFilters: {
                        level: "",
                        search: "",
                    },
                    page: 1,
                    perPage: 20
                };
                this.loadItems(true);
            }
        }
    }
</script>
