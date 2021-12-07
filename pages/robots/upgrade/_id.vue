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
            <li class="breadcrumb-item active">{{$t('UPGRADE_ROBOT')}}</li>
        </ol>
        <!-- END breadcrumb -->
        <div class="h1 page-header">{{$t('UPGRADE_ROBOT')}}</div>

        <client-only>
            <div class="mb-50px">
                <panel :title="$t('ROBOTS_PAYMENT')" :reload="loaded">
                    <div style="min-height: 100px">
                        <div class="row">
                            <div class="col-12 col-sm-6 mb-3" v-if="paymentList">
                                <label class="form-label">{{$t('WALLET_ADD_PAYMENTS')}}</label>
                                <v-select
                                        :class="'h-45px fs-13px'"
                                        :clearable="false"
                                        :placeholder="$t('WALLET_WITHDRAW_PAYMENTS')"
                                        :searchable="false"
                                        :filterable="false"
                                        :options="paymentList"
                                        v-model="pay_system_id"></v-select>
                                <div class="mt-2">{{$t('ROBOTS_PAY_SYSTEM_DESCRIPTION')}}</div>
                            </div>
                            <div class="col-12 col-sm-6 mb-3">
                                <label class="form-label">{{$t('ROBOTS_YOUR_DEPOSIT')}}</label>
                                <vue-numeric-input className="form-control fs-13px h-45px w-100 px-3"
                                                   v-model="sliderDefault.deposit"
                                                   :disabled="!!hash"
                                                   @change="checkInput()"
                                                   :min="1"
                                                   :max="sliderDefault.max"
                                                   :step="1"
                                                   :controls="false"></vue-numeric-input>
                                <vue-slider class="mt-3"
                                            v-bind="sliderDefault"
                                            v-model="sliderDefault.deposit"
                                            @drag-start="startDrag()"
                                            @drag-end="endDrag()"
                                            @change="changeDrag()"></vue-slider>
                            </div>
                            <template>
                                <div class="col-12 col-sm-6 mb-3" v-if="broker">
                                    <label class="form-label">{{$t('ROBOTS_BROKER')}}</label>
                                    <input type="text"
                                           class="form-control h-45px fs-13px"
                                           v-model="broker"
                                           readonly/>
                                </div>
                                <div class="col-12 col-sm-6 mb-3" v-if="sum">
                                <label class="form-label">{{$t('ROBOTS_AMOUNT')}}, USDT</label>
                                <input type="text"
                                       class="form-control h-45px fs-13px"
                                       v-model="sum"
                                       readonly/>
                            </div>
                            </template>
                        </div>
                    </div>
                    <template slot="footer">
                        <div class="d-flex justify-content-end">
                            <button class="btn btn-teal w-200px ms-3" :disabled="!pay_system_id.value || sliderDefault.deposit <= sliderDefault.min" @click="save=true,getPaymentData()">{{$t('UPGRADE_ACCEPT')}}</button>
                        </div>
                    </template>
                </panel>
            </div>

            <b-modal class="swal2-modal" :id="'modalApplyRobotCheck'" size="lg" centered>
                <template slot="modal-header">
                    <span></span>
                </template>
                <div class="swal2-icon swal2-icon-show" style="display: flex;"><div class="swal2-icon-content"><svg width="64px" height="64px" viewBox="0 0 128 128" xml:space="preserve"><g><path fill="#00acac" d="M109.25 55.5h-36l12-12a29.54 29.54 0 0 0-49.53 12H18.75A46.04 46.04 0 0 1 96.9 31.84l12.35-12.34v36zm-90.5 17h36l-12 12a29.54 29.54 0 0 0 49.53-12h16.97A46.04 46.04 0 0 1 31.1 96.16L18.74 108.5v-36z"></path><animateTransform
                        attributeName="transform" type="rotate" from="0 64 64" to="360 64 64" dur="1280ms"
                        repeatCount="indefinite"></animateTransform></g></svg></div></div>
                <h2 class="swal2-title" id="swal2-title" style="display: block;">{{$t('PAY_WAITING')}}</h2>
                <div class="swal2-text">
                    <div class="text-gray-800 fs-14px pt-2 px-sm-5" v-if="!account" v-html="unescapeHTML($t('ADD_WALLET_TEXT.TEXT', {sum: this.sum, address: this.wallet}))">
                    </div>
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
            <notifications group="foo"/>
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
                sliderDefault: {
                    deposit: 1000,
                    min: 1000,
                    max: 10000
                },
                dragged: false,
                pay_system_id: {},
                wallet: '',
                sum: '',
                description: '',
                hash: '',
                status: '',
                broker: '',
                loaded: false,
                save: false,
                account: false,
                botName: 'trade_authorizer_bot',
                botCode: '',
                timer: null,
            }
        },
        computed: {
            ...mapGetters({
                user: 'user/user',
                info: 'robots/info',
                robots: 'robots/robots',
                payments: 'finance.wallet/payments',
            }),
            robot() {
                return this.robots.find(item => {
                    return item.id === Number(this.$route.params.id)
                })
            },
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
            info(newVal) {
                this.sliderDefault.max = newVal.max;
            },
            pay_system_id() {
                this.account = this.pay_system_id.value === 'account';
                if (this.robot && this.robot.deposit < this.sliderDefault.deposit) this.getPaymentData()
            }
        },
        validate({params}) {
            const id = params.id
            return {id}
        },
        fetch() {
        },
        destroyed() {
            this.clearTimerCheck();
        },
        mounted() {
            this.$root.$on('bv::modal::hide', (bvEvent, modalId) => {
                if (modalId === 'modalApplyRobotCheck') {
                    this.clearTimerCheck();
                    this.$router.push('/robots/');
                }
            })
        },
        created() {
            if (this.$auth && this.$auth.loggedIn) {
                this.loaded = true;
                return Promise.all([
                    this.$store.dispatch('robots/fetchInfo', {
                        "token": this.$auth.strategy.token.get()
                    }),
                    this.$store.dispatch('finance.wallet/fetchPayments', {
                        "token": this.$auth.strategy.token.get()
                    }),
                    this.$store.dispatch('robots/fetchRobotDetail', {
                        "token": this.$auth.strategy.token.get(),
                        "id": this.$route.params.id
                    })
                ]).then((res) => {
                    this.loaded = false;
                    if (res) {
                        if (Array.isArray(res) && res[0] && res[0].result) {
                            //if (this.paymentList && Array.isArray(this.paymentList)) this.pay_system_id = this.paymentList[0];
                            if (this.robot) {
                                this.sliderDefault.min = Number(this.robot.deposit);
                                this.sliderDefault.deposit = Number(this.robot.deposit);
                                this.broker = this.robot.broker;
                            }
                            //this.getPaymentData();
                        } else if (res[0].error) {
                            this.checkErr(res[0].error);
                        }
                    }
                })
            }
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
                    "id": this.$route.params.id,
                    "deposit": this.sliderDefault.deposit,
                    "account": this.account,
                    //"pay_system_id": this.pay_system_id.value !== 'account' ? this.pay_system_id.value : false,
                    "save": this.save
                }
                if (this.pay_system_id.value !== 'account') {
                    params['pay_system_id'] = this.pay_system_id.value;
                }

                return this.fetchPaymentData(params)
                    .then(res => {
                        this.loaded = false;
                        if (res.result) {
                            this.wallet = res.result.wallet;
                            this.sum = res.result.sum;
                            this.hash = res.result.hash;
                            this.status = res.result.status;
                            if (res.result.hash) {
                                this.setTimerCheck();
                                this.$bvModal.show('modalApplyRobotCheck');
                            }
                        } else if (res.error) {
                            if (res.error.code && res.error.code === 31020) {
                                //this.$router.push('/robots/');
                            }
                            this.checkErr(res.error);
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
                        "method": "robots.upgrade",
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

            clearTimerCheck: function () {
                clearInterval(this.timer);
            },
            setTimerCheck: function () {
                this.clearTimerCheck();
                this.timer = setInterval(() => {
                    this.sendCheck();
                }, 2000);
            },
            sendCheck() {
                this.fetchCheck({
                    "token": this.$auth.strategy.token.get(),
                    "hash": this.hash,
                    "account": this.account,
                }).then((res) => {
                    if (res.result) {
                        if (res.result !== 'expired') {
                            this.getUser();
                        }
                        this.clearTimerCheck();
                        this.hashAdd = '';
                        this.$bvModal.hide('modalApplyRobotCheck');
                        this.$router.push('/robots/');

                        this.$swal({
                            text: res.result === 'expired' ? this.$t('TRANSACTION_EXPIRED') : this.$t('ROBOTS_UPGRADE_SUCCESS'),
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
                        "method": "robots.upgrade.check",
                        "params": params
                    });
                } catch (err) {
                    return err
                    //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
                }
            },

            checkInput() {
                if (this.sliderDefault.deposit < this.sliderDefault.min) this.sliderDefault.deposit = this.sliderDefault.min;
                if (this.robot && this.robot.deposit < this.sliderDefault.deposit && this.pay_system_id.value) {
                    this.getPaymentData();
                } else {
                    this.sum = ''
                }
            },
            startDrag() {
                this.dragged = true;
            },
            changeDrag() {
            },
            endDrag() {
                this.dragged = false;
                if (this.robot && this.robot.deposit < this.sliderDefault.deposit && this.pay_system_id.value) {
                    this.getPaymentData();
                } else {
                    this.sum = '';
                }
            },
        }
    }
</script>
