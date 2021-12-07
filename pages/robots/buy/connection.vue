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
                <panel :title="$t('UPGRADE_SELECT_BROKER')" :reload="loaded">
                    <div class="fs-14px" v-html="unescapeHTML($t('UPGRADE_BROKERS_DESC.TEXT'))"></div>
                    <div class="mt-4 h4">{{$t('UPGRADE_BROKER_QUESTION')}}</div>
                    <div class="mt-3 row" v-if="brokers">
                        <div class="col-sm-4 mb-3 mb-sm-0" v-for="item in brokers">
                            <b-card :class="'h-100' + (broker_id === item.id ? '' : ' has-hover')"
                                    :key="item.id"
                                    :border-variant="broker_id === item.id ? 'primary' : (!broker_id && firstEnter ? 'danger' : '')"
                                    @click="broker_id = item.id">
                                <b-card-text class="h-100  d-flex flex-column justify-content-center pe-50px position-relative">
                                    <div class="row align-items-center">
                                        <div class="col-4 col-sm-4" v-if="item.logo">
                                            <img :src="item.logo" alt=""/>
                                        </div>
                                        <div :class="item.logo ? 'col-8 col-sm-8 pt-3 pt-sm-0' : ''">
                                            <div class="fs-16px fw-bold">{{item.title}}</div>
                                            <div class="fs-14px mt-2" v-html="item.description"></div>
                                            <i v-if="broker_id === item.id" class="icon-check fs-30px text-teal position-absolute top-0 end-0"></i>
                                        </div>
                                    </div>
                                </b-card-text>
                            </b-card>
                        </div>
                    </div>
                    <div class="mt-2 mt-sm-5 row">
                        <div class="col-12 col-sm-6 col-lg-4 row">
                            <label class="form-label fs-14px col-form-label col-12 col-md-3">{{$t('UPGRADE_ACCOUNT_NUMBER')}} <span class="text-danger">*</span></label>
                            <div class="col-12 col-md-7">
                                <input type="text"
                                       class="form-control"
                                       :class="firstEnter && account === '' ? 'has-error' : ''"
                                       v-model="account"/>
                            </div>
                        </div>
                    </div>
                    <div class="fs-14px mt-4 mt-sm-5" v-html="unescapeHTML($t('UPGRADE_BROKERS_DESC2.TEXT'))"></div>
                    <div class="mt-4">
                        <div class="form-check mb-2">
                            <input class="form-check-input"
                                   type="checkbox"
                                   id="agreementCheckbox1"
                                   :class="firstEnter && !agree.first ? 'has-error' : ''"
                                   v-model="agree.first"/>
                            <label class="form-check-label fs-13px" for="agreementCheckbox1">{{$t('UPGRADE_AGREE1')}}</label>
                        </div>
                        <div class="form-check mb-2">
                            <input class="form-check-input"
                                   type="checkbox"
                                   id="agreementCheckbox2"
                                   :class="firstEnter && !agree.second ? 'has-error' : ''"
                                   v-model="agree.second"/>
                            <label class="form-check-label fs-13px" for="agreementCheckbox2">{{$t('UPGRADE_AGREE2')}}</label>
                        </div>
                        <div class="form-check">
                            <input class="form-check-input"
                                   type="checkbox"
                                   id="agreementCheckbox3"
                                   :class="firstEnter && !agree.third ? 'has-error' : ''"
                                   v-model="agree.third"/>
                            <label class="form-check-label fs-13px" for="agreementCheckbox3">{{$t('UPGRADE_AGREE3')}}</label>
                        </div>
                    </div>
                    <template slot="footer">
                        <div class="d-flex justify-content-between">
                            <nuxt-link to="/robots/" class="btn btn-white">{{$t('BACK')}}</nuxt-link>
                            <button v-if="free" class="btn btn-teal w-150px" @click="createTransaction()">{{$t('UPGRADE_CREATE_ROBOT')}}</button>
                            <button v-else class="btn btn-teal w-150px" @click="nestStep()">{{$t('FURTHER')}}</button>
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
                <h2 class="swal2-title" id="swal2-title" style="display: block;">{{$t('CREATE_WAITING')}}</h2>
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

    export default {
        mixins: [error, text],
        data() {
            return {
                broker_id: null,
                account: '',
                firstEnter: false,
                free: false,
                agree: {
                    first: false,
                    second: false,
                    third: false
                },
                loaded: false,
                hash: '',
                timer: null,
            }
        },
        computed: {
            ...mapGetters({
                brokers: 'robots/brokers',
            }),
        },
        watch: {},
        destroyed() {
            this.clearTimerCheck();
        },
        fetch() {
            if (!this.$cookies.get('trader-robot-tariff') || !this.$cookies.get('trader-robot-deposit')) {
                this.$router.push('/robots/');
            }
            if (this.$cookies.get('trader-robot-broker') && this.$cookies.get('trader-robot-account')) {
                this.agree = {
                    first: true,
                    second: true,
                    third: true
                };
                this.account = this.$cookies.get('trader-robot-account');
                this.broker_id = this.$cookies.get('trader-robot-broker');
            }
            if (this.$cookies.get('trader-robot-free')) {
                this.free = true;
            }
        },
        mounted() {
            this.$root.$on('bv::modal::hide', (bvEvent, modalId) => {
                if (modalId === 'modalApplyRobotCheck') {
                    this.clearTimerCheck();
                    this.$router.push('/robots/');
                }
            })
            if (!this.$cookies.get('trader-robot-tariff') || !this.$cookies.get('trader-robot-deposit')) {
                this.$router.push('/robots/');
            }
            if (this.$auth && this.$auth.loggedIn) {
                return this.$store.dispatch('robots/fetchBrokers', {
                    "lang": this.$i18n.locale,
                    "token": this.$auth.strategy.token.get()
                }).then((res) => {
                    if (res && res.error) {
                        this.checkErr(res.error);
                    }
                })
            }
        },
        methods: {
            nestStep() {
                this.firstEnter = true;
                if (this.broker_id && this.account !== '' && this.agree.first && this.agree.second && this.agree.third) {
                    this.$cookies.set('trader-robot-broker', this.broker_id, {maxAge: 3600 * 24});
                    this.$cookies.set('trader-robot-account', this.account, {maxAge: 3600 * 24});
                    this.$router.push('/robots/buy/payment/');
                }
            },
            createTransaction() {
                this.loaded = true;
                this.firstEnter = true;
                if (this.broker_id && this.account !== '' && this.agree.first && this.agree.second && this.agree.third) {
                    let params = {
                        "deposit": this.$cookies.get('trader-robot-deposit'),
                        "tarif_id": this.$cookies.get('trader-robot-tariff'),
                        "broker_id": this.broker_id,
                        "account": this.account,
                        "free": true,
                        "save": true,
                    }
                    this.fetchPaymentData(params)
                        .then(res => {
                            this.loaded = false;
                            if (res.result) {
                                this.hash = res.result.hash;
                                if (res.result.hash) {
                                    this.setTimerCheck();
                                    this.$bvModal.show('modalApplyRobotCheck');
                                }
                            } else if (res.error) {
                                this.clearTimerCheck();
                                this.$bvModal.hide('modalApplyRobotCheck');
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
                }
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
                    hash: this.hash
                }
                this.fetchCheck(params)
                    .then(res => {
                        if (res.result) {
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
                            this.$bvModal.hide('modalApplyRobotCheck');
                            this.$swal({
                                text: this.$t('UPGRADE_ROBOT_CREATED'),
                                icon: 'success',
                                type: 'success',
                                buttonsStyling: false,
                                showCancelButton: false,
                                confirmButtonText: this.$t('CLOSE'),
                                confirmButtonClass: 'btn btn-success',
                            }).then((result) => {
                                this.$router.push('/robots/');
                            })
                        } else if (res.error) {
                            this.clearTimerCheck();
                            this.$bvModal.hide('modalApplyRobotCheck');
                            this.checkErr(res.error, () => {
                                this.$router.push('/robots/');
                            });
                        }
                    })
                    .catch(err => {
                        this.checkErr(err);
                    });
            },
            async fetchCheck(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "robots.create",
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
            async fetchCreateRobot(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "robots.create",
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
        }
    }
</script>
