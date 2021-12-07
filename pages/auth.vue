<template>
    <div>
       <client-only>
           <!-- BEGIN login -->
           <div class="login login-v2 fw-bold">
               <!-- BEGIN login-cover -->
               <div class="login-cover">
                   <div class="login-cover-img"
                        :style="{ backgroundImage: 'url(' + require('~/assets/img/login-bg/login-bg-17.jpg') +')' }"></div>
                   <div class="login-cover-bg"></div>
               </div>
               <!-- END login-cover -->
               <!-- BEGIN login-container -->
               <div class="login-container">
                   <!-- BEGIN login-header -->
                   <div class="login-header">
                       <div class="brand d-flex justify-content-center align-items-center">
                           <span class="logo"></span>
                           <b>Trader</b>
                       </div>
                   </div>
                   <!-- END login-header -->
                   <!-- BEGIN login-content -->
                   <div class="login-content">
                       <div class="d-flex justify-content-center">
                           <button type="button" @click="sendCode"
                                   class="btn btn-link text-white text-decoration-none d-flex align-items-center justify-content-center mb-30px  fs-14px">
                        <span class="widget-icon rounded bg-cyan rounded-circle text-white mx-10px fs-20px"
                              style="margin-left: 0 !important;">
                            <i class="fab fa-telegram-plane"></i>
                        </span>
                               {{$t('AUTH_SIGN_IN_TELEGRAM')}}
                           </button>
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
                               <a :href="'tg://resolve?domain=' + botName + '&start=' + botCode" class="d-flex align-items-center justify-content-center btn btn-indigo d-block w-100 h-45px btn-lg">
                                   {{$t('AUTH_SEND_CODE_OPEN_TELEGRAM')}}
                               </a>
                           </div>
                       </b-modal>
                       <ValidationObserver tag="form" @submit.prevent="onSubmit()" ref="authobserver" v-slot="{ invalid }" method="GET">
                           <ValidationProvider ref="email" tag="div" class="form-floating mb-20px" :name="$t('EMAIL')" rules="required|email"
                                               v-slot="{ errors }">
                               <input type="email"
                                      class="form-control fs-13px h-45px border-0"
                                      :class="errors.length ? 'has-error' : ''"
                                      :placeholder="$t('EMAIL')"
                                      id="emailAddress"
                                      @input="checkValidate('email')"
                                      @change="checkValidate('email')"
                                      v-model="login.email"/>
                               <label for="emailAddress" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('EMAIL')}}</label>
                           </ValidationProvider>
                           <ValidationProvider ref="password" tag="div" class="form-floating mb-10px" :name="$t('PASSWORD')"
                                               rules="required|min:4|max:35" v-slot="{ errors }">
                               <input type="password"
                                      :placeholder="$t('PASSWORD')"
                                      class="form-control fs-13px h-45px border-0"
                                      :class="errors.length ? 'has-error' : ''"
                                      @input="checkValidate('password')"
                                      @change="checkValidate('password')"
                                      v-model="login.password"/>
                               <label for="emailAddress" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('PASSWORD')}}</label>
                           </ValidationProvider>
                           <div class="text-gray-500 mb-20px">
                               <NuxtLink :to="'/password_forgot/'" class="text-white">{{$t('AUTH_FORGOT_PASSWORD')}}</NuxtLink>
                           </div>
                           <!--<div class="form-check mb-20px">
                               <input class="form-check-input border-0" type="checkbox" value="1" id="rememberMe" />
                               <label class="form-check-label fs-13px text-gray-500" for="rememberMe">
                                   Remember Me
                               </label>
                           </div>-->
                           <div class="mb-20px">
                               <button type="submit" class="btn btn-success d-block w-100 h-45px btn-lg">{{$t('AUTH_SIGN_IN')}}</button>
                           </div>
                           <div class="text-gray-500 text-center">
                               {{$t('AUTH_DID_YOU_REGISTER')}}
                               <NuxtLink :to="'/register/'" class="text-white">{{$t('REGISTER')}}</NuxtLink>
                           </div>
                       </ValidationObserver>
                   </div>
                   <!-- END login-content -->
                   <div class="d-flex align-items-center justify-content-center mt-5">
                       <a href="#" class="login-lang-item"
                                  @click.prevent.stop="$i18n.setLocale(item.code)" v-for="item in availableLocales" :key="item.code">
                           <span :class="'me-2 flag-icon flag-icon-' + (item.code === 'en' ? 'us' : item.code)" :title="item.code"></span> {{ item.name }}
                       </a>
                   </div>
               </div>
               <!-- END login-container -->
           </div>
           <!-- END login -->
           <notifications group="foo"/>
       </client-only>
    </div>
</template>

<script>
    import 'flag-icon-css/css/flag-icon.min.css'

    export default {
        layout: 'auth',
        data() {
            return {
                botName: 'trade_authorizer_bot',
                botCode: '',
                timer: null,
                err: {
                    email: false,
                    password: false,
                },
                login: {
                    email: '',
                    password: '',
                },
            }
        },
        mounted() {
            let that = this;
            that.$root.$on('bv::modal::hide', (bvEvent, modalId) => {
                that.clearTimerCheck();
            })
        },
        destroyed() {
            this.clearTimerCheck();
        },
        computed: {
            availableLocales() {
                return this.$i18n.locales.filter(i => i.code !== this.$i18n.locale)
            }
        },
        methods: {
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
            async onSubmit() {
                const isValid = await this.$refs.authobserver.validate();
                if (isValid) {
                    this.authRequest(this.login)
                        .then(res => {
                            if (res.result) {
                                this.$auth.setUserToken(res.result).then(() => {
                                    this.$router.push('/')
                                });
                            } else if (res.error) {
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
                }
            },
            async authRequest(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "user.auth",
                        "params": params
                    });
                } catch (err) {
                    //return await err;
                    throw new Error(this.$t('ERR_SERVER'))
                }
            },
            setTimerCheck: function () {
                console.log('stop')
                this.clearTimerCheck();
                console.log('start')
                this.timer = setInterval(() => {
                    console.log('check')
                    this.sendCheck();
                }, 3000);
            },
            clearTimerCheck: function () {
                clearInterval(this.timer);
            },
            sendCode() {
                this.fetchCode().then((res) => {
                    if (res.result && res.result !== '') {
                        this.botCode = res.result;
                        this.$bvModal.show('modalTelegram');
                        this.setTimerCheck();
                    }
                })
            },
            sendCheck() {
                this.fetchCheck({
                    "token": this.botCode
                }).then((res) => {
                    if (res.result) {
                        this.clearTimerCheck();
                        this.$bvModal.hide('modalTelegram');
                        this.$auth.setUserToken(res.result).then(() => {
                            this.$router.push('/')
                        });
                    }
                })
            },
            async fetchCode(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "user.auth.telegram.get",
                        "params": {
                            ...params,
                            "action": "AUTH"
                        }
                    });
                } catch (err) {
                    return err
                    //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
                }
            },
            async fetchCheck(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "user.auth.telegram.check",
                        "params": params
                    });
                } catch (err) {
                    return err
                    //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
                }
            },
        },
    }
</script>
