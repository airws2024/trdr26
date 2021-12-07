export const state = () => ({
    appOptions: {
        appSidebarMinified: false,
        appSidebarNone: false,
        appSidebarEnd: false,
        appSidebarTwo: false,
        appSidebarWide: false,
        appSidebarLight: false,
        appSidebarTransparent: true,
        appSidebarMobileToggled: false,
        appSidebarEndMobileToggled: false,
        appSidebarEndToggled: false,
        appSidebarEndCollapsed: false,
        appSidebarSearch: false,
        appContentFullHeight: false,
        appContentClass: false,
        appHeaderLanguageBar: true,
        appHeaderNotificationsBar: false,
        appHeaderSearchBar: false,
        appHeaderInverse: false,
        appHeaderMegaMenu: false,
        appHeaderMegaMenuMobileToggled: false,
        appTopMenu: false,
        appTopMenuMobileToggled: false,
        appEmpty: false,
        appBodyScrollTop: true,
        appHeaderNone: false,
        ip: '',
        curLang: 'en',
        setLang: false
    }
})

export const getters = {
    option: state => option => state.appOptions[option],
    appOptions: state => state.appOptions
};

export const actions = {
    setOption({commit}, params) {
        commit('SET_OPTION', params);
    },
};

export const mutations = {
    SET_OPTION: (state, params) => {
        state.appOptions[params.option] = params.value
    },
};
