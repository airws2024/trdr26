export const state = () => ({
    global: {},
    users: {},
    page: 1,
    count_pages: 1,
    count_elements: 0,
    error: false
})

export const getters = {
    global: state => state.global,
    users: state => state.users,
    page: state => state.page,
    count_pages: state => state.count_pages,
    count_elements: state => state.count_elements,
    user: state => slug => state.users[slug],
    error: state => state.error
};

export const actions = {
    async fetchUsers({commit}, params) {
        try {
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await res.result ? commit('SET_USERS', res.result) : commit('SET_ERROR', res.error);

            return res;
        } catch (err) {
            console.log(err)
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async fetchUser({commit}, params) {
        try {
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await commit('SET_USER', res.result);

            return res;
        } catch (err) {
            console.log(err)
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async fetchGlobalItems({commit}, params) {
        try {
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await commit('SET_GLOBAL_ITEMS', res.result);
        } catch (err) {
            console.log(err)
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async fetchAddItem({commit}, params) {
        try {
            const res = await this.$axios.$post('/api/v1/api.php', {
                "id": 1,
                "jsonrpc": "2.0",
                "method": "settings.add",
                "params": params
            });
            await commit('ADD_ITEM', {...params, id: res.result});

            return res;
        } catch (err) {
            throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async fetchDeleteItem({commit}, params) {
        try {
            const res = await this.$axios.$post('/api/v1/api.php', {
                "id": 1,
                "jsonrpc": "2.0",
                "method": "settings.delete",
                "params": params
            });
            await commit('DELETE_ITEM', params);

            return res;
        } catch (err) {
            throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async fetchAddLocalItem({commit}, params) {
        try {
            const res = await this.$axios.$post('/api/v1/api.php', {
                "id": 1,
                "jsonrpc": "2.0",
                "method": "settings.add",
                "params": params
            });
            await commit('ADD_LOCAL_ITEM', {...params, id: res.result});

            return res;
        } catch (err) {
            throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async fetchSaveItem({commit}, params) {
        try {
            const res = await this.$axios.$post('/api/v1/api.php', {
                "id": 1,
                "jsonrpc": "2.0",
                "method": "settings.save",
                "params": params
            });
            await commit('UPDATE_ITEM', params.user_id ? {user_id: params.user_id, account: params.account, items: res.result} : {items: res.result});

            return res;
        } catch (err) {
            throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async fetchUpdateItem({commit}, params) {
        try {
            const res = await this.$axios.$post('/api/v1/api.php', {
                "id": 1,
                "jsonrpc": "2.0",
                "method": "settings.update",
                "params": params
            });
            await commit('UPDATE_ITEM', params);

            return res;
        } catch (err) {
            throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
};

export const mutations = {
    SET_GLOBAL_ITEMS: (state, res) => {
        state.global = res.reduce((a, v) => ({
            ...a,
            [v.id]: {
                ...(v.type === 'bool' ? {...v, value: typeof v.value === 'string' ? v.value === '1' : v.value} : v),
                changed: false,
                edit: false,
                has_warning: false
            }
        }), {});
    },
    SET_USERS: (state, res) => {
        if (res.items) state.users = res.items.reduce((a, v) => ({...a, [v.id + '_' + v.account]: v}), {});
        if (res.count_pages) state.count_pages = res.count_pages;
        if (res.count_elements) state.count_elements = res.count_elements;
    },
    SET_USER: (state, res) => {
        res.items = res.items ? res.items.reduce((a, v) => ({
            ...a,
            [v.id]: {
                ...(v.type === 'bool' ? {...v, value: typeof v.value === 'string' ? v.value === '1' : v.value} : v),
                edit: false,
                changed: false
            }
        }), {}) : {}
        state.users[res.id + '_' + res.account] = {
            ...state.users[res.id + '_' + res.account],
            ...res
        };
    },
    SET_PAGE: (state, res) => {
        state.page = res;
    },
    ADD_ITEM: (state, res) => {
        state.global[res.id] = res;
    },
    ADD_LOCAL_ITEM: (state, res) => {
        if (state.users[res.user_id + '_' + res.account]) {
            state.users[res.user_id + '_' + res.account].items = {
                ...state.users[res.user_id + '_' + res.account].items,
                [res.id]: res
            }
        } else {
            state.users[res.user_id + '_' + res.account] = {items: {res}};
        }
    },
    UPDATE_ITEM: (state, res) => {
        if (res.items) {
            if (res.user_id) {
                if (state.users[res.user_id + '_' + res.account]) {
                    for (let key in res.items) {
                        if (res.items.hasOwnProperty(key)) state.users[res.user_id + '_' + res.account].items[res.items[key].id] = {
                            ...state.users[res.user_id + '_' + res.account].items[res.items[key].id],
                            ...(res.items[key].type === 'bool' ? {...res.items[key], value: typeof res.items[key].value === 'string' ? res.items[key].value === '1' : res.items[key].value} : res.items[key])
                        }
                    }
                }
            } else {
                for (let key in res.items) {
                    if (res.items.hasOwnProperty(key)) state.global[res.items[key].id] = {
                        ...state.global[res.items[key].id],
                        ...(res.items[key].type === 'bool' ? {...res.items[key], value: typeof res.items[key].value === 'string' ? res.items[key].value === '1' : res.items[key].value} : res.items[key])
                    }
                }
            }
        }
    },
    DELETE_ITEM: (state, res) => {
        let tmp = {};
        let ids = res.items ? res.items.map(item => item.id) : [];
        if (ids.length) {
            if (res.user_id) {
                if (state.users[res.user_id + '_' + res.account]) {
                    for (let key in state.users[res.user_id + '_' + res.account].items) {
                        if (state.users[res.user_id + '_' + res.account].items.hasOwnProperty(key) && ids.indexOf(key) < 0) {
                            tmp[state.users[res.user_id + '_' + res.account].items[key].id] = state.users[res.user_id + '_' + res.account].items[key]
                        }
                    }
                    state.users[res.user_id + '_' + res.account].items = tmp;
                }
            } else {
                for (let key in state.global) {
                    if (state.global.hasOwnProperty(key) && ids.indexOf(key) < 0) {
                        tmp[state.global[key].id] = state.global[key];
                    }
                }
                state.global = tmp;
            }
        }
    },
    SET_ERROR: (state, res) => {
        state.error = res;
    }
};
