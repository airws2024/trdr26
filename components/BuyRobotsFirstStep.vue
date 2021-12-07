<template>
    <div>
        <client-only>
            <panel :title="$t('ROBOTS_BUY_ROBOT')">
                <div class="row">
                    <div class="col-12"><label class="form-label">{{$t('ROBOTS_YOUR_DEPOSIT')}}</label></div>
                    <div class="col-sm-6">
                        <vue-numeric-input className="form-control fs-13px h-45px w-100 px-3"
                                           v-model="sliderDefault.deposit"
                                           @change="checkInput()"
                                           :min="1"
                                           :max="sliderDefault.max"
                                           :step="1"
                                           :controls="false"></vue-numeric-input>
                        <vue-slider class="mt-3"
                                    v-bind="sliderDefault"
                                    v-model="sliderDefault.deposit"
                                    @drag-start="startDrag()"
                                    @drag-end="endDrag()"
                                    @change="changeDrag()"></vue-slider>
                        <div class="fs-16px fw-bolder mt-3" v-if="info">{{$t('ROBOTS_EXPECTED_PROFIT')}} {{info.percent}}%</div>
                    </div>
                    <div class="col-sm-6 fs-14px" v-html="unescapeHTML($t('ROBOTS_DESCRIPTION.TEXT'))"></div>
                </div>
            </panel>
            <div class="mt-4 row" v-if="tariffs">
                <div class="col-sm-4 mb-4 mb-sm-0" v-for="item in tariffs">
                    <b-card :key="item.id">
                        <b-card-text class="text-center">
                            <div class="fs-28px fw-bolder">{{item.title}}</div>
                            <div class="fs-14px text-center mt-4" v-html="item.description"></div>
                            <div class="fs-30px text-center mt-3">{{item.price}}</div>
                        </b-card-text>

                        <div class="d-flex flex-column align-items-stretch">
                            <b-button variant="primary" @click="nextStep(item.id)" block>{{$t('ROBOTS_BUY_ROBOT')}}</b-button>
                            <b-button class="mt-2" @click="nextStep(item.id, true)" variant="white" block>{{$t('ROBOTS_GET_FREE')}}</b-button>
                        </div>
                    </b-card>
                </div>
            </div>
        </client-only>
    </div>
</template>

<script>
    import {mapGetters} from 'vuex';
    import error from '~/mixins/error.js';
    import text from '~/mixins/text.js';

    export default {
        props: ['data','info','tariffs'],
        mixins: [error, text],
        data() {
            return {
                sliderDefault: {
                    deposit: 1000,
                    min: 1000,
                    max: 10000
                },
                dragged: false
            }
        },
        fetch() {
            this.sliderDefault.min = this.data.min;
            this.sliderDefault.deposit = this.data.deposit;
            this.sliderDefault.max = this.data.max;
        },
        mounted() {
            if (this.$auth && this.$auth.loggedIn) {
                this.$store.dispatch('robots/fetchTariffs', {
                    "lang": this.$i18n.locale,
                    "deposit": this.sliderDefault.deposit,
                    "token": this.$auth.strategy.token.get()
                })
            }
        },
        methods: {
            checkInput() {
                if (this.sliderDefault.deposit < this.sliderDefault.min) this.sliderDefault.deposit = this.sliderDefault.min;
                this.$emit('update', this.sliderDefault);
                this.updateTariffs();
            },
            updateTariffs() {
                if (!this.dragged) {
                    this.$store.dispatch('robots/fetchTariffs', {
                        "lang": this.$i18n.locale,
                        "deposit": this.sliderDefault.deposit,
                        "token": this.$auth.strategy.token.get()
                    })
                }
            },
            startDrag() {
                this.dragged = true;
            },
            changeDrag() {
                this.$emit('update', this.sliderDefault);
            },
            endDrag() {
                this.dragged = false;
                this.$emit('update', this.sliderDefault);
                this.updateTariffs();
            },
            nextStep(id, free) {
                this.$cookies.set('trader-robot-tariff', id, {maxAge: 3600 * 24});
                this.$cookies.set('trader-robot-deposit', this.sliderDefault.deposit, {maxAge: 3600 * 24});
                if (free) this.$cookies.set('trader-robot-free', true, {maxAge: 3600 * 24});
                this.$router.push('/robots/buy/connection/');
            }
        }
    }
</script>
