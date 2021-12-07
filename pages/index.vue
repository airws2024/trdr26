<template>
    <div>
        <!-- BEGIN row -->
        <div class="row pt-sm-2">
            <div class="col-12 col-sm-4" v-if="info">
                <div class="widget widget-stats bg-blue">
                    <div class="stats-icon"><i class="fas fa-users"></i></div>
                    <div class="stats-info">
                        <h4 class="text-uppercase">{{$t('HOME_INCOME_REFERRALS')}}</h4>
                    </div>
                    <div class="stats-number mb-0">{{info.referrals}} USDT</div>
                    <div class="stats-link">
                        <nuxt-link to="/referrals/">{{$t('GO_TO')}} <i class="fas fa-arrow-alt-circle-right"></i></nuxt-link>
                    </div>
                </div>
            </div>
            <div class="col-12 col-sm-4" v-if="info">
                <div class="widget widget-stats bg-info">
                    <div class="stats-icon"><i class="fas fa-robot"></i></div>
                    <div class="stats-info">
                        <h4 class="text-uppercase">{{$t('HOME_INCOME_ROBOTS')}}</h4>
                    </div>
                    <div class="stats-number mb-0">{{info.robots}} USDT</div>
                    <div class="stats-link">
                        <nuxt-link to="/robots/">{{$t('GO_TO')}} <i class="fas fa-arrow-alt-circle-right"></i></nuxt-link>
                    </div>
                </div>
            </div>
            <div class="col-12 col-sm-4">
                <div class="widget widget-stats bg-orange">
                    <div class="stats-icon"><i class="fas fa-wallet"></i></div>
                    <div class="stats-info">
                        <h4 class="text-uppercase">{{$t('HOME_FUNDS')}}</h4>
                        <p v-if="user">{{user.sum}} USDT</p>
                    </div>
                    <div class="stats-link">
                        <nuxt-link to="/wallet/">{{$t('GO_TO')}} <i class="fas fa-arrow-alt-circle-right"></i></nuxt-link>
                    </div>
                </div>
            </div>
        </div>
        <!-- END row -->
        <!-- BEGIN row -->
        <div class="row align-items-stretch">
            <div class="col-12 col-md-8 mb-20px" v-if="robotStatistic && Object.keys(robotStatistic).length">
                <panel class="h-100 mb-0" :title="$t('HOME_STATISTIC')" :reload="loader.robots" @reload="reloadRobots()">
                    <client-only>
                        <line-chart :data="robotStatistic" :options="lineChart.options" style="height:260px"></line-chart>
                    </client-only>
                </panel>
            </div>
            <div class="col-12 col-md-4 mb-20px" v-if="statisticList && statisticList.length">
                <panel class="h-100 mb-0" :title="$t('HOME_TOTAL_INCOME')" :reload="loader.statistic" @reload="reloadStatistic()  ">
                    <div class="table-responsive mb-0">
                        <table class="table">
                            <thead>
                            <tr>
                                <th>{{$t('ROBOTS_PERIOD')}}</th>
                                <th>{{$t('ROBOTS_PERCENT')}}</th>
                                <th>{{$t('ROBOTS_SUM')}}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="(item, index) in statisticList" :key="index + '_stat'">
                                <td>{{item.period}}</td>
                                <td>{{item.percent}}%</td>
                                <td>{{item.value}}</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                    <div class="mt-3 mb-2 d-flex justify-content-between" v-if="progress">
                        <div>{{$t('ROBOTS_PROGRESS')}}</div>
                        <div>{{progress}}%</div>
                    </div>
                    <b-progress v-if="progress" :value="progress" :max="100" show-progress animated></b-progress>
                </panel>
            </div>
        </div>
        <!-- END row -->
        <!-- BEGIN row -->
        <div class="row align-items-stretch">
            <div class="col-12 col-md-8 mb-20px" v-if="referrals && referrals.length">
                <panel class="h-100 mb-0" :title="$t('HOME_LAST_REGISTER')" :reload="loader.referrals" @reload="reloadReferrals()">
                    <div class="table-responsive mb-0">
                        <table class="table">
                            <thead>
                            <tr>
                                <th>{{$t('HOME_FIO')}}</th>
                                <th>{{$t('HOME_EMAIL')}}</th>
                                <th>{{$t('HOME_LOGIN')}}</th>
                                <th>{{$t('HOME_DATE')}}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="(item, index) in referrals" :key="index + '_stat'">
                                <td>{{item.fio}}</td>
                                <td>{{item.email}}</td>
                                <td>{{item.login}}</td>
                                <td>{{item.date ? $moment(item.date, 'YYYY-DD-MM HH:mm:ss').format('DD.MM.YYYY') : ''}}</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </panel>
            </div>
            <div class="col-12 col-md-4 mb-20px" v-if="event && Object.keys(event).length">
                <nuxt-link :to="'/events/' + event.id" class="card bg-dark border-0 text-white">
                    <div class="card-img-wrap">
                        <b-img-lazy class="card-img" :src="event.image" alt=""/>
                    </div>
                    <div class="card-img-overlay bg-black-transparent-5 rounded">
                        <h4 class="card-title">{{event.name}}</h4>
                        <p class="card-text">{{event.date_from ? $moment(event.date_from, 'YYYY-DD-MM HH:mm:ss').format('DD.MM.YYYY') : ''}}{{event.date_from && event.date_to ? ' - ' : ''}}{{event.date_to ? $moment(event.date_to, 'YYYY-DD-MM HH:mm:ss').format('DD.MM.YYYY') : ''}}</p>
                        <div class="card-text">{{event.preview_text}}</div>
                    </div>
                </nuxt-link>
            </div>
        </div>
        <!-- END row -->
    </div>
</template>

<script>
    import {mapGetters} from 'vuex';
    import error from '~/mixins/error.js';
    import LineChart from '../components/vue-chartjs/LineChart'

    export default {
        mixins: [error],
        components: {LineChart},
        data() {
            return {
                loader: {
                    robots: false,
                    referrals: false,
                    statistic: false
                },
                lineChart: {
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        hover: {
                            mode: 'nearest',
                            intersect: true
                        },
                        tooltips: {
                            mode: 'index',
                            intersect: false,
                        },
                        scales: {
                            yAxes: [{
                                ticks: {
                                    beginAtZero: true,
                                    max: 500
                                }
                            }]
                        },
                        legend: {
                            display: false
                        }
                    }
                },
            }
        },
        computed: {
            ...mapGetters({
                user: 'user/user',
                robot: 'robots/statistic',
                info: 'income/info',
                statistic: 'income/statistic',
                progress: 'income/progress',
                referrals: 'referrals/last',
                event: 'events/main',
            }),
            robotStatistic() {
                let statistic = null;
                if (this.robot) {
                    statistic = JSON.parse(JSON.stringify(this.robot));
                    statistic = statistic.length ? {
                        labels: statistic ? statistic.map(val => this.$moment(val.date, 'YYYY-DD-MM HH:mm:ss').format('MMM DD')) : [],
                        datasets: [{
                            backgroundColor: 'rgba(52, 143, 226, 0.2)',
                            borderColor: '#348fe2',
                            pointBackgroundColor: '#ffffff',
                            pointRadius: 4,
                            borderWidth: 2,
                            data: statistic ? statistic.map(val => val.value) : []
                        }]
                    } : null
                }
                return statistic;
            },
            periodList() {
              return {
                  "today": this.$t('TODAY'),
                  "yesterday": this.$t('YESTERDAY'),
                  "week": this.$t('WEEK'),
                  "month": this.$t('MONTH'),
                  "all": this.$t('ALL_TIME'),
              }
            },
            statisticList() {
                return this.statistic && this.statistic.length ? this.statistic.map(item => {
                    return {
                        ...item,
                        period: this.periodList[item.period] ? this.periodList[item.period] : item.period
                    }
                }) : []
            }
        },
        mounted() {
            if (this.$auth && this.$auth.loggedIn) {
                let params = {"token": this.$auth.strategy.token.get()};
                return Promise.all([
                    this.$store.dispatch('robots/fetchStatistic', params),
                    this.$store.dispatch('income/fetchInfo', params),
                    this.$store.dispatch('income/fetchStatistic', params),
                    this.$store.dispatch('referrals/fetchLast', params),
                    this.$store.dispatch('events/fetchMain', params),
                ]).then((res) => {
                    if (Array.isArray(res) && res[0].error) {
                        this.checkErr(res[0].error);
                    }
                })
            }
        },
        methods: {
            reloadRobots() {
                this.loader.robots = true;
                let params = {"token": this.$auth.strategy.token.get()};
                this.$store.dispatch('robots/fetchStatistic', params).then(() => {
                    this.loader.robots = false;
                })
            },
            reloadStatistic() {
                this.loader.statistic = true;
                let params = {"token": this.$auth.strategy.token.get()};
                this.$store.dispatch('income/fetchStatistic', params).then(() => {
                    this.loader.statistic = false;
                })
            },
            reloadReferrals() {
                this.loader.referrals = true;
                let params = {"token": this.$auth.strategy.token.get()};
                this.$store.dispatch('referrals/fetchLast', params).then(() => {
                    this.loader.referrals = false;
                })
            },
        }
    }
</script>
