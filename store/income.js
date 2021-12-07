const sleep = m => new Promise(r => setTimeout(r, m));
const info = {
    referrals: 145,
    robots: 758
};
const statistic = {
    items: [
        {
            "percent": 2,
            "period": "today",
            "value": 150,
        },
        {
            "percent": 2,
            "period": "yesterday",
            "value": 150,
        },
        {
            "percent": 2,
            "period": "week",
            "value": 150,
        },
        {
            "percent": 20,
            "period": "month",
            "value": 150,
        },
        {
            "percent": 2,
            "period": "all",
            "value": 1500,
        },
    ],
    progress: 20
}

export const state = () => ({
    progress: null,
    statistic: {},
    info: {}
})

export const getters = {
    info: state => state.info,
    statistic: state => state.statistic,
    progress: state => state.progress,
};

export const actions = {
    async getInfo({commit}, payload) {
        try {
            await sleep(1000)
            await commit('SET_INFO', info)
            return info
        } catch (err) {
            console.log(err)
            return err;
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async fetchInfo({commit}, params) {
        try {
            params = {
                "id": 1,
                "jsonrpc": "2.0",
                "method": "income.info",
                "params": params
            }
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await commit('SET_INFO', res.result);
            return res;
        } catch (err) {
            return err;
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async getStatistic({commit}, payload) {
        try {
            await sleep(1000)
            await commit('SET_STATISTIC', statistic)
            return statistic
        } catch (err) {
            console.log(err)
            return err;
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async fetchStatistic({commit}, params) {
        try {
            params = {
                "id": 1,
                "jsonrpc": "2.0",
                "method": "income.statistic",
                "params": params
            }
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await commit('SET_STATISTIC', res.result);
            return res;
        } catch (err) {
            return err;
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
};

export const mutations = {
    SET_INFO: (state, res) => {
        state.info = res
    },
    SET_STATISTIC: (state, res) => {
        state.progress = res.progress
        state.statistic = res.items
    },
};
