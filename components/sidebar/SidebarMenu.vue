<script>
    const sidebarMenu = [
        {
            path: '/1', icon: 'fa fa-user', title: 'Личный кабинет',
            /*children: [
                {path: '/dashboard/v1', title: 'Dashboard v1'},
                {path: '/dashboard/v2', title: 'Dashboard v2'},
                {path: '/dashboard/v3', title: 'Dashboard v3'}
            ]*/
        },
        {
            path: '/2', icon: 'fas fa-wallet', title: 'Финансы',
            children: [
                {path: '/3', title: 'Кошелек'},
                {path: '/accruals', title: 'Реферальные начисления'},
                {path: '/5', title: 'Внутренние переводы'}
            ]
        },
        {
            path: '/6', icon: 'fa fa-users', title: 'Команда',
        },
        {
            path: '/7', icon: 'fas fa-robot', title: 'Мои роботы',
        },
        {
            path: '/8', icon: 'fa fa-rss', title: 'Новости',
        },
        {
            path: '/9', icon: 'fa fa-calendar-alt', title: 'Мероприятия',
        },
        {
            path: '/10', icon: 'fa fa-question-circle', title: 'FAQ',
        }
    ]

    export default sidebarMenu;
</script>
