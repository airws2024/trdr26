<template>
    <div>
        <!-- BEGIN breadcrumb -->
        <ol class="breadcrumb float-xl-end">
            <li class="breadcrumb-item">
                <nuxt-link to="/">{{$t('TITLE_MAIN')}}</nuxt-link>
            </li>
            <li class="breadcrumb-item">
                <nuxt-link to="/events/">{{$t('EVENTS')}}</nuxt-link>
            </li>
            <li class="breadcrumb-item active">{{item ? item.name : '&nbsp;'}}</li>
        </ol>
        <!-- END breadcrumb -->
        <div class="h1 page-header">{{item ? item.name : '&nbsp;'}}</div>
        <client-only>
            <div class="mb-50px">
                <b-overlay :show="loaded" variant="gray" rounded="sm">
                    <b-card style="min-height: 100px">
                        <div class="row fs-5" v-if="item">
                            <div v-if="item.gallery" :class="'col-12 col-sm-5 col-lg-4'">
                                <v-gallery :images="item.gallery"
                                           :index="index"
                                           @close="index = null"/>
                                <carousel :perPage="1"
                                          :navigationEnabled="true"
                                          :paginationEnabled="false"
                                          :navigationPrevLabel="'<i class=&quot;icon-arrow-left&quot;></i>'"
                                          :navigationNextLabel="'<i class=&quot;icon-arrow-right&quot;></i>'">
                                    <slide v-for="(slide, imageIndex) in item.gallery"
                                           :key="imageIndex + '_slide'">
                                        <div class="cursor-pointer card-img-wrap no-scale position-relative" @click="!$device.isMobile ? index = imageIndex : false">
                                            <b-img-lazy class="card-img" :src="slide" alt=""/>
                                            <a href="javascript:void(0)" v-if="$device.isMobile"
                                               class="position-absolute top-0 end-0 mt-3 me-3 fs-1 text-white text-decoration-none"
                                               @click="index = imageIndex">
                                                <i class="icon-size-fullscreen"></i>
                                            </a>
                                        </div>
                                    </slide>
                                </carousel>
                                <div class="text-muted mt-2">{{item.date_from}}{{item.date_from && item.date_to ? ' - ' : ''}}{{item.date_to}}</div>
                            </div>
                            <div :class="'col-12' + (item.gallery ? ' mt-3 mt-sm-0 col-sm-7 col-lg-8' : '')">
                                <div v-if="!item.gallery" class="text-muted mb-3">{{item.date_from}}{{item.date_from && item.date_to ? ' - ' : ''}}{{item.date_to}}</div>
                                <div class="text-black fw-normal" v-if="item.detail_text" v-html="unescapeHTML(item.detail_text)"></div>
                                <div class="fs-bolder fs-4 text-gray-500" v-if="item.is_archive">{{$t('EVENT_COMPLETED')}}</div>
                            </div>
                        </div>
                    </b-card>
                    <nuxt-link to="/events/" class="btn btn-white mt-4">
                        <span class="d-flex align-items-center text-left">
                            <i class="icon-arrow-left me-2"></i>
                             <span class="d-block">{{$t("TO_LIST")}}</span>
                        </span>
                    </nuxt-link>
                </b-overlay>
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
                index: null
            }
        },
        computed: {
            ...mapGetters({
                items: 'events/items',
            }),
            item() {
                let item = this.items && this.items.length ? this.items.find(item => {
                    return item.id === Number(this.$route.params.id)
                }) : null;
                if (item) item = {
                    ...item,
                    date_from: item.date_from ? this.$moment(item.date_from, 'YYYY-DD-MM HH:mm:ss').format('DD.MM.YYYY') : '',
                    date_to: item.date_to ? this.$moment(item.date_to, 'YYYY-DD-MM HH:mm:ss').format('DD.MM.YYYY') : ''
                };
                return item;
            },
        },
        validate({params}) {
            const id = params.id
            return {id}
        },
        fetch() {
        },
        mounted() {
            if (this.$auth && this.$auth.loggedIn) {
                let params = {
                    "id": this.$route.params.id,
                    "token": this.$auth.strategy.token.get()
                };
                this.loaded = true;
                this.$store.dispatch('events/fetchEventsDetail', params).then(res => {
                    this.loaded = false;
                    this.checkErr(res.error);
                });
            }
        },
        methods: {}
    }
</script>
