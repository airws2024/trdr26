export const state = () => ({
    user: {}
})

export const getters = {
    user: state => state.user,
};

export const actions = {
    async fetchUser({commit}, params) {
        try {
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await commit('SET_USER', res.result);
            return res;
        } catch (err) {
            throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
};

export const mutations = {
    SET_USER: (state, res) => {
        state.user = res
    },
};
