<template>
    <div>
        <!-- BEGIN breadcrumb -->
        <ol class="breadcrumb float-xl-end">
            <li class="breadcrumb-item">
                <nuxt-link to="/">{{$t('TITLE_MAIN')}}</nuxt-link>
            </li>
            <li class="breadcrumb-item active">{{$t('TEAM')}}</li>
        </ol>
        <!-- END breadcrumb -->
        <div class="h1 page-header">{{$t('TEAM')}}</div>
        <div class="mb-50px">

            <div class="row mb-20px align-items-stretch">
                <template v-for="(item, index) in statistic">
                    <div class="col" :key="index + '_statistic'">
                        <div class="note h-100 bg-white mb-0 align-items-center">
                            <div class="note-content">
                                <div class="h5">{{$t('REFERRALS_LEVELS_1')}} {{item.level}} {{$t('REFERRALS_LEVELS_2')}}
                                    ({{$t('REFERRALS_LEVELS_3')}} - {{item.profitability}}%)
                                </div>
                            </div>
                            <div class="note-icon">{{item.count}}</div>
                        </div>
                    </div>
                    <div class="d-md-none mt-10px"></div>
                </template>
                <div class="col col-sm-3 col-12">
                    <div class="note h-100 bg-white mb-0">
                        <div class="note-content">
                            <div class="h5">{{$t('REFERRALS_INVITE_TEAM')}}</div>
                            <button class="btn btn-primary mt-1 px-5 w-100 w-sm-auto" @click="generateReferralLink()">
                                <i class="fas fa-copy me-2"></i> {{$t('REFERRALS_FAST_LINK')}}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <b-modal id="modalReferral" size="sm" centered>
                <template slot="modal-header">
                    <h4 class="modal-title w-100 text-center px-4">{{$t('REFERRALS_LINK_COPIED')}}</h4>
                    <a class="btn-close" @click="$bvModal.hide('modalReferral')"></a>
                </template>
                <div class="d-flex flex-nowrap align-items-center justify-content-between" ref="modalReferral">
                    <span class="text-decoration-underline">{{referralLink}}</span>
                    <button type="button" class="btn btn-link fs-14px">
                        <i class="fas fa-paste" @click="copyReferralLink"></i>
                    </button>
                </div>
                <div slot="modal-footer" class="w-100">
                    <a class="btn btn-primary w-100" @click="$bvModal.hide('modalReferral')">{{$t('CLOSE')}}</a>
                </div>
            </b-modal>

            <b-modal id="modalGenerateReferral" size="sm" centered>
                <template slot="modal-header">
                    <h4 class="modal-title w-100 text-center px-4">{{$t('REFERRALS_GENERATE_REFERRAL_LINK')}}</h4>
                    <a class="btn-close" @click="$bvModal.hide('modalGenerateReferral')"></a>
                </template>
                <form @submit.prevent="generateReferralLink(true)" ref="modalGenerateReferral" method="POST">
                    <div class="form-floating mb-10px">
                        <input type="text"
                               class="form-control fs-13px h-45px"
                               :placeholder="$t('FIO')"
                               id="fio"
                               v-model="form.fio"/>
                        <label for="fio" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('FIO')}}</label>
                    </div>
                    <div class="form-floating mb-10px">
                        <input type="text"
                               class="form-control fs-13px h-45px"
                               :placeholder="$t('ACCOUNT_ROBOFOREX')"
                               id="account"
                               v-model="form.account"/>
                        <label for="account" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('ACCOUNT_ROBOFOREX')}}</label>
                    </div>
                    <div class="form-floating mb-10px">
                        <input type="text"
                               class="form-control fs-13px h-45px"
                               :placeholder="$t('TELEGRAM')"
                               id="telegram"
                               v-model="form.telegram"/>
                        <label for="telegram" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('TELEGRAM')}}</label>
                    </div>
                    <div class="form-floating">
                        <input type="text"
                               class="form-control fs-13px h-45px"
                               :placeholder="$t('COMMENT')"
                               id="comment"
                               v-model="form.comment"/>
                        <label for="fio" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('COMMENT')}}</label>
                    </div>
                </form>
                <div slot="modal-footer" class="w-100">
                    <button @click="generateReferralLink(true)" class="btn btn-primary w-100">{{$t('REFERRALS_GENERATE_LINK')}}</button>
                </div>
            </b-modal>


            <client-only>
                <panel v-if="items" @reload="reload()" :reload="reloaded">
                    <template slot="header">
                        <div class="no-wrap d-flex align-items-center w-100">
                            <button class="btn btn-primary px-4 me-sm-4 w-100 w-sm-auto" @click="$bvModal.show('modalGenerateReferral')">
                                {{$t('REFERRALS_GENERATE_LINK')}}
                            </button>
                            <div class="mb-0 nowrap ms-3" v-if="Object.keys(referrals).length">{{Object.keys(referrals).length}}
                                {{$t('REFERRALS_COUNT_REFERRALS')}}
                            </div>
                        </div>
                    </template>
                    <div class="vgt-wrap">
                        <div class="vgt-inner-wrap">
                            <div class="vgt-global-search align-items-center px-0 pt-0 justify-content-between mt--10px flex-wrap">
                                <!--<b-form-group v-slot="{ ariaDescribedby }" class="me-sm-4 mt-10px">
                                    <b-form-radio-group
                                            id="btn-radios-1"
                                            v-model="serverParams.columnFilters.status"
                                            :options="[
                                            {text: $t('REFERRALS_FILTER_ALL'), value: ''},
                                            {text: $t('REFERRALS_FILTER_ACTIVE'), value: 'active'},
                                            {text: $t('REFERRALS_FILTER_INACTIVE'), value: 'inactive'},
                                        ]"
                                            button-variant="outline-default"
                                            name="radios-btn-default"
                                            @change="loadItems()"
                                            buttons
                                    ></b-form-radio-group>
                                </b-form-group>-->
                                <b-form-group v-slot="{ ariaDescribedby }" class="me-sm-4 mt-10px">
                                    <b-form-radio-group
                                            id="btn-radios-1"
                                            v-model="serverParams.columnFilters.type"
                                            :options="[
                                            {text: $t('REFERRALS_FILTER_USERS'), value: 'users'},
                                            {text: $t('REFERRALS_FILTER_LINKS'), value: 'links'},
                                        ]"
                                            button-variant="outline-default"
                                            name="radios-btn-default"
                                            @change="serverParams.page = 1,loadItems()"
                                            buttons
                                    ></b-form-radio-group>
                                </b-form-group>
                                <!--<div class="d-md-none mt-10px w-100 mt-5px"></div>
                                <div class="form-check mt-10px me-auto">
                                    <input class="form-check-input"
                                           type="checkbox"
                                           @change="loadItems()"
                                           v-model="serverParams.columnFilters.owner"/>
                                    <label class="form-check-label">
                                        {{$t('REFERRALS_FILTER_OWN')}}
                                    </label>
                                </div>-->
                                <div class="d-md-none  w-100 mt-5px"></div>
                                <div class="w-100 w-sm-25 mt-10px">
                                    <div class="vgt-global-search__input">
                                        <form role="search" @submit.prevent="serverParams.page = 1,onSearch()">
                                            <button><span aria-hidden="true" class="input__icon">
                                            <div class="magnifying-glass"></div></span></button>
                                            <input type="text" v-model="serverParams.search" class="vgt-input vgt-pull-left">
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <vue-good-table mode="remote"
                                        styleClass="table table-hover mb-0 text-inverse"
                                        :columns="columns"
                                        :rows="items && items.length ? items : []"
                                        :sort-options="{
                                        enabled: false
                                    }"
                                        :totalRows="count_elements"
                                        :pagination-options="{
                                        enabled: true,
                                        perPage: this.serverParams.perPage,
                                        position: 'bottom',
                                        perPageDropdown: perPageDropdown,
                                        dropdownAllowAll: false,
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
                                <span v-else-if="props.column.field === 'phone'" class="nowrap">
                                    {{props.formattedRow[props.column.field]}}
                                </span>
                                <span v-else-if="props.column.field === 'comment'">
                                    <span v-if="typeof props.formattedRow[props.column.field] !== 'string'">
                                        <span v-for="(value, key) in props.formattedRow[props.column.field]" :key="key + '_' + Math.random().toString(36).replace(/[^a-z]+/g, '').substr(0, 5)">
                                            {{value}}<br/>
                                        </span>
                                    </span>
                                    <span v-else>{{props.formattedRow[props.column.field]}}</span>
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

                <panel v-if="Object.keys(referralItems).length" :title="$t('REFERRALS_LEVELS_TITLE')" @reload="reloadReferrals"
                       :reload="reloadedReferrals">
                    <vue-tree
                            v-if="!reloadedReferrals"
                            ref="tree"
                            class="vue-tree-wrap"
                            :dataset="referralItems"
                            :config="{
                                nodeWidth: 140,
                                nodeHeight: 23,
                                levelHeight: 200
                                }"
                            linkStyle="straight">
                        <template v-slot:node="{ node, collapsed }">
                            <div :class="'vue-tree-node' + (collapsed ? ' is-collapsed' : '') + (node.active ? '' : ' bg-gray-200')"
                                 :title="node.login ? node.login : node.fio">
                                <span class="fs-13px">{{ node.login ? node.login : node.fio }}</span>
                            </div>
                        </template>
                    </vue-tree>
                </panel>

            </client-only>
        </div>
        <notifications group="foo"/>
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
                reloadedReferrals: false,
                referralLink: '',
                perPageDropdown: [20, 50, 100],
                serverParams: {
                    columnFilters: {
                        /*status: ''*/
                        type: 'users'
                    },
                    search: "",
                    page: 1,
                    perPage: 20
                },
                form: {
                    fio: '',
                    telegram: '',
                    account: '',
                    comment: '',
                },
            }
        },
        computed: {
            ...mapGetters({
                statistic: 'referrals/statistic',
                referrals: 'referrals/referrals',
                items: 'referrals/items',
                count_pages: 'referrals/count_pages',
                count_elements: 'referrals/count_elements',
            }),
            columns() {
                let cols = [
                    {
                        label: this.$t('FIO'),
                        field: 'fio',
                    },
                ];

                if (this.serverParams.columnFilters.type === 'users') {
                    cols = [
                        ...cols,
                        ...[
                            {
                                label: this.$t('EMAIL'),
                                field: 'email',
                            },
                            {
                                label: this.$t('PHONE'),
                                field: 'phone',
                            },
                        ]
                    ];
                }

                cols = [
                    ...cols,
                    ...[
                        {
                            label: this.$t('ACCOUNT_ROBOFOREX'),
                            field: 'account',
                        },
                        {
                            label: this.$t('LOGIN'),
                            field: 'login',
                        },
                        {
                            label: this.$t('TELEGRAM'),
                            field: 'telegram',
                        },
                        {
                            label: this.$t('CODE_LINK'),
                            field: 'code',
                        },
                        {
                            label: this.$t('DATE_GENERATE'),
                            field: 'date_generate',
                            type: 'date',
                            dateInputFormat: 'dd.MM.yyyy HH:mm:ss',
                            dateOutputFormat: 'dd.MM.yyyy',
                            formatFn: (value) => {
                                value = value.date ? value.date : value;
                                return value != null ? this.$moment(value, 'DD.MM.YYYY HH:mm:ss').format('DD.MM.YYYY') : null
                            }
                        },
                    ]
                ];

                if (this.serverParams.columnFilters.type === 'users') {
                    cols = [
                        ...cols,
                        ...[
                            {
                                label: this.$t('DATE_REGISTER'),
                                field: 'date_register',
                                type: 'date',
                                dateInputFormat: 'dd.MM.yyyy HH:mm:ss',
                                dateOutputFormat: 'dd.MM.yyyy',
                                formatFn: (value) => {
                                    value = value.date ? value.date : value;
                                    return value != null ? this.$moment(value, 'DD.MM.YYYY HH:mm:ss').format('DD.MM.YYYY') : null
                                }
                            },
                            {
                                label: this.$t('IP'),
                                field: 'ip_register_code',
                            },
                        ]
                    ];
                }

                cols = [
                    ...cols,
                    ...[
                        {
                            label: this.$t('COMMENT'),
                            field: 'comment',
                            html: true,
                        },
                    ]
                ];

                return cols;
            },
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
            referralItems() {
                return this.referrals && Object.keys(this.referrals).length ? this.fnSetTreeData(this.referrals) : {}
            }
        },
        fetch() {
        },
        mounted() {
            if (this.$auth && this.$auth.loggedIn) {
                let paramsStatistic = {
                    "id": 1,
                    "jsonrpc": "2.0",
                    "method": "referral.statistic",
                    "params": {
                        "token": this.$auth.strategy.token.get()
                    }
                };
                let paramsReferralUsers = {
                    "id": 1,
                    "jsonrpc": "2.0",
                    "method": "referral.users.list",
                    "params": {
                        "token": this.$auth.strategy.token.get()
                    }
                };
                let paramsReferrals = {
                    "id": 1,
                    "jsonrpc": "2.0",
                    "method": "referral.list",
                    "params": {
                        "token": this.$auth.strategy.token.get(),
                        "type": this.serverParams.columnFilters.type,
                    }
                };
                this.reloaded = true;
                return Promise.all([
                    this.$store.dispatch('referrals/fetchStatistic', paramsStatistic),
                    this.$store.dispatch('referrals/fetchReferrals', paramsReferrals),
                    this.$store.dispatch('referrals/fetchReferralUsers', paramsReferralUsers),
                ]).then((res) => {
                    this.reloaded = false;
                    if (Array.isArray(res)) {
                        for (let i = 0, l = res.length; i < l; i++) {
                            if (res[i].error && res[i].error.code === 31001) {
                                this.checkErr(res[i].error);
                                break;
                            }
                        }
                    }
                    //this.serverParams.perPage = this.count_elements % this.count_pages
                })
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
                console.log(params)
                this.updateParams({page: params.currentPage});
                this.loadItems();
            },
            onPerPageChange(params) {
                console.log(params)
                this.updateParams({perPage: params.currentPerPage});
                this.loadItems();
            },
            onSortChange(params) {
                console.log(params)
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

            loadItems(clearLoad) {
                let params;
                if (clearLoad) {
                    params = {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "referral.list",
                        "params": {
                            "token": this.$auth.strategy.token.get(),
                            "type": this.serverParams.columnFilters.type,
                        }
                    };
                } else {
                    params = {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "referral.list",
                        "params": {
                            "page_limit": this.serverParams.perPage,
                            "page": this.serverParams.page,
                            "query": this.serverParams.search,
                            //"owner": this.serverParams.columnFilters.owner,
                            //"status": this.serverParams.columnFilters.status,
                            "type": this.serverParams.columnFilters.type,
                            "token": this.$auth.strategy.token.get()
                        }
                    };
                }
                this.reloaded = true;
                this.$store.dispatch('referrals/fetchReferrals', params).then(res => {
                    this.reloaded = false;
                    this.checkErr(res.error);
                });
            },

            reload() {
                this.serverParams = {
                    columnFilters: {
                        type: 'users'
                    },
                    search: "",
                    page: 1,
                    perPage: 20
                };
                this.loadItems(true);
            },

            reloadReferrals() {
                let params = {
                    "id": 1,
                    "jsonrpc": "2.0",
                    "method": "referral.users.list",
                    "params": {
                        "token": this.$auth.strategy.token.get()
                    }
                };
                this.reloadedReferrals = true;
                this.$store.dispatch('referrals/fetchReferralUsers', params).then(() => {
                    this.reloadedReferrals = false;
                });
            },

            copyReferralLink() {
                this.$copyText(this.referralLink, this.$refs.modalReferral).then((e) => {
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
            fnSetTreeData(dataset) {
                const hashTable = Object.create(null);
                dataset.forEach(aData => hashTable[Number(aData.id)] = {...aData, children: []});
                const dataTree = [];
                dataset.forEach(aData => {
                    if (aData.owner_id && hashTable[Number(aData.owner_id)]) hashTable[Number(aData.owner_id)].children.push(hashTable[aData.id])
                    else dataTree.push(hashTable[aData.id])
                });
                return dataTree;
            },
            generateReferralLink: function (getForm) {
                let params = {
                    "token": this.$auth.strategy.token.get()
                };
                if (getForm) {
                    params = {
                        ...params,
                        ...this.form
                    }
                }
                this.fetchReferralLink(params).then((res) => {
                    if (res.result) {
                        this.referralLink = window ? window.location.origin + '/register/?code=' + res.result : res.result;
                        this.$copyText(this.referralLink, this.$refs.modalReferral).then((e) => {
                            this.$bvModal.hide('modalGenerateReferral');
                            this.$bvModal.show('modalReferral');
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
            unescapeHTML(str) {
                return str.replace(
                    /&amp;|&lt;|&gt;|&#39;|&quot;/g,
                    tag =>
                        ({
                            '&amp;': '&',
                            '&lt;': '<',
                            '&gt;': '>',
                            '&#39;': "'",
                            '&quot;': '"'
                        }[tag] || tag)
                )
            },
        }
    }
</script>
