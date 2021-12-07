const sleep = m => new Promise(r => setTimeout(r, m));
const user = {
    id: 1,
    name: 'Test',
    first_name: 'Test',
    last_name: 'Test',
    type: ['user'],
    sum: 10000
};

export const state = () => ({
    user: {}
})

export const getters = {
    user: state => state.user,
};

export const actions = {
    async getUser({commit}, payload) {
        try {
            await sleep(1000)
            await commit('SET_USER', user)
        } catch (err) {
            console.log(err)
            return err;
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }

        return !!user
    },
    async fetchUser({commit}, params) {
        try {
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await commit('SET_USER', res.result);
            return res;
        } catch (err) {
            return err;
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
};

export const mutations = {
    SET_USER: (state, res) => {
        state.user = res
    },
};
