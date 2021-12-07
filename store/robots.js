const sleep = m => new Promise(r => setTimeout(r, m));
const statistic = [
    {
        date: '2021-20-01 00:00:00',
        value: 10,
    },
    {
        date: '2021-21-01 00:00:00',
        value: 20,
    },
    {
        date: '2021-22-01 00:00:00',
        value: 35,
    },
    {
        date: '2021-23-01 00:00:00',
        value: 25,
    },
    {
        date: '2021-24-01 00:00:00',
        value: 40,
    },
    {
        date: '2021-25-01 00:00:00',
        value: 120,
    },
]

export const state = () => ({
    info: {
        min: 100,
        max: 10000,
        percent: 100
    },
    tariffs: [],
    brokers: [],
    robots: [],
    statistic: [],
    vps: {},
    error: false
})

export const getters = {
    info: state => state.info,
    tariffs: state => state.tariffs,
    brokers: state => state.brokers,
    robots: state => state.robots,
    robotByID: state => id => state.robots.find(item => Number(item.id) === Number(id)),
    vps: state => state.vps,
    vpsByID: state => id => state.vps[id],
    statistic: state => state.statistic,
    error: state => state.error
};

export const actions = {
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
                "method": "robots.statistic",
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
    async fetchInfo({commit}, params) {
        try {
            params = {
                "id": 1,
                "jsonrpc": "2.0",
                "method": "robots.buy.info",
                "params": params
            }
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await res.result ? commit('SET_INFO', res.result) : commit('SET_ERROR', res.error);
            console.log('fetchRobotsInfo', res)
            return res
        } catch (err) {
            console.log(err)
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async fetchTariffs({commit}, params) {
        try {
            params = {
                "id": 1,
                "jsonrpc": "2.0",
                "method": "robots.tariffs.list",
                "params": {
                    deposit: 1000,
                    lang: 'ru',
                    ...params
                }
            }
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await res.result ? commit('SET_TARIFFS', res.result) : commit('SET_ERROR', res.error);
            console.log('fetchTariffs', res)
            return res
        } catch (err) {
            console.log(err)
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async fetchBrokers({commit}, params) {
        try {
            params = {
                "id": 1,
                "jsonrpc": "2.0",
                "method": "robots.brokers.list",
                "params": {
                    lang: 'ru',
                    ...params
                }
            }
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await res.result ? commit('SET_BROKERS', res.result) : commit('SET_ERROR', res.error);
            console.log('fetchBrokers', res)
            return res
        } catch (err) {
            console.log(err)
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async fetchRobots({commit}, params) {
        try {
            params = {
                "id": 1,
                "jsonrpc": "2.0",
                "method": "robots.list",
                "params": {
                    lang: 'ru',
                    ...params
                }
            }
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await res.result ? commit('SET_ROBOTS', res.result) : commit('SET_ERROR', res.error);
            console.log('fetchRobots', res)
            return res
        } catch (err) {
            console.log(err)
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async fetchRobotDetail({commit}, params) {
        try {
            params = {
                "id": 1,
                "jsonrpc": "2.0",
                "method": "robots.detail",
                "params": {
                    lang: 'ru',
                    ...params
                }
            }
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await res.result ? commit('SET_ROBOT', res.result) : commit('SET_ERROR', res.error);
            console.log('fetchRobot', res)
            return res
        } catch (err) {
            console.log(err)
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async fetchVPS({commit}, params) {
        try {
            params = {
                "id": 1,
                "jsonrpc": "2.0",
                "method": "robots.vps",
                "params": {
                    lang: 'ru',
                    ...params
                }
            }
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await res.result ? commit('SET_VPS', {value: res.result, id: params.params.robot_id}) : commit('SET_ERROR', res.error);
            console.log('fetchVPS', res)
            return res
        } catch (err) {
            console.log(err)
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
};

export const mutations = {
    SET_ROBOTS: (state, res) => {
        state.robots = res.length ? res.map(item => {
            return {
                ...item,
                reload: false
            }
        }) : [];
    },
    SET_ROBOT: (state, res) => {
        if (state.robots.length) {
            state.robots = state.robots.map(item => {
                if (item.id === res.id) {
                    item = {
                        ...item,
                        ...res
                    }
                }
                return item;
            })
        } else {
            state.robots = [res];
        }
    },
    SET_INFO: (state, res) => {
        state.info = res;
    },
    SET_TARIFFS: (state, res) => {
        state.tariffs = res;
    },
    SET_BROKERS: (state, res) => {
        state.brokers = res;
    },
    SET_VPS: (state, res) => {
        state.vps[res.id] = res.value;
    },
    SET_ERROR: (state, res) => {
        state.error = res;
    },
    SET_STATISTIC: (state, res) => {
        state.statistic = res;
    },
};
