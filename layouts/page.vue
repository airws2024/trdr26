<template>
    <div>
        <nuxt/>
    </div>
</template>

<script>
    import 'bootstrap-vue/dist/bootstrap-vue.css'
    import hash from '~/mixins/hash.js';
    import locale from '~/mixins/locale.js';

    export default {
        mixins: [hash, locale],
        mounted() {
            this.setLocaleByIP();
            let values = Object.keys(this.$nuxt.$fingerprint).map(key => this.$nuxt.$fingerprint[key].value)
            let hash = this.x64hash128(values.join(''), 31);
            this.$axios.setHeader('User-Fingerprint', hash);
            this.$axios.onRequest(config => {
                config.headers.common['User-Fingerprint'] = hash;
            });
        }
    }
</script>
