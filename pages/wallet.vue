<template>
    <div>
        <!-- BEGIN breadcrumb -->
        <ol class="breadcrumb float-xl-end">
            <li class="breadcrumb-item">
                <nuxt-link to="/">{{$t('TITLE_MAIN')}}</nuxt-link>
            </li>
            <li class="breadcrumb-item active">{{$t('WALLET')}}</li>
        </ol>
        <!-- END breadcrumb -->
        <div class="h1 page-header">{{$t('WALLET')}}</div>
        <div class="mb-50px">
            <client-only>
                <panel v-if="items" @reload="reload()" :reload="reloaded">
                    <template slot="header">
                        <Apply :postfix="'_wallet'"/>
                        <!-- <button class="btn btn-primary px-4 me-sm-3" @click="showModalAdd()">
                             {{$t('WALLET_ADD')}}
                         </button>-->
                        <button class="btn btn-white px-4 me-sm-3 "
                                @click="user && user.has_telegram ? showModalWithdraw() : showTelegramAcceptMessage()">
                            {{$t('WALLET_WITHDRAW')}}
                        </button>
                        <button class="btn btn-white px-4 me-sm-3"
                                @click="user && user.has_telegram ? $bvModal.show('modalTransfer') : showTelegramAcceptMessage()">
                            {{$t('WALLET_TRANSFER')}}
                        </button>
                    </template>
                    <div class="vgt-wrap">
                        <div class="vgt-inner-wrap">
                            <div class="vgt-global-search align-items-center justify-content-between flex-wrap px-0 pt-0 mt--10px">
                                <b-form-group v-slot="{ ariaDescribedby }" class="me-sm-4 mt-10px">
                                    <b-form-radio-group
                                            id="btn-radios-1"
                                            v-model="serverParams.columnFilters.period"
                                            :options="[
                                                {text: $t('DAY'), value: 'day'},
                                                {text: $t('WEEK'), value: 'week'},
                                                {text: $t('MONTH'), value: 'month'},
                                                {text: $t('YEAR'), value: 'year'},
                                            ]"
                                            button-variant="outline-default"
                                            name="radios-btn-default"
                                            @change="serverParams.page = 1,resetFilter('date'),loadItems()"
                                            buttons
                                    ></b-form-radio-group>
                                </b-form-group>
                                <b-form-group v-slot="{ ariaDescribedby }" class="me-sm-4 mt-10px">
                                    <!--income + referral--->
                                    <b-form-radio-group
                                            id="btn-radios-1"
                                            v-model="serverParams.columnFilters.type"
                                            :options="[
                                                {text: $t('ALL'), value: ''},
                                                {text: $t('INCOME'), value: 'referral'},
                                                {text: $t('EXPENSE'), value: 'income'},
                                                {text: $t('OUTPUT'), value: 'output'},
                                                {text: $t('INPUT'), value: 'input'},
                                            ]"
                                            button-variant="outline-default"
                                            name="radios-btn-default"
                                            @change="serverParams.page = 1,loadItems()"
                                            buttons
                                    ></b-form-radio-group>
                                </b-form-group>
                                <div class="d-md-none  w-100 mt-5px"></div>
                                <div class="form-check mt-10px">
                                    <input class="form-check-input"
                                           type="checkbox"
                                           @change="serverParams.page = 1,loadItems()"
                                           v-model="serverParams.columnFilters.referal"/>
                                    <label class="form-check-label">
                                        {{$t('REFERRAL_COMMUNICATION')}}
                                    </label>
                                </div>
                                <div class="d-md-none  w-100 mt-5px"></div>
                                <div class="d-flex align-items-center mt-10px">
                                    <v-date-picker
                                            v-model="range"
                                            :max-date='new Date()'
                                            :masks="masks"
                                            @input="serverParams.page = 1,resetFilter('period'),setDates()"
                                            is-range>
                                        <template v-slot="{ inputValue, inputEvents, isDragging }">
                                            <div class="d-flex justify-content-start align-items-center">
                                                <div class="position-relative flex-1">
                                                    <svg class="w-1 h-100 mx-2 position-absolute pointer-events-none"
                                                         fill="none"
                                                         stroke-linecap="round"
                                                         stroke-linejoin="round"
                                                         stroke-width="2"
                                                         viewBox="0 0 24 24"
                                                         stroke="#6c757d">
                                                        <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                                    </svg>
                                                    <input class="form-control ps-30px"
                                                           :placeholder="$t('DATE_START')"
                                                           :class="isDragging ? 'text-gray-600' : 'text-gray-900'"
                                                           :value="inputValue.start"
                                                           v-on="inputEvents.start"/>
                                                </div>
                                                <span class="flex-shrink-0 m-2">
                                                  <svg class="w-1 h-1" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round"
                                                          stroke-linejoin="round"
                                                          stroke-width="2"
                                                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                                                          stroke="#6c757d"/>
                                                  </svg>
                                                </span>
                                                <div class="position-relative flex-1">
                                                    <svg class="w-1 h-100 mx-2 position-absolute pointer-events-none"
                                                         fill="none"
                                                         stroke-linecap="round"
                                                         stroke-linejoin="round"
                                                         stroke-width="2"
                                                         viewBox="0 0 24 24"
                                                         stroke="#6c757d">
                                                        <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                                    </svg>
                                                    <input class="form-control flex-grow ps-30px"
                                                           :placeholder="$t('DATE_END')"
                                                           :class="isDragging ? 'text-gray-600' : 'text-gray-900'"
                                                           :value="inputValue.end"
                                                           v-on="inputEvents.end"/>
                                                </div>
                                            </div>
                                        </template>
                                    </v-date-picker>
                                </div>
                            </div>
                        </div>
                        <vue-good-table mode="remote"
                                        styleClass="table table-hover mb-0 text-inverse"
                                        :columns="[
                                            {
                                                label: $t('WALLET_TYPE'),
                                                field: 'type',
                                            },
                                            {
                                                label: $t('WALLET_SENDER'),
                                                field: 'sender',
                                            },
                                            {
                                                label: $t('WALLET_RECEIVER'),
                                                field: 'recipient',
                                            },
                                            {
                                                label: $t('WALLET_BASIS'),
                                                field: 'basis',
                                            },
                                            {
                                                label: $t('WALLET_ADDED'),
                                                field: 'date_add',
                                                type: 'date',
                                                dateInputFormat: 'dd.MM.yyyy HH:mm:ss',
                                                dateOutputFormat: 'dd.MM.yyyy',
                                                formatFn: (value) => {
                                                    return !!value && value !== '' ? $moment(value, 'MM.DD.YYYY').format('DD.MM.YYYY') : '-'
                                                }
                                            },
                                            {
                                                label: $t('WALLET_COMPLETE'),
                                                field: 'date_due',
                                                type: 'date',
                                                dateInputFormat: 'dd.MM.yyyy HH:mm:ss',
                                                dateOutputFormat: 'dd.MM.yyyy',
                                                formatFn: (value) => {
                                                    return !!value && value !== '' ? $moment(value, 'MM.DD.YYYY').format('DD.MM.YYYY') : '-'
                                                }
                                            },
                                            {
                                                label: $t('LINK_TRON'),
                                                field: 'tron_scan'
                                            },
                                            {
                                                label: $t('WALLET_REFERRALS'),
                                                field: 'referrals',
                                            },
                                            {
                                                label: $t('WALLET_SUM'),
                                                field: 'sum',
                                                formatFn: value => value + ' USDT'
                                            },
                                            {
                                                label: $t('WALLET_STATUS'),
                                                field: 'status'
                                            },
                                            {
                                                label: '',
                                                field: 'cancel',
                                                width: '140px'
                                            }
                                        ]"
                                        :rows="itemsWallet && itemsWallet.length ? itemsWallet : []"
                                        :sort-options="{
                                            enabled: false
                                        }"
                                        :totalRows="count_elements"
                                        :pagination-options="{
                                            enabled: true,
                                            perPage: this.serverParams.perPage,
                                            position: 'bottom',
                                            perPageDropdownEnabled: false,
                                            dropdownAllowAll: false,
                                            setCurrentPage: this.serverParams.page,
                                            jumpFirstOrLast : true,
                                            firstLabel : $t('PAGINATION_FIRST_PAGE'),
                                                lastLabel : $t('PAGINATION_LAST_PAGE'),
                                            nextLabel: $t('PAGINATION_NEXT'),
                                            prevLabel: $t('PAGINATION_PREV'),
                                            rowsPerPageLabel: $t('PAGINATION_ROWS_PER_PAGE'),
                                            ofLabel: $t('PAGINATION_OF'),
                                            pageLabel: $t('PAGINATION_PAGE'), // for 'pages' mode
                                            allLabel: $t('PAGINATION_ALL'),
                                        }"
                                        @on-page-change="onPageChange"
                                        @on-sort-change="onSortChange"
                                        @on-column-filter="onColumnFilter"
                                        @on-per-page-change="onPerPageChange">
                            <template slot="table-row" slot-scope="props">
                                <span v-if="props.column.field === 'telegram'">
                                  <a v-if="props.row.telegram !== '-'" target="_blank" :href="'https://t.me/' + props.row.telegram">@{{props.row.telegram}}</a>
                                    <span v-else>-</span>
                                </span>
                                <span v-else-if="props.column.field === 'referrals'">
                                    <template
                                            v-if="props.row.referrals && Array.isArray(props.row.referrals) && props.row.referrals.length">
                                        <span class="referral-item" v-for="(item, index) in props.row.referrals">
                                            <span class="badge bg-light text-black fs-12px" :key="'tooltip-target-' + index"
                                                  :id="'tooltip-target-' + item.id + '_' + props.row.random">{{item.login}}</span>
                                            <b-tooltip :target="'tooltip-target-' + props.row.id" triggers="hover">
                                                <div v-if="item.fio">{{item.fio}}</div>
                                                <div v-if="item.email">{{item.email}}</div>
                                                <div v-if="item.phone">{{item.phone}}</div>
                                                <div v-if="item.date_register">{{$t('ACCRUALS_REGISTER')}}: {{item.date_register}}</div>
                                            </b-tooltip>
                                            <i v-if="index < props.row.referrals.length - 1" class="fas fa-chevron-right mx-1"></i>
                                        </span>
                                    </template>
                                    <span v-else>
                                      {{props.formattedRow[props.column.field]}}
                                    </span>
                                </span>
                                <span v-else-if="props.column.field === 'tron_scan'">
                                  <a v-if="props.row.tron_scan !== '-'" target="_blank" :href="props.row.tron_scan">{{props.row.tron_scan_hash}}</a>
                                  <span v-else>-</span>
                                </span>
                                <span v-else-if="props.column.field === 'status'">
                                    <template v-if="user && user.id === props.row.sender_id">
                                        <a class="text-orange" @click="setTimerOperationCheck(props.row.telegram_hash)" href="javascript:void(0)" v-if="props.row.status_code === 'waiting_confirm'">{{props.formattedRow[props.column.field]}}</a>
                                        <template v-else-if="props.row.status_code === 'waiting'">
                                            <a v-if="props.row.hash" class="text-orange" @click="sum = props.row.sum_cents,modalWallet = props.row.wallet,hashAdd=props.row.hash,setTimerCheck(),$bvModal.show('modalApplyCheck')" href="javascript:void(0)">{{props.formattedRow[props.column.field]}}</a>
                                            <span v-else class="text-orange">{{props.formattedRow[props.column.field]}}</span>
                                        </template>
                                        <span class="text-green" v-else-if="props.row.status_code === 'confirmed'">{{props.formattedRow[props.column.field]}}</span>
                                        <span class="text-gray-500" v-else-if="props.row.status_code === 'canceled'">{{props.formattedRow[props.column.field]}}</span>
                                        <span class="text-green" v-else>{{props.formattedRow[props.column.field]}}</span>
                                    </template>
                                    <template v-else>
                                        <span class="text-orange" v-if="props.row.status_code === 'waiting_confirm'">{{props.formattedRow[props.column.field]}}</span>
                                        <span class="text-orange" v-else-if="props.row.status_code === 'waiting'">{{props.formattedRow[props.column.field]}}</span>
                                        <span class="text-green" v-else-if="props.row.status_code === 'confirmed'">{{props.formattedRow[props.column.field]}}</span>
                                        <span class="text-gray-500" v-else-if="props.row.status_code === 'canceled'">{{props.formattedRow[props.column.field]}}</span>
                                        <span class="text-green" v-else>{{props.formattedRow[props.column.field]}}</span>
                                    </template>
                                </span>
                                <span v-else-if="props.column.field === 'cancel'">
                                    <Cancel v-if="props.row.hash &&
                                    (props.row.type_code === 'income'||props.row.type_code === 'input') &&
                                     props.row.status_code === 'waiting' &&
                                     (user && user.id === props.row.sender_id)"
                                            postfix="cancel"
                                            @beforeUpdate="reloaded = true"
                                            @update="reloaded = false,loadItems()"
                                            :no_telegram="true"
                                            :fetch_address="'finance.balance.cancel'"
                                            :hash="props.row.hash"/>
                                </span>
                                <span v-else>
                                  {{props.formattedRow[props.column.field]}}
                                </span>
                            </template>
                            <template slot="pagination-bottom" slot-scope="props">
                                <div class="pagination mt-3" v-if="pages.length">
                                    <div :class="'page-item' + (prevPage ? '' : ' disabled')">
                                        <a href="#" @click.prevent="pageChange(prevPage)" class="page-link">«</a>
                                    </div>
                                    <div :class="'page-item' + (page.active ? ' active' : '')" v-for="(page, index) in pages"
                                         :key="index + '_page'">
                                        <a href="#" @click.prevent="pageChange(page.page)" class="page-link">{{page.page}}</a>
                                    </div>
                                    <div :class="'page-item' + (nextPage ? '' : ' disabled')">
                                        <a href="#" @click.prevent="pageChange(nextPage)" class="page-link">»</a>
                                    </div>
                                </div>
                                <span v-else></span>
                            </template>
                        </vue-good-table>
                    </div>
                </panel>

                <b-modal id="modalTransfer" size="sm" centered>
                    <template slot="modal-header">
                        <h4 class="modal-title w-100 text-center">{{$t('WALLET_TRANSFER_TITLE')}}</h4>
                        <a class="btn-close" @click="$bvModal.hide('modalTransfer')"></a>
                    </template>
                    <p class="text-gray fs-13px">{{$t('WALLET_TRANSFER_MESSAGE')}}</p>
                    <ValidationObserver tag="form" @submit.prevent="transferSubmit()" ref="transferobserver" v-slot="{ invalid }"
                                        method="GET">
                        <ValidationProvider ref="formTransfer_sum" tag="div" class="form-floating mb-10px" :name="$t('WALLET_TRANSFER_SUM')"
                                            :rules="'required|numeric' + (user && user.sum ? '|max_value:' + user.sum : '')"
                                            v-slot="{ errors }">
                            <input type="text"
                                   class="form-control fs-13px h-45px"
                                   :class="errors.length ? 'has-error' : ''"
                                   :placeholder="$t('WALLET_TRANSFER_SUM')"
                                   id="sum"
                                   @input="checkValidate('formTransfer','sum')"
                                   @change="checkValidate('formTransfer','sum')"
                                   v-model="formTransfer.sum"/>
                            <label for="sum" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('WALLET_TRANSFER_SUM')}}</label>
                        </ValidationProvider>
                        <ValidationProvider ref="formTransfer_login" tag="div" class="form-floating mb-0"
                                            :name="$t('WALLET_TRANSFER_RECEIVER')"
                                            rules="required" v-slot="{ errors }">
                            <input type="text"
                                   :placeholder="$t('WALLET_TRANSFER_RECEIVER')"
                                   class="form-control fs-13px h-45px"
                                   :class="errors.length ? 'has-error' : ''"
                                   @input="checkValidate('formTransfer','login')"
                                   @change="checkValidate('formTransfer','login')"
                                   id="login"
                                   v-model="formTransfer.login"/>
                            <label for="login"
                                   class="d-flex align-items-center text-gray-600 fs-13px">{{$t('WALLET_TRANSFER_RECEIVER')}}</label>
                        </ValidationProvider>
                    </ValidationObserver>
                    <div slot="modal-footer" class="w-100">
                        <button type="button" @click="transferSubmit()" class="btn btn-success d-block w-100 h-45px btn-lg">
                            {{$t('WALLET_TRANSFER_SEND')}}
                        </button>
                    </div>
                </b-modal>

                <b-modal id="modalWithdraw" size="sm" centered>
                    <template slot="modal-header">
                        <h4 class="modal-title w-100 text-center">{{$t('WALLET_WITHDRAW_TITLE')}}</h4>
                        <a class="btn-close" @click="$bvModal.hide('modalWithdraw')"></a>
                    </template>
                    <ValidationObserver tag="form" @submit.prevent="withdrawSubmit()" ref="withdrawobserver" v-slot="{ invalid }"
                                        method="GET">
                        <ValidationProvider ref="formWithdraw_pay_system_id" tag="div" class="form-floating mb-10px"
                                            :name="$t('WALLET_WITHDRAW_PAYMENTS')" rules="required" v-slot="{ errors }">
                            <v-select
                                    :clearable="false"
                                    :class="errors.length ? 'h-45px has-error' : 'h-45px'"
                                    :placeholder="$t('WALLET_WITHDRAW_PAYMENTS')"
                                    :searchable="false"
                                    :filterable="false"
                                    :options="paymentList"
                                    v-model="formWithdraw.pay_system_id"
                                    @change="checkValidate('formWithdraw','pay_system_id')"></v-select>
                        </ValidationProvider>

                        <ValidationProvider ref="formWithdraw_sum" tag="div" class="form-floating mb-10px" :name="$t('WALLET_WITHDRAW_SUM')"
                                            :rules="'required'"
                                            v-slot="{ errors }">
                            <input type="text"
                                   class="form-control fs-13px h-45px"
                                   :class="errors.length ? 'has-error' : ''"
                                   :placeholder="$t('WALLET_WITHDRAW_SUM')"
                                   id="sum2"
                                   @input="checkValidate('formWithdraw','sum')"
                                   @change="checkValidate('formWithdraw','sum')"
                                   v-model="formWithdraw.sum"/>
                            <label for="sum2" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('WALLET_WITHDRAW_SUM')}}</label>
                        </ValidationProvider>

                        <ValidationProvider ref="formWithdraw_wallet" tag="div" class="form-floating" :name="$t('WALLET_WITHDRAW_WALLET')"
                                            :rules="'required'"
                                            v-slot="{ errors }">
                            <input type="text"
                                   class="form-control fs-13px h-45px"
                                   :class="errors.length ? 'has-error' : ''"
                                   :placeholder="$t('WALLET_WITHDRAW_WALLET')"
                                   id="wallet"
                                   @input="checkValidate('formWithdraw','wallet')"
                                   @change="checkValidate('formWithdraw','wallet')"
                                   v-model="formWithdraw.wallet"/>
                            <label for="wallet"
                                   class="d-flex align-items-center text-gray-600 fs-13px">{{$t('WALLET_WITHDRAW_WALLET')}}</label>
                        </ValidationProvider>
                    </ValidationObserver>
                    <div slot="modal-footer" class="w-100">
                        <button type="button" @click="withdrawSubmit()" class="btn btn-success d-block w-100 h-45px btn-lg">
                            {{$t('WALLET_WITHDRAW_SEND')}}
                        </button>
                    </div>
                </b-modal>

                <b-modal id="modalTelegram" size="sm" centered>
                    <template slot="modal-header">
                        <h4 class="modal-title w-100 text-center">
                            <b>{{$t('AUTH_SEND_CODE_TITLE_1')}}<br/>@{{botName}}</b><br/>
                            <small class="fs-13px">{{$t('AUTH_SEND_CODE_TITLE_2')}}</small><br/>
                            <b v-html="$t('AUTH_SEND_CODE_TITLE_3')"></b>
                        </h4>
                        <a class="btn-close" @click="$bvModal.hide('modalTelegram')"></a>
                    </template>
                    <div class="input-group flex-nowrap align-items-stretch" ref="modalTelegram">
                        <div class="form-floating w-100">
                            <input type="text"
                                   class="form-control form-control-right fs-13px h-45px"
                                   v-model="botCode"
                                   :placeholder="$t('AUTH_SEND_CODE_BOT')"
                                   readonly
                                   id="code"/>
                            <label for="code" class="d-flex align-items-center text-gray-600 fs-13px">{{$t('AUTH_SEND_CODE_BOT')}}</label>
                        </div>
                        <button type="button" class="btn btn-default btn-group-left fs-14px"
                                @click="copyCode">
                            <i class="fas fa-paste"></i>
                        </button>
                    </div>
                    <div slot="modal-footer" class="w-100">
                        <a :href="'tg://resolve?domain=' + botName + '&start=' + botCode"
                           class="d-flex align-items-center justify-content-center btn btn-indigo d-block w-100 h-45px btn-lg">
                            {{$t('AUTH_SEND_CODE_OPEN_TELEGRAM')}}
                        </a>
                    </div>
                </b-modal>

                <b-modal class="swal2-modal" :id="'modalApplyCheck'" size="lg" centered>
                    <template slot="modal-header">
                        <span></span>
                    </template>
                    <div class="swal2-icon swal2-icon-show" style="display: flex;"><div class="swal2-icon-content"><svg width="64px" height="64px" viewBox="0 0 128 128" xml:space="preserve"><g><path fill="#00acac" d="M109.25 55.5h-36l12-12a29.54 29.54 0 0 0-49.53 12H18.75A46.04 46.04 0 0 1 96.9 31.84l12.35-12.34v36zm-90.5 17h36l-12 12a29.54 29.54 0 0 0 49.53-12h16.97A46.04 46.04 0 0 1 31.1 96.16L18.74 108.5v-36z"></path><animateTransform
                            attributeName="transform" type="rotate" from="0 64 64" to="360 64 64" dur="1280ms"
                            repeatCount="indefinite"></animateTransform></g></svg></div></div>
                    <h2 class="swal2-title" id="swal2-title" style="display: block;">{{$t('PAY_WAITING')}}</h2>
                    <div class="swal2-text">
                        <div class="text-gray-800 fs-14px pt-2 px-sm-5" v-html="unescapeHTML($t('ADD_WALLET_TEXT.TEXT', {sum: this.sum, address: this.modalWallet}))">
                        </div>
                        <div class="d-flex align-items-center flex-column mt-4">
                            <div class="qr">
                                <qrcode-vue :value="modalWallet" :size="125"></qrcode-vue>
                            </div>
                            <div class="fs-12px mt-2 text-center">{{$t('WALLET_ADD_QR')}}</div>
                        </div>
                    </div>
                    <div class="swal2-actions">
                        <button type="button" class="btn btn-success" @click="$bvModal.hide('modalApplyCheck')">
                            {{$t('CLOSE')}}
                        </button>
                    </div>
                    <div slot="modal-footer" class="w-100">
                        <span></span>
                    </div>
                </b-modal>

            </client-only>
        </div>
        <notifications group="foo"/>
    </div>
</template>

<script>
    import {mapGetters} from 'vuex';
    import QrcodeVue from 'qrcode.vue'
    import Apply from '../components/Apply'
    import Cancel from '../components/Cancel'
    import error from '~/mixins/error.js';
    import text from '~/mixins/text.js';

    export default {
        mixins: [error, text],
        components: {QrcodeVue, Apply, Cancel},
        data() {
            return {
                reloaded: false,
                botName: 'trade_authorizer_bot',
                botCode: '',
                successPay: false,
                timer: null,
                timerOperation: null,
                qr: '',
                hashAdd: '',
                serverParams: {
                    columnFilters: {
                        referal: '',
                        period: 'year',
                        type: '',
                        date: ['', '']
                    },
                    search: "",
                    page: 1,
                    perPage: 20
                },
                masks: {
                    input: 'DD.MM.YYYY',
                },
                range: {
                    start: '',
                    end: ''
                },
                err: {
                    formTransfer: {
                        sum: false,
                        login: false
                    },
                    formWithdraw: {
                        sum: false,
                        wallet: false,
                        pay_system_id: false
                    },
                },
                formTransfer: {
                    sum: '',
                    login: ''
                },
                formWithdraw: {
                    sum: '',
                    pay_system_id: '',
                    wallet: ''
                },
                sum: '',
                modalWallet: '',
            }
        },
        computed: {
            ...mapGetters({
                user: 'user/user',
                items: 'finance.wallet/items',
                count_pages: 'finance.wallet/count_pages',
                count_elements: 'finance.wallet/count_elements',
                payments: 'finance.wallet/payments',
            }),
            pages() {
                let items = [], count = Math.ceil(this.count_elements / this.serverParams.perPage);
                if (count > 1) {
                    for (let i = 1, l = count; i <= l; i++) {
                        items.push({
                            page: i,
                            active: i === this.serverParams.page
                        });
                    }
                }

                return items;
            },
            prevPage() {
                return this.serverParams.page > 1 ? this.serverParams.page - 1 : false;
            },
            nextPage() {
                return this.serverParams.page < this.pages.length ? this.serverParams.page + 1 : false;
            },
            wallet() {
                this.formAdd.wallet = this.user && this.user.wallet ? this.user.wallet : '';
                return this.user && this.user.wallet ? this.user.wallet : ''
            },
            types() {
                return {
                    "income": this.$t('EXPENSE'),
                    "expense": this.$t('INCOME'),
                    "input": this.$t('INPUT'),
                    "output": this.$t('OUTPUT'),
                    "referral": this.$t('REFERRAL_PAYOUT'),
                }
            },
            statusList() {
                return {
                    "waiting_confirm": this.$t('WALLET_WAITING_CONFIRM'),
                    "waiting": this.$t('WALLET_WAITING'),
                    "confirmed": this.$t('WALLET_CONFIRMED'),
                    "completed": this.$t('WALLET_COMPLETED'),
                    "canceled": this.$t('WALLET_CANCELED'),
                }
            },
            basisList() {
                return {
                    "withdraw": this.$t('WALLET_BASIS_WITHDRAW'),
                    "cancel": this.$t('WALLET_BASIS_CANCEL'),
                    "transfer": this.$t('WALLET_BASIS_TRANSFER'),
                    "robot_buy": this.$t('WALLET_BASIS_ROBOT_BUY'),
                    "input": this.$t('WALLET_BASIS_INPUT'),
                    "referral": this.$t('WALLET_BASIS_REFERRAL'),
                    "robot_upgrade": this.$t('WALLET_BASIS_ROBOT_UPGRADE'),
                }
            },
            paymentList() {
                return this.payments && this.payments.length ? this.payments.map(item => {
                    return {
                        label: item.name,
                        value: item.id
                    }
                }) : []
            },
            itemsWallet() {
                return this.items && this.items.length ? this.items.map(item => {
                    let date_add = item.date_add.split('.');
                    if (date_add && Array.isArray(date_add) && date_add.length === 3) {
                        date_add = date_add[1] + '.' + date_add[0] + '.' + date_add[2];
                    } else {
                        date_add = '';
                    }
                    let date_due = item.date_due.split('.');
                    if (date_due && Array.isArray(date_due) && date_due.length === 3) {
                        date_due = date_due[1] + '.' + date_due[0] + '.' + date_due[2];
                    } else {
                        date_due = '';
                    }
                    console.log(this.basisList[item.basis])
                    return {
                        ...item,
                        basis: this.basisList[item.basis] ? this.basisList[item.basis] : '-',
                        status_code: item.status,
                        status: this.statusList[item.status] ? this.statusList[item.status] : '-',
                        type_code: item.type,
                        type: this.types[item.type],
                        tron_scan: item.tron_scan_hash ? 'https://tronscan.org/#/transaction/' + item.tron_scan_hash : '-',
                        date_add: date_add,
                        date_due: date_due,
                        referrals: item.referrals.length ? item.referrals : '-',
                        random: Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
                    }
                }) : []
            }
        },
        fetch() {
        },
        mounted() {
            this.$root.$on('bv::modal::hide', (bvEvent, modalId) => {
                this.clearTimerCheck();
            })
            if (this.$auth && this.$auth.loggedIn) {
                this.loadItems(true);
            }
        },
        destroyed() {
            this.clearTimerOperationCheck();
        },
        methods: {
            getUser() {
                let params = {
                    "id": 1,
                    "jsonrpc": "2.0",
                    "method": "user.info",
                    "params": {
                        "token": this.$auth.strategy.token.get()
                    }
                };
                this.$store.dispatch('user/fetchUser', params).then(res => {
                    this.checkErr(res.error);
                });
            },

            copyCode() {
                this.$copyText(this.botCode, this.$refs.modalTelegram).then((e) => {
                    this.$notify({
                        group: 'foo',
                        title: this.$t('AUTH_CODE_COPY')
                    });
                    console.log('ok')
                }, (e) => {
                    this.$notify({
                        group: 'foo',
                        title: this.$t('AUTH_CODE_NOT_COPY')
                    });
                    console.log('fail')
                })
            },
            checkValidate: function (form, name) {
                const provider = this.$refs[form + '_' + name];
                if (provider && provider.validate) {
                    provider.validate().then(field => {
                        if (this.err[form] && this.err[form][name]) {
                            this.err[form][name] = field.valid;
                        }
                    })
                }
            },

            async transferSubmit() {
                const isValid = await this.$refs.transferobserver.validate();
                if (isValid) {
                    this.transferSubmitRequest(this.formTransfer)
                        .then(res => {
                            if (res.result) {
                                this.$bvModal.hide('modalTransfer');
                                this.formTransfer = {
                                    sum: '',
                                    login: ''
                                };
                                this.serverParams.page = 1;
                                this.loadItems();
                                this.setTimerOperationCheck(res.result, 'transfer');
                            } else if (res.error) {
                                this.checkErr(res.error);
                            }
                        })
                        .catch(err => {
                            this.checkErr(err);
                        });
                }
            },
            async transferSubmitRequest(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "finance.balance.transfer",
                        "params": {
                            ...params,
                            "token": this.$auth.strategy.token.get()
                        }
                    });
                } catch (err) {
                    //return await err;
                    throw new Error(this.$t('ERR_SERVER'))
                }
            },

            async withdrawSubmit() {
                const isValid = await this.$refs.withdrawobserver.validate();
                if (isValid) {
                    let params = JSON.parse(JSON.stringify(this.formWithdraw));
                    if (params.pay_system_id) params.pay_system_id = params.pay_system_id.value;
                    this.withdrawSubmitRequest(params)
                        .then(res => {
                            if (res.result) {
                                this.$bvModal.hide('modalWithdraw');
                                this.formWithdraw = {
                                    sum: '',
                                    pay_system_id: '',
                                    wallet: ''
                                };
                                this.serverParams.page = 1;
                                this.loadItems();
                                this.setTimerOperationCheck(res.result);
                            } else if (res.error) {
                                this.checkErr(res.error);
                            }
                        })
                        .catch(err => {
                            this.checkErr(err);
                        });
                }
            },
            async withdrawSubmitRequest(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "finance.balance.withdraw",
                        "params": {
                            ...params,
                            "token": this.$auth.strategy.token.get()
                        }
                    });
                } catch (err) {
                    //return await err;
                    throw new Error(this.$t('ERR_SERVER'))
                }
            },

            clearTimerOperationCheck: function () {
                clearInterval(this.timerOperation);
            },
            setTimerOperationCheck: function (code) {
                this.clearTimerOperationCheck();
                this.botCode = code;
                this.$bvModal.show('modalTelegram');
                this.timerOperation = setInterval(() => {
                    this.sendOperationCheck(code);
                }, 3000);
            },
            sendOperationCheck(code, type) {
                this.fetchOperationCheck({
                    "token": this.$auth.strategy.token.get(),
                    "hash": code
                }).then((res) => {
                    if (res.result) {
                        if (res.result !== 'expired') {
                            this.getUser();
                        }
                        this.clearTimerOperationCheck();
                        this.serverParams.page = 1;
                        this.loadItems();
                        this.$bvModal.hide('modalTelegram');
                        this.$swal({
                            text: res.result === 'expired' ? this.$t('TRANSACTION_EXPIRED') : this.$t('WALLET_ADD_TITLE_COMPLETE'),
                            type: res.result === 'expired' ? 'warning' : 'success',
                            icon: res.result === 'expired' ? 'warning' : 'success',
                            showCancelButton: false,
                            buttonsStyling: false,
                            confirmButtonText: this.$t('CLOSE'),
                            confirmButtonClass: res.result === 'expired' ? 'btn btn-warning' : 'btn btn-success',
                        }).then((result) => {
                        })
                    }
                })
            },
            async fetchOperationCheck(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "finance.telegram.check",
                        "params": params
                    });
                } catch (err) {
                    return err
                    //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
                }
            },

            showModalWithdraw() {
                let params = {
                    "token": this.$auth.strategy.token.get()
                };
                this.$store.dispatch('finance.wallet/fetchPayments', params).then(res => {
                    if (res.result) {
                        if (res.result[0]) this.formWithdraw.pay_system_id = {
                            label: res.result[0].name,
                            value: res.result[0].id
                        };
                        this.$bvModal.show('modalWithdraw');
                    }
                });
            },
            showModalAdd() {
                let params = {
                    "token": this.$auth.strategy.token.get()
                };
                this.$store.dispatch('finance.wallet/fetchPayments', params).then(res => {
                    if (res.result) {
                        if (res.result[0]) this.formAdd.pay_system_id = {
                            label: res.result[0].name,
                            value: res.result[0].id
                        };
                        this.$bvModal.show('modalAdd');
                    }
                });
            },

            setDates() {
                this.serverParams.columnFilters.date[0] = this.range && this.range.start ? this.$moment(this.range.start).format('DD.MM.YYYY') : '';
                this.serverParams.columnFilters.date[1] = this.range && this.range.end ? this.$moment(this.range.end).format('DD.MM.YYYY') : '';
                this.loadItems();
            },

            updateParams(newProps) {
                this.serverParams = Object.assign({}, this.serverParams, newProps);
            },
            onPageChange(params) {
                console.log(params)
                this.updateParams({page: params.currentPage});
                this.loadItems();
            },
            pageChange(page) {
                this.updateParams({page: page});
                this.loadItems();
            },
            onPerPageChange(params) {
                console.log(params)
                this.updateParams({perPage: params.currentPerPage});
                this.loadItems();
            },
            onSortChange(params) {
                console.log(params)
                if (this.columns[params.columnIndex]) {
                    this.updateParams({
                        sort: [{
                            type: params.sortType,
                            field: this.columns[params.columnIndex].field,
                        }],
                    });
                    this.loadItems();
                }
            },
            onSearch() {
                this.loadItems();
            },

            onColumnFilter(params) {
                this.updateParams(params);
                this.loadItems();
            },
            resetFilter(type) {
                switch (type) {
                    case 'date':
                        this.serverParams.columnFilters.date[0] = ''
                        this.serverParams.columnFilters.date[1] = ''
                        this.range = {
                            start: '',
                            end: ''
                        }
                        break;
                    case 'period':
                        this.serverParams.columnFilters.period = 'year'
                        break;
                }
            },

            loadItems(firstLoad) {
                let params;
                if (firstLoad) {
                    params = {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "finance.transactions.list",
                        "params": {
                            "token": this.$auth.strategy.token.get()
                        }
                    };
                } else {
                    let filter = JSON.parse(JSON.stringify(this.serverParams.columnFilters));
                    if (filter.type === 'income') {
                        filter.type = ['income', 'expense'];
                    } else if (filter.type === 'referral') {
                        filter.type = ['referral', 'expense'];
                    } else {
                        filter.type = filter.type === '' ? '' : [filter.type];
                    }
                    params = {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "finance.transactions.list",
                        "params": {
                            "page_limit": this.serverParams.perPage,
                            "page": this.serverParams.page,
                            "query": this.serverParams.search,
                            "filter": filter,
                            "token": this.$auth.strategy.token.get()
                        }
                    };
                }
                this.reloaded = true;
                this.$store.dispatch('finance.wallet/fetchTransactions', params).then(res => {
                    this.reloaded = false;
                    this.checkErr(res.error);
                });
            },

            reload() {
                this.serverParams = {
                    columnFilters: {
                        referal: '',
                        period: 'year',
                        type: '',
                        date: ['', '']
                    },
                    search: "",
                    page: 1,
                    perPage: 20
                };
                this.range = {
                    start: '',
                    end: ''
                }
                this.loadItems(true);
            },

            showTelegramAcceptMessage() {
                this.$swal({
                    text: this.$t('TELEGRAM_ACCEPT_MESSAGE'),
                    type: 'info',
                    icon: 'info',
                    showCancelButton: false,
                    buttonsStyling: false,
                    confirmButtonText: this.$t('GO_TO_PROFILE'),
                    confirmButtonClass: 'btn btn-info',
                }).then((result) => {
                    if (result.isConfirmed) {
                        this.$router.push('/profile/');
                    }
                })
            },

            clearTimerCheck: function () {
                clearInterval(this.timer);
            },
            setTimerCheck: function () {
                this.clearTimerCheck();
                this.timer = setInterval(() => {
                    this.sendCheck();
                }, 3000);
            },
            sendCheck() {
                this.fetchCheck({
                    "token": this.$auth.strategy.token.get(),
                    "hash": this.hashAdd
                }).then((res) => {
                    if (res.result) {
                        if (res.result !== 'expired') {
                            this.getUser();
                        }
                        this.$bvModal.hide('modalApplyCheck');
                        this.clearTimerCheck();
                        this.hashAdd = '';
                        this.$swal({
                            text: res.result === 'expired' ? this.$t('TRANSACTION_EXPIRED') : this.$t('WALLET_ADD_TITLE_COMPLETE'),
                            icon: res.result === 'expired' ? 'warning' : 'success',
                            type: res.result === 'expired' ? 'warning' : 'success',
                            buttonsStyling: false,
                            showCancelButton: false,
                            confirmButtonText: this.$t('CLOSE'),
                            confirmButtonClass: res.result === 'expired' ? 'btn btn-warning' : 'btn btn-success',
                        }).then((result) => {
                        })
                    }
                })
            },
            async fetchCheck(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "finance.balance.check",
                        "params": params
                    });
                } catch (err) {
                    return err
                    //throw new Error('Внутреняя ошибка сервера, сообщите администратору')
                }
            },
        }
    }
</script>
