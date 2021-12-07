export const state = () => ({
    items: [],
    count_pages: 1,
    count_elements: 0,
    error: false,
    payments: []
})

export const getters = {
    items: state => state.items,
    count_pages: state => state.count_pages,
    count_elements: state => state.count_elements,
    error: state => state.error,
    payments: state => state.payments
};

export const actions = {
    async fetchTransactions({commit}, params) {
        try {
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await res.result ? commit('SET_ITEMS', res.result) : commit('SET_ERROR', res.error);
            console.log('fetchTransactions',res)
            return res
        } catch (err) {
            console.log(err)
            throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async fetchPayments({commit}, params) {
        try {
            params = {
                "id": 1,
                "jsonrpc": "2.0",
                "method": "finance.pay.list",
                "params": params
            }
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await commit('SET_PAYLIST', res.result);
            console.log('fetchPayments',res)
            return res
        } catch (err) {
            console.log(err)
            throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
};

export const mutations = {
    SET_ITEMS: (state, res) => {
        state.count_elements = res.count_elements;
        state.count_pages = res.count_pages;
        state.items = res.items.map(item => item);
    },
    SET_ERROR: (state, res) => {
        state.error = res;
    },
    SET_PAYLIST: (state, res) => {
        state.payments = res;
    }
};
