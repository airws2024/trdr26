<template>
    <div>
        <!-- BEGIN breadcrumb -->
        <ol class="breadcrumb float-xl-end">
            <li class="breadcrumb-item">
                <nuxt-link to="/">{{$t('TITLE_MAIN')}}</nuxt-link>
            </li>
            <li class="breadcrumb-item active">{{$t('TRANSFERS')}}</li>
        </ol>
        <!-- END breadcrumb -->
        <div class="h1 page-header">{{$t('TRANSFERS')}}</div>
        <div class="mb-50px d-flex align-items-start flex-wrap">
            <div class="panel--with-aside">
                <panel @reload="reload()" v-if="items" :reload="reloaded" :title="total && total !== 0 ? total : ''">
                    <vue-good-table mode="remote"
                                    styleClass="table table-hover mb-0 text-inverse"
                                    :columns="[
                                        {
                                            label: $t('TRANSFERS_SENDER'),
                                            field: 'sender',
                                        },
                                        {
                                            label: $t('TRANSFERS_RECIPIENT'),
                                            field: 'recipient',
                                        },
                                        {
                                            label: $t('TRANSFERS_DATE'),
                                            field: 'date',
                                            type: 'date',
                                            dateInputFormat: 'MM.dd.yyyy HH:mm:ss',
                                            dateOutputFormat: 'MM.dd.yyyy',
                                            formatFn: (value) => {
                                                return value !== '' && value != null && value !== '-' ? $moment(value, 'DD.MM.YYYY HH:mm:ss').format('DD.MM.YYYY в HH:mm') : '-'
                                            }
                                        },
                                        {
                                            label: $t('TRANSFERS_SUM'),
                                            field: 'sum',
                                            formatFn: value => value + ' USDT'
                                        },
                                        {
                                            label: $t('WALLET_STATUS'),
                                            field: 'status'
                                        },
                                        {
                                            label: '',
                                            field: 'cancel',
                                            width: '140px'
                                        }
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
                                    @on-per-page-change="onPerPageChange">
                        <template slot="table-row" slot-scope="props">
                            <span v-if="props.column.field === 'recipient'">
                                <template v-if="props.row.recipient && props.row.recipient.login">
                                    <span class="badge bg-light text-black fs-12px" :id="'tooltip-target-' + props.row.recipient.id + '_' + props.row.random">{{props.row.recipient.login}} {{user && user.id === props.row.recipient.id ? '(Вы)' : ''}}</span>
                                    <b-tooltip :target="'tooltip-target-' + props.row.recipient.id + '_' + props.row.random" triggers="hover">
                                        <div v-if="props.row.recipient.fio">{{props.row.recipient.fio}}</div>
                                        <div v-if="props.row.recipient.email">{{props.row.recipient.email}}</div>
                                        <div v-if="props.row.recipient.phone">{{props.row.recipient.phone}}</div>
                                        <div v-if="props.row.recipient.date_register">{{$t('ACCRUALS_REGISTER')}}: {{props.row.recipient.date_register}}</div>
                                    </b-tooltip>
                                </template>
                            </span>
                            <span v-else-if="props.column.field === 'sender'">
                                <template v-if="props.row.sender && props.row.sender.login">
                                    <span class="badge bg-light text-black fs-12px" :id="'tooltip-target-' + props.row.sender.id + '_' + props.row.random">{{props.row.sender.login}} {{user && user.id === props.row.sender.id ? '(Вы)' : ''}}</span>
                                    <b-tooltip :target="'tooltip-target-' + props.row.sender.id + '_' + props.row.random" triggers="hover">
                                        <div v-if="props.row.sender.fio">{{props.row.sender.fio}}</div>
                                        <div v-if="props.row.sender.email">{{props.row.sender.email}}</div>
                                        <div v-if="props.row.sender.phone">{{props.row.sender.phone}}</div>
                                        <div v-if="props.row.sender.date_register">{{$t('ACCRUALS_REGISTER')}}: {{props.row.sender.date_register}}</div>
                                    </b-tooltip>
                                </template>
                            </span>
                            <span v-else-if="props.column.field === 'cancel'">
                                <Cancel v-if="props.row.can_cancel && props.row.hash && user && user.type && user.type.indexOf('manager') >= 0" postfix="cancel" :hash="props.row.hash"/>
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
                </panel>
            </div>
            <div class="panel-aside" >
                <panel :no-button="true" :title="'Сделать перевод'">
                    <ValidationObserver tag="form" @submit.prevent="transferSubmit()" ref="transferobserver" v-slot="{ invalid }" method="GET">
                        <ValidationProvider ref="sum" tag="div" class="form-floating mb-10px" :name="$t('TRANSFER_SUM')" :rules="'required|numeric' + (user && user.sum ? '|max_value:' + user.sum : '')"
                                            v-slot="{ errors }">
                            <input type="text"
                                   class="form-control fs-13px h-45px"
                                   :class="errors.length ? 'has-error' : ''"
                                   :placeholder="$t('TRANSFER_SUM')"
                                   id="sum"
                                   @input="checkValidate('sum')"
                                   @change="checkValidate('sum')"
                                   v-model="form.sum"/>
                            <label for="sum" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('TRANSFER_SUM')}}</label>
                        </ValidationProvider>
                        <ValidationProvider ref="login" tag="div" class="form-floating mb-10px" :name="$t('TRANSFER_RECIPIENT')"
                                            rules="required" v-slot="{ errors }">
                            <input type="text"
                                   :placeholder="$t('TRANSFER_RECIPIENT')"
                                   class="form-control fs-13px h-45px"
                                   :class="errors.length ? 'has-error' : ''"
                                   @input="checkValidate('login')"
                                   @change="checkValidate('login')"
                                   id="login"
                                   v-model="form.login"/>
                            <label for="login" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('TRANSFER_RECIPIENT')}}</label>
                        </ValidationProvider>
                        <button type="submit" class="btn btn-success d-block w-100">{{$t('TRANSFER_SEND')}}</button>
                    </ValidationObserver>
                </panel>
            </div>
        </div>

        <b-modal id="modalTelegram" size="sm" centered>
            <template slot="modal-header">
                <h4 class="modal-title w-100 text-center">
                    <b>{{$t('AUTH_SEND_CODE_TITLE_1')}}<br/>@{{botName}}</b><br/>
                    <small class="fs-13px">{{$t('AUTH_SEND_CODE_TITLE_2')}}</small><br/>
                    <b v-html="$t('AUTH_SEND_CODE_TITLE_3')"></b>
                </h4>
                <a class="btn-close" @click="$bvModal.hide('modalTelegram')"></a>
            </template>
            <div class="input-group flex-nowrap align-items-stretch" ref="modalTelegram">
                <div class="form-floating w-100">
                    <input type="text"
                           class="form-control form-control-right fs-13px h-45px"
                           v-model="botCode"
                           :placeholder="$t('AUTH_SEND_CODE_BOT')"
                           readonly
                           id="code"/>
                    <label for="code" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('AUTH_SEND_CODE_BOT')}}</label>
                </div>
                <button type="button" class="btn btn-default btn-group-left fs-14px"
                        @click="copyCode">
                    <i class="fas fa-paste"></i>
                </button>
            </div>
            <div slot="modal-footer" class="w-100">
                <a :href="'tg://resolve?domain=' + botName + '&start=' + botCode"
                   class="d-flex align-items-center justify-content-center btn btn-indigo d-block w-100 h-45px btn-lg">
                    {{$t('AUTH_SEND_CODE_OPEN_TELEGRAM')}}
                </a>
            </div>
        </b-modal>
    </div>
</template>

<script>
    import {mapGetters} from 'vuex';
    import Cancel from '../components/Cancel'
    import error from '~/mixins/error.js';

    export default {
        mixins: [error],
        components: {
            Cancel
        },
        data() {
            return {
                botName: 'trade_authorizer_bot',
                botCode: '',
                reloaded: false,
                timerOperation: null,
                serverParams: {
                    page: 1,
                    perPage: 20
                },
                err: {
                    sum: false,
                    login: false,
                },
                form: {
                    sum: '',
                    login: ''
                }
            }
        },
        computed: {
            ...mapGetters({
                user: 'user/user',
                items: 'finance.transfers/items',
                total: 'finance.transfers/total',
                count_pages: 'finance.transfers/count_pages',
                count_elements: 'finance.transfers/count_elements',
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
            statusList() {
                return {
                    "waiting_confirm": this.$t('WALLET_WAITING_CONFIRM'),
                    "waiting": this.$t('WALLET_WAITING'),
                    "confirmed": this.$t('WALLET_CONFIRMED'),
                    "completed": this.$t('WALLET_COMPLETED'),
                }
            },
            rows() {
                let items = this.items;
                items = items && items.length ? items.map(item => {
                    return {
                        ...item,
                        status: this.statusList[item.status] ? this.statusList[item.status] : '-',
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
        destroyed() {
            this.clearTimerOperationCheck();
        },
        methods: {
            getUser() {
                let params = {
                    "id": 1,
                    "jsonrpc": "2.0",
                    "method": "user.info",
                    "params": {
                        "token": this.$auth.strategy.token.get()
                    }
                };
                this.$store.dispatch('user/fetchUser', params).then(res => {
                    this.checkErr(res.error);
                });
            },

            copyCode() {
                this.$copyText(this.botCode, this.$refs.modalTelegram).then((e) => {
                    this.$notify({
                        group: 'foo',
                        title: this.$t('AUTH_CODE_COPY')
                    });
                    console.log('ok')
                }, (e) => {
                    this.$notify({
                        group: 'foo',
                        title: this.$t('AUTH_CODE_NOT_COPY')
                    });
                    console.log('fail')
                })
            },
            checkValidate: function (name) {
                const provider = this.$refs[name];
                if (provider && provider.validate) {
                    provider.validate().then(field => {
                        if (this.err[name]) {
                            this.err[name] = field.valid;
                        }
                    })
                }
            },
            async transferSubmit() {
                const isValid = await this.$refs.transferobserver.validate();
                if (isValid) {
                    this.transferSubmitRequest(this.form)
                        .then(res => {
                            if (res.result) {
                                this.setTimerOperationCheck(res.result);
                            } else if (res.error) {
                                this.checkErr(res.error);
                            }
                        })
                        .catch(err => {
                            this.checkErr(err);
                        });
                }
            },
            async transferSubmitRequest(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "finance.balance.transfer",
                        "params": {
                            ...params,
                            "token": this.$auth.strategy.token.get()
                        }
                    });
                } catch (err) {
                    //return await err;
                    throw new Error(this.$t('ERR_SERVER'))
                }
            },

            clearTimerOperationCheck: function () {
                clearInterval(this.timerOperation);
            },
            setTimerOperationCheck: function (code) {
                this.clearTimerOperationCheck();
                this.botCode = code;
                this.$bvModal.show('modalTelegram');
                this.timerOperation = setInterval(() => {
                    this.sendOperationCheck(code);
                }, 3000);
            },
            sendOperationCheck(code) {
                this.fetchOperationCheck({
                    "token": this.$auth.strategy.token.get(),
                    "hash": code
                }).then((res) => {
                    if (res.result) {
                        if (res.result !== 'expired') {
                            this.getUser();
                        }
                        this.clearTimerOperationCheck();
                        this.loadItems(true);
                        this.$bvModal.hide('modalTelegram');
                        this.$swal({
                            text: res.result === 'expired' ? this.$t('TRANSACTION_EXPIRED') : this.$t('WALLET_ADD_TITLE_COMPLETE'),
                            type: res.result === 'expired' ? 'warning' : 'success',
                            icon: res.result === 'expired' ? 'warning' : 'success',
                            showCancelButton: false,
                            buttonsStyling: false,
                            confirmButtonText: this.$t('CLOSE'),
                            confirmButtonClass: res.result === 'expired' ? 'btn btn-warning' : 'btn btn-success',
                        }).then((result) => {
                        })
                    }
                })
            },
            async fetchOperationCheck(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "finance.telegram.check",
                        "params": params
                    });
                } catch (err) {
                    return err
                    //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
                }
            },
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

            loadItems(firstLoad) {
                let params;
                if (firstLoad) {
                    params = {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "finance.transfers.list",
                        "params": {
                            "token": this.$auth.strategy.token.get()
                        }
                    };
                } else {
                    params = {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "finance.transfers.list",
                        "params": {
                            "page": this.serverParams.page,
                            "token": this.$auth.strategy.token.get()
                        }
                    };
                }
                this.reloaded = true;
                this.$store.dispatch('finance.transfers/fetchTransfers', params).then(res => {
                    this.reloaded = false;
                    this.checkErr(res.error);
                });
            },

            reload() {
                this.serverParams = {
                    page: 1,
                    perPage: 20
                };
                this.loadItems(true);
            }
        }
    }
</script>
