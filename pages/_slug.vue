<template>
    <div class="container py-4">
        <h1 v-if="curPage && curPage.title" class="mb-20px" v-html="curPage.title"></h1>
        <div v-if="curPage" class="fs-14px" v-html="curPage.content"></div>
        <button @click="to()" class="mt-40px btn btn-primary px-3" v-if="viewBack">Назад</button>
    </div>
</template>

<script>
    import {mapGetters} from 'vuex';
    import error from '~/mixins/error.js';

    export default {
        mixins: [error],
        layout(context) {
            return context.$auth.$state.loggedIn ? 'default' : 'page'
        },
        validate({params}) {
            const slug = params.slug
            return {slug}
        },
        fetch() {
        },
        mounted() {
            let paramsFetch = {
                "id": 1,
                "jsonrpc": "2.0",
                "method": "static.page.get",
                "code": this.$route.params.slug,
                "params": {
                    "url": '/' + this.$route.params.slug + '/',
                    "lang": this.$i18n.locale
                }
            };
            return Promise.all([
                this.$store.dispatch('pages/fetchPage', paramsFetch),
            ]).then((res) => {
            })
        },
        computed: {
            ...mapGetters({
                pages: 'pages/pages',
            }),
            curPage() {
                return this.$route.params.slug ? this.$store.getters['pages/page'](this.$route.params.slug) : null
            },
            viewBack() {
                return this.$nuxt.$data.layoutName === 'page'
            }
        },
        methods: {
            to() {
                this.$router.go(-1)
            },
        }
    }
</script>
