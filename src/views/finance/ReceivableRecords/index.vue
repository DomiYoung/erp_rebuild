<template>
  <div>
    <div class="app-container padding-10-container">
      <div v-if="multipleSelection.length === 0" class="filter-container">
        <AdvancedSearch
          ref="advancedSearch"
          class="filter-item search mg_bom_20"
          @clearQuery="clearQuery"
        >
          <div slot="searchHeader" class="promotion-date">
            <el-date-picker
              v-model="receivablesTimeList"
              :clearable="false"
              value-format="yyyy-MM-dd"
              type="daterange"
              style="width: 220px; vertical-align: middle; margin-bottom: 10px"
              range-separator="——"
              start-placeholder="交易日期起"
              end-placeholder="交易日期止"
              @change="handleFilter"
              @keyup.enter.native="handleFilter"
            />
            <el-select
              v-model="tmsClassification"
              class="filter-item wth_150"
              clearable
              collapse-tags
              filterable
              multiple
              placeholder="报表分类"
              @change="tmsClassificationHandle"
            >
              <el-option
                v-for="item in tmsBusinessTypeList"
                :key="item.code"
                :label="item.name"
                :value="item.code"
              />
            </el-select>
            <el-select
              v-model="business_type"
              class="filter-item wth_150"
              clearable
              multiple
              collapse-tags
              filterable
              placeholder="业务类型"
            >
              <el-option
                v-for="item in businessTypeList"
                :key="item.code"
                :label="item.name"
                :value="item.code"
              />
            </el-select>
            <el-select
              v-model="listQuery.identify_status"
              class="filter-item wth_150"
              clearable
              filterable
              placeholder="选择识别状态"
            >
              <el-option
                v-for="item in baseInfo.income_identity_status"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
            <el-select
              v-model="listQuery.remit_claim_status"
              class="filter-item wth_150"
              clearable
              filterable
              placeholder="选择认领状态"
            >
              <el-option
                v-for="item in baseInfo.remit_claim_status_tms"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
            <el-select
              v-model="listQuery.nc_postdata_status"
              class="filter-item wth_150"
              clearable
              filterable
              collapse-tags
              multiple
              placeholder="选择推送状态"
            >
              <el-option
                v-for="item in baseInfo.nc_postdata_status"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
            <el-input
              v-trim
              v-model="listQuery.receipts_order_no"
              class="filter-item wth_150"
              placeholder="请输入流水号"
              clearable
              filterable
              @keyup.enter.native="handleFilter"
            />
            <el-input
              v-trim
              v-model="listQuery.remark"
              class="filter-item wth_150"
              placeholder="请输入摘要"
              clearable
              filterable
              @keyup.enter.native="handleFilter"
            />
          </div>
          <div slot="searchButton" class="searchButton">
            <el-button
              icon="el-icon-search"
              class="filter-item primary-btn hasIcon-btn"
              type="primary"
              @click="handleFilter"
            />
            <el-button
              :loading="exportFlag"
              class="filter-item hasIcon-btn"
              icon="el-icon-download"
              round
              @click="handleExport"
            >导出</el-button
            >
          </div>
          <div slot="searchList" class="filter-container">
            <el-form
              ref="searchForm"
              :model="listQuery"
              label-position="right"
              label-width="100px"
            >
              <el-row>
                <el-col :span="12">
                  <el-form-item label="本方户名" prop="receivables_company">
                    <el-select
                      v-model="listQuery.receivables_company"
                      :remote-method="
                        (query) => {
                          remoteSource(query, 'receivables_company');
                        }
                      "
                      class="filter-item w100"
                      clearable
                      filterable
                      remote
                      placeholder="选择本方户名"
                    >
                      <el-option
                        v-for="item in sourceObj['receivables_company']"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value"
                      />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="本方开户行" prop="receivables_bank">
                    <el-select
                      v-model.trim="listQuery.receivables_bank"
                      :remote-method="
                        (query) => {
                          remoteSource(query, 'receivables_bank');
                        }
                      "
                      class="filter-item w100"
                      clearable
                      filterable
                      remote
                      placeholder="选择本方开户行"
                    >
                      <el-option
                        v-for="item in sourceObj['receivables_bank']"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value"
                      />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="对方账号" prop="payer_no">
                    <el-input
                      v-trim
                      v-model="listQuery.payer_no"
                      class="filter-item w100"
                      placeholder="请输入对方账号"
                      clearable
                      filterable
                    />
                  </el-form-item>
                  <el-form-item label="币种:" prop="currency_code">
                    <el-select
                      v-model="listQuery.currency_code"
                      clearable
                      placeholder="请选择币种"
                      style="width: 100%"
                      class="filter-item"
                    >
                      <el-option
                        v-for="item in baseInfo.currency"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value"
                      />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="单据号" prop="nc_postdata_no">
                    <el-input
                      v-trim
                      v-model="listQuery.nc_postdata_no"
                      class="filter-item w100"
                      placeholder="请输入单据号"
                      clearable
                      filterable
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="本方账号" prop="receivables_bank_no">
                    <el-input
                      v-trim
                      v-model="listQuery.receivables_bank_no"
                      class="filter-item w100"
                      placeholder="请输入本方账号"
                      clearable
                      filterable
                    />
                  </el-form-item>
                  <el-form-item label="对方户名" prop="payer">
                    <el-select
                      v-model.trim="listQuery.payer"
                      :remote-method="
                        (query) => {
                          remoteSource(query, 'payer');
                        }
                      "
                      class="filter-item w100"
                      clearable
                      filterable
                      remote
                      placeholder="选择对方户名"
                    >
                      <el-option
                        v-for="item in sourceObj['payer']"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value"
                      />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="对方开户行" prop="payer_bank">
                    <el-select
                      v-model.trim="listQuery.payer_bank"
                      :remote-method="
                        (query) => {
                          remoteSource(query, 'payer_bank');
                        }
                      "
                      class="filter-item w100"
                      clearable
                      filterable
                      remote
                      placeholder="选择对方开户行"
                    >
                      <el-option
                        v-for="item in sourceObj['payer_bank']"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value"
                      />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="金额" prop="start_amount">
                    <el-input-number
                      v-model="start_amount"
                      :controls="false"
                      :precision="2"
                      class="filter-item wdt50"
                      placeholder="请输入金额起"
                      clearable
                      filterable
                    />
                    <el-input-number
                      v-model="end_amount"
                      :min="start_amount"
                      :controls="false"
                      :precision="2"
                      class="filter-item wdt50"
                      placeholder="请输入金额止"
                      clearable
                      filterable
                    />
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form>
          </div>
        </AdvancedSearch>
      </div>
      <!-- 表格 -->
      <el-row v-if="multipleSelection.length > 0" type="flex" align="middle">
        <el-col :span="24" class="listChoose-floatHeader-container">
          <div class="left-choose-container">
            <i class="el-icon-close cp" @click="closeFloatHeader"></i>
          </div>
          <span
            class="choose-text-container"
          >已选择 {{ multipleSelection.length }} 项,合计金额{{
            total_amount
          }}</span
          >
          <div class="opr-button-container">
            <el-button round @click="batchClaimHandle">批量认领</el-button>
            <el-button
              round
              @click="batchProvisionalreceiptsHandle"
            >批量暂收款</el-button
            >
            <el-button :loading="pushLoaidng" round @click="pushNCHandle">推送NC</el-button>
            <el-button :loading="refreshLoaidng" round @click="refreshFlowHandle">刷新流水</el-button>
          </div>
        </el-col>
      </el-row>
      <CommonTable
        ref="table"
        :height="height"
        :list="list"
        :total="total"
        :field-conf="field_conf"
        :list-loading="listLoading"
        :selection="true"
        @refresh="getList"
        @rowClick="rowClick"
        @getSelectionData="SelectionChange"
        @rightMenuOperation="rightMenuOperation"
        @handleSelectionChangeAll="SelectionChange"
      />
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item
            size="mini"
            icon="el-icon-view"
            @click.native="handleClaim(activeTableRow)"
          >
            <span>认领</span>
          </el-dropdown-item>
          <el-dropdown-item
            :disabled="!(activeTableRow.nc_postdata_status === 0 && activeTableRow.nc_postdata_status_name !== '/')"
            size="mini"
            icon="el-icon-position"
            @click.native="UpdateNcPostNoHandle(activeTableRow)"
          >
            <span>不推NC</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-document">
            <Log
              :id="activeTableRow.id"
              :is-custom="true"
              :custom-data="customData"
              :is-low-code-type="true"
              title="操作日志"
              api-log-type="BusinessLog"
              show-type="text"
              type="receivables_records_tbl"
            />
          </el-dropdown-item>
        </div>
      </Contextmenu>
    </div>
    <BottomPopover
      v-if="visible"
      ref="BottomPopover"
      :visible.sync="visible"
      :height.sync="bottomPopoverHeight"
      :client-height.sync="clientHeight"
    >
      <div slot="header">
        <el-tabs
          v-model="activeTabName"
          class="topTab"
          type="border-card"
        >
          <el-tab-pane label="认领明细" name="details" />
        </el-tabs>
      </div>
      <div slot="body" class="table-wrapper">
        <CommonTable
          ref="commonTable"
          :total="0"
          :list="detailObj.list"
          :list-loading="detailObj.listLoading"
          :offset-y="clientHeight - 80"
          :height="bottomPopoverHeight - 30"
          field-conf-method="GetConfirmClaimDetails"
          @refresh="getDetailList"
        />
      </div>
    </BottomPopover>

    <!-- 认领弹框 -->
    <ClaimCom
      ref="ClaimCom"
      :id="id"
      :dis-types="disTypes"
      :detail-obj="activeTableRow"
      :ids="ids"
      @submit="getList"
    />
    <!-- 不推送NC处理 -->
    <el-dialog
      v-if="updateNcPostNoVisable"
      :visible.sync="updateNcPostNoVisable"
      :close-on-click-modal="false"
      :append-to-body="true"
      title="已推送NC"
      width="25%"
    >
      <p class="batch">仅适用于跨月到账并已手工入账的场景</p>
      <el-form
        ref="formSlots"
        :model="formData"
        :rules="rules"
        label-width="0px"
      >
        <el-form-item label="单据号" label-width="80px" prop="nc_postdata_no">
          <el-input v-model="formData.nc_postdata_no" class="filter-item" clearable placeholder="请输入收款单单据号"/></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="updateNcPostNoVisable = false">取 消</el-button>
        <el-button :loading="updateLoading" type="primary" @click="saveClickLook">保存</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Contextmenu from '@/components/Contextmenu'
import waves from '@/directive/waves' // Waves directive
import BottomPopover from '@/components/BottomPopover'
import ClaimCom from './components/ClaimCom'
import Apis from '@/api/commonPage/commonList.js'
import { exportBlob } from '@/utils/index'
import resizableTableMixin from '@/utils/resizableTableMixin'
import { GetTmsClassification, UpdateNcPostNo } from '@/api/fundManagement'
import {
  GetClaimDetails,
  GetDistinctData,
  GetTmsBusinessClassification,
  PushOrderToNc,
  SyncBankToReceivableById
} from '@/api/finance'
import { debounce } from 'lodash'
import { GetBaseData } from '@/api/common'
import Log from '@/components/Log'
export default {
  components: {
    AdvancedSearch,
    CommonTable,
    Contextmenu,
    BottomPopover,
    ClaimCom,
    Log
  },
  directives: {
    waves
  },
  mixins: [resizableTableMixin],
  data() {
    return {
      listQuery: {
        page_no: 1,
        page_size: 50
      },
      business_type: [],
      tmsClassification: [],
      tmsBusinessTypeList: [],
      businessTypeList: [],
      receivablesTimeList: [],
      exportLoading: false,
      pushLoaidng: false,
      multipleSelection: [],
      end_amount: null,
      start_amount: null,
      activeTabName: 'details',
      total: 0,
      list: [],
      rules: {
        nc_postdata_no: [
          {
            required: true,
            message: '请输入收款单单据号',
            trigger: ['blur', 'change']
          }
        ]
      },
      listLoading: false,
      visible: false,
      bottomPopoverHeight: 200,
      clientHeight: 680,
      field_conf: {},
      detailObj: {
        total: 0,
        list: [],
        listLoading: false
      },
      formData: {},
      customData: { serviceCode: 'doc', table: 'receivables_records_tbl' },
      id: null,
      sourceObj: {},
      baseInfo: {},
      activeTableRow: {},
      exportFlag: false,
      total_amount: 0,
      disTypes: '',
      ids: [],
      updateNcPostNoVisable: false,
      updateLoading: false,
      refreshLoaidng: false
    }
  },
  computed: {
    // 表格高度
    height() {
      return this.visible
        ? 'calc(100vh - ' + (this.bottomPopoverHeight + 200) + 'px)'
        : this.tableHeight
    }
  },
  created() {
    this.timeHandle()
    this.getList()
    this.getInfo()
  },
  methods: {
    exportBlob,
    /**
     * @description: 时间搜索项初始化
     */
    timeHandle() {
      // 初始化时间  开始时间:本月1号  结束时间：当前时间
      const today = new Date()
      const year = today.getFullYear()
      const month = (today.getMonth() + 1).toString().padStart(2, '0') // 月份是从0开始的
      // 设置为当前月的第一天
      const firstDayOfMonth = '01'
      const currentDay = today.getDate().toString().padStart(2, '0')
      // 格式化日期
      const formattedFirstDay = `${year}-${month}-${firstDayOfMonth}`
      const formattedToday = `${year}-${month}-${currentDay}`
      this.receivablesTimeList = [formattedFirstDay, formattedToday]
    },

    /**
     * @description: 情况高级搜索项
     */
    clearQuery() {
      this.listQuery.receivables_company = ''
      this.listQuery.receivables_bank = ''
      this.listQuery.payer_no = ''
      this.listQuery.currency_code = ''
      this.listQuery.nc_postdata_no = ''
      this.listQuery.receivables_bank_no = ''
      this.listQuery.payer = ''
      this.listQuery.payer_bank = ''
      this.start_amount = null
      this.end_amount = null
    },

    /**
     * @description: 搜索项
     */
    handleFilter() {
      this.getList()
      this.visible = false
    },

    /**
     * @description: 分类级联搜索
     */
    tmsClassificationHandle(val) {
      const params = val.map((v) => v).join(',')
      GetTmsBusinessClassification({ types: params }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.business_type = []
          this.businessTypeList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 基础数据处理
     */
    getInfo() {
      // 基础数据源
      GetBaseData({
        codetypes:
          'currency,tms_claim_rule_tbl,tms_business_classification_rule_tbl,code_type,income_identity_status,nc_postdata_status,remit_claim_status_tms'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 业务分类数据源处理
      GetTmsBusinessClassification().then((response) => {
        if (+response.data.res_status_code === 0) {
          this.businessTypeList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 分类数据源处理
      GetTmsClassification().then((response) => {
        if (+response.data.res_status_code === 0) {
          this.tmsBusinessTypeList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 远程搜索
     */
    remoteSource(query, key) {
      if (query) {
        this.GetSourceList(query, key)
      } else {
        this.$set(this.sourceObj, key, [])
      }
    },

    GetSourceList: debounce(async function(query, key) {
      try {
        const res = await GetDistinctData({
          keywords: query || '',
          field: key
        })
        if (+res.data.res_status_code === 0) {
          this.$set(this.sourceObj, key, res.data.res_content)
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        this.$message({
          type: 'error',
          message: '下拉数据源获取数据异常'
        })
      }
    }, 500),

    UpdateNcPostNoHandle() {
      this.updateNcPostNoVisable = true
    },

    saveClickLook() {
      this.$refs.formSlots.validate((valid) => {
        if (valid) {
          const params = {
            nc_postdata_no: this.formData.nc_postdata_no,
            id: this.activeTableRow.id
          }
          this.updateLoading = true
          UpdateNcPostNo(params)
            .then((response) => {
              if (+response.data.res_status_code === 0) {
                this.$message({
                  type: 'success',
                  message: '操作成功'
                })
                this.updateNcPostNoVisable = false
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            })
            .finally(() => {
              this.updateLoading = false
            })
        }
      })
    },
    /**
     * @description: 导出
     */
    handleExport() {
      this.exportFlag = true
      const { page_size, page_no, ...Query } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      Query['nc_postdata_status'] = (this.listQuery.nc_postdata_status || []).join(',') || ''
      const params = {
        DocModel: 'ReceivableRecords',
        queryName: 'ReceivableRecords',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'nc',
        params: { ...params }
      }
      Apis.ExportDocumentList(paramsObj).then((res) => {
        this.exportFlag = false
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        } else {
          this.exportBlob(res)
        }
      })
    },

    /**
     * @description: 批量认领功能
     */
    batchClaimHandle() {
      // 判断是否同一类型
      if (this.checkArray(this.multipleSelection, 'business_type')) {
        this.disTypes = 'batch'
        this.ids = this.multipleSelection.map((item) => item.id)
        this.id = this.multipleSelection[0].id
        this.$nextTick(() => {
          this.$refs.ClaimCom.openHandle()
        })
      } else {
        this.$message.error(
          '只限相同业务类型进行批量操作！并且业务类型只包含一个'
        )
      }
    },

    /**
     * @description: 判断业务类型是否为空，是否包含两个，是否一致
     */
    checkArray(arr, field) {
      const status = arr.some((v) => !v[field])
      if (status) {
        return false
      }

      const isArrayFieldEqual = (arr, field) =>
        arr.every((item) => item[field] === arr[0][field])
      const isCommaPresentInField = (arr, field) =>
        arr.some((item) => item[field] && item[field].includes(','))
      if (!isCommaPresentInField(arr, field)) {
        return isArrayFieldEqual(arr, field)
      }
      return true
    },

    /**
     * @description: 批量暂收款
     */
    batchProvisionalreceiptsHandle() {
      // 判断是否未识别流水
      const status = this.multipleSelection.every(
        (v) => v.identify_status === 0
      )
      if (status) {
        this.disTypes = 'receipts'
        this.ids = this.multipleSelection.map((item) => item.id)
        this.id = this.multipleSelection[0].id
        this.$nextTick(() => {
          this.$refs.ClaimCom.openHandle()
        })
      } else {
        this.$message.error('只有未识别流水可做暂收款处理')
      }
    },

    /**
     * @description: 列表接口
     */
    async getList(data = {}) {
      // 处理时间
      const status = await this.timesHandle()
      if (status) return
      this.listLoading = true
      const { tableListQuery = {}} = data
      this.listQuery.business_type =
        this.business_type.length > 0 ? this.business_type.join(',') : ''
      this.listQuery.tms_classification =
        this.tmsClassification.length > 0
          ? this.tmsClassification.join(',')
          : ''

      this.listQuery.start_amount = this.start_amount || ''
      this.listQuery.end_amount = this.end_amount || ''
      if (Object.keys(tableListQuery).length > 0) {
        this.listQuery = Object.assign(this.listQuery, tableListQuery) // data.tableListQuery是翻页后commonTable组件带回参数
      }
      const { page_size, page_no, ...Query } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      Query['nc_postdata_status'] = (this.listQuery.nc_postdata_status || []).join(',') || ''
      const paramsObj = {
        module: 'nc',
        params: {
          DocModel: 'ReceivableRecords',
          queryName: 'ReceivableRecords',
          Query,
          ...PageInfo
        }
      }
      Apis.GetDocumentPageList(paramsObj)
        .then((res) => {
          if (+res.data.res_status_code === 0) {
            const { field_conf, data_list, total_count } = res.data.res_content
            this.total = total_count
            this.field_conf = field_conf
            this.list = data_list
          }
        })
        .finally(() => {
          this.listLoading = false
        })
    },

    /**
     * @description: 判断开始时间和结束时间间隔不超过1个月
     */
    timesHandle() {
      this.listQuery.receivables_time_start = `${this.receivablesTimeList[0]} 00:00:00`
      this.listQuery.receivables_time_end = `${this.receivablesTimeList[1]} 23:59:59`

      // 创建一个新的日期对象，表示开始日期加上一个月
      const receivablesTimeStart = new Date(
        this.listQuery.receivables_time_start
      )
      const receivablesTimeEnd = new Date(this.listQuery.receivables_time_end)
      // 创建一个新的日期对象，表示开始日期加上一个月
      const oneMonthAfterStart = new Date(receivablesTimeStart)
      oneMonthAfterStart.setMonth(oneMonthAfterStart.getMonth() + 1)

      // 比较这个新日期与结束日期
      if (receivablesTimeEnd.getTime() > oneMonthAfterStart.getTime()) {
        this.$message({
          type: 'error',
          message: '交易日期时间间隔超过了一个月,请重新选择'
        })
        return true
      }
    },

    /**
     * @description: 多选数据
     * @param {Arrary} 多选数组
     * @return {*}
     */
    SelectionChange(data) {
      this.multipleSelection = data
      const total_amount = this.multipleSelection.reduce(
        (accumulator, currentValue) => accumulator + currentValue.amount,
        0
      )
      this.total_amount = total_amount.toFixed(2)
    },

    /**
     * @description: 右键操作
     * @return {*}
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    /**
     * @description: 关闭头部浮窗
     * @return {*}
     */
    closeFloatHeader() {
      this.multipleSelection = []
      this.$refs.table.$emit('tableclearSelection', '')
    },

    /**
     * @description: 推送nc
     * @return {*}
     */
    pushNCHandle() {
      const status = this.multipleSelection.every(
        (v) =>
          (v.nc_postdata_status === 0 || v.nc_postdata_status === 2) &&
          v.nc_postdata_status_name !== '/'
      )
      if (status) {
        this.pushLoaidng = true
        const ids = this.multipleSelection.map((v) => v.id)
        const params = { ids }
        PushOrderToNc(params)
          .then((res) => {
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '推送成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
          .finally(() => {
            this.pushLoaidng = false
          })
      } else {
        this.$message({
          type: 'error',
          message: '只有未推送/推送失败的数据可以推送NC'
        })
      }
    },

    // 刷新流水
    refreshFlowHandle() {
      const status = this.multipleSelection.every(
        (v) => v.nc_postdata_status === 0
      )
      if (status) {
        this.refreshLoaidng = true
        const serialNoList = this.multipleSelection.map((v) => v.receipts_order_no)
        const params = { serialNoList }
        SyncBankToReceivableById(params)
          .then((res) => {
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '刷新成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
          .finally(() => {
            this.refreshLoaidng = false
          })
      } else {
        this.$message({
          type: 'error',
          message: '只有未推送的数据可以刷新流水'
        })
      }
    },

    /**
     * @description: 打开认领弹框
     * @return {*}
     */
    handleClaim(row) {
      this.id = row.id
      this.disTypes = 'claim'
      this.$nextTick(() => {
        this.$refs.ClaimCom.openHandle()
      })
    },

    /**
     * @description: 行点击--查看明细
     * @return {*}
     */
    rowClick(childProps) {
      this.visible = true
      const { row } = childProps
      this.getDetailList(row)
    },

    /**
     * @description: 获取列表明细数据
     * @return {*}
     */
    getDetailList(row) {
      const params = {
        id: row.id
      }
      this.$set(this.detailObj, 'listLoading', true)
      GetClaimDetails(params)
        .then((res) => {
          if (+res.data.res_status_code === 0) {
            this.detailObj.list = JSON.parse(res.data.res_content)
          }
        })
        .finally(() => {
          this.$set(this.detailObj, 'listLoading', false)
        })
    }
  }
}
</script>

<style lang="scss" scoped>
.wdt50 {
  width: 49.3%;
}
.batch {
  margin-top: -40px;
  margin-left: 120px;
  margin-bottom: 30px;
  color: #d9001b;
}
</style>
