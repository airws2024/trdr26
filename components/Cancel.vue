<template>
    <span>
        <client-only>
            <button class="btn btn-primary px-1 w-150px" @click="cancel()">
                {{$t('WALLET_CANCEL')}}
            </button>

            <b-modal :id="'modalTelegram' + postfix + hash" size="sm" centered>
                    <template slot="modal-header">
                        <h4 class="modal-title w-100 text-center">
                            <b>{{$t('AUTH_SEND_CODE_TITLE_1')}}<br/>@{{botName}}</b><br/>
                            <small class="fs-13px">{{$t('AUTH_SEND_CODE_TITLE_2')}}</small><br/>
                            <b v-html="$t('AUTH_SEND_CODE_TITLE_3')"></b>
                        </h4>
                        <a class="btn-close" @click="$bvModal.hide('modalTelegram' + postfix + hash)"></a>
                    </template>
                    <div class="input-group flex-nowrap align-items-stretch" :ref="'modalTelegram' + postfix + hash">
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
        </client-only>
    </span>
</template>

<script>

    import {mapGetters} from 'vuex';

    export default {
        props: ['hash', 'postfix', 'fetch_address', 'no_telegram'],
        data() {
            return {
                botName: 'trade_authorizer_bot',
                botCode: '',
                successPay: false,
                timer: null,
            }
        },
        computed: {},
        fetch() {
        },
        mounted() {
            this.$root.$on('bv::modal::hide', (bvEvent, modalId) => {
                this.clearTimerCheck();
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

            copyCode() {
                this.$copyText(this.botCode, this.$refs['modalTelegram' + this.postfix + this.hash]).then((e) => {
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

            async cancel() {
                this.$swal({
                    text: this.$t('WALLET_CANCEL_QUESTION'),
                    type: 'info',
                    icon: 'question',
                    showCancelButton: true,
                    buttonsStyling: false,
                    confirmButtonText: this.$t('YES'),
                    cancelButtonText: this.$t('CANCEL'),
                    confirmButtonClass: 'btn btn-danger',
                    cancelButtonClass: 'btn btn-success',
                }).then((result) => {
                    if (result.isConfirmed) {
                        this.$emit('beforeUpdate');
                        this.cancelRequest()
                            .then(res => {
                                if (res.result) {
                                    if (!this.no_telegram) {
                                        this.botCode = res.result;
                                        this.setTimerCheck();
                                    } else {
                                        this.getUser();
                                        this.$emit('update');
                                    }
                                } else if (res.error) {
                                    if (res.error) {
                                        if (res.error.code === 31001) {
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
                                            this.$swal({
                                                title: this.$t('MESSAGES_TITLE_ERROR'),
                                                text: this.$t('ERR_' + res.error.code),
                                                type: 'error',
                                                icon: 'error',
                                                showCancelButton: false,
                                                buttonsStyling: false,
                                                confirmButtonText: 'OK',
                                                confirmButtonClass: 'btn btn-danger',
                                            }).then((result) => {
                                            })
                                        }
                                    }
                                }
                            })
                            .catch(err => {
                                this.$swal({
                                    title: this.$t('MESSAGES_TITLE_ERROR'),
                                    text: err,
                                    type: 'error',
                                    icon: 'error',
                                    showCancelButton: false,
                                    buttonsStyling: false,
                                    confirmButtonText: 'OK',
                                    confirmButtonClass: 'btn btn-danger',
                                }).then((result) => {
                                })
                            });
                    } else {
                    }
                })
            },
            async cancelRequest() {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": this.fetch_address ? this.fetch_address : "finance.balance.return",
                        "params": {
                            "hash": this.hash,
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
                this.$bvModal.show('modalTelegram' + this.postfix + this.hash);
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
                        this.$bvModal.hide('modalTelegram' + this.postfix + this.hash);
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
        }
    }
</script>
