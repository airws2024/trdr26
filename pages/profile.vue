<template>
    <div>
        <!-- BEGIN breadcrumb -->
        <ol class="breadcrumb float-xl-end">
            <li class="breadcrumb-item">
                <nuxt-link to="/">{{$t('TITLE_MAIN')}}</nuxt-link>
            </li>
            <li class="breadcrumb-item active">{{$t('PROFILE_TITLE')}}</li>
        </ol>
        <!-- END breadcrumb -->
        <div class="h1 page-header">{{$t('PROFILE_TITLE')}}</div>
        <client-only>
            <div class="mb-50px row">
                <div class="col-12 col-lg-6">
                    <panel :title="$t('PERSONAL_INFO')" :no-button="true" :reload="reloaded">
                        <ValidationObserver class="row" tag="form" @submit.prevent="profileSubmit()" ref="observer" v-slot="{ invalid }"
                                            method="GET">

                            <div class="col-12 col-xxl-6">
                                <div class="mb-20px">
                                    <label for="first_name" class="form-label">{{$t('FIRST_NAME')}}</label>
                                    <input type="text"
                                           :readonly="true"
                                           class="form-control fs-13px h-45px"
                                           :placeholder="$t('FIRST_NAME')"
                                           id="first_name"
                                           :value="user ? user.first_name : ''"/>
                                </div>
                            </div>

                            <div class="col-12 col-xxl-6">
                                <div class="mb-20px">
                                    <label for="name" class="form-label">{{$t('NAME')}}</label>
                                    <input type="text"
                                           :readonly="true"
                                           class="form-control fs-13px h-45px"
                                           :placeholder="$t('NAME')"
                                           id="name"
                                           :value="user ? user.name : ''"/>
                                </div>
                            </div>

                            <div class="col-12 col-xxl-6">
                                <div class="mb-20px">
                                    <label for="last_name" class="form-label">{{$t('LAST_NAME')}}</label>
                                    <input type="text"
                                           :readonly="true"
                                           class="form-control fs-13px h-45px"
                                           :placeholder="$t('LAST_NAME')"
                                           id="last_name"
                                           :value="user ? user.last_name : ''"/>
                                </div>
                            </div>

                            <div class="col-12 col-xxl-6">
                                <div class="mb-20px">
                                    <label for="login" class="form-label">{{$t('LOGIN')}}</label>
                                    <input type="text"
                                           class="form-control fs-13px h-45px"
                                           :readonly="true"
                                           :placeholder="$t('LOGIN')"
                                           id="login"
                                           :value="user ? user.login : ''"/>
                                </div>
                            </div>

                            <div class="col-12 col-xxl-6">
                                <div class="mb-20px">
                                    <label class="form-label">{{$t('DATE_BIRTHDAY')}}</label>
                                    <input :readonly="true"
                                           :value="user ? user.date : ''"
                                           :class="'form-control fs-13px h-45px'"/>
                                </div>
                            </div>

                            <div class="col-12 col-xxl-6">
                                <ValidationProvider ref="phone" tag="div" class="mb-20px" name="phone" rules="required|phone"
                                                    v-slot="{ errors }">
                                    <label for="phone" class="form-label">{{$t('PHONE_NUMBER')}}</label>
                                    <input-facade
                                            :class="errors.length ? 'form-control fs-13px h-45px has-error' : 'form-control fs-13px h-45px'"
                                            id="phone"
                                            v-model="form.phone"
                                            @input="checkValidate('form','phone')"
                                            @change="checkValidate('form','phone')"
                                            placeholder="+7 (___) ___-__-__"
                                            :formatter="phone"
                                            mask="+7 (###) ###-##-##"/>
                                </ValidationProvider>
                            </div>

                            <div class="col-12 col-xxl-6" v-if="user">
                                <ValidationProvider ref="telegram" tag="div"
                                                    :class="user.telegram_login !== null && user.telegram_login !== '' ? 'mb-20px' : ''" name="telegram"
                                                    v-slot="{ errors }">
                                    <label for="telegram"
                                           class="form-label">{{$t('LOGIN_TELEGRAM')}}</label>
                                    <input type="text"
                                           :readonly="user.telegram_login !== null && user.telegram_login !== ''"
                                           class="form-control fs-13px h-45px"
                                           :class="errors.length ? 'has-error' : ''"
                                           :placeholder="$t('LOGIN_TELEGRAM')"
                                           v-filter="'[a-zA-Z0-9_\\-.]'"
                                           id="telegram"
                                           @input="checkValidate('form','telegram')"
                                           @change="checkValidate('form','telegram')"
                                           v-model="form.telegram"/>
                                </ValidationProvider>

                                <template v-if="user.telegram_login === null || user.telegram_login === ''">
                                    <div class="mb-20px"
                                         v-show="form.telegram && (!botChecked || botChecked && botChecked !== form.telegram)">
                                        <small class="fs-12px text-gray-500-darker mt-5px d-block">{{$t('CONFIRM_TELEGRAM')}}</small>
                                        <button type="button" @click="sendCode" class="btn btn-indigo w-100 mt-10px">
                                            {{$t('CONFIRM')}}
                                        </button>
                                    </div>
                                    <div class="mb-20px" v-show="form.telegram && botChecked && botChecked === form.telegram">
                                        <small class="fs-12px mt-5px d-flex align-items-center text-success"><i
                                                class="fas fa-check fa-fw"></i>
                                            Ник подтвержден</small>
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
                                            <div class="w-100 form-floating">
                                                <input type="text"
                                                       class="form-control form-control-right fs-13px h-45px"
                                                       v-model="botCode"
                                                       :placeholder="$t('AUTH_SEND_CODE_BOT')"
                                                       readonly
                                                       id="code"/>
                                                <label for="code" class="form-label">{{$t('AUTH_SEND_CODE_BOT')}}</label>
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
                                </template>
                            </div>

                            <div class="col-12 col-xxl-6">
                                <ValidationProvider ref="email" tag="div" class="mb-20px" name="email" rules="required|email"
                                                    v-slot="{ errors }">
                                    <label for="email" class="form-label">{{$t('EMAIL')}}</label>
                                    <input type="text"
                                           class="form-control fs-13px h-45px"
                                           :class="errors.length ? 'has-error' : ''"
                                           :placeholder="$t('EMAIL')"
                                           id="email"
                                           @input="checkValidate('form','email')"
                                           @change="checkValidate('form','email')"
                                           v-model="form.email"/>
                                </ValidationProvider>
                            </div>

                            <div>
                                <button type="submit" class="btn btn-success w-200px w-100-mobile">
                                    {{$t('SAVE')}}
                                </button>
                            </div>
                        </ValidationObserver>
                    </panel>
                </div>
                <div class="col-12 col-lg-6 d-flex flex-wrap">
                    <div class="col-12 col-xxl-6 pe-xxl-3">
                        <panel v-if="user" :title="$t('PROFILE_PHOTO')" :no-button="true">
                            <div class="d-flex flex-column align-items-center">
                                <div class="w-250px">
                                    <b-img v-if="user.avatar" thumbnail fluid :src="user.avatar"></b-img>
                                </div>
                                <span class="btn btn-primary w-200px mt-3" @click="$bvModal.show('modalAvatar')">{{user.avatar ? $t('UPDATE_AVATAR') : $t('UPLOAD_AVATAR')}}</span>
                            </div>
                        </panel>
                    </div>
                    <div class="col-12 col-xxl-6 ps-xxl-2">
                        <panel :title="$t('SECURITY')" :no-button="true" :reload="reloadedPass">
                            <ValidationObserver tag="form" @submit.prevent="passwordSubmit()" ref="passobserver" v-slot="{ invalid }"
                                                method="GET">

                                <ValidationProvider ref="old_password" vid="old_password" tag="div" class="mb-20px"
                                                    name="old_password"
                                                    rules="required|min:6|max:35" v-slot="{ errors }">
                                    <label for="old_password" class="form-label">{{$t('OLD_PASSWORD')}}</label>
                                    <input type="password"
                                           name="password"
                                           :placeholder="$t('OLD_PASSWORD')"
                                           class="form-control fs-13px h-45px"
                                           :class="errors.length ? 'has-error' : ''"
                                           id="old_password"
                                           @input="checkValidate('formPassword', 'old_password')"
                                           @change="checkValidate('formPassword', 'old_password')"
                                           v-model="formPassword.old_password"/>
                                </ValidationProvider>

                                <ValidationProvider ref="password" vid="password" tag="div" class="mb-20px" name="password"
                                                    rules="required|min:6|max:35" v-slot="{ errors }">
                                    <label for="password" class="form-label">{{$t('NEW_PASS')}}</label>
                                    <input type="password"
                                           name="password"
                                           :placeholder="$t('NEW_PASS')"
                                           class="form-control fs-13px h-45px"
                                           :class="errors.lengt ? 'has-error' : ''"
                                           id="password"
                                           @input="checkValidate('formPassword', 'password')"
                                           @change="checkValidate('formPassword', 'password')"
                                           v-model="formPassword.password"/>
                                </ValidationProvider>

                                <ValidationProvider ref="confirm_password" tag="div" class="mb-20px" name="confirm_password"
                                                    rules="required|confirmed:password" v-slot="{ errors }">
                                    <label for="confirm_password" class="form-label">{{$t('CONFIRM_PASSWORD')}}</label>
                                    <input type="password"
                                           name="confirm_password"
                                           :placeholder="$t('CONFIRM_PASSWORD')"
                                           class="form-control fs-13px h-45px"
                                           :class="errors.length ? 'has-error' : ''"
                                           id="confirm_password"
                                           @input="checkValidate('formPassword', 'confirm_password')"
                                           @change="checkValidate('formPassword', 'confirm_password')"
                                           v-model="formPassword.confirm_password"/>
                                </ValidationProvider>

                                <button type="submit" class="btn btn-success w-200px w-100-mobile">
                                    {{$t('CHANGE_PASSWORD_TITLE')}}
                                </button>
                            </ValidationObserver>
                        </panel>
                    </div>
                </div>
            </div>
            <notifications group="foo"/>

            <b-modal id="modalAvatar" size="md" centered>
                <template slot="modal-header">
                    <h4 class="modal-title w-100 text-center px-5 lh-12">{{$t('NEW_AVATAR_TITLE')}}</h4>
                    <a class="btn-close" @click="$bvModal.hide('modalAvatar')"></a>
                </template>
                <div :class="reloadedAvatar ? 'loaded' : ''">
                    <div class="d-flex flex-column align-items-center" v-if="!newAvatar || newAvatar === ''">
                        <div class="text-center text-gray-600 fs-13px">{{$t('ACCEPT_AVATAR_LIST_MESSAGE')}}</div>

                        <label class="file-select mt-4">
                            <span class="btn btn-primary">
                                <span>{{$t('SELECT_IMAGE')}}</span>
                            </span>
                            <input type="file" accept="image/jpg,image/jpeg,image/png,image/gif" @change="onChangeFile"/>
                        </label>
                    </div>
                    <cropper v-else
                             class="cropper"
                             :src="newAvatar"
                             :stencil-props="{
                                    aspectRatio: 1/1
                                }" @change="onChangeAvatar"/>
                    <b-spinner variant="primary" v-if="reloadedAvatar"></b-spinner>
                </div>
                <div slot="modal-footer" class="w-100 d-flex justify-content-center">
                    <span class="btn btn-default me-2" v-if="newAvatar" @click="newAvatar = '',newCroppedAvatar = ''">{{$t('BACK')}}</span>
                    <button type="button" @click="avatarSubmit" :disabled="!newAvatar || newAvatar === '' || reloadedAvatar"
                            class="btn btn-success d-block w-200px">{{$t('SAVE')}}
                    </button>
                </div>
            </b-modal>
            <notifications group="foo"/>
        </client-only>
    </div>
</template>

<script>
    import {mapGetters} from 'vuex';
    import {Cropper} from 'vue-advanced-cropper';
    import 'vue-advanced-cropper/dist/style.css';
    //import 'vue-advanced-cropper/dist/themes/theme.compact.css';
    import 'flag-icon-css/css/flag-icon.min.css'
    import error from '~/mixins/error.js';

    export default {
        mixins: [error],
        components: {
            Cropper
        },
        data() {
            return {
                reloaded: false,
                reloadedPass: false,
                reloadedAvatar: false,
                botName: 'trade_authorizer_bot',
                botCode: '',
                botChecked: '',
                checkedLogin: '',
                timer: null,
                newAvatar: '',
                newCroppedAvatar: '',
                file: null,
                err: {
                    form: {
                        email: false,
                        phone: false,
                        telegram: false
                    },
                    formPassword: {
                        old_password: false,
                        password: false,
                        confirm_password: false,
                    },
                },
                form: {
                    email: '',
                    phone: '',
                    telegram: ''
                },
                formPassword: {
                    old_password: '',
                    password: '',
                    confirm_password: '',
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

            if (this.$auth && this.$auth.loggedIn) {
                this.getUser();
            }
        },
        destroyed() {
            this.clearTimerCheck();
        },
        computed: {
            ...mapGetters({
                user: 'user.profile/user',
            }),
        },
        methods: {
            getUser() {
                let params = {
                    "id": 1,
                    "jsonrpc": "2.0",
                    "method": "user.profile.get",
                    "params": {
                        "token": this.$auth.strategy.token.get()
                    }
                };
                this.$store.dispatch('user.profile/fetchUser', params).then(res => {
                    if (res.error && res.error.code === 31001) {
                        this.checkErr(res.error);
                    } else {
                        this.form.telegram = res.result.telegram_login;
                        this.form.phone = res.result.phone;
                        this.form.email = res.result.email;
                    }
                });
            },
            getUserInfo() {
                let params = {
                    "id": 1,
                    "jsonrpc": "2.0",
                    "method": "user.info",
                    "params": {
                        "token": this.$auth.strategy.token.get()
                    }
                };
                return this.$store.dispatch('user/fetchUser', params).then(res => {
                    console.log('USER', res);
                    this.checkErr(res.error);
                })
            },

            onChangeFile(e) {
                let file = e.target.files[0];
                let reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onload = () => {
                    //console.log('File: ', reader.result);
                    this.newAvatar = reader.result;
                };
                reader.onerror = (error) => {
                    console.log('Error: ', error);
                };
            },

            onChangeAvatar({coordinates, canvas}) {
                this.newCroppedAvatar = canvas.toDataURL();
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

            async avatarSubmit() {
                if (this.newAvatar) {
                    let data = {
                        base64Img: this.newCroppedAvatar
                    };
                    this.reloadedAvatar = true;
                    this.avatarRequest(data)
                        .then(res => {
                            this.reloadedAvatar = false;
                            if (res.result) {
                                this.newAvatar = '';
                                this.newCroppedAvatar = '';
                                this.$bvModal.hide('modalAvatar');
                                this.getUser();
                                this.getUserInfo();
                                this.$swal({
                                    title: this.$t('AVATAR_SAVED'),
                                    type: 'success',
                                    icon: 'success',
                                    showCancelButton: false,
                                    buttonsStyling: false,
                                    confirmButtonText: 'OK',
                                    confirmButtonClass: 'btn btn-success',
                                }).then(() => {
                                })
                            } else if (res.error) {
                                this.checkErr(res.error);
                            }
                        });
                }
            },
            async avatarRequest(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "user.profile.save_avatar",
                        "params": {
                            ...params,
                            "token": this.$auth.strategy.token.get()
                        }
                    });
                } catch (err) {
                    throw new Error(this.$t('ERR_SERVER'))
                }
            },
            async passwordSubmit() {
                const isValid = await this.$refs.passobserver.validate();
                if (isValid) {
                    let data = JSON.parse(JSON.stringify(this.formPassword));
                    this.reloadedPass = true;
                    this.passwordRequest(data)
                        .then(res => {
                            this.reloadedPass = false;
                            if (res.result) {
                                this.formPassword = {
                                    old_password: '',
                                    password: '',
                                    confirm_password: '',
                                };
                                this.$refs.passobserver.reset();
                                this.$swal({
                                    title: this.$t('PASSWORD_SAVED'),
                                    type: 'success',
                                    icon: 'success',
                                    showCancelButton: false,
                                    buttonsStyling: false,
                                    confirmButtonText: 'OK',
                                    confirmButtonClass: 'btn btn-success',
                                }).then(() => {
                                })
                            } else if (res.error) {
                                this.checkErr(res.error);
                            }
                        });
                }
            },
            async passwordRequest(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "user.profile.change_password",
                        "params": {
                            ...params,
                            "token": this.$auth.strategy.token.get()
                        }
                    });
                } catch (err) {
                    throw new Error(this.$t('ERR_SERVER'))
                }
            },
            async profileSubmit() {
                const isValid = await this.$refs.observer.validate();
                if (isValid) {
                    let data = JSON.parse(JSON.stringify(this.form));
                    if (data.phone) data.phone = '+7' + data.phone;
                    this.reloaded = true;
                    this.profileRequest(data)
                        .then(res => {
                            this.reloaded = false;
                            if (res.result) {
                                this.$swal({
                                    title: this.$t('CHANGES_SAVED'),
                                    type: 'success',
                                    icon: 'success',
                                    showCancelButton: false,
                                    buttonsStyling: false,
                                    confirmButtonText: 'OK',
                                    confirmButtonClass: 'btn btn-success',
                                }).then(() => {
                                })
                                this.getUser();
                                this.$refs.observer.reset();
                            } else if (res.error) {
                                this.checkErr(res.error);
                            }
                        });
                }
            },
            async profileRequest(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "user.profile.update",
                        "params": {
                            ...params,
                            "token": this.$auth.strategy.token.get()
                        }
                    });
                } catch (err) {
                    throw new Error(this.$t('ERR_SERVER'))
                }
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
                    "login": this.form.telegram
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
                    "login": this.form.telegram
                }).then((res) => {
                    if (res.result && res.result === true) {
                        this.$bvModal.hide('modalTelegram');
                        this.clearTimerCheck();
                        this.botChecked = this.form.telegram;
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
