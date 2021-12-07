<template>
    <div>
        <!-- BEGIN breadcrumb -->
        <ol class="breadcrumb float-xl-end">
            <li class="breadcrumb-item">
                <nuxt-link to="/">{{$t('TITLE_MAIN')}}</nuxt-link>
            </li>
            <li class="breadcrumb-item active">{{$t('TITLE_USERS_AND_SETTINGS')}}</li>
        </ol>
        <!-- END breadcrumb -->
        <div class="d-flex flex-wrap align-items-center">
            <div class="h1 page-header me-5">{{$t('TITLE_USERS_AND_SETTINGS')}}</div>
            <nuxt-link to="/settings/" class="h1 page-header"><small class="text-blue">{{$t('SIDEBAR_MENU_GLOBAL_SETTINGS')}}</small>
            </nuxt-link>
        </div>
        <div class="mb-50px d-flex align-items-start flex-wrap" v-if="user && Object.keys(user).length > 0">
            <div class="panel--with-aside">
                <panel>
                    <template slot="header">
                        <div class="d-flex flex-wrap">
                            <div>{{user.name}} <small class="text-muted">({{user.account}})</small></div>
                            <nuxt-link to="/settings/users/" class="text-decoration-none ms-5 d-inline-flex align-items-center"><i
                                    class="fa fa-angle-left me-2 fs-18px"></i> {{$t('SETTINGS_USERS_TO_LIST')}}
                            </nuxt-link>
                        </div>
                    </template>
                    <div class=" table-responsive">
                        <table class="table table-adaptive table-hover align-middle" v-if="items && Object.keys(items).length">
                            <thead>
                            <tr>
                                <th>{{$t('SETTINGS_USERS_FIELD_NAME')}}</th>
                                <th class="min-w-150px">{{$t('SETTINGS_USERS_FIELD_VALUE')}}</th>
                                <th class="w-300px text-end"> {{$t('GLOBAL_SETTINGS_SYNCHRONIZE')}}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="(setting, index) in items" :key="setting.id + '_setting'">
                                <td>
                                    <div :class="$device.isMobile ? 'input-group' : ''">
                                        <b-form-input v-if="setting.edit || $device.isMobile"
                                                      :readonly="!setting.edit"
                                                      v-on:keyup.enter="changeItemName(setting)"
                                                      v-on:keyup.esc="returnItemName(setting)"
                                                      :placeholder="$t('GLOBAL_SETTINGS_ADD_PARAM_FIELD_NAME')"
                                                      v-model="setting.name"></b-form-input>
                                        <template v-else>{{setting.name}}</template>
                                        <div v-if="$device.isMobile && !setting.is_global" class="input-group-text text-primary fs-14px"
                                             @click="changeItemName(setting)">
                                            <i :class="setting.edit ? 'fa fa-check' : 'fa fa-pencil'"></i></div>
                                    </div>
                                </td>
                                <td v-if="setting.type !== 'bool' && typeof setting.value !== 'boolean' && $device.isMobile || !$device.isMobile">
                                    <template v-if="setting.type === 'bool' || typeof setting.value === 'boolean'">
                                        <div class="form-check form-switch" v-if="!$device.isMobile">
                                            <input class="form-check-input" type="checkbox"
                                                   :id="setting.id + '_setting-input'"
                                                   v-model="setting.value"
                                                   :name="setting.id + '_setting-input'"
                                                   :value="true"
                                                   :unchecked-value="false"
                                                   @change="checkChange(setting)">
                                        </div>
                                    </template>
                                    <template v-else>
                                        <b-form-input v-model="setting.value"
                                                      @input="checkChange(setting)"
                                                      @change="checkChange(setting)"></b-form-input>
                                    </template>
                                </td>
                                <td>
                                    <div class="d-flex justify-content-end no-wrap align-items-center">
                                        <template v-if="setting.type === 'bool' || typeof setting.value === 'boolean'">
                                            <div class="form-check form-switch me-2" v-if="$device.isMobile">
                                                <input class="form-check-input" type="checkbox"
                                                       :id="setting.id + '_setting-input'"
                                                       v-model="setting.value"
                                                       :name="setting.id + '_setting-input'"
                                                       :value="true"
                                                       :unchecked-value="false"
                                                       @change="checkChange(setting)">
                                            </div>
                                        </template>
                                        <button :class="'btn btn-teal w-100' +  ($device.isMobile ? setting.is_global ? ' h-35px' : ' h-35px me-2' : ' me-3')"
                                                :disabled="!setting.changed"
                                                @click="checkConfirmation(setting)">
                                            {{$t('GLOBAL_SETTINGS_APPLY')}}
                                        </button>
                                        <button v-if="!setting.is_global" :class="'btn btn-default flex-none text-danger' + ($device.isMobile ? ' h-35px fs-14px px-3 lh-1' : ' btn-lg btn-icon') + ($device.isMobile ? '' : ' me-3')"
                                                @click="deleteItem(setting)">
                                            <i class="fa fa-trash"></i>
                                        </button>
                                        <button v-if="!$device.isMobile && !setting.is_global" class="btn btn-default flex-none btn-icon btn-lg text-primary"
                                                @click="changeItemName(setting)">
                                            <i :class="setting.edit ? 'fa fa-check' : 'fa fa-pencil'"></i>
                                        </button>
                                        <div v-if="!$device.isMobile && setting.is_global" style="width: 24px; flex:none;">
                                            <input class="form-check-input" type="checkbox"
                                                   :id="setting.id + '_setting-global'"
                                                   v-model="setting.global"
                                                   :name="setting.id + '_setting-global'"
                                                   :value="true"
                                                   :unchecked-value="false"
                                                   @change="sendGlobal(setting)">
                                        </div>
                                        <span v-else-if="!$device.isMobile && !setting.is_global" style="width: 40px; flex:none;"></span>
                                    </div>
                                    <div v-if="$device.isMobile && setting.is_global" class="d-flex align-items-center no-wrap mt-2">
                                        <span class="fs-13px lh-11 text-dark">{{$t('GLOBAL_SETTINGS_SYNCHRONIZE')}}</span>
                                        <input v-if="setting.is_global" class="form-check-input ms-3 fs-15px flex-none" type="checkbox"
                                               :id="setting.id + '_setting-global'"
                                               v-model="setting.global"
                                               :name="setting.id + '_setting-global'"
                                               :value="true"
                                               :unchecked-value="false"
                                               @change="sendGlobal(setting)">
                                    </div>
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                    <div class="mt-3 d-flex justify-content-end flex-wrap">
                        <button class="btn btn-success" :disabled="!hasChange" @click="checkConfirmation()">
                            {{$t('GLOBAL_SETTINGS_APPLY_ALL')}}
                        </button>
                    </div>
                </panel>
            </div>
            <div class="panel-aside">
                <panel :no-button="true" :title="'Добавить параметр'">
                    <ValidationObserver tag="form" @submit.prevent="addItem()" ref="observer"
                                        v-slot="{ invalid }"
                                        method="GET">
                        <ValidationProvider ref="name" tag="div" class="form-floating mb-10px"
                                            :name="$t('GLOBAL_SETTINGS_ADD_PARAM_FIELD_NAME')" rules="required" v-slot="{ errors }">
                            <b-form-input
                                    class="form-control fs-13px h-45px"
                                    :class="errors.length ? 'has-error' : ''"
                                    :placeholder="$t('GLOBAL_SETTINGS_ADD_PARAM_FIELD_NAME')"
                                    v-model="form.name"
                                    id="name"
                                    @input="checkValidate('name')"
                                    @change="checkValidate('name')"></b-form-input>
                            <label for="name" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('GLOBAL_SETTINGS_ADD_PARAM_FIELD_NAME')}}</label>
                        </ValidationProvider>
                        <ValidationProvider ref="type" tag="div" class="form-floating mb-10px"
                                            :name="$t('GLOBAL_SETTINGS_ADD_PARAM_FIELD_TYPE')" rules="required" v-slot="{ errors }">
                            <v-select
                                    class="h-45px fs-13px"
                                    :class="errors.length ? 'has-error' : ''"
                                    :placeholder="$t('GLOBAL_SETTINGS_ADD_PARAM_FIELD_TYPE')"
                                    :searchable="false"
                                    :filterable="false"
                                    id="type"
                                    :options="[{
                                        label: $t('GLOBAL_SETTINGS_ADD_PARAM_FIELD_TYPE_STRING'),
                                        value: 'string'
                                    },{
                                        label: $t('GLOBAL_SETTINGS_ADD_PARAM_FIELD_TYPE_BOOLEAN\n'),
                                        value: 'bool'
                                    }]"
                                    v-model="form.type"
                                    @change="checkValidate('type')"></v-select>
                        </ValidationProvider>
                        <button type="submit" class="btn btn-success d-block w-100" :disabled="invalid">
                            {{$t('GLOBAL_SETTINGS_ADD_PARAM_ADD')}}
                        </button>
                    </ValidationObserver>
                </panel>
            </div>
        </div>
    </div>
</template>

<script>
    import {mapGetters} from 'vuex';
    import 'vue-select/dist/vue-select.css';
    import error from '~/mixins/error.js';

    export default {
        mixins: [error],
        data() {
            return {
                items: {},
                err: {
                    name: false,
                    type: false
                },
                form: {
                    name: '',
                    type: ''
                },
                user: {}
            }
        },
        validate({params}) {
            const slug = params.slug
            return {slug}
        },
        computed: {
            hasChange() {
                let change = false;
                if (this.items) {
                    for (let key in this.items) {
                        if (this.items.hasOwnProperty(key) && this.items[key].changed) change = true;
                    }
                }
                return change;
            }
        },
        fetch() {
        },
        mounted() {
            if (this.$auth && this.$auth.loggedIn && this.$route.params.slug) {
                let data = this.$route.params.slug.split('_');
                if (Array.isArray(data) && data[0] && data[1]) {
                    let params = {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "settings.user.list",
                        "params": {
                            "token": this.$auth.strategy.token.get(),
                            "id": data[0],
                            "account": data[1]
                        }
                    };
                    return this.$store.dispatch('settings/fetchUser', params).then((res) => {
                        if (res && res.error && res.error.code === 31001) {
                            this.checkErr(res.error);
                        } else {
                            this.setUser();
                            this.setItems();
                        }
                    })
                }
            }
        },
        methods: {
            setUser() {
                this.user = this.$route.params.slug ? this.$store.getters['settings/user'](this.$route.params.slug) : null;
            },
            setItems() {
                this.items = this.user && this.user.items ? JSON.parse(JSON.stringify(this.user.items)) : this.$store.getters['settings/users'] && this.$store.getters['settings/users'][this.$route.params.slug] ? JSON.parse(JSON.stringify(this.$store.getters['settings/users'][this.$route.params.slug].items)) : [];
            },
            checkValidate(name) {
                const provider = this.$refs[name];
                if (provider && provider.validate) {
                    provider.validate().then(field => {
                        if (this.err[name]) {
                            this.err[name] = field.valid;
                        }
                    })
                }
            },
            async deleteItem(item) {
                this.$swal({
                    text: this.$t('GLOBAL_SETTINGS_MESSAGE_DELETE'),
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
                        let params = {
                            "token": this.$auth.strategy.token.get(),
                            "user_id": this.user.id,
                            "account": this.user.account,
                            "items": [{
                                "id": item.id
                            }]
                        };
                        this.$store.dispatch('settings/fetchDeleteItem', params)
                            .then(res => {
                                this.setUser();
                                if (res.result) {
                                    let tmp = {};
                                    for (let key in this.items) {
                                        if (this.items.hasOwnProperty(key) && item.id !== key) {
                                            tmp[this.items[key].id] = this.items[key];
                                        }
                                    }
                                    this.items = tmp;
                                } else if (res.error) {
                                    this.checkErr(res.error);
                                }
                            })
                            .catch(err => {
                                this.checkErr(err);
                            });
                    }
                })
            },
            async addItem() {
                const isValid = await this.$refs.observer.validate();
                if (isValid) {
                    let data = JSON.parse(JSON.stringify(this.form));
                    data.type = this.form.type.value;
                    let item = {
                        ...data,
                        "is_global": false,
                        "global": false,
                        "value": data.type === 'bool' ? true : "",
                        "changed": false,
                        "user_id": this.user.id,
                        "account": this.user.account
                    }
                    this.$store.dispatch('settings/fetchAddLocalItem', {
                        ...item,
                        "token": this.$auth.strategy.token.get(),
                    })
                        .then(res => {
                            this.setUser();
                            if (res.result) {
                                this.setItems();
                                for (let key in this.form) {
                                    if (this.form.hasOwnProperty(key)) this.form[key] = '';
                                }
                                this.$refs.observer.reset();
                            } else if (res.error) {
                                this.checkErr(res.error);
                            }
                        })
                        .catch(err => {
                            this.checkErr(err);
                        });
                }
            },
            returnItemName(item) {
                if (this.user.items && this.user.items[item.id]) {
                    item.name = this.user.items[item.id].name;
                    item.edit = false;
                }
            },
            changeItemName(item) {
                if (item.edit) {
                    if (this.user.items && this.user.items[item.id] && item.name !== this.user.items[item.id].name) {
                        this.updateItemName(item);
                    } else {
                        item.edit = false;
                    }
                } else {
                    item.edit = !item.edit;
                }
            },
            async updateItemName(item) {
                if (item.name.trim() === '') {
                    item.edit = true;
                    return false;
                }
                let data = {
                    "token": this.$auth.strategy.token.get(),
                    "user_id": this.user.id,
                    "account": this.user.account,
                    "items": [{
                        "id": item.id,
                        "name": item.name
                    }]
                }
                this.$store.dispatch('settings/fetchUpdateItem', data)
                    .then(res => {
                        this.setUser();
                        if (res.result) {
                            item.edit = false;
                        } else if (res.error) {
                            this.checkErr(res.error);
                        }
                    })
                    .catch(err => {
                        this.checkErr(err);
                    });
            },
            checkConfirmation(items) {
                if (!items) items = Object.keys(this.items).map((key) => this.items[key]);
                this.$swal({
                    text: items.length ? this.$t('SETTINGS_CHANGE_QUESTION_LIST') : this.$t('SETTINGS_CHANGE_QUESTION'),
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
                        if (items.length) {
                            this.saveItems();
                        } else {
                            this.saveItems(items);
                        }
                    } else {
                        if (items.length) {
                            for (let i = 0, l = items.length; i < l; i++) {
                                this.items[items[i].id].changed = false;
                                this.items[items[i].id].has_warning = false;
                                if (this.user.items && this.user.items[items[i].id]) {
                                    items[i].value = this.user.items[items[i].id].value;
                                }
                            }
                        } else {
                            this.items[items.id].changed = false;
                            this.items[items.id].has_warning = false;
                            if (this.user.items && this.user.items[items.id]) {
                                items.value = this.user.items[items.id].value;
                            }
                        }
                    }
                })
            },
            async saveItems(item) {
                if (item && item.changed) {
                    item.global = false;
                }
                let data = {
                    "token": this.$auth.strategy.token.get(),
                    "user_id": this.user.id,
                    "account": this.user.account,
                    "items": item ? [item] : this.items
                }
                this.$store.dispatch('settings/fetchSaveItem', data)
                    .then(res => {
                        this.setUser();
                        if (res.result) {
                            if (item) {
                                item.changed = false;
                                item = {
                                    ...item,
                                    ...this.user.items[item.id]
                                }
                            } else {
                                for (let key in this.items) {
                                    if (this.items.hasOwnProperty(key)) {
                                        this.items[key].changed = false;
                                    }
                                }
                                this.setItems();
                            }
                        } else if (res.error) {
                            this.checkErr(res.error);
                        }
                    })
                    .catch(err => {
                        this.checkErr(err);
                    });
            },
            async sendGlobal(item) {
                this.$swal({
                    text: this.$t('SYNC_ATTENTION'),
                    type: 'info',
                    icon: 'question',
                    showCancelButton: true,
                    buttonsStyling: false,
                    confirmButtonText: this.$t('YES'),
                    cancelButtonText: this.$t('CANCEL'),
                    confirmButtonClass: 'btn btn-danger',
                    cancelButtonClass: 'btn btn-default',
                }).then((result) => {
                    if (result.isConfirmed) {
                        item.value = this.user.items[item.id].value;
                        item.changed = false;
                        this.saveItems(item);
                    } else {
                        item.global = true;
                        item.changed = false;
                    }
                })
            },
            checkChange(item) {
                if (item.is_global && item.global === true) {
                    this.$swal({
                        text: this.$t('SYNC_ATTENTION'),
                        type: 'info',
                        icon: 'question',
                        showCancelButton: true,
                        buttonsStyling: false,
                        confirmButtonText: this.$t('YES'),
                        cancelButtonText: this.$t('CANCEL'),
                        confirmButtonClass: 'btn btn-danger',
                        cancelButtonClass: 'btn btn-default',
                    }).then((result) => {
                        if (result.isConfirmed) {
                            item.global = false;
                            this.items[item.id].changed = this.user.items[item.id].value !== item.value;
                        } else {
                            item.value = this.user.items[item.id].value;
                            item.global = true;
                            item.changed = false;
                        }
                    })
                } else {
                    this.items[item.id].changed = this.user.items[item.id].value !== item.value;
                }
            }
        },
    }
</script>
