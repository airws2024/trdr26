<template>
    <div>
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
                    <div class="text-white text-center fs-13 mb-20px">
                        {{$t('CHANGE_PASSWORD_TITLE')}}
                    </div>

                    <ValidationObserver tag="form" @submit.prevent="onSubmit()" ref="observer" v-slot="{ invalid }" method="GET">
                        <ValidationProvider ref="email" tag="div" class="form-floating mb-20px" name="E-mail" rules="required|email"
                                            v-slot="{ errors }">
                            <input type="text"
                                   class="form-control fs-13px h-45px border-0"
                                   :class="errors.length ? 'has-error' : ''"
                                   :placeholder="$t('EMAIL')"
                                   id="emailAddress"
                                   @input="checkValidate('email')"
                                   @change="checkValidate('email')"
                                   readonly
                                   v-model="login.email"/>
                            <label for="emailAddress" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('EMAIL')}}</label>
                        </ValidationProvider>

                        <ValidationProvider ref="password" vid="password" tag="div" class="form-floating mb-20px" name="password"
                                            rules="required|min:6|max:35" v-slot="{ errors }">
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
                        <!--<div class="form-check mb-20px">
                            <input class="form-check-input border-0" type="checkbox" value="1" id="rememberMe" />
                            <label class="form-check-label fs-13px text-gray-500" for="rememberMe">
                                Remember Me
                            </label>
                        </div>-->
                        <div class="mb-20px">
                            <button type="submit" class="btn btn-success d-block w-100 h-45px btn-lg">{{$t('PASSWORD_TITLE')}}</button>
                        </div>
                        <div class="text-gray-500 text-center">
                            <NuxtLink :to="'/auth/'" class="text-white">{{$t('AUTH')}}</NuxtLink>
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
    </div>
</template>

<script>
    import 'flag-icon-css/css/flag-icon.min.css'

    export default {
        layout: 'auth',
        data() {
            return {
                firstEnter: false,
                err: {
                    email: false,
                    password: false,
                    confirm_password: false,
                },
                login: {
                    email: '',
                    password: '',
                    confirm_password: '',
                    user_checkword: '',
                },
            }
        },
        mounted() {
            if (this.$route.query && this.$route.query.user_login) this.login.email = this.$route.query.user_login;
            if (this.$route.query && this.$route.query.user_checkword) this.login.user_checkword = this.$route.query.user_checkword;
        },
        destroyed() {
        },
        computed: {
            availableLocales() {
                return this.$i18n.locales.filter(i => i.code !== this.$i18n.locale)
            }
        },
        methods: {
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
                if (isValid) {
                    this.fetchForgotPassword(this.login).then((res) => {
                        if (res.result) {
                            this.$swal({
                                text: this.$t('PASSWORD_CHANGED'),
                                type: 'success',
                                icon: 'success',
                                showCancelButton: false,
                                buttonsStyling: false,
                                confirmButtonText: 'OK',
                                confirmButtonClass: 'btn btn-success',
                            }).then((result) => {
                                if(result.value) {
                                    this.$router.push('/auth/')
                                }
                            })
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
                }
            },
            async fetchForgotPassword(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "user.password.change",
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
