<!--
 * @Descripttion: 引用TK单
 * @Author: etong
 * @Date: 2022-08-04 15:42:46
 * @LastEditors: WangQi
 * @LastEditTime: 2022-10-25 13:23:27
-->
<template>
  <div>
    <el-dialog
      :title="'引用退换单'"
      :loading="listLoading"
      :visible.sync="dialogVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      width="1130px"
    >
      <div class="filter-container">
        <span>原始单号</span>
        <el-input
          v-trim
          v-model="listQuery.src_tid"
          placeholder="请输入原始单号"
          clearable
          class="wth_200"
          @clear="clearTradeNo"
        />
        <el-button
          v-waves
          type="primary"
          icon="el-icon-search"
          @click="handleFilter" />
        <span>店铺名</span>
        <el-input
          v-trim
          v-model="listQuery.shop_name"
          disabled
          placeholder="店铺名"
          clearable
          class="wth_200"/>
        <span>客户网名</span>
        <el-input
          v-trim
          v-model="listQuery.wangwang_id"
          disabled
          placeholder="客户网名"
          clearable
          class="wth_200"/>
        <el-button type="primary" @click="handleImport">手动同步</el-button>
        <div
v-if="is_exists_trade_no && listQuery.trade_no"
class="fz-s addcolor cp mg_0"
style="margin-left:60px"
@click="showTradeNoDetailDialog()">
          <span>此JY单已记录</span>
        </div>

      </div>
      <CommonTable
        ref="commonTable"
        :list="detail_list"
        :total="total"
        :field-conf="field_conf"
        :list-loading="listLoading"
        height="400"
        @refresh="getList"/>
      <el-checkbox
v-model.trim="listQuery.is_quote"
disabled
:true-label="1"
:false-label="0"
class="mt_20">无需引用TK单</el-checkbox>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handlerSave()">确认</el-button>
      </div>
    </el-dialog>
    <el-dialog
:visible.sync="dialogTableVisible"
:append-to-body="true"
:close-on-click-modal="false"
title="记录详情"
width="600px">
      <CommonTable
        ref="commonTable2"
        :list-loading="tradeNoListLoading"
        :field-conf-method="detail_function_method"
        :list="tradeNoList"
        :summary-method="null"
        :total="detailTotal"
        :height="500"
      />
    </el-dialog>
    <Recombination
ref="RecombinationAdd"
:title="titleName"
:icon-flag="false"
top="5vh"
width="625"
@handleBeforeClose="dialogVisibleAdd=false">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <div class="addImport-container">
            <el-form v-loading="importLoading">
              <el-form-item label="" prop="order_list" label-width="30px">
                <el-input
v-trim
:rows="8"
v-model="formdata.order_list"
type="textarea"
placeholder="请输入旺店通单据，多个单据请用换行隔开" />
              </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
              <el-row :gutter="20" type="flex" align="middle">
                <el-col :span="8" class="calcTotal">
                  <span vQ-if="isShowTotalNum">合计 {{ stringLength }} 条</span>
                </el-col>
                <el-col :span="16">
                  <el-button
v-if="!isShowCloseBtn"
type="default"
class="hasIcon-btn color333"
icon="el-icon-refresh"
@click="clearForm">清空</el-button>
                  <el-button
v-if="!isShowCloseBtn"
:loading="importLoading"
type="primary"
size="mini"
class="hasIcon-btn primary-btn"
icon="el-icon-upload2"
@click="submitImport()">{{ importLoading?'同步中':"同步" }}</el-button>
                  <el-button
v-if="isShowCloseBtn"
:loading="importLoading"
type="primary"
size="mini"
class="hasIcon-btn primary-btn"
icon="el-icon-upload2"
@click="clearForm">再次同步</el-button>
                  <el-button
v-if="isShowCloseBtn"
type="default"
class="hasIcon-btn color333"
size="mini"
icon="el-icon-close"
@click="handlerClose">关闭窗口</el-button>
                </el-col>
              </el-row>
            </div>
          </div>
        </transition>
      </div>
    </Recombination>
  </div>
</template>
<script>
import Api from '@/api/pettyCashRemittance'
import CommonTable from '@/components/CommonTable'
import SearchApi from '@/api/commonPage/commonList.js'
import waves from '@/directive/waves'
import Recombination from '@/components/Recombination'
export default {
  name: 'AddOrder',
  components: {
    CommonTable,
    Recombination
  },
  directives: {
    waves
  },
  props: {
    // 查询参数
    filter_query: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      function_method: '',
      docModel: 'PettyCashRemittance',
      listQuery: {
        src_tid: '',
        is_quote: 1
      },
      listLoading: false,
      detail_list: [],
      field_conf: {},
      total: 0,
      detailTotal: 0,
      dialogVisible: false,
      dialogTableVisible: false,
      module: 'nc',
      isBtnDisabled1: false,
      isBtnDisabled2: false,
      is_exists_trade_no: false,
      tradeNoList: [],
      tradeNoListLoading: false,
      detail_function_method: 'PettyCashRemittance.petty_cash_remittance_tbl.GetTradePageList',
      dialogVisibleAdd: false,
      isShowTotalNum: true,
      importLoading: false,
      formdata: {},
      isShowCloseBtn: false,
      titleName: '' // 手动同步标题
    }
  },
  computed: {
    stringLength() {
      // 去除最后一个换行
      return this.formdata.order_list && this.formdata.order_list.split(/[\n]/).filter(item => item).length || 0
    }
  },
  methods: {
    submitImport() {
      const orderList = this.formdata.order_list.trim().split(/[\n]/).filter(item => item).filter((value, index, self) => (self.indexOf(value) !== index))
      const repeatSkuNosString = orderList.join(',')
      if (this.formdata.order_list.length <= 0) {
        this.$message({
          type: 'error',
          message: '请输入数据'
        })
        return
      }
      if (orderList.length > 0) {
        this.$message({
          type: 'error',
          message: `${repeatSkuNosString}单据重复，请检查同步数据`
        })
        return
      }
      this.importLoading = true
      // 去除最后一个换行
      Api.SycnRefundOrderManually({
        order_list: this.formdata.order_list.trim().split(/[\n]/).filter(item => item)
      }).then(response => {
        this.importLoading = false
        this.isShowCloseBtn = true
        if (response.data.res_status_code == 0) {
          const { res_content } = response.data
          this.isShowTotalNum = false
          this.$set(this.formdata, 'order_list', res_content)
          this.$message({
            type: 'success',
            message: '同步成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    clearForm() {
      this.formdata = {}
      this.isShowTotalNum = true
      this.isShowCloseBtn = false
    },
    handlerClose() {
      this.formdata = {}
      this.handleAddCloseThat()
    },
    handleAddCloseThat(val) {
      this.dialogVisibleAdd = false
      this.$refs.RecombinationAdd.handleClose()
    },
    // 手动同步
    handleImport() {
      this.dialogVisibleAdd = true
      this.titleName = '同步旺店通单据'
      this.isShowCloseBtn = false
      this.formdata = {}
      this.$refs.RecombinationAdd.handleOpenDialog()
    },
    handleOpen() {
      this.dialogVisible = true
      this.listQuery = {
        page_no: 1,
        page_size: 50
      }
      this.$nextTick(() => {
        this.$set(this.listQuery, 'trade_no', this.filter_query.trade_no)
        this.$set(this.listQuery, 'is_quote', 1)
        this.detail_list = []
        this.getList()
      })
    },
    getInfoByTradeNo() {
      Api.GetTradeInfoBySrcTid({ src_tid: this.listQuery.src_tid, id: this.filter_query.id }).then(response => {
        if (+response.data.res_status_code === 0) {
          const res_content = response.data.res_content
          const query = Object.assign(this.listQuery, res_content)
          this.$set(this, 'listQuery', query)
          this.$set(this, 'is_exists_trade_no', res_content.is_exists_trade_no)
          this.$set(this, 'isBtnDisabled1', false)
        } else {
          if (response.data.res_status_code === '1') { this.$set(this, 'isBtnDisabled1', true) }
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    clearTradeNo() {
      const listQuery = {
        page_no: 1,
        page_size: 50,
        is_quote: 1
      }
      this.$set(this, 'detail_list', [])
      this.$set(this, 'is_exists_trade_no', false)
      this.$set(this, 'listQuery', listQuery)
    },
    handleFilter() {
      this.listQuery.page_no = 1
      if (!this.listQuery.src_tid) return
      // Get trade info first, then get list after it's complete
      Api.GetTradeInfoBySrcTid({ src_tid: this.listQuery.src_tid, id: this.filter_query.id }).then(response => {
        if (+response.data.res_status_code === 0) {
          const res_content = response.data.res_content
          const query = Object.assign(this.listQuery, res_content)
          this.$set(this, 'listQuery', query)
          this.$set(this, 'is_exists_trade_no', res_content.is_exists_trade_no)
          this.$set(this, 'isBtnDisabled1', false)
          // Only get list after we have trade info
          this.getListData()
        } else {
          if (response.data.res_status_code === '1') { this.$set(this, 'isBtnDisabled1', true) }
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getList(data = {}) {
      if (!this.listQuery.src_tid) return
      this.getListData(data)
    },
    getListData(data = {}) {
      if (data.tableListQuery) var tableListQuery = data.tableListQuery
      const query = Object.assign(this.listQuery, tableListQuery)
      const { page_size, page_no, direction, order_by } = query
      const PageInfo = {
        page_size,
        page_no,
        direction,
        order_by
      }
      const queryData = {
        DocModel: this.docModel,
        queryName: 'PettyCashReferenceTKListBySrcTid',
        ...PageInfo,
        Query: {
          tid: this.listQuery.src_tid,
          refund_list: this.listQuery.src_tid === this.filter_query.src_tid ? this.filter_query.refund_list : ''
        }
      }
      const params = {
        module: this.module,
        params: { ...queryData }
      }
      this.listLoading = true
      SearchApi.GetDocumentPageList({
        ...params
      }).then(res => {
        if (res.data.res_status_code === '0') {
          const { data_list, field_conf, total_count } = res.data.res_content
          this.detail_list = data_list
          this.field_conf = field_conf
          this.total = total_count
          this.$set(this, 'isBtnDisabled2', false)
        } else {
          if (res.data.res_status_code === '1') { this.$set(this, 'isBtnDisabled2', true) }
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.listLoading = false
      })
    },
    showTradeNoDetailDialog() {
      const queryData = {
        DocModel: this.docModel,
        queryName: 'PettyCashRemittanceReferTradeList',
        Query: {
          trade_no: this.listQuery.trade_no,
          id: this.filter_query.id
        }
      }
      const params = {
        module: this.module,
        params: { ...queryData }
      }
      this.dialogTableVisible = true
      this.tradeNoListLoading = true
      SearchApi.GetDocumentPageList({ ...params }).then(response => {
        this.tradeNoListLoading = false
        if (+response.data.res_status_code === 0) {
          this.$set(this, 'tradeNoList', response.data.res_content.data_list)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handlerSave() {
      this.$emit('getOrderData', [], this.listQuery)
      this.dialogVisible = false
    }
  }
}
</script>
