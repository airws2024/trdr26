export default function ({req, $auth, $axios, store, route, redirect, i18n}) {
    if (req) {
        const ip = req.connection.remoteAddress || req.socket.remoteAddress
        store.dispatch('options/setOption', {option: 'ip', value: ip});

        req.headers['User-IP'] = ip;

        $axios.onRequest(config => {
            config.headers.common['User-IP'] = ip;
        });
    }
/*
    if (process.server) {
        $axios.get('https://ip-api.com/json/').then((response) => {
            let data = response.data;
            let locales = i18n.locales.map(item => item.code);
            i18n.locale = 'en'
            console.log(store.getters['options/option']('curLang'))
            /!*if (data.country_code === 'RU') {
                if (locales.indexOf('ru') >= 0) store.dispatch('options/setOption', {option: 'curLang', value: 'ru'});
            } else {
                if (locales.indexOf('en') >= 0) store.dispatch('options/setOption', {option: 'curLang', value: 'en'});
            }*!/
        }).catch((error) => {
            console.log(error);
        });
    }

    if (process.client) {
        if (store.getters['options/option']('curLang') !== '') {
            console.log(store.getters['options/option']('curLang'))
            i18n.setLocale(store.getters['options/option']('curLang'));
            store.dispatch('options/setOption', {option: 'curLang', value: ''});
        }
    }*/

    if (!$auth.$state.loggedIn) {
        if (route.path.indexOf('auth') < 0 &&
            route.path.indexOf('register') < 0 &&
            route.path.indexOf('oferta') < 0 &&
            route.path.indexOf('obrabotka-pd') < 0 &&
            route.path.indexOf('password_forgot') < 0 &&
            route.path.indexOf('password_recover') < 0) {
            return redirect('/auth/')
        }
    } else {
        if (route.path.indexOf('register') >= 0 ||
            route.path.indexOf('auth') >= 0 ||
            route.path.indexOf('password_forgot') >= 0 ||
            route.path.indexOf('password_recover') >= 0) {
            return redirect('/')
        }
    }
}
