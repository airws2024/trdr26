const sleep = m => new Promise(r => setTimeout(r, m));
const items = [
    {
        "id": 1,
        "name": "Автоматизируйте торговлю",
        "preview_text": "Создавайте свои торговые стратегии на встроенном языке программирования – все стратегии хранятся на вашем личном компьютере",
        "date": "2021-17-06 14:20:00",
        "image": "https://api.trader.dev17.ru/upload/trading.jpg"
    },
    {
        "id": 2,
        "name": "Автоматизируйте торговлю",
        "preview_text": "Создавайте свои торговые стратегии на встроенном языке программирования – все стратегии хранятся на вашем личном компьютере",
        "date": "2021-17-06 14:20:00",
        "image": "https://api.trader.dev17.ru/upload/forex.png"
    },
    {
        "id": 3,
        "name": "Автоматизируйте торговлю",
        "preview_text": "Создавайте свои торговые стратегии на встроенном языке программирования",
        "date": "2021-17-06 14:20:00",
        "image": "https://api.trader.dev17.ru/upload/strategy.png"
    },
    {
        "id": 4,
        "name": "Автоматизируйте торговлю",
        "preview_text": "Создавайте свои торговые стратегии на встроенном языке программирования – все стратегии хранятся на вашем личном компьютере",
        "date": "2021-17-06 14:20:00",
        "image": "https://api.trader.dev17.ru/upload/forex.png"
    },
    {
        "id": 5,
        "name": "Автоматизируйте торговлю",
        "preview_text": "Создавайте свои торговые стратегии ",
        "date": "2021-17-06 14:20:00",
        "image": "https://api.trader.dev17.ru/upload/strategy.png"
    },
    {
        "id": 6,
        "name": "Автоматизируйте торговлю",
        "preview_text": "Создавайте свои торговые стратегии на встроенном языке программирования – все стратегии хранятся на вашем личном компьютере",
        "date": "2021-17-06 14:20:00",
        "image": "https://api.trader.dev17.ru/upload/trading.jpg"
    },
    {
        "id": 7,
        "name": "Автоматизируйте торговлю",
        "preview_text": "Создавайте свои торговые стратегии",
        "date": "2021-17-06 14:20:00",
        "image": "https://api.trader.dev17.ru/upload/strategy.png"
    },
    {
        "id": 8,
        "name": "Автоматизируйте торговлю",
        "preview_text": "Создавайте свои торговые стратегии на встроенном языке программирования",
        "date": "2021-17-06 14:20:00",
        "image": "https://api.trader.dev17.ru/upload/trading.jpg"
    },
    {
        "id": 9,
        "name": "Автоматизируйте торговлю",
        "preview_text": "Создавайте свои торговые стратегии",
        "date": "2021-17-06 14:20:00",
        "image": "https://api.trader.dev17.ru/upload/forex.png"
    },
    {
        "id": 10,
        "name": "Автоматизируйте торговлю",
        "preview_text": "Создавайте свои торговые стратегии",
        "date": "2021-17-06 14:20:00",
        "image": "https://api.trader.dev17.ru/upload/strategy.png"
    },
    {
        "id": 11,
        "name": "Автоматизируйте торговлю",
        "preview_text": "Создавайте свои торговые стратегии на встроенном языке программирования – все стратегии хранятся на вашем личном компьютере",
        "date": "2021-17-06 14:20:00",
        "image": "https://api.trader.dev17.ru/upload/forex.png"
    },
    {
        "id": 12,
        "name": "Автоматизируйте торговлю",
        "preview_text": "Создавайте свои торговые стратегии на встроенном языке программирования – все стратегии хранятся на вашем личном компьютере",
        "date": "2021-17-06 14:20:00",
        "image": "https://api.trader.dev17.ru/upload/trading.jpg"
    },
];
const item = {
    "id": 1,
    "name": "Автоматизируйте торговлю",
    "detail_text": "<p>Во всех областях современной жизни выполнение стандартных действий возлагается на автоматизированные системы. Не исключение и фондовый рынок.</p>" +
        "<p>Автоматизировать процесс получения прибыли на фондовом рынке, наверное, мечта любого игрока. И хотя она выглядит несколько утопично, разработчики торговых систем трудятся не покладая рук.</p>" +
        "<p>После появления возможности совершать операции на фондовых площадках через интернет (интернет-трейдинг) в России в 1999 году идея об автоматизации процесса биржевой торговли витала в воздухе. Известно, что динамика котировок в определенной степени подчиняется математическим и статистическим законам и может прогнозироваться опытными игроками, владеющими навыками технического анализа. Исследование истории поведения цен способно дать искушенному инвестору или спекулянту «подсказку», что сейчас лучше делать — покупать или продавать. И многие всерьез задумались над тем, как трансформировать сигналы технического анализа в реальные биржевые сделки.</p>",
    "date": "2021-17-06 14:20:00",
    "gallery": [
        "https://api.trader.dev17.ru/upload/trading.jpg",
        "https://api.trader.dev17.ru/upload/forex.png",
        "https://api.trader.dev17.ru/upload/strategy.png"
    ]
};

export const state = () => ({
    items: [],
    count_pages: 1,
    count_elements: 0,
    error: false
})

export const getters = {
    items: state => state.items,
    count_pages: state => state.count_pages,
    count_elements: state => state.count_elements,
    error: state => state.error
};

export const actions = {
    async getNewsList({commit}, payload) {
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
    async getNewsDetail({commit}, payload) {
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
    async fetchNewsList({commit}, params) {
        try {
            params = {
                "id": 1,
                "jsonrpc": "2.0",
                "method": "news.list",
                "params": params
            }
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await res.result ? commit('SET_ITEMS', res.result) : commit('SET_ERROR', res.error);
            console.log('fetchNews', res)
            return res
        } catch (err) {
            console.log(err)
            //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
        }
    },
    async fetchNewsDetail({commit}, params) {
        try {
            params = {
                "id": 1,
                "jsonrpc": "2.0",
                "method": "news.detail",
                "params": params
            }
            const res = await this.$axios.$post('/api/v1/api.php', params);
            await res.result ? commit('SET_ITEM', res.result) : commit('SET_ERROR', res.error);
            console.log('fetchNews', res)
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
    SET_ERROR: (state, res) => {
        state.error = res;
    }
};
