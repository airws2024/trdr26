const sleep = m => new Promise(r => setTimeout(r, m));
const items = [
    {
        "id": 1,
        "name": "Каникулы в Альпах",
        "preview_text": "",
        "date_from": "2022-17-01 23:59:00",
        "date_to": "2022-25-01 23:59:00",
        "image": "https://api.trader.dev17.ru/upload/trading.jpg",
        "is_archive": false
    },
    {
        "id": 2,
        "name": "Каникулы в Альпах",
        "preview_text": "",
        "date_from": "2022-17-01 23:59:00",
        "date_to": "2022-25-01 23:59:00",
        "image": "https://api.trader.dev17.ru/upload/forex.png",
        "is_archive": false
    },
    {
        "id": 3,
        "name": "Каникулы в Альпах",
        "preview_text": "",
        "date_from": "2021-17-06 23:59:00",
        "date_to": "2021-25-06 23:59:00",
        "image": "https://api.trader.dev17.ru/upload/strategy.png",
        "is_archive": true
    },
    {
        "id": 4,
        "name": "Каникулы в Альпах",
        "preview_text": "",
        "date_from": "2021-17-06 23:59:00",
        "date_to": "2021-25-06 23:59:00",
        "image": "https://api.trader.dev17.ru/upload/forex.png",
        "is_archive": true
    },
    {
        "id": 5,
        "name": "Каникулы в Альпах",
        "preview_text": "",
        "date_from": "2021-17-06 23:59:00",
        "date_to": "2021-25-06 23:59:00",
        "image": "https://api.trader.dev17.ru/upload/strategy.png",
        "is_archive": true
    },
    {
        "id": 6,
        "name": "Каникулы в Альпах",
        "preview_text": "",
        "date_from": "2021-17-06 23:59:00",
        "date_to": "2021-25-06 23:59:00",
        "image": "https://api.trader.dev17.ru/upload/trading.jpg",
        "is_archive": true
    },
    {
        "id": 7,
        "name": "Каникулы в Альпах",
        "preview_text": "",
        "date_from": "2021-17-06 23:59:00",
        "date_to": "2021-25-06 23:59:00",
        "image": "https://api.trader.dev17.ru/upload/strategy.png",
        "is_archive": true
    },
    {
        "id": 8,
        "name": "Каникулы в Альпах",
        "preview_text": "",
        "date_from": "2021-17-06 23:59:00",
        "date_to": "2021-25-06 23:59:00",
        "image": "https://api.trader.dev17.ru/upload/trading.jpg",
        "is_archive": true
    },
    {
        "id": 9,
        "name": "Каникулы в Альпах",
        "preview_text": "",
        "date_from": "2021-17-06 23:59:00",
        "date_to": "2021-25-06 23:59:00",
        "image": "https://api.trader.dev17.ru/upload/forex.png",
        "is_archive": false
    },
    {
        "id": 10,
        "name": "Каникулы в Альпах",
        "preview_text": "",
        "date_from": "2021-17-06 23:59:00",
        "date_to": "2021-25-06 23:59:00",
        "image": "https://api.trader.dev17.ru/upload/strategy.png",
        "is_archive": true
    },
    {
        "id": 11,
        "name": "Каникулы в Альпах",
        "preview_text": "",
        "date_from": "2021-17-06 23:59:00",
        "date_to": "2021-25-06 23:59:00",
        "image": "https://api.trader.dev17.ru/upload/forex.png",
        "is_archive": true
    },
    {
        "id": 12,
        "name": "Каникулы в Альпах",
        "preview_text": "",
        "date_from": "2021-17-06 23:59:00",
        "date_to": "2021-25-06 23:59:00",
        "image": "https://api.trader.dev17.ru/upload/trading.jpg",
        "is_archive": true
    },
];
const item = {
    "id": 1,
    "name": "Каникулы в Альпах",
    "detail_text": "<p>Во всех областях современной жизни выполнение стандартных действий возлагается на автоматизированные системы. Не исключение и фондовый рынок.</p>" +
        "<p>Автоматизировать процесс получения прибыли на фондовом рынке, наверное, мечта любого игрока. И хотя она выглядит несколько утопично, разработчики торговых систем трудятся не покладая рук.</p>" +
        "<p>После появления возможности совершать операции на фондовых площадках через интернет (интернет-трейдинг) в России в 1999 году идея об автоматизации процесса биржевой торговли витала в воздухе. Известно, что динамика котировок в определенной степени подчиняется математическим и статистическим законам и может прогнозироваться опытными игроками, владеющими навыками технического анализа. Исследование истории поведения цен способно дать искушенному инвестору или спекулянту «подсказку», что сейчас лучше делать — покупать или продавать. И многие всерьез задумались над тем, как трансформировать сигналы технического анализа в реальные биржевые сделки.</p>",
    "date_from": "2022-17-01 23:59:00",
    "date_to": "2022-25-01 23:59:00",
    "is_archive": true,
    "gallery": [
        "https://api.trader.dev17.ru/upload/trading.jpg",
        "https://api.trader.dev17.ru/upload/forex.png",
        "https://api.trader.dev17.ru/upload/strategy.png"
    ]
};
const main = {
    "id": 1,
    "name": "Каникулы в Альпах",
    "preview_text": "",
    "date_from": "2022-17-01 23:59:00",
    "date_to": "2022-25-01 23:59:00",
    "image": "https://api.trader.dev17.ru/upload/trading.jpg",
}

export const state = () => ({
    main: {},
    items: [],
    count_pages: 1,
    count_elements: 0,
    error: false
})

export const getters = {
    main: state => state.main,
    items: state => state.items,
    count_pages: state => state.count_pages,
    count_elements: state => state.count_elements,
    error: state => state.error
};

export const actions = {
    async getMain({commit}, payload) {
        try {
            await sleep(1000)
            await commit('SET_MAIN', main)
            return main
        } catch (err) {
            console.log(err)
            return err;
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async fetchMain({commit}, params) {
        try {
            params = {
                "id": 1,
                "jsonrpc": "2.0",
                "method": "events.main",
                "params": params
            }
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await res.result ? commit('SET_MAIN', res.result) : commit('SET_ERROR', res.error);
            return res
        } catch (err) {
            console.log(err)
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async getEventsList({commit}, payload) {
        try {
            const data = {
                items: items,
                page: 1,
                count_elements: 23
            };
            await sleep(1000)
            await commit('SET_ITEMS', data)
            return data
        } catch (err) {
            console.log(err)
            return err;
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async fetchEventsList({commit}, params) {
        try {
            params = {
                "id": 1,
                "jsonrpc": "2.0",
                "method": "events.list",
                "params": params
            }
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await res.result ? commit('SET_ITEMS', res.result) : commit('SET_ERROR', res.error);
            console.log('fetchEvents', res)
            return res
        } catch (err) {
            console.log(err)
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async getEventsDetail({commit}, payload) {
        try {
            await sleep(1000)
            await commit('SET_ITEM', item);
            return item;
        } catch (err) {
            console.log(err)
            return err;
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async fetchEventsDetail({commit}, params) {
        try {
            params = {
                "id": 1,
                "jsonrpc": "2.0",
                "method": "events.detail",
                "params": params
            }
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await res.result ? commit('SET_ITEM', res.result) : commit('SET_ERROR', res.error);
            console.log('fetchEvents', res)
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
        state.items = res.items;
    },
    SET_ITEM: (state, res) => {
        let find = false;
        if (state.items.length) {
            state.items = state.items.map(item => {
                if (item.id === res.id) {
                    find = true;
                    return res;
                }
                return item;
            });
        }
        if (!find) {
            state.items.push(res);
        }
    },
    SET_MAIN: (state, res) => {
        state.main = res;
    },
    SET_ERROR: (state, res) => {
        state.error = res;
    }
};
