<template>
    <div>
        <!-- BEGIN breadcrumb -->
        <ol class="breadcrumb float-xl-end">
            <li class="breadcrumb-item">
                <nuxt-link to="/">{{$t('TITLE_MAIN')}}</nuxt-link>
            </li>
            <li class="breadcrumb-item active">{{$t('SIDEBAR_MENU_GLOBAL_SETTINGS')}}</li>
        </ol>
        <!-- END breadcrumb -->
        <div class="d-flex flex-wrap align-items-center">
            <div class="h1 page-header me-5">{{$t('SIDEBAR_MENU_GLOBAL_SETTINGS')}}</div>
            <nuxt-link to="/settings/users/" class="h1 page-header"><small class="text-blue">{{$t('TITLE_USERS_AND_SETTINGS')}}</small>
            </nuxt-link>
        </div>
        <div class="mb-50px d-flex align-items-start flex-wrap">
            <div class="panel--with-aside">
                <panel v-if="items">
                    <div class="table-responsive">
                        <table class="table table-adaptive table-hover align-middle">
                            <thead>
                            <tr>
                                <th>{{$t('SETTINGS_USERS_FIELD_NAME')}}</th>
                                <th class="min-w-150px">{{$t('SETTINGS_USERS_FIELD_VALUE')}}</th>
                                <th class="w-250px"></th>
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
                                        <div v-if="$device.isMobile" class="input-group-text text-primary fs-14px" @click="changeItemName(setting)">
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
                                                      @input="checkChange(setting, true)"
                                                      @change="checkChange(setting)"></b-form-input>
                                    </template>
                                </td>
                                <td>
                                    <div class="d-flex no-wrap position-relative align-items-center">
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
                                        <nuxt-link v-show="setting.has_warning"
                                                   :to="'/settings/users/?param_id=' + setting.id + '&value=' + setting.value"
                                                   :class="'col-auto setting-warning' + ($device.isMobile ? ' ms-0 me-3' : ' me-2') ">
                                            <i class="fas fa-exclamation-triangle fs-20px text-danger"></i>
                                        </nuxt-link>
                                        <button :class="'btn btn-teal w-100' +  ($device.isMobile ? ' h-35px me-2' : ' me-3')" :disabled="!setting.changed"
                                                @click="checkConfirmation(setting)">
                                            {{$t('GLOBAL_SETTINGS_APPLY')}}
                                        </button>
                                        <button :class="'btn btn-default flex-none text-danger' + ($device.isMobile ? ' h-35px fs-14px px-3 lh-1' : ' btn-lg btn-icon') + ($device.isMobile ? '' : ' me-3')"
                                                @click="deleteItem(setting)">
                                            <i class="fa fa-trash"></i>
                                        </button>
                                        <button  v-if="!$device.isMobile" class="btn btn-default flex-none btn-icon btn-lg text-primary"
                                                @click="changeItemName(setting)">
                                            <i :class="setting.edit ? 'fa fa-check' : 'fa fa-pencil'"></i>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                    <div class="mt-3 d-flex justify-content-end flex-wrap">
                        <button class="btn  btn-success w-sm-240px w-100" :disabled="!hasChange" @click="checkConfirmation()">
                            {{$t('GLOBAL_SETTINGS_APPLY_ALL')}}
                        </button>
                        <div class="w-100 text-end mt-10px text-gray-600" v-html="$t('GLOBAL_SETTINGS_APPLY_ALL_WARNING')"></div>
                    </div>
                </panel>
            </div>
            <div class="panel-aside">
                <panel :no-button="true" :title="$t('GLOBAL_SETTINGS_ADD_PARAM')">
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
                }
            }
        },
        computed: {
            ...mapGetters({
                settings: 'settings/global'
            }),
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
        destroyed() {
        },
        mounted() {
            if (this.$auth && this.$auth.loggedIn) {
                let params = {
                    "id": 1,
                    "jsonrpc": "2.0",
                    "method": "settings.list",
                    "params": {
                        "token": this.$auth.strategy.token.get()
                    }
                };
                return this.$store.dispatch('settings/fetchGlobalItems', params).then((res) => {
                    if (res && res.error && res.error.code === 31001) {
                        this.checkErr(res.error);
                    } else {
                        this.setItems();
                    }
                })
            }
        },
        methods: {
            setItems() {
                this.items = JSON.parse(JSON.stringify(this.settings));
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
                    cancelButtonClass: 'btn btn-default',
                }).then((result) => {
                    if (result.isConfirmed) {
                        let params = {
                            "token": this.$auth.strategy.token.get(),
                            "items": [{
                                "id": item.id
                            }]
                        };
                        this.$store.dispatch('settings/fetchDeleteItem', params)
                            .then(res => {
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
                    this.$store.dispatch('settings/fetchAddItem', {
                        ...data,
                        "value": data.type === 'bool' ? true : "",
                        "changed": false,
                        "edit": false,
                        "token": this.$auth.strategy.token.get()
                    })
                        .then(res => {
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
                            this.saveAll();
                        } else {
                            this.checkItem(items);
                        }
                    } else {
                        if (items.length) {
                            for (let i = 0, l = items.length; i < l; i++) {
                                this.items[items[i].id].changed = false;
                                this.items[items[i].id].has_warning = false;
                                if (this.settings && this.settings[items[i].id]) {
                                    items[i].value = this.settings[items[i].id].value;
                                }
                            }
                        } else {
                            this.items[items.id].changed = false;
                            this.items[items.id].has_warning = false;
                            if (this.settings && this.settings[items.id]) {
                                items.value = this.settings[items.id].value;
                            }
                        }
                    }
                })
            },

            saveAll() {
                let items = Object.keys(this.items).filter((key) => {
                    return this.items[key].has_warning === true
                }).map((key) => this.items[key]);
                if (items.length) {
                    this.checkItems(items);
                } else {
                    this.saveItems();
                }
            },

            checkItems(items) {
                let text = [];
                for (let i = 0, l = items.length; i < l; i++) {
                    text.push('<b>' + items[i].name + '</b>');
                }
                text.join(', ');
                this.$swal({
                    title: '',
                    html: text + '<br/>' + this.$t('GLOBAL_SETTINGS_MESSAGES_QUESTION_SETUP'),
                    type: 'info',
                    icon: 'info',
                    showCancelButton: false,
                    showDenyButton: true,
                    buttonsStyling: false,
                    confirmButtonText: this.$t('GLOBAL_SETTINGS_MESSAGES_QUESTION_SETUP_SET_GLOBAL'),
                    denyButtonText: this.$t('GLOBAL_SETTINGS_MESSAGES_QUESTION_SETUP_ABORT_SYNC'),
                    confirmButtonClass: 'btn btn-primary',
                    denyButtonClass: 'btn btn-success',
                }).then((result) => {
                    for (let i = 0, l = items.length; i < l; i++) {
                        if (result.isDenied) {
                            items[i].type = 'cancel_sync';
                        } else if (result.isConfirmed) {
                            items[i].type = 'set_global';
                        }
                        if (result.isDismissed) {
                            items[i].changed = false;
                            items[i].has_warning = false;
                            items[i].type = '';
                            items[i].value = this.settings[items[i].id].value;
                        }
                    }
                    if (!result.isDismissed) {
                        this.saveItems();
                    }
                })
            },
            checkItem(item) {
                if (item.has_warning) {
                    this.$swal({
                        title: item.name,
                        text: this.$t('GLOBAL_SETTINGS_MESSAGES_QUESTION_SETUP'),
                        type: 'info',
                        icon: 'info',
                        showCancelButton: false,
                        showDenyButton: true,
                        buttonsStyling: false,
                        confirmButtonText: this.$t('GLOBAL_SETTINGS_MESSAGES_QUESTION_SETUP_SET_GLOBAL'),
                        denyButtonText: this.$t('GLOBAL_SETTINGS_MESSAGES_QUESTION_SETUP_ABORT_SYNC'),
                        confirmButtonClass: 'btn btn-primary',
                        denyButtonClass: 'btn btn-success',
                    }).then((result) => {
                        if (result.isDenied) {
                            item.type = 'cancel_sync';
                        } else if (result.isConfirmed) {
                            item.type = 'set_global';
                        }
                        if (!result.isDismissed) {
                            this.saveItems(item);
                        }
                        if (result.isDismissed) {
                            item.changed = false;
                            item.has_warning = false;
                            item.type = '';
                            item.value = this.settings[item.id].value;
                        }
                    })
                } else {
                    this.saveItems(item);
                }
            },
            returnItemName(item) {
                if (this.settings && this.settings[item.id]) {
                    item.name = this.settings[item.id].name;
                    item.edit = false;
                }
            },
            changeItemName(item) {
                if (item.edit) {
                    if (this.settings && this.settings[item.id] && item.name !== this.settings[item.id].name) {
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
                    "items": [{
                        "id": item.id,
                        "name": item.name
                    }]
                }
                this.$store.dispatch('settings/fetchUpdateItem', data)
                    .then(res => {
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
            async saveItems(item) {
                let data = {
                    "token": this.$auth.strategy.token.get(),
                    "items": item ? [item] : this.items
                }
                this.$store.dispatch('settings/fetchSaveItem', data)
                    .then(res => {
                        if (res.result) {
                            if (item) {
                                item.changed = false;
                                item.has_warning = false;
                                item.type = '';
                                item = {
                                    ...item,
                                    ...this.settings[item.id]
                                }
                            } else {
                                for (let key in this.items) {
                                    if (this.items.hasOwnProperty(key)) {
                                        this.items[key].changed = false;
                                        this.items[key].has_warning = false;
                                        this.items[key].type = '';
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
            sendCheckUsers(item) {
                this.fetchCheckUsers({
                    "token": this.$auth.strategy.token.get(),
                    "param_id": item.id,
                    "value": item.value
                }).then((res) => {
                    this.items[item.id].has_warning = res.result && res.result.items && Array.isArray(res.result.items) && res.result.items.length > 0;
                    this.items[item.id].changed = this.settings && this.settings[item.id] ? (this.settings[item.id].value !== item.value) : false;
                })
            },
            async fetchCheckUsers(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "settings.users.list",
                        "params": params
                    });
                } catch (err) {
                    return err
                    //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
                }
            },
            checkChange(item, timer) {
                if (item.timer) clearTimeout(item.timer);
                if (this.settings && this.settings[item.id]) {
                    if (this.settings[item.id].value !== item.value) {
                        if (timer) {
                            item.timer = setTimeout(() => {
                                this.sendCheckUsers(item);
                            }, 2000);
                        } else {
                            this.sendCheckUsers(item);
                        }
                    } else {
                        this.items[item.id].changed = false;
                        this.items[item.id].has_warning = false;
                    }
                } else {
                    this.items[item.id].changed = false;
                    this.items[item.id].has_warning = false;
                }
            }
        },
    }
</script>
