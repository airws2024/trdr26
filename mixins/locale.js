export default {
    methods: {
        setLocaleByIP() {
            if (!this.$cookies.get('trader-set-locale')) {
                this.$axios.get('https://api.ipgeolocation.io/ipgeo?apiKey=6e8ec4c9e7dd45c3a122be7f94222702&ip=' + this.$store.getters['options/option']('ip')).then((response) => {
                    let data = response.data;
                    let locales = this.$i18n.locales.map(item => item.code);
                    if (data.country_code2 === 'RU') {
                        if (locales.indexOf('ru') >= 0) this.$i18n.setLocale('ru', false);
                    } else {
                        if (locales.indexOf('en') >= 0) this.$i18n.setLocale('en', false);
                    }
                    this.$cookies.set('trader-set-locale', true, {maxAge: 3600 * 24 * 30});
                }).catch((error) => {
                    console.log(error);
                });
            }
        }
    }
}
