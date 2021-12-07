export const state = () => ({
    pages: {}
})

export const getters = {
    page: state => page => state.pages[page],
    pages: state => state.pages,
};

export const actions = {
    async fetchPage({commit}, params) {
        try {
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await commit('SET_PAGE', {[params.code]: res.result});
        } catch {
            throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
};

export const mutations = {
    SET_PAGE: (state, page) => {
        state.pages = {
            ...state.pages,
            ...page
        }
    },
};
