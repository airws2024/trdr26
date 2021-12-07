<template>
    <div>
        <!-- BEGIN breadcrumb -->
        <ol class="breadcrumb float-xl-end">
            <li class="breadcrumb-item">
                <nuxt-link to="/">{{$t('TITLE_MAIN')}}</nuxt-link>
            </li>
            <li class="breadcrumb-item active">{{$t('ROBOTS')}}</li>
        </ol>
        <!-- END breadcrumb -->
        <div class="h1 page-header">{{$t('ROBOTS')}}</div>
        <client-only>
            <div class="mb-50px">
                <b-tabs v-if="robots && robots.length" pills nav-class="mb-3" content-class="">
                    <b-tab :title="$t('ROBOTS_ACTIVE') + ' (' + activeRobots.length + ')'" active>

                        <template v-for="robot in activeRobots">
                            <div class="row" :key="robot.id + '_robot'">
                                <div class="col-12 col-sm-9">
                                    <panel title="" :no-button="true" :reload="loader && curId === robot.id">
                                        <template slot="header">
                                            <div class="d-flex flex-wrap align-items-center w-100">
                                                <button class="btn btn-primary px-4 me-sm-3 w-100 w-sm-auto"
                                                        @click="toggleActive(robot.id, false)">{{$t('ROBOTS_STOP')}}
                                                </button>
                                                <nuxt-link :to="'/robots/upgrade/' + robot.id" class="btn btn-primary px-4 me-sm-3 w-100 w-sm-auto">
                                                    {{$t('ROBOTS_UPGRADE')}}</nuxt-link>
                                                <button class="btn btn-primary px-4 me-sm-4 w-100 w-sm-auto" @click="loadVPS(robot.id)">
                                                    VPS
                                                </button>
                                                <div class="nowrap" v-if="robot.profit">{{robot.profit}} USDT</div>
                                            </div>
                                        </template>
                                        <line-chart :data="robot.data" :options="lineChart.options" class="h-250px"></line-chart>
                                    </panel>
                                </div>
                                <div class="col-12 col-sm-3">
                                    <panel :title="$t('ROBOTS_EARNED')" :no-button="true">
                                        <div class="table-responsive mb-0" v-if="robot.statistic">
                                            <table class="table">
                                                <thead>
                                                <tr>
                                                    <th>{{$t('ROBOTS_PERIOD')}}</th>
                                                    <th>{{$t('ROBOTS_PERCENT')}}</th>
                                                    <th>{{$t('ROBOTS_SUM')}}</th>
                                                </tr>
                                                </thead>
                                                <tbody>
                                                <tr v-for="(item, index) in robot.statistic" :key="index + '_' + robot.id + '_stat'">
                                                    <td>{{item.period}}</td>
                                                    <td>{{item.percent}}%</td>
                                                    <td>{{item.value}}</td>
                                                </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                        <div v-else class="text-gray-700 fs-13px">{{$t('ROBOTS_NO_DATA')}}</div>
                                        <div class="mt-3 mb-2 d-flex justify-content-between" v-if="robot.progress">
                                            <div>{{$t('ROBOTS_PROGRESS')}}</div>
                                            <div>{{robot.progress}}%</div>
                                        </div>
                                        <b-progress v-if="robot.progress" :value="robot.progress" :max="100" show-progress
                                                    animated></b-progress>
                                    </panel>
                                </div>
                            </div>
                            <div class="row align-items-center mb-5">
                                <div class="col-12 col-sm-9">
                                    <div class="d-flex flex-wrap align-items-center">
                                        <label class="form-label me-3 fs-13px">{{$t('ROBOTS_STRATEGY')}}:</label>
                                        <b-form-radio-group
                                                button-variant="primary"
                                                size="lg"
                                                v-model="robot.strategy"
                                                @change="changeStrategy(robot.id, robot.strategy)"
                                                :options="[
                                                    {text: $t('ROBOTS_LIGHT'), value: 'light'},
                                                    {text: $t('ROBOTS_MEDIUM'), value: 'middle'},
                                                    {text: $t('ROBOTS_HARD'), value: 'hard'},
                                                ]"
                                                buttons
                                        ></b-form-radio-group>
                                    </div>
                                </div>
                                <div class="col-12 mt-4 mt-sm-0 col-sm-3">
                                    <div class="form-check form-switch">
                                        <input class="form-check-input"
                                               type="checkbox"
                                               :id="robot.id + '_autotrade-input'"
                                               v-model="robot.autotrade"
                                               :value="true"
                                               @change="toggleAutotrade(robot.id, robot.autotrade)"
                                               :unchecked-value="false">
                                        <label class="custom-control-label fs-13px ms-2"
                                               :for="robot.id + '_autotrade-input'">Autotrade</label>
                                    </div>
                                </div>
                            </div>
                        </template>
                    </b-tab>
                    <b-tab :title=" $t('ROBOTS_INACTIVE') + ' (' + inactiveRobots.length + ')'">
                        <template v-for="robot in inactiveRobots">
                            <div class="row" :key="robot.id + '_robot'">
                                <div class="col-12 col-sm-9">
                                    <panel title="" :no-button="true" :reload="loader && curId === robot.id">
                                        <template slot="header">
                                            <div class="d-flex flex-wrap align-items-center w-100">
                                                <button class="btn btn-primary px-4 me-sm-3 w-100 w-sm-auto"
                                                        @click="toggleActive(robot.id, true)">{{$t('ROBOTS_START')}}
                                                </button>
                                                <nuxt-link :to="'/robots/upgrade/' + robot.id" class="btn btn-primary px-4 me-sm-3 w-100 w-sm-auto">
                                                    {{$t('ROBOTS_UPGRADE')}}</nuxt-link>
                                                <button class="btn btn-primary px-4 me-sm-4 w-100 w-sm-auto" @click="loadVPS(robot.id)">
                                                    VPS
                                                </button>
                                                <div class="nowrap" v-if="robot.profit">{{robot.profit}} USDT</div>
                                            </div>
                                        </template>
                                        <line-chart :data="robot.data" :options="lineChart.options" class="h-250px"></line-chart>
                                    </panel>
                                </div>
                                <div class="col-12 col-sm-3">
                                    <panel :title="$t('ROBOTS_EARNED')" :no-button="true">
                                        <div class="table-responsive mb-0" v-if="robot.statistic">
                                            <table class="table">
                                                <thead>
                                                <tr>
                                                    <th>{{$t('ROBOTS_PERIOD')}}</th>
                                                    <th>{{$t('ROBOTS_PERCENT')}}</th>
                                                    <th>{{$t('ROBOTS_SUM')}}</th>
                                                </tr>
                                                </thead>
                                                <tbody>
                                                <tr v-for="(item, index) in robot.statistic" :key="index + '_' + robot.id + '_stat'">
                                                    <td>{{item.period}}</td>
                                                    <td>{{item.percent}}%</td>
                                                    <td>{{item.value}}</td>
                                                </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                        <div v-else class="text-gray-700 fs-13px">{{$t('ROBOTS_NO_DATA')}}</div>
                                        <div class="mt-3 mb-2 d-flex justify-content-between" v-if="robot.progress">
                                            <div>{{$t('ROBOTS_PROGRESS')}}</div>
                                            <div>{{robot.progress}}%</div>
                                        </div>
                                        <b-progress v-if="robot.progress" :value="robot.progress" :max="100" show-progress
                                                    animated></b-progress>
                                    </panel>
                                </div>
                            </div>
                            <div class="row align-items-center mb-5">
                                <div class="col-12 col-sm-9">
                                    <div class="d-flex flex-wrap align-items-center">
                                        <label class="form-label me-3 fs-13px">{{$t('ROBOTS_STRATEGY')}}:</label>
                                        <b-form-radio-group
                                                button-variant="primary"
                                                size="lg"
                                                v-model="robot.strategy"
                                                @change="changeStrategy(robot.id, robot.strategy)"
                                                :options="[
                                                    {text: $t('ROBOTS_LIGHT'), value: 'light'},
                                                    {text: $t('ROBOTS_MEDIUM'), value: 'middle'},
                                                    {text: $t('ROBOTS_HARD'), value: 'hard'},
                                                ]"
                                                buttons
                                        ></b-form-radio-group>
                                    </div>
                                </div>
                                <div class="col-12 mt-4 mt-sm-0 col-sm-3">
                                    <div class="form-check form-switch">
                                        <input class="form-check-input"
                                               type="checkbox"
                                               :id="robot.id + '_autotrade-input'"
                                               v-model="robot.autotrade"
                                               :value="true"
                                               @change="toggleAutotrade(robot.id, robot.autotrade)"
                                               :unchecked-value="false">
                                        <label class="custom-control-label fs-13px ms-2"
                                               :for="robot.id + '_autotrade-input'">Autotrade</label>
                                    </div>
                                </div>
                            </div>
                        </template>
                    </b-tab>
                </b-tabs>
                <BuyRobotsFirstStep
                        v-if="viewCreate && (!robots || activeRobots && activeRobots.length < maxRobots)"
                        :tariffs="tariffs" :data="sliderDefault" :info="info" @update="updateData"/>
            </div>
            <notifications group="foo"/>

            <b-modal :id="'modalVPS'" size="md" centered>
                <template slot="modal-header"></template>

                <div class="mb-3" v-if="curVPS && curVPS.video">
                    <b-embed type="iframe"
                             aspect="16by9"
                             :src="'https://www.youtube.com/embed/' + getYouTubeId(curVPS.video)"
                             allowfullscreen
                    ></b-embed>
                </div>

                <template v-if="curVPS && curVPS.accesses">
                    <table :class="'table table-bordered' + (index === curVPS.accesses.length - 1 ? ' mb-0' : '')"
                           v-for="(access, index) in curVPS.accesses" :key="index + '_vps'">
                        <thead>
                        <tr>
                            <th colspan="2">{{access.title}}</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="(item, index) in access.items" :key="index + '_vps-item'">
                            <td>{{item.title}}</td>
                            <td>{{item.value}}</td>
                        </tr>
                        </tbody>
                    </table>
                </template>

                <div slot="modal-footer" class="w-100 d-flex justify-content-end">
                    <button type="button" @click="$bvModal.hide('modalVPS')" class="btn btn-success">
                        {{$t('CLOSE')}}
                    </button>
                </div>
            </b-modal>
        </client-only>
    </div>
</template>

<script>
    import {mapGetters} from 'vuex';
    import error from '~/mixins/error.js';
    import BuyRobotsFirstStep from '../../components/BuyRobotsFirstStep';
    import LineChart from '../../components/vue-chartjs/LineChart'

    export default {
        mixins: [error],
        components: {BuyRobotsFirstStep, LineChart},
        data() {
            return {
                sliderDefault: {
                    deposit: 1000,
                    min: 1000,
                    max: 10000
                },
                dragged: false,
                viewCreate: false,
                maxRobots: 3,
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
                curId: '',
                loader: false,
                curVPS: null
            }
        },
        computed: {
            ...mapGetters({
                robots: 'robots/robots',
                info: 'robots/info',
                tariffs: 'robots/tariffs',
            }),
            robotsList() {
                let robots = JSON.parse(JSON.stringify(this.robots));
                if (robots.length) robots = robots.map(item => {
                    return {
                        ...item,
                        data: {
                            labels: item.data ? item.data.map(val => this.$moment(val.date, 'YYYY-MM-DD HH:mm:ss').format('MMM DD')) : [],
                            datasets: [{
                                backgroundColor: 'rgba(52, 143, 226, 0.2)',
                                borderColor: '#348fe2',
                                pointBackgroundColor: '#ffffff',
                                pointRadius: 4,
                                borderWidth: 2,
                                data: item.data ? item.data.map(val => val.value) : []
                            }]
                        },
                    }
                })
                return robots;
            },
            activeRobots() {
                return this.robotsList && this.robotsList.length ? this.robotsList.filter(item => item.status) : [];
            },
            inactiveRobots() {
                return this.robotsList && this.robotsList.length ? this.robotsList.filter(item => !item.status) : [];
            }
        },
        watch: {
            info(newVal) {
                this.sliderDefault.min = newVal.min;
                this.sliderDefault.deposit = newVal.min;
                this.sliderDefault.max = newVal.max;
            }
        },
        fetch() {
            this.$cookies.set('trader-robot-broker', '', {maxAge: -3600 * 24});
            this.$cookies.set('trader-robot-account', '', {maxAge: -3600 * 24});
            this.$cookies.set('trader-robot-deposit', '', {maxAge: -3600 * 24});
            this.$cookies.set('trader-robot-free', '', {maxAge: -3600 * 24});
            this.$cookies.set('trader-robot-tariff', '', {maxAge: -3600 * 24});
            this.$cookies.remove('trader-robot-broker');
            this.$cookies.remove('trader-robot-tariff');
            this.$cookies.remove('trader-robot-account');
            this.$cookies.remove('trader-robot-deposit');
            this.$cookies.remove('trader-robot-free');
        },
        mounted() {
            this.$root.$on('bv::modal::hide', (bvEvent, modalId) => {
                if (modalId === 'modalVPS') {
                    this.curVPS = null;
                }
            })
            if (this.$auth && this.$auth.loggedIn) {
                return Promise.all([
                    this.$store.dispatch('robots/fetchRobots', {
                        "lang": this.$i18n.locale,
                        "token": this.$auth.strategy.token.get()
                    }),
                    this.$store.dispatch('robots/fetchInfo', {
                        "token": this.$auth.strategy.token.get()
                    }),
                ]).then((res) => {
                    if (Array.isArray(res) && res[0].error) {
                        this.checkErr(res[0].error);
                    } else {
                        this.viewCreate = true;
                    }
                })
            }
        },
        methods: {
            loadRobots() {
                this.$store.dispatch('robots/fetchRobots', {
                    "lang": this.$i18n.locale,
                    "token": this.$auth.strategy.token.get()
                });
            },

            loadVPS(id) {
                this.curVPS = this.$store.getters['robots/vpsByID'](id);
                if (this.curVPS) {
                    this.$bvModal.show('modalVPS');
                } else {
                    this.curId = id;
                    this.loader = true;
                    this.$store.dispatch('robots/fetchVPS', {
                        "lang": this.$i18n.locale,
                        "robot_id": id,
                        "token": this.$auth.strategy.token.get()
                    }).then(res => {
                        this.curId = '';
                        this.loader = false;
                        if (res.error) {
                            this.checkErr(res.error);
                        } else {
                            this.curVPS = this.$store.getters['robots/vpsByID'](id);
                            this.$bvModal.show('modalVPS');
                        }
                    });
                }
            },

            changeStrategy(id, strategy) {
                this.curId = id;
                this.loader = true;
                this.fetchChangeStrategy({
                    id: id, strategy: strategy
                })
                    .then(res => {
                        this.curId = '';
                        this.loader = false;
                         if (res.error) {
                            this.checkErr(res.error);
                        }
                        this.loadRobots();
                    })
                    .catch(err => {
                        this.checkErr(err);
                    });
            },
            async fetchChangeStrategy(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "robots.strategy.change",
                        "params": {
                            ...params,
                            "token": this.$auth.strategy.token.get()
                        }
                    });
                } catch (err) {
                    return await err;
                    //throw new Error(this.$t('ERR_SERVER'))
                }
            },

            toggleActive(id, active) {
                this.curId = id;
                this.loader = true;
                this.fetchToggleActive({
                    id: id, status: active
                })
                    .then(res => {
                        this.curId = '';
                        this.loader = false;
                        if (res.result) {
                            this.loadRobots();
                        } else if (res.error) {
                            this.checkErr(res.error);
                        }
                    })
                    .catch(err => {
                        this.checkErr(err);
                    });
            },
            async fetchToggleActive(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "robots.activate.toggle",
                        "params": {
                            ...params,
                            "token": this.$auth.strategy.token.get()
                        }
                    });
                } catch (err) {
                    return await err;
                    //throw new Error(this.$t('ERR_SERVER'))
                }
            },

            toggleAutotrade(id, active) {
                this.curId = id;
                this.loader = true;
                this.fetchToggleAutotrade({
                    id: id, status: active
                })
                    .then(res => {
                        this.curId = '';
                        this.loader = false;
                        if (res.result) {
                            this.loadRobots();
                        } else if (res.error) {
                            this.checkErr(res.error);
                        }
                    })
                    .catch(err => {
                        this.checkErr(err);
                    });
            },
            async fetchToggleAutotrade(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "robots.autotrade.toggle",
                        "params": {
                            ...params,
                            "token": this.$auth.strategy.token.get()
                        }
                    });
                } catch (err) {
                    return await err;
                    //throw new Error(this.$t('ERR_SERVER'))
                }
            },

            updateData(data) {
                if (data && data.deposit) this.sliderDefault.deposit = data.deposit;
            },

            getYouTubeId(url) {
                const arr = url.split(/(vi\/|v%3D|v=|\/v\/|youtu\.be\/|\/embed\/)/);
                return undefined !== arr[2] ? arr[2].split(/[^\w-]/i)[0] : arr[0];
            }
        }
    }
</script>

<style>
    #modalVPS .modal-header {
        display: none !important;
    }
</style>
