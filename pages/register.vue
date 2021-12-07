<template>
    <div>
        <client-only>
            <!-- BEGIN login -->
            <div class="login login-v2 fw-bold pb-40px pt-40px">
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
                        <ValidationObserver tag="form" @submit.prevent="onSubmit()" ref="observer" v-slot="{ invalid }" method="GET">

                            <ValidationProvider ref="first_name" tag="div" class="form-floating mb-20px" name="first_name" rules="required"
                                                v-slot="{ errors }">
                                <input type="text"
                                       class="form-control fs-13px h-45px border-0"
                                       :class="errors.length && firstEnter ? 'has-error' : ''"
                                       :placeholder="$t('FIRST_NAME')"
                                       id="first_name"
                                       @input="checkValidate('first_name')"
                                       @change="checkValidate('first_name')"
                                       v-model="login.first_name"/>
                                <label for="first_name" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('FIRST_NAME')}} <span
                                        class="text-danger">*</span></label>
                            </ValidationProvider>

                            <ValidationProvider ref="name" tag="div" class="form-floating mb-20px" name="name" rules="required"
                                                v-slot="{ errors }">
                                <input type="text"
                                       class="form-control fs-13px h-45px border-0"
                                       :class="errors.length && firstEnter ? 'has-error' : ''"
                                       :placeholder="$t('NAME')"
                                       id="name"
                                       @input="checkValidate('name')"
                                       @change="checkValidate('name')"
                                       v-model="login.name"/>
                                <label for="name" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('NAME')}} <span
                                        class="text-danger">*</span></label>
                            </ValidationProvider>

                            <div ref="last_name" class="form-floating mb-20px">
                                <input type="text"
                                       class="form-control fs-13px h-45px border-0"
                                       :placeholder="$t('LAST_NAME')"
                                       id="last_name"
                                       @input="checkValidate('last_name')"
                                       @change="checkValidate('last_name')"
                                       v-model="login.last_name"/>
                                <label for="last_name" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('LAST_NAME')}}</label>
                            </div>

                            <ValidationProvider ref="phone" tag="div" class="form-floating mb-20px" name="phone" rules="required|phone"
                                                v-slot="{ errors }">
                                <input-facade
                                        :class="errors.length && firstEnter ? 'form-control fs-13px h-45px border-0 has-error' : 'form-control fs-13px h-45px border-0'"
                                        id="phone"
                                        v-model="login.phone"
                                        @input="checkValidate('phone')"
                                        @change="checkValidate('phone')"
                                        placeholder="+7 (___) ___-__-__"
                                        :formatter="phone"
                                        mask="+7 (###) ###-##-##"/>
                                <label for="phone" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('PHONE_NUMBER')}} <span
                                        class="text-danger">*</span></label>
                            </ValidationProvider>

                            <ValidationProvider ref="date" name="date" rules="required" v-slot="{ errors }">
                                <v-date-picker class="input-group mb-20px flex-nowrap align-items-stretch"
                                               v-model="login.date"
                                               v-on:input="setDate()"
                                               color="teal"
                                               :masks="masks">
                                    <template v-slot="{ inputValue, togglePopover }">
                                        <div class="form-floating w-100">
                                            <masked-input
                                                    :class="errors.length && firstEnter ? 'form-control form-control-right fs-13px h-45px border-0 has-error' : 'form-control form-control-right fs-13px h-45px border-0'"
                                                    @input="checkDate()"
                                                    pattern="11.11.1111"
                                                    placeholder="__.__.____"
                                                    v-model="date"></masked-input>
                                            <label class="d-flex align-items-center text-gray-600 fs-13px">{{$t('DATE_BIRTHDAY')}} <span
                                                    class="text-danger">*</span></label>
                                        </div>
                                        <button type="button" class="btn btn-default btn-group-left fs-14px" @click="togglePopover()">
                                            <i class="fas fa-calendar"></i>
                                        </button>
                                    </template>
                                </v-date-picker>
                            </ValidationProvider>

                            <ValidationProvider ref="email" tag="div" class="form-floating mb-20px" name="email" rules="required|email"
                                                v-slot="{ errors }">
                                <input type="text"
                                       class="form-control fs-13px h-45px border-0"
                                       :class="errors.length && firstEnter ? 'has-error' : ''"
                                       :placeholder="$t('EMAIL')"
                                       id="email"
                                       @input="checkValidate('email')"
                                       @change="checkValidate('email')"
                                       v-model="login.email"/>
                                <label for="email" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('EMAIL')}} <span
                                        class="text-danger">*</span></label>
                            </ValidationProvider>

                            <ValidationProvider ref="telegram_login" tag="div" class="form-floating"
                                                :class="login.telegram_login ? '' : 'mb-20px'" name="telegram_login"
                                                v-slot="{ errors }">
                                <input type="text"
                                       class="form-control fs-13px h-45px border-0"
                                       :class="errors.length && firstEnter ? 'has-error' : ''"
                                       :placeholder="$t('LOGIN_TELEGRAM')"
                                       id="telegram_login"
                                       v-filter="'[a-zA-Z0-9_\\-.]'"
                                       @input="checkValidate('telegram_login')"
                                       @change="checkValidate('telegram_login')"
                                       v-model="login.telegram_login"/>
                                <label for="telegram_login"
                                       class="d-flex align-items-center text-gray-600 fs-13px">{{$t('LOGIN_TELEGRAM')}}</label>
                            </ValidationProvider>
                            <div class="mb-20px"
                                 v-show="login.telegram_login && (!botChecked || botChecked && botChecked !== login.telegram_login)">
                                <small class="fs-12px text-gray-500-darker mt-5px d-block">{{$t('CONFIRM_TELEGRAM')}}</small>
                                <button type="button" @click="sendCode" class="btn btn-indigo d-block w-100 h-45px btn-lg mt-10px">
                                    {{$t('CONFIRM')}}
                                </button>
                            </div>
                            <div class="mb-20px" v-show="login.telegram_login && botChecked && botChecked === login.telegram_login">
                                <small class="fs-12px mt-5px d-flex align-items-center text-success"><i class="fas fa-check fa-fw"></i> Ник
                                    подтвержден</small>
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
                                    <a :href="'tg://resolve?domain=' + botName + '&start=' + botCode" target="_blank"
                                       class="d-flex align-items-center justify-content-center btn btn-indigo d-block w-100 h-45px btn-lg">
                                        {{$t('AUTH_SEND_CODE_OPEN_TELEGRAM')}}
                                    </a>
                                </div>
                            </b-modal>

                            <ValidationProvider ref="login" tag="div" class="form-floating mb-20px" name="login" rules="required"
                                                v-slot="{ errors }">
                                <input type="text"
                                       class="form-control fs-13px h-45px border-0"
                                       :class="errors.length && firstEnter ? 'has-error' : ''"
                                       :placeholder="$t('LOGIN')"
                                       id="login"
                                       @input="checkValidate('login')"
                                       @change="checkValidate('login')"
                                       v-model="login.login"/>
                                <label for="login" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('LOGIN')}} <span
                                        class="text-danger">*</span></label>
                            </ValidationProvider>

                            <ValidationProvider ref="password" vid="password" tag="div" class="mb-20px" name="password"
                                                rules="required|min:6|max:35" v-slot="{ errors }">
                                <div class="form-floating">
                                    <input type="password"
                                           name="password"
                                           :placeholder="$t('PASSWORD')"
                                           class="form-control fs-13px h-45px border-0"
                                           :class="errors.length && firstEnter ? 'has-error' : ''"
                                           id="password"
                                           @input="checkValidate('password')"
                                           @change="checkValidate('password')"
                                           v-model="login.password"/>
                                    <label for="password" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('PASSWORD')}} <span
                                            class="text-danger">*</span></label>
                                </div>
                                <i v-if="errors.length && firstEnter" class="fs-13px text-gray-300 mt-1 d-block">{{$t('PASS_FORMAT')}}</i>
                            </ValidationProvider>

                            <ValidationProvider ref="confirm_password" tag="div" class="form-floating mb-20px" name="confirm_password"
                                                rules="required|confirmed:password" v-slot="{ errors }">
                                <input type="password"
                                       name="confirm_password"
                                       :placeholder="$t('CONFIRM_PASSWORD')"
                                       class="form-control fs-13px h-45px border-0"
                                       :class="errors.length && firstEnter ? 'has-error' : ''"
                                       id="confirm_password"
                                       @input="checkValidate('confirm_password')"
                                       @change="checkValidate('confirm_password')"
                                       v-model="login.confirm_password"/>
                                <label for="confirm_password" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('CONFIRM_PASSWORD')}}
                                    <span class="text-danger">*</span></label>
                            </ValidationProvider>

                            <ValidationProvider ref="promocode" tag="div" class="form-floating mb-20px" name="promocode" rules="required"
                                                v-slot="{ errors }">
                                <input type="text"
                                       class="form-control fs-13px h-45px border-0 form-control--register"
                                       :class="errors.length && firstEnter ? 'has-error' : ''"
                                       :placeholder="$t('REGISTER_PROMOCODE')"
                                       id="promocode"
                                       :readonly="readonlyCode"
                                       @input="checkValidate('promocode')"
                                       @change="checkValidate('promocode')"
                                       v-model="login.promocode"/>
                                <label for="promocode" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('REGISTER_PROMOCODE')}}
                                    <span class="text-danger">*</span></label>
                            </ValidationProvider>

                            <ValidationProvider class="form-check mb-4" ref="agree" tag="div" name="agree" rules="required"
                                                v-slot="{ errors }">
                                <input class="form-check-input"
                                       type="checkbox"
                                       id="agreementCheckbox"
                                       :class="(errors.length || !login.agree) && firstEnter ? 'has-error' : ''"
                                       @input="checkValidate('agree')"
                                       @change="checkValidate('agree')"
                                       v-model="login.agree"/>
                                <label class="form-check-label" for="agreementCheckbox">
                                    {{$t('CONSENT_PERSONAL_1')}}
                                    <nuxt-link to="/oferta/">{{$t('CONSENT_PERSONAL_2')}}</nuxt-link>
                                    {{$t('CONSENT_PERSONAL_3')}}
                                    <nuxt-link to="/obrabotka-pd/">{{$t('CONSENT_PERSONAL_4')}}</nuxt-link>
                                </label>
                            </ValidationProvider>

                            <div class="mb-20px">
                                <!--:disabled="login.telegram_login !== '' && (!botChecked || botChecked && botChecked !== login.telegram_login)"-->
                                <button type="submit" class="btn btn-success d-block w-100 h-45px btn-lg">
                                    {{$t('REGISTER_REGISTER_NOW')}}
                                </button>
                            </div>

                            <div class="text-gray-500 text-center">
                                {{$t('REGISTER_ALREADY_REGISTER')}}
                                <NuxtLink :to="'/auth/'" class="text-white">{{$t('AUTH')}}</NuxtLink>
                            </div>
                        </ValidationObserver>
                    </div>
                    <!-- END login-content -->
                    <div class="d-flex align-items-center justify-content-center mt-5">
                        <a href="#" class="login-lang-item"
                           @click.prevent.stop="$i18n.setLocale(item.code)" v-for="item in availableLocales" :key="item.code">
                            <span :class="'me-2 flag-icon flag-icon-' + (item.code === 'en' ? 'us' : item.code)" :title="item.code"></span>
                            {{ item.name }}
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
                botChecked: '',
                checkedLogin: '',
                firstEnter: false,
                timer: null,
                masks: {
                    input: 'DD.MM.YYYY',
                },
                date: '',
                err: {
                    email: false,
                    password: false,
                    confirm_password: false,
                    first_name: false,
                    name: false,
                    last_name: false,
                    phone: false,
                    date: false,
                    login: false,
                    promocode: false,
                    agree: false
                },
                login: {
                    email: '',
                    password: '',
                    confirm_password: '',
                    first_name: '',
                    name: '',
                    last_name: '',
                    phone: '',
                    date: '',
                    login: '',
                    promocode: '',
                    telegram_login: '',
                    agree: false
                },
                readonlyCode: false,
                phone: (value, event) => {
                    if (Number(value.unmasked) === 8) {
                        return ''
                    }
                }
            }
        },
        mounted() {
            let that = this;
            that.$root.$on('bv::modal::hide', (bvEvent, modalId) => {
                that.clearTimerCheck();
            });
            const promocode = this.$cookies.get('trader-promocode');
            if (this.$route.query && this.$route.query.code) {
                this.login.promocode = this.$route.query.code;
                this.readonlyCode = true;
                if (!promocode) this.$cookies.set('trader-promocode', this.$route.query.code, {maxAge: 3600 * 24 * 30});
            } else if (promocode) {
                this.login.promocode = promocode;
                this.readonlyCode = true;
            }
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
            checkPhone() {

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
            setDate() {
                this.date = this.$moment(this.login.date, 'MM.DD.YYYY').format('DD.MM.YYYY');
            },
            checkDate() {
                let date = this.date.length > 0 && typeof this.date === 'string' ? this.date.replace(/[^\d.-]/g, '').split('.') : '';
                date = date[1] + '/' + date[0] + '/' + date[2];
                let momentDate = this.$moment(date);
                if (momentDate.isValid()) {
                    this.login.date = date;
                } else {
                    if (date.length === 10) {
                        this.date = this.$moment(this.login.date).format('DD.MM.YYYY');
                    }
                }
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
                this.firstEnter = true;
                const isValid = await this.$refs.observer.validate();
                if (isValid && this.login.agree/*&& (!this.login.telegram_login || this.login.telegram_login && this.botChecked && this.botChecked === this.login.telegram_login)*/) {
                    let data = JSON.parse(JSON.stringify(this.login));
                    data.date = this.$moment(data.date).format('DD.MM.YYYY');
                    data.phone = '+7' + data.phone;
                    this.registerRequest(data)
                        .then(res => {
                            if (res.result) {
                                this.$auth.setUserToken(res.result).then(() => {
                                    this.$swal({
                                        title: this.$t('REGISTER_SUCCESS'),
                                        type: 'success',
                                        icon: 'success',
                                        showCancelButton: false,
                                        buttonsStyling: false,
                                        confirmButtonText: 'OK',
                                        confirmButtonClass: 'btn btn-success',
                                    }).then(() => {
                                        this.$router.push('/')
                                    })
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
                        });
                }
            },
            async registerRequest(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "user.auth.register",
                        "params": params
                    });
                } catch (err) {
                    throw new Error(this.$t('ERR_SERVER'))
                }
            },
            setTimerCheck: function () {
                this.clearTimerCheck();
                this.timer = setInterval(() => {
                    this.sendCheck();
                }, 3000);
            },
            clearTimerCheck: function () {
                clearInterval(this.timer);
            },
            sendCode() {
                this.fetchCode({
                    "login": this.login.telegram_login
                }).then((res) => {
                    if (res.result && res.result !== '') {
                        this.botCode = res.result;
                        this.$bvModal.show('modalTelegram');
                        this.setTimerCheck();
                    }
                })
            },
            sendCheck() {
                this.fetchCheck({
                    "token": this.botCode,
                    "login": this.login.telegram_login
                }).then((res) => {
                    if (res.result && res.result === true) {
                        this.$bvModal.hide('modalTelegram');
                        this.clearTimerCheck();
                        this.botChecked = this.login.telegram_login;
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
                            "action": "CONFIRM"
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
                        "method": "user.telegram.check_login",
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
