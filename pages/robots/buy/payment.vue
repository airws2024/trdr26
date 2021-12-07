<template>
    <div>
        <!-- BEGIN breadcrumb -->
        <ol class="breadcrumb float-xl-end">
            <li class="breadcrumb-item">
                <nuxt-link to="/">{{$t('TITLE_MAIN')}}</nuxt-link>
            </li>
            <li class="breadcrumb-item">
                <nuxt-link to="/robots/">{{$t('ROBOTS')}}</nuxt-link>
            </li>
            <li class="breadcrumb-item active">{{$t('BUY_ROBOT')}}</li>
        </ol>
        <!-- END breadcrumb -->
        <div class="h1 page-header">{{$t('BUY_ROBOT')}}</div>

        <client-only>
            <div class="mb-50px">
                <panel :title="$t('ROBOTS_PAYMENT')" :reload="loaded">
                    <div style="min-height: 100px">
                        <div class="row">
                            <div class="col-12 col-sm-6" v-if="paymentList">
                                <label class="form-label">{{$t('WALLET_ADD_PAYMENTS')}}</label>
                                <v-select
                                        :class="'h-45px fs-13px'"
                                        :clearable="false"
                                        :placeholder="$t('WALLET_WITHDRAW_PAYMENTS')"
                                        :searchable="false"
                                        :filterable="false"
                                        :options="paymentList"
                                        v-model="pay_system_id"
                                        @change=""></v-select>
                            </div>
                            <div class="col-12 col-sm-6" v-if="sum">
                                <label class="form-label">{{$t('UPGRADE_TOP_UP')}}</label>
                                <input type="text"
                                       class="form-control h-45px fs-13px"
                                       v-model="sum"
                                       readonly/>
                            </div>
                        </div>
                    </div>
                    <template slot="footer">
                        <div class="d-flex justify-content-between">
                            <nuxt-link to="/robots/buy/connection/" class="btn btn-white">{{$t('BACK')}}</nuxt-link>
                            <button class="btn btn-teal w-200px" :disabled="!pay_system_id.value" @click="save=true,getPaymentData()">
                                {{$t('ROBOTS_ACCEPT')}}
                            </button>
                        </div>
                    </template>
                </panel>
            </div>
            <notifications group="foo"/>
            <b-modal class="swal2-modal" :id="'modalApplyRobotCheck'" size="lg" centered>
                <template slot="modal-header">
                    <span></span>
                </template>
                <div class="swal2-icon swal2-icon-show" style="display: flex;">
                    <div class="swal2-icon-content">
                        <svg width="64px" height="64px" viewBox="0 0 128 128" xml:space="preserve"><g><path fill="#00acac" d="M109.25 55.5h-36l12-12a29.54 29.54 0 0 0-49.53 12H18.75A46.04 46.04 0 0 1 96.9 31.84l12.35-12.34v36zm-90.5 17h36l-12 12a29.54 29.54 0 0 0 49.53-12h16.97A46.04 46.04 0 0 1 31.1 96.16L18.74 108.5v-36z"></path><animateTransform
                                attributeName="transform" type="rotate" from="0 64 64" to="360 64 64" dur="1280ms"
                                repeatCount="indefinite"></animateTransform></g></svg>
                    </div>
                </div>
                <h2 class="swal2-title" id="swal2-title" style="display: block;">{{$t('PAY_WAITING')}}</h2>
                <div class="swal2-text">
                    <div class="text-gray-800 fs-14px pt-2 px-sm-5" v-if="!account"
                         v-html="unescapeHTML($t('ADD_WALLET_TEXT.TEXT', {sum: this.sum, address: this.wallet}))">
                    </div>
                    <div class="text-gray-800 fs-14px pt-2 px-sm-5" v-if="description" v-html="description"></div>
                    <div class="d-flex align-items-center flex-column mt-4" v-if="!account">
                        <div class="qr">
                            <qrcode-vue :value="wallet" :size="125"></qrcode-vue>
                        </div>
                        <div class="fs-12px mt-2 text-center">{{$t('WALLET_ADD_QR')}}</div>
                    </div>
                </div>
                <div class="swal2-actions">
                    <button type="button" class="btn btn-success" @click="$bvModal.hide('modalApplyRobotCheck')">
                        {{$t('CLOSE')}}
                    </button>
                </div>
                <div slot="modal-footer" class="w-100">
                    <span></span>
                </div>
            </b-modal>
        </client-only>
    </div>
</template>

<script>
    import {mapGetters} from 'vuex';
    import error from '~/mixins/error.js';
    import text from '~/mixins/text.js';
    import QrcodeVue from 'qrcode.vue'

    export default {
        mixins: [error, text],
        components: {QrcodeVue},
        data() {
            return {
                pay_system_id: '',
                wallet: '',
                sum: '',
                description: '',
                hash: '',
                status: '',
                loaded: false,
                botName: 'trade_authorizer_bot',
                botCode: '',
                timer: null,
                save: false,
                account: false
            }
        },
        computed: {
            ...mapGetters({
                user: 'user/user',
                payments: 'finance.wallet/payments',
            }),
            paymentList() {
                return this.payments && this.payments.length ? [
                    ...this.payments.map(item => {
                        return {
                            label: item.name,
                            value: item.id
                        }
                    }),
                    {
                        label: this.$t('UPGRADE_PAY_ACCOUNT'),
                        value: 'account'
                    }
                ] : []
            },
        },
        watch: {
            pay_system_id() {
                this.account = this.pay_system_id.value === 'account';
                this.getPaymentData();
            }
        },
        fetch() {
            if (!this.$cookies.get('trader-robot-tariff') || !this.$cookies.get('trader-robot-deposit')) {
                this.$router.push('/robots/');
            }
            if (!this.$cookies.get('trader-robot-broker') || !this.$cookies.get('trader-robot-account') ||
                this.$cookies.get('trader-robot-broker') && this.$cookies.get('trader-robot-account') && this.$cookies.get('trader-robot-free')) {
                this.$router.push('/robots/buy/connection/');
            }
        },
        mounted() {
            if (!this.$cookies.get('trader-robot-tariff') || !this.$cookies.get('trader-robot-deposit')) {
                this.$router.push('/robots/');
            }
            if (!this.$cookies.get('trader-robot-broker') || !this.$cookies.get('trader-robot-account') ||
                this.$cookies.get('trader-robot-broker') && this.$cookies.get('trader-robot-account') && this.$cookies.get('trader-robot-free')) {
                this.$router.push('/robots/buy/connection/');
            }
            this.$root.$on('bv::modal::hide', (bvEvent, modalId) => {
                if (modalId === 'modalApplyRobotCheck') {
                    this.clearTimerCheck();
                    this.$router.push('/robots/');
                }
            })
        },
        created() {
            if (this.$auth && this.$auth.loggedIn) {
                return this.$store.dispatch('finance.wallet/fetchPayments', {
                    "token": this.$auth.strategy.token.get()
                }).then((res) => {
                    if (res) {
                        if (res.result) {
                            /*if (res.result[0]) this.pay_system_id = {
                                label: res.result[0].name,
                                value: res.result[0].id
                            };*/
                            //this.getPaymentData();
                        } else if (res.error) {
                            this.checkErr(res.error);
                        }
                    }
                })
            }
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
            getPaymentData() {
                this.loaded = true;
                let params = {
                    "deposit": this.$cookies.get('trader-robot-deposit'),
                    "broker_id": this.$cookies.get('trader-robot-broker'),
                    "tarif_id": this.$cookies.get('trader-robot-tariff'),
                    "account": this.$cookies.get('trader-robot-account'),
                    //"pay_system_id": this.pay_system_id.value !== 'account' ? this.pay_system_id.value : false,
                    "account_pay": this.account,
                    "free": false,
                    "save": this.save,
                }
                if (this.pay_system_id.value !== 'account') {
                    params['pay_system_id'] = this.pay_system_id.value;
                }
                this.fetchPaymentData(params)
                    .then(res => {
                        this.loaded = false;
                        if (res.result) {
                            this.wallet = res.result.wallet;
                            this.sum = res.result.sum;
                            this.description = res.result.description;
                            this.hash = res.result.hash;
                            this.status = res.result.status;
                            if (res.result.hash) {
                                this.setTimerCheck();
                                this.$bvModal.show('modalApplyRobotCheck');
                            }
                        } else if (res.error) {
                            this.resetBuy();
                            this.checkErr(res.error, () => {
                                if (res.error.code && res.error.code === 31026) {
                                    this.$router.push('/robots/');
                                }
                            });
                        }
                    })
                    .catch(err => {
                        this.checkErr(err);
                    });
            },
            async fetchPaymentData(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "robots.buy.add",
                        "params": {
                            ...params,
                            "token": this.$auth.strategy.token.get()
                        }
                    });
                } catch (err) {
                    return await err;
                    //throw new Error(this.$t('ERR_SERVER'))
                }
            },

            resetBuy() {
                this.$cookies.set('trader-robot-broker', '', {maxAge: -3600 * 24});
                this.$cookies.set('trader-robot-account', '', {maxAge: -3600 * 24});
                this.$cookies.set('trader-robot-deposit', '', {maxAge: -3600 * 24});
                this.$cookies.set('trader-robot-free', '', {maxAge: -3600 * 24});
                this.$cookies.set('trader-robot-tariff', '', {maxAge: -3600 * 24});
                this.$cookies.remove('trader-robot-broker');
                this.$cookies.remove('trader-robot-tariff');
                this.$cookies.remove('trader-robot-account');
                this.$cookies.remove('trader-robot-deposit');
                this.$cookies.remove('trader-robot-free');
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
                let params = {
                    "token": this.$auth.strategy.token.get(),
                    "account": this.account,
                    "hash": this.hash
                }
                this.fetchCheck(params).then((res) => {
                    if (res.result) {
                        if (res.result !== 'expired') {
                            this.getUser();
                        }
                        this.resetBuy();
                        this.clearTimerCheck();
                        this.hashAdd = '';
                        this.$bvModal.hide('modalApplyRobotCheck');
                        this.$router.push('/robots/');

                        this.$swal({
                            text: res.result === 'expired' ? this.$t('TRANSACTION_EXPIRED') : this.$t('UPGRADE_ROBOT_CREATED'),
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
                        "method": "robots.create",
                        "params": params
                    });
                } catch (err) {
                    return err
                    //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
                }
            },
        }
    }
</script>
