<!--
 * @Descripttion: 采购退货单
 * @Author: etong
 * @Date: 2021-01-18 09:59:32
 * @LastEditors: WangQi
 * @LastEditTime: 2023-12-02 16:24:56
-->
<template>
  <div class="checkList app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select
            v-model="listQuery.company_no"
            class="filter-item wth_150"
            clearable
            filterable
            placeholder="公司">
            <el-option v-for="item in baseInfo.paid_account" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-input
            v-trim
            v-model="listQuery.refund_no"
            placeholder="退货单号"
            clearable
            class="filter-item w_100"
            @keyup.enter.native="handleFilter" />
          <el-input
            v-trim
            v-model="listQuery.wdt_refund_no"
            placeholder="旺店通退货单号"
            clearable
            class="filter-item w_120"
            @keyup.enter.native="handleFilter" />
          <el-select
            v-model="listQuery.order_status"
            class="filter-item wth_100"
            clearable
            multiple
            collapse-tags
            placeholder="订单状态">
            <el-option v-for="item in pullDownList.purchase_refund_order_status_new" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-select
            v-model="listQuery.push_status"
            class="filter-item wth_100"
            clearable
            placeholder="推送状态">
            <el-option v-for="item in pullDownList.purchase_refund_push_status" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-input
            v-trim
            v-model="listQuery.wdt_goods_no"
            placeholder="商品编码"
            clearable
            class="filter-item w_100"
            @keyup.enter.native="handleFilter" />
          <el-input
            v-trim
            v-model="listQuery.goods_name"
            placeholder="商品名称"
            clearable
            class="filter-item w_100"
            @keyup.enter.native="handleFilter" />

          <el-select v-model="listQuery.bpm_approval_status" style="width:120px;" class="filter-item" clearable placeholder="审批状态">
            <el-option v-for="item in baseInfo.bpm_approval_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button v-waves class="filter-item primary-btn" type="primary" icon="el-icon-search" @click="handleFilter" />
          <el-button class="filter-item primary-btn" round icon="el-icon-plus" type="primary" @click="handleCreated()">创建采购退货单</el-button>
          <!-- <el-button v-waves class="filter-item" round @click="handleSyncData">手动同步</el-button> -->
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="旺店通状态" prop="wdt_order_status">
                  <el-select v-trim v-model="listQuery.wdt_order_status" class="filter-item w100" clearable placeholder="请选择">
                    <el-option
                      v-for="item in pullDownList.wdt_purchase_refund_order_status"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="供应商" prop="provider_no">
                  <el-select
                    v-trim
                    v-model="listQuery.provider_no"
                    :remote-method="remoteMethod"
                    :loading="loading"
                    clearable
                    filterable
                    remote
                    reserve-keyword
                    placeholder="供应商名称"
                    class="filter-item w100"
                    @keyup.enter.native="handleFilter">
                    <el-option v-for="item in providerList" :key="item.provider_id" :label="item.provider_name" :value="item.provider_no"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="源单类型" prop="src_type">
                  <el-select v-trim v-model="listQuery.src_type" class="filter-item w100" clearable placeholder="请选择">
                    <el-option
                      v-for="item in pullDownList.purchase_refund_src_type"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="仓库" prop="warehouse_no">
                  <el-select v-trim v-model="listQuery.warehouse_no" class="filter-item w100" clearable placeholder="请选择">
                    <el-option
                      v-for="item in warehouseList"
                      :key="item.warehouse_no"
                      :label="item.warehouse_name"
                      :value="item.warehouse_no" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="类型" prop="purchase_type">
                  <el-select v-trim v-model="listQuery.purchase_type" class="filter-item w100" clearable placeholder="请选择">
                    <el-option
                      v-for="item in pullDownList.purchase_return_type"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="结算类型" prop="settlement_type">
                  <el-select v-trim v-model="listQuery.settlement_type" class="filter-item w100" clearable placeholder="请选择">
                    <el-option
                      v-for="item in pullDownList.purchase_refund_settlement_type"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="币种" prop="currency_code">
                  <el-select v-trim v-model="listQuery.currency_code" class="filter-item w100" clearable placeholder="请选择">
                    <el-option
                      v-for="item in baseInfo.currency"
                      :key="item.value + item.name"
                      :label="item.name + '(' + item.value +')'"
                      :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="品牌" prop="brand_name">
                  <el-input
                    v-trim
                    v-model="listQuery.brand_name"
                    placeholder="请输入"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="总金额" prop="amounts_start">
                  <el-input-number
                    v-trim
                    :controls="false"
                    :min="0"
                    v-model="listQuery.amounts_start"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                  <span class="inline-block text-center" style="width:28px;">至</span>
                  <el-input-number
                    v-trim
                    :controls="false"
                    :min="0"
                    v-model="listQuery.amounts_end"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="退货数量">
                  <el-input-number
                    v-trim
                    :controls="false"
                    :min="0"
                    v-model="listQuery.nums_start"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                  <span class="inline-block text-center" style="width:28px;">至</span>
                  <el-input-number
                    v-trim
                    :controls="false"
                    :min="0"
                    v-model="listQuery.nums_end"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="出库数量">
                  <el-input-number
                    v-trim
                    :controls="false"
                    :min="0"
                    v-model="listQuery.out_nums_start"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                  <span class="inline-block text-center" style="width:28px;">至</span>
                  <el-input-number
                    v-trim
                    :controls="false"
                    :min="0"
                    v-model="listQuery.out_nums_end"
                    placeholder="请输入"
                    class="wth_150 inputNum"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="备注" prop="remark">
                  <el-input
                    v-trim
                    v-model="listQuery.remark"
                    placeholder="请输入"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="创建人" prop="create_user_name">
                  <el-input
                    v-trim
                    v-model="listQuery.create_user_name"
                    placeholder="请输入"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="创建时间" prop="created_time">
                  <el-date-picker
                    v-trim
                    v-model="listQuery.created_time"
                    value-format="yyyy-MM-dd"
                    style="width: 100%;vertical-align: middle;"
                    type="daterange"
                    range-separator="—"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="修改人" prop="update_user_name">
                  <el-input
                    v-trim
                    v-model="listQuery.update_user_name"
                    placeholder="请输入"
                    clearable
                    filterable
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="修改日期" prop="update_time">
                  <el-date-picker
                    v-trim
                    v-model="listQuery.update_time"
                    value-format="yyyy-MM-dd"
                    style="width: 100%;vertical-align: middle;"
                    type="daterange"
                    range-separator="—"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期" />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <el-row v-if="isShowSelection&&multipleSelection.length>0" type="flex" align="middle">
      <el-col :span="24" class="listChoose-floatHeader-container">
        <div class="left-choose-container">
          <i class="el-icon-close cp" @click="closeFloatHeader"></i>
        </div>
        <span class="choose-text-container">已选择 {{ multipleSelection.length }} 项</span>
        <div class="opr-button-container">
          <el-button v-waves round @click="handleMultipulePush">批量推送</el-button>
        </div>
      </el-col>
    </el-row>
    <CommonTable
      ref="table"
      :list="list"
      :total="total"
      :list-query="listQuery"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      :select-init="selectInit"
      :selection="true"
      :height="tableHeight"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
      @getSelectionData="getSelectionData"
      @handleSelectionChangeAll="handleSelectionChangeAll">
      <template slot="refund_no" slot-scope="slotProps">
        <a
          target="_blank"
          rel="noopener noreferrer"
          @click="handleOpenDetail(slotProps.row,'3')">{{ slotProps.row.refund_no }}</a>
      </template>
      <template slot="wdt_refund_no" slot-scope="slotProps">
        <a
          target="_blank"
          rel="noopener noreferrer"
          @click="handleOpenDetail(slotProps.row,'3')">{{ slotProps.row.wdt_refund_no }}</a>
      </template>
      <template slot="order_status_name" slot-scope="slotProps">
        <tag v-if="slotProps.row.order_status_name" :scene="slotProps.row.order_status_style">{{ slotProps.row.order_status_name }}</tag>
      </template>
      <template slot="wdt_return_status_name" slot-scope="slotProps">
        <tag v-if="slotProps.row.wdt_return_status_name" :scene="slotProps.row.wdt_return_status_style">{{ slotProps.row.wdt_return_status_name }}</tag>
      </template>
      <template slot="push_status_name" slot-scope="slotProps">
        <tag v-if="slotProps.row.push_status_name" :scene="slotProps.row.push_status_style">{{ slotProps.row.push_status_name }}</tag>
      </template>

    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleOpenDetail(activeTableRow,'3')">
          <span>订单详情</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="activeTableRow.order_status==0"
          size="mini"
          icon="el-icon-edit"
          @click.native="handleOpenDetail(activeTableRow,'2')">
          <span>编辑单据</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log
            :in-dialog="true"
            :type="'erp_purchase_refund_order_tbl'"
            :detail-type="'erp_purchase_refund_order_detail_tbl'"
            :id="activeTableRow.id"
            title="操作记录"
            show-type="text" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 手动同步 -->
    <HandleSync ref="handleSync" :api-name="apiName" :title-name="titleName" @refresh="getList" />
  </div>
</template>

<script>
import commonApi from '@/api/commonPage/commonList'
import {
  GetProviderByName
} from '@/api/stockcontrol'
import HandleSync from '../components/HandleSync'
import { getWarehouseList, getBaseData } from '@/utils/purchaseSettlement'
import returnApi from '@/api/purchaseSettlement/purchaseRefundOrder.js'
import { GetBaseData, GetUserPower } from '@/api/common'
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
import '@/styles/purchaseSettlement/index.scss'
import Log from '@/components/Log'
import { deepClone } from '@/utils/index'
import resizableTableMixin from '@/utils/resizableTableMixin'

export default {
  name: 'PurchaseRefundOrderList',
  directives: { waves },
  components: {
    Contextmenu,
    HeaderContextmenu,
    AdvancedSearch,
    CommonTable,
    Log,
    HandleSync
  },
  mixins: [resizableTableMixin],
  data() {
    return {
      total: 0,
      fieldConf: {},
      warehouseList: [],
      statusList: [],
      list: [],
      listLoading: false,
      loading: false,
      sessionData: {
        query: {}
      }, // sessionStorage存储数据
      storageData: {},
      // todo
      listQuery: {
        page_size: 50,
        page_no: 1,
        update_time: [],
        created_time: [],
        order_status: [],
        bpm_approval_status: '10',
        push_status: '',
        goods_no: '',
        goods_name: '',
        currency_code: '',
        purchase_user_name: '',
        create_user_name: '',
        update_user_name: '',
        remark: '',
        provider_no: '',
        src_type: '',
        wdt_order_status: '',
        warehouse_no: '',
        purchase_type: '',
        settlement_type: '',
        brand_name: '',
        amounts_start: undefined,
        amounts_end: undefined,
        nums_start: undefined,
        nums_end: undefined,
        out_nums_start: undefined,
        out_nums_end: undefined,
        refund_reason: ''
      },
      activeTableRow: {},
      baseInfo: {},
      apiName: 'refundOrder',
      titleName: '采购退货单',
      docModel: 'PurchaseReturn',
      queryName: 'PurchaseReturnGetPageList',
      pullDownList: {},
      providerList: [],
      modular_key: 'pruchase_return_jjflow',
      multipleSelection: [],
      isShowSelection: false
    }
  },
  watch: {
    multipleSelection: {
      handler(newVal, oldVal) {
        if (newVal.length > 0) {
          this.isShowSelection = true
        } else {
          this.isShowSelection = false
        }
      },
      deep: true
    }
  },
  async created() {
    this.storageData = JSON.parse(sessionStorage.getItem(this.$route.name))
    if (this.storageData) {
      this.listQuery = this.storageData.query
      if (this.listQuery.documents_no) {
        this.$set(this.listQuery, 'refund_no', this.listQuery.documents_no)
        delete this.listQuery.documents_no
      }
    }
    await this.getInfo()
    await this.getList()
  },
  methods: {
    deepClone,
    async getInfo() {
      await getWarehouseList().then((data) => {
        this.warehouseList = data
      })
      await getBaseData().then((data) => {
        this.baseInfo = data
      })
      await GetBaseData({ codetypes: 'purchase_refund_order_status_new,purchase_refund_push_status,wdt_purchase_refund_order_status,purchase_refund_src_type,purchase_return_type,purchase_refund_settlement_type,purchase_refund_reason' }).then(res => {
        if (res.data.res_status_code === '0') {
          this.pullDownList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      await GetUserPower({ modular_key: this.modular_key }).then((response) => {
        if (response.data.res_status_code === '0') {
          // 如果有审核权限，默认选待审核
          if (response.data.res_content) {
            this.$set(this.listQuery, 'bpm_approval_status', '10')
          } else {
            this.$set(this.listQuery, 'bpm_approval_status', '')
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      }).catch(err => {
        console.log(err)
      })
    },
    initListQuery(data) {
      if (data.tableListQuery) var tableListQuery = data.tableListQuery
      this.sessionData.query = Object.assign(this.listQuery, tableListQuery)
      const listQuery = deepClone(this.sessionData.query)

      // 创建起止日期
      if (
        this.listQuery.created_time &&
        this.listQuery.created_time.length > 0
      ) {
        listQuery.create_time_start = this.listQuery.created_time[0]
        listQuery.create_time_end =
          this.listQuery.created_time[1] + ' 23:59:59 '
      } else {
        listQuery.create_time_start = ''
        listQuery.create_time_end = ''
      }
      // 修改起止日期
      if (this.listQuery.update_time && this.listQuery.update_time.length > 0) {
        listQuery.update_time_start = this.listQuery.update_time[0]
        listQuery.update_time_end =
          this.listQuery.update_time[1] + ' 23:59:59 '
      } else {
        listQuery.update_time_start = ''
        listQuery.update_time_end = ''
      }
      if (this.listQuery['order_status']) {
        listQuery.order_status = this.listQuery['order_status'].join(',')
      }
      delete listQuery.update_time
      delete listQuery.created_time

      return listQuery
    },
    async getList(data = {}) {
      const listQuery = this.initListQuery(data)

      const { page_size, page_no, direction, order_by, ...Query } = listQuery
      const PageInfo = {
        page_size,
        page_no,
        direction,
        order_by
      }

      const params = {
        module: 'erp',
        params: {
          DocModel: this.docModel,
          queryName: this.queryName,
          ...PageInfo,
          Query: {
            ...Query
          }
        }
      }

      this.listLoading = true
      await commonApi.GetDocumentPageList(params).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          this.fieldConf = res.data.res_content.field_conf
          if (
            this.storageData &&
            this.storageData.activeTableRow &&
            this.list.length > 0
          ) {
            this.list.forEach((element) => {
              if (element.id === this.storageData.activeTableRow.id) {
                this.$refs.table.setCurrentRow(element) // 循环list，点亮进入 详情页前的数据
              }
            })
          }
          // 列表数据变更后，重新计算表格高度
          this.$nextTick(() => {
            this.resizeTable()
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 批量推送
    handleMultipulePush() {
      let isAllTrue = false
      isAllTrue = this.multipleSelection.some(item => {
        if (item.order_status != 20 && (item.push_status != 10 || item.push_status != 30)) {
          return item
        }
      })
      if (isAllTrue) {
        return this.$message({
          type: 'warning',
          message: '请选择已审核，待推送或推送失败的单据！'
        })
      }
      this.$confirm('是否推送?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const purchaseNos = []
          this.multipleSelection.forEach(item => {
            purchaseNos.push({ id: item.id })
          })
          returnApi.BatchPush(purchaseNos).then(response => {
            if (response.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '推送成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message,
                duration: '5000'
              })
            }
          })
        })
        .catch(() => {
        })
    },
    // 关闭头部浮窗
    closeFloatHeader() {
      this.isShowSelection = false
      this.$refs.table.$emit('tableclearSelection', '')
    },
    selectInit(row) {
      return true
    },
    // 多选
    getSelectionData(data) {
      this.multipleSelection = data
    },
    // 全选
    handleSelectionChangeAll(data) {
      this.multipleSelection = data
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    /**
     * @description: 清空查询条件
     * @param {*}
     * @return {*}
     */
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      // todo
      this.$set(this.listQuery, 'amounts_start', undefined)
      this.$set(this.listQuery, 'amounts_end', undefined)
      this.$set(this.listQuery, 'nums_start', undefined)
      this.$set(this.listQuery, 'nums_end', undefined)
      this.$set(this.listQuery, 'out_nums_start', undefined)
      this.$set(this.listQuery, 'out_nums_end', undefined)
      this.listQuery.page_no = 0
      this.listQuery.update_time = []
      this.listQuery.created_time = []
      this.handleFilter()
    },
    remoteMethod(query) {
      if (query !== '') {
        this.loading = true
        GetProviderByName({ provider_name: query }).then(response => {
          this.loading = false
          if (response.data.res_status_code == 0) {
            this.providerList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        this.options = []
      }
    },
    // 手动同步
    /* handleSyncData() {
      this.$refs.handleSync.handleOpen()
    }, */
    /**
     * @description: 创建
     * @param {*}
     * @return {*}
     */
    handleCreater() {
      /* this.$router.push({
        path: "CreateRefundOrder",
        query: {
          flag: 1, // 1 新增 2 修改 3 查看
          backUrl: "purchaseRefundOrderList",
          t: +new Date(),
        },
      }); */
    },
    handleCreated() {
      this.$router.push({
        path: '/purchaseSettlement/createRefundOrder',
        query: {
          flag: 1, // 1 新增, 2 编辑 3查看
          backPath: '/purchaseSettlement/purchaseRefundOrderList',
          t: +new Date(),
          parent_t: +new Date()
        }
      })
    },
    handleOpenDetail(row, flag) {
      this.sessionData.activeTableRow = row
      sessionStorage.setItem(
        this.$route.name,
        JSON.stringify(this.sessionData)
      )
      this.$router.push({
        path: 'editRefundOrder',
        query: {
          backUrl: 'purchaseRefundOrderList',
          flag: flag, // 1 新增 2 修改 3 查看
          id: row.id,
          parent_t: this.$route.query.t,
          t: +new Date()
        }
      })
    },
    changeType1(row) {
      const returnVal = []
      this.pullDownList.purchase_refund_order_status_new &&
        this.pullDownList.purchase_refund_order_status_new.forEach((element) => {
          if (element.value === row.order_status) {
            returnVal.push(element.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
    },
    changeType2(row) {
      const returnVal = []
      this.pullDownList.wdt_purchase_refund_order_status &&
        this.pullDownList.wdt_purchase_refund_order_status.forEach((element) => {
          if (element.value === row.wdt_order_status) {
            returnVal.push(element.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
    },
    changeType3(row) {
      const returnVal = []
      this.pullDownList.purchase_refund_push_status &&
        this.pullDownList.purchase_refund_push_status.forEach((element) => {
          if (element.value === row.push_status) {
            returnVal.push(element.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
    },
    // 右键操作
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.$refs.table.setCurrentRow(row)
      this.activeTableRow = row
    }
  }
}
</script>

<style lang="scss" scoped>
.w_100 {
  width: 100px;
}
.w_120 {
  width: 120px;
}
</style>
