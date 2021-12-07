<template>
    <div>
        <!-- BEGIN breadcrumb -->
        <ol class="breadcrumb float-xl-end">
            <li class="breadcrumb-item">
                <nuxt-link to="/">{{$t('TITLE_MAIN')}}</nuxt-link>
            </li>
            <li class="breadcrumb-item active">{{$t('FAQ')}}</li>
        </ol>
        <!-- END breadcrumb -->
        <div class="h1 page-header">{{$t('FAQ')}}</div>
        <client-only>
            <div class="mb-50px">
                <b-overlay :show="loaded" variant="gray" rounded="sm">
                    <div class="accordion fs-13px rounded overflow-hidden" id="accordion">
                        <b-card class="border-0 rounded-0 p-0 bg-gray-800 text-white" v-for="(item,index) in items" :key="item.id + '_faq'" no-body>
                            <b-card-header header-tag="header"
                                           class="card-header bg-gray-900 text-white pointer-cursor px-3 py-10px d-flex align-items-center"
                                           v-b-toggle="'collapse-' + item.id">
                                <i :class="'fa fa-circle fa-fw text-'+ (colors[index] ? colors[index] : 'gray') +' me-2 fs-8px'"></i> {{item.name}}
                            </b-card-header>
                            <b-collapse class="bg-gray-800 text-white border-0 rounded-0" :id="'collapse-' + item.id">
                                <div class="accordion-body" v-html="item.text"></div>
                            </b-collapse>
                        </b-card>
                    </div>
                </b-overlay>
                <div class="note note-info mt-3 py-2">
                    <div class="note-icon"><i class="fas fa-question"></i></div>
                    <div class="note-content d-flex justify-content-between align-items-center">
                        <div>
                            <div class="h4"><b>{{$t('FAQ_ASK')}}</b></div>
                            <div class="fs-13px">{{$t('FAQ_ASK_DESCRIPTION')}}</div>
                        </div>
                        <nuxt-link to="/faq/form/" class="btn btn-info w-150px">{{$t('FAQ_ASK_BUTTON')}}</nuxt-link>
                    </div>
                </div>
            </div>
            <notifications group="foo"/>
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
                loaded: false,
                colors: ['blue', 'indigo', 'purple', 'cyan', 'teal', 'green', 'lime', 'orange', 'yellow', 'red', 'pink', 'gray',]
            }
        },
        computed: {
            ...mapGetters({
                items: 'faq/items',
            }),
        },
        fetch() {
        },
        mounted() {
            if (this.$auth && this.$auth.loggedIn) {
                this.loadItems();
                this.colors = this.shuffle(this.colors);
            }
        },
        methods: {
            shuffle(array) {
                let i = array.length,
                    j = 0,
                    temp;
                while (i--) {
                    j = Math.floor(Math.random() * (i + 1));
                    temp = array[i];
                    array[i] = array[j];
                    array[j] = temp;

                }
                return array;
            },
            loadItems() {
                let params = {
                    "token": this.$auth.strategy.token.get()
                };
                this.loaded = true;
                this.$store.dispatch('faq/fetchFAQList', params).then(res => {
                    this.loaded = false;
                    this.checkErr(res.error);
                });
            },
        }
    }
</script>
