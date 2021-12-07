<template>
    <span>
        <client-only>
            <button :class="isHeader ? 'btn btn-default btn-teal  px-5' : 'btn btn-primary px-4 me-sm-3 w-100 w-sm-auto'"
                    @click="showModalAdd()">
                {{$t('WALLET_ADD')}}
            </button>

            <b-modal :id="'modalApplyAdd' + postfix" size="sm" centered>
                <template slot="modal-header">
                    <h4 class="modal-title w-100 text-center">{{$t('WALLET_ADD_WALLET_TITLE')}}</h4>
                    <a class="btn-close" @click="$bvModal.hide('modalApplyAdd' + postfix)"></a>
                </template>
                <ValidationObserver tag="form" @submit.prevent="addSubmit()" ref="addapplyobserver" v-slot="{ invalid }"
                                    method="GET">
                    <ValidationProvider ref="formAdd_pay_system_id" tag="div" class="form-floating mb-10px"
                                        :name="$t('WALLET_ADD_PAYMENTS')" rules="required" v-slot="{ errors }">
                        <v-select
                                :clearable="false"
                                :class="errors.length ? 'h-45px has-error' : 'h-45px'"
                                :placeholder="$t('WALLET_ADD_PAYMENTS')"
                                :searchable="false"
                                :filterable="false"
                                :options="paymentList"
                                v-model="formAdd.pay_system_id"
                                @change="checkValidate('formAdd','pay_system_id')"></v-select>
                    </ValidationProvider>

                    <ValidationProvider ref="formAdd_sum" tag="div" class="form-floating" :name="$t('WALLET_ADD_SUM')"
                                        :rules="'required'"
                                        v-slot="{ errors }">
                        <input type="text"
                               class="form-control fs-13px h-45px"
                               :class="errors.length ? 'has-error' : ''"
                               :placeholder="$t('WALLET_ADD_SUM')"
                               id="sum3"
                               @input="checkValidate('formAdd','sum')"
                               @change="checkValidate('formAdd','sum')"
                               v-model="formAdd.sum"/>
                        <label for="sum3" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('WALLET_ADD_SUM')}}</label>
                    </ValidationProvider>

                    <!--<ValidationProvider ref="formAdd_wallet" tag="div" class="form-floating" :name="$t('WALLET_ADD_WALLET')"
                                        rules=""
                                        v-slot="{ errors }">
                        <input type="text"
                               class="form-control fs-13px h-45px"
                               :class="errors.length ? 'has-error' : ''"
                               :placeholder="$t('WALLET_ADD_WALLET')"
                               id="wallet2"
                               @input="checkValidate('formAdd','wallet')"
                               @change="checkValidate('formAdd','wallet')"
                               v-model="formAdd.wallet"
                               :readonly="true"/>
                        <label for="wallet2" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('WALLET_ADD_WALLET')}}</label>
                    </ValidationProvider>-->
                </ValidationObserver>
                <!--<div v-if="wallet" class="form-qr">
                    <div class="qr">
                        <qrcode-vue :value="wallet" :size="125"></qrcode-vue>
                    </div>
                    <div class="fs-12px mt-2 text-center">{{$t('WALLET_ADD_QR')}}</div>
                </div>-->
                <div slot="modal-footer" class="w-100">
                    <button type="button" @click="addSubmit()" class="btn btn-success d-block w-100 h-45px btn-lg">
                        {{$t('WALLET_ADD_SEND')}}
                    </button>
                </div>
            </b-modal>

            <b-modal class="swal2-modal" :id="'modalApplyCheck' + postfix" size="lg" centered>
                <template slot="modal-header">
                    <span></span>
                </template>
                 <div class="swal2-icon swal2-icon-show" style="display: flex;"><div class="swal2-icon-content"><svg width="64px" height="64px" viewBox="0 0 128 128" xml:space="preserve"><g><path fill="#00acac" d="M109.25 55.5h-36l12-12a29.54 29.54 0 0 0-49.53 12H18.75A46.04 46.04 0 0 1 96.9 31.84l12.35-12.34v36zm-90.5 17h36l-12 12a29.54 29.54 0 0 0 49.53-12h16.97A46.04 46.04 0 0 1 31.1 96.16L18.74 108.5v-36z"></path><animateTransform
                         attributeName="transform" type="rotate" from="0 64 64" to="360 64 64" dur="1280ms"
                         repeatCount="indefinite"></animateTransform></g></svg></div></div>
                    <h2 class="swal2-title" id="swal2-title" style="display: block;">{{$t('PAY_WAITING')}}</h2>
                    <div class="swal2-text">
                        <div class="text-gray-800 fs-14px pt-2 px-sm-5" v-html="unescapeHTML($t('ADD_WALLET_TEXT.TEXT', {sum: this.sum, address: this.wallet}))">
                        </div>
                        <div class="d-flex align-items-center flex-column mt-4">
                            <div class="qr">
                                <qrcode-vue :value="wallet" :size="125"></qrcode-vue>
                            </div>
                            <div class="fs-12px mt-2 text-center">{{$t('WALLET_ADD_QR')}}</div>
                        </div>
                    </div>
                    <div class="swal2-actions">
                        <button type="button" class="btn btn-success" @click="$bvModal.hide('modalApplyCheck' + postfix)">
                            {{$t('CLOSE')}}
                        </button>
                    </div>
                <div slot="modal-footer" class="w-100">
                    <span></span>
                </div>
            </b-modal>

        </client-only>
    </span>
</template>

<script>

    import {mapGetters} from 'vuex';
    import QrcodeVue from 'qrcode.vue'
    import text from '~/mixins/text.js';
    import error from '~/mixins/error.js';

    export default {
        mixins: [text, error],
        props: ['isHeader', 'postfix'],
        components: {QrcodeVue},
        data() {
            return {
                botName: 'trade_authorizer_bot',
                botCode: '',
                successPay: false,
                timer: null,
                timerOperation: null,
                hashAdd: '',
                sentAdd: false,
                sum: '',
                qr: '',
                wallet: '',
                err: {
                    formAdd: {
                        sum: false,
                        pay_system_id: false
                    },
                },
                formAdd: {
                    sum: '',
                    pay_system_id: '',
                    wallet: '',
                }
            }
        },
        computed: {
            ...mapGetters({
                user: 'user/user',
                payments: 'finance.wallet/payments',
            }),
            paymentList() {
                return this.payments && this.payments.length ? this.payments.map(item => {
                    return {
                        label: item.name,
                        value: item.id
                    }
                }) : []
            },
        },
        fetch() {
        },
        mounted() {
            this.$root.$on('bv::modal::hide', (bvEvent, modalId) => {
                if (modalId === 'modalApplyCheck' + this.postfix) {
                    this.clearTimerCheck();
                    this.hashAdd = '';
                }
            })
        },
        destroyed() {
            this.clearTimerCheck();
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
                    if (res.error && res.error.code === 31001) {
                        if (!!this.$swal) {
                            this.$swal({
                                text: this.$t('ERR_' + res.error.code),
                                type: 'error',
                                icon: 'error',
                                showCancelButton: false,
                                buttonsStyling: false,
                                confirmButtonText: 'OK',
                                confirmButtonClass: 'btn btn-danger',
                            }).then((result) => {
                                this.$auth.logout();
                            })
                        } else {
                            this.$auth.logout();
                        }
                    }
                });
            },

            checkValidate: function (form, name) {
                const provider = this.$refs[form + '_' + name];
                if (provider && provider.validate) {
                    provider.validate().then(field => {
                        if (this.err[form] && this.err[form][name]) {
                            this.err[form][name] = field.valid;
                        }
                    })
                }
            },

            async addSubmit() {
                const isValid = await this.$refs.addapplyobserver.validate();
                if (isValid) {
                    let params = JSON.parse(JSON.stringify(this.formAdd));
                    if (params.pay_system_id) params.pay_system_id = params.pay_system_id.value;
                    this.addSubmitRequest(params)
                        .then(res => {
                            if (res.result) {
                                if (/*res.result.sum && */res.result.hash) {
                                    this.sentAdd = true;
                                    this.sum = res.result.sum;
                                    this.hashAdd = res.result.hash;
                                    this.wallet = res.result.wallet;
                                    this.setTimerCheck();
                                    this.$bvModal.hide('modalApplyAdd' + this.postfix);
                                    this.$bvModal.show('modalApplyCheck' + this.postfix);
                                    this.formAdd.sum = '';
                                }
                            } else if (res.error) {
                                this.checkErr(res.error);
                            }
                        })
                        .catch(err => {
                            this.checkErr(err);
                        });
                }
            },
            async addSubmitRequest(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "finance.balance.add",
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

            clearTimerCheck: function () {
                clearInterval(this.timer);
            },
            setTimerCheck: function () {
                this.clearTimerCheck();
                this.timer = setInterval(() => {
                    this.sendCheck();
                }, 3000);
            },
            sendCheck() {
                this.fetchCheck({
                    "token": this.$auth.strategy.token.get(),
                    "hash": this.hashAdd
                }).then((res) => {
                    if (res.result) {
                        if (res.result !== 'expired') {
                            this.getUser();
                        }
                        this.clearTimerCheck();
                        this.hashAdd = '';
                        this.$bvModal.hide('modalApplyCheck' + this.postfix);

                        this.$swal({
                            text: res.result === 'expired' ? this.$t('TRANSACTION_EXPIRED') : this.$t('WALLET_ADD_TITLE_COMPLETE'),
                            icon: res.result === 'expired' ? 'warning' : 'success',
                            type: res.result === 'expired' ? 'warning' : 'success',
                            buttonsStyling: false,
                            showCancelButton: false,
                            confirmButtonText: this.$t('CLOSE'),
                            confirmButtonClass: res.result === 'expired' ? 'btn btn-warning' : 'btn btn-success',
                        }).then((result) => {
                        })
                    }
                })
            },
            async fetchCheck(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "finance.balance.check",
                        "params": params
                    });
                } catch (err) {
                    return err
                    //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
                }
            },

            showModalAdd() {
                let params = {
                    "token": this.$auth.strategy.token.get()
                };
                this.$store.dispatch('finance.wallet/fetchPayments', params).then(res => {
                    if (res.result) {
                        if (res.result[0]) this.formAdd.pay_system_id = {
                            label: res.result[0].name,
                            value: res.result[0].id
                        };
                        this.$bvModal.show('modalApplyAdd' + this.postfix);
                    }
                });
            },
        }
    }
</script>
