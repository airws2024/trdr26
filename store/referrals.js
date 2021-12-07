const sleep = m => new Promise(r => setTimeout(r, m));
const last = [
    {
        fio: 'Никонов Вячеслав Юрьевич',
        email: 'nikon@mail.ru',
        login: 'nikon123',
        date: '2021-21-03 00:00:00'
    },
    {
        fio: 'Жилин Вячеслав Юрьевич',
        email: 'hila@mail.ru',
        login: 'zhilin',
        date: '2021-21-03 00:00:00'
    },
    {
        fio: 'Никонов Вячеслав Юрьевич',
        email: 'nikon@mail.ru',
        login: 'nikon123',
        date: '2021-21-03 00:00:00'
    },
    {
        fio: 'Жилин Вячеслав Юрьевич',
        email: 'hila@mail.ru',
        login: 'zhilin',
        date: '2021-21-03 00:00:00'
    },
    {
        fio: 'Жилин Вячеслав Юрьевич',
        email: 'hila@mail.ru',
        login: 'zhilin',
        date: '2021-21-03 00:00:00'
    },
]

export const state = () => ({
    last: [],
    statistic: [{},{}],
    referrals: [],
    items: {},
    count_pages: 1,
    count_elements: 0,
    error: false
})

export const getters = {
    last: state => state.last,
    statistic: state => state.statistic,
    referrals: state => state.referrals,
    items: state => state.items,
    count_pages: state => state.count_pages,
    count_elements: state => state.count_elements,
    error: state => state.error
};

export const actions = {
    async getLast({commit}, payload) {
        try {
            await sleep(1000)
            await commit('SET_LAST', last)
            return last
        } catch (err) {
            console.log(err)
            return err;
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async fetchLast({commit}, params) {
        try {
            params = {
                "id": 1,
                "jsonrpc": "2.0",
                "method": "robots.last_register",
                "params": params
            }
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await commit('SET_LAST', res.result);
            return res;
        } catch (err) {
            return err;
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async fetchStatistic({commit}, params) {
        try {
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await res.result ? commit('SET_STATISTIC', res.result) : commit('SET_ERROR', res.error);
            console.log('fetchStatistic',res)
            return res
        } catch (err) {
            console.log(err)
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async fetchReferralUsers({commit}, params) {
        try {
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await res.result ? commit('SET_REFERRALS', res.result) : commit('SET_ERROR', res.error);
            console.log('fetchReferralUsers',res)
            return res
        } catch (err) {
            console.log(err)
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async fetchReferrals({commit}, params) {
        try {
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await res.result ? commit('SET_ITEMS', res.result) : commit('SET_ERROR', res.error);
            console.log('fetchReferrals',res)
            return res
        } catch (err) {
            console.log(err)
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
};

export const mutations = {
    SET_ITEMS: (state, res) => {
        state.count_elements = res.count_elements;
        state.count_pages = res.count_pages;
        state.items = res.items.map(item => {
            return {
                ...item,
                phone: item.phone ? item.phone : '-',
                telegram: item.telegram ? item.telegram : '-',
                account: item.account ? item.account : '-',
            }
        });
    },
    SET_STATISTIC: (state, res) => {
        state.statistic = res;
    },
    SET_REFERRALS: (state, res) => {
        state.referrals = res;
    },
    SET_LAST: (state, res) => {
        state.last = res;
    },
    SET_ERROR: (state, res) => {
        state.error = res;
    }
};
