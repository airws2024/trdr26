export const state = () => ({
    items: {},
    count_pages: 1,
    count_elements: 0,
    total: 0,
    error: false
})

export const getters = {
    total: state => state.total,
    items: state => state.items,
    count_pages: state => state.count_pages,
    count_elements: state => state.count_elements,
    error: state => state.error
};

export const actions = {
    async fetchAccruals({commit}, params) {
        try {
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await res.result ? commit('SET_ITEMS', res.result) : commit('SET_ERROR', res.error);
            console.log('fetchAccruals',res)
            return res
        } catch (err) {
            console.log(err)
            throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
};

export const mutations = {
    SET_ITEMS: (state, res) => {
        state.total = res.total;
        state.count_elements = res.count_elements;
        state.count_pages = res.count_pages;
        state.items = res.items.map(item => item);
    },
    SET_ERROR: (state, res) => {
        state.error = res;
    }
};
