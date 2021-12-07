export default ({ $axios, store }) => {
    $axios.setHeader('User-IP', store.getters['options/option']('ip'));
    $axios.onRequest(config => {
        config.headers.common['User-IP'] = store.getters['options/option']('ip');
    });
}
