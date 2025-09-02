<!--
 * @Descripttion: 采购订单列表
 * @Author: etong
 * @Date: 2021-01-19 14:28:03
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-03-01 16:20:38
-->
<template>
  <div class="checkList app-container padding-10-container">
    <div v-if="!isShowSelection" class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.company_nc_org_no" class="filter-item wth_150" clearable filterable placeholder="选择公司">
            <el-option v-for="item in baseInfo.paid_account" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <!-- <el-input v-trim v-model="listQuery.provider_name" placeholder="请输入供应商名称" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" /> -->
          <!-- <el-input v-trim v-model="listQuery.purchase_no" placeholder="请输入采购单号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" /> -->
          <el-input v-trim v-model="listQuery.wdt_purchase_no" placeholder="请输入旺店通采购单号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-date-picker
            v-trim
            v-model="listQuery.time1"
            :picker-options="pickerOptions"
            :unlink-panels="false"
            type="daterange"
            size="mini"
            value-format="yyyy-MM-dd"
            format="yyyy-MM-dd"
            style="width: 220px;vertical-align: middle;margin-bottom: 10px;"
            range-separator="-"
            start-placeholder="制单日期"
            end-placeholder="结束日期"/>
          <el-select v-trim v-model="listQuery.bpm_approval_status" style="width:120px;" class="filter-item" clearable placeholder="审批状态">
            <el-option v-for="item in baseInfo.bpm_approval_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.oak_order_status" class="filter-item wth_150" clearable multiple filterable collapse-tags placeholder="订单状态">
            <el-option v-for="item in baseInfoInt.oak_purchase_order_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.push_status" class="filter-item" clearable multiple filterable collapse-tags placeholder="推送状态" style="width: 120px">
            <el-option v-for="item in baseInfo.purchase_order_push_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编码" class="filter-item wth_150" clearable filterable @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.goods_name" placeholder="商品名称" class="filter-item wth_150" clearable filterable @keyup.enter.native="handleFilter" />
          <el-select v-trim v-model="listQuery.department_code" class="filter-item" clearable filterable placeholder="选择部门" style="width: 120px">
            <el-option v-for="item in baseInfoInt.purchase_department_code" :key="item.value + item.name" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.purchase_user_name" placeholder="采购员" class="filter-item wth_150" clearable filterable @keyup.enter.native="handleFilter" />
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
          <div>
            <el-button v-waves v-if="checkPermissionByMeta('createOrderPower',this.$route.meta.page_functions)=='9'" class="filter-item primary-btn" round type="primary" icon="el-icon-plus" @click="createPurchaseOrder">新建</el-button>
          </div>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="旺店通状态" prop="wdt_order_status">
                  <el-select v-trim v-model="listQuery.wdt_order_status" class="filter-item w100" clearable multiple filterable collapse-tags placeholder="旺店通状态">
                    <el-option v-for="item in baseInfoInt.wdt_purchase_order_status" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="入库仓库" prop="warehouse_no">
                  <el-select v-trim v-model="listQuery.warehouse_no" class="filter-item w100" clearable multiple collapse-tags filterable placeholder="选择仓库">
                    <el-option v-for="item in warehouseList" :key="item.warehouse_no + item.warehouse_name" :label="item.warehouse_name" :value="item.warehouse_no"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="采购单号" prop="purchase_no">
                  <el-input v-trim v-model="listQuery.purchase_no" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="源单号" prop="split_src_order_no">
                  <el-input v-trim v-model="listQuery.split_src_order_no" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="引用申请单号" prop="apply_order_no">
                  <el-input v-trim v-model="listQuery.apply_order_no" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="供应商名称" prop="provider_name">
                  <el-input v-trim v-model="listQuery.provider_name" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="付款类型" prop="pay_after">
                  <el-select v-trim v-model="listQuery.pay_after" class="w100" clearable placeholder="请选择">
                    <el-option v-for="item in baseInfo.purchase_pay_type" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="币种" prop="currency_code">
                  <el-select v-trim v-model="listQuery.currency_code" class="w100" clearable placeholder="请选择">
                    <el-option v-for="item in baseInfo.currency" :key="item.value" :label="item.name + '(' + item.value +')'" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>

            <el-row>
              <el-col :span="12">
                <el-form-item label="源单类型" prop="src_order_type">
                  <el-select v-trim v-model="listQuery.src_order_type" class="w100" clearable filterable placeholder="请选择">
                    <el-option v-for="item in baseInfoInt.purchase_src_order_type" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="品牌" prop="brand_name">
                  <el-input v-trim v-model="listQuery.brand_name" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>

            <el-row>
              <el-col :span="12">
                <el-form-item label="标记" prop="mark">
                  <el-input v-trim v-model="listQuery.mark" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="预付金额" prop="pre_pay_begin">
                  <el-input-number v-trim :controls="false" :min="0" v-model="listQuery.pre_pay_begin" placeholder="请输入" class="wth_150 inputNum" clearable filterable @keyup.enter.native="handleFilter" />
                  <span class="inline-block text-center" style="width:28px;">至</span>
                  <el-input-number v-trim :controls="false" :min="0" v-model="listQuery.pre_pay_end" placeholder="请输入" class="wth_150 inputNum" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="已入库数量" prop="stockin_begin">
                  <el-input-number v-trim :controls="false" :min="0" v-model="listQuery.stockin_begin" placeholder="请输入" class="wth_150 inputNum" clearable filterable @keyup.enter.native="handleFilter" />
                  <span class="inline-block text-center" style="width:28px;">至</span>
                  <el-input-number v-trim :controls="false" :min="0" v-model="listQuery.stockin_end" placeholder="请输入" class="wth_150 inputNum" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="已支付金额" prop="paid_begin">
                  <el-input-number v-trim :controls="false" :min="0" v-model="listQuery.paid_begin" placeholder="请输入" class="wth_150 inputNum" clearable filterable @keyup.enter.native="handleFilter" />
                  <span class="inline-block text-center" style="width:28px;">至</span>
                  <el-input-number v-trim :controls="false" :min="0" v-model="listQuery.paid_end" placeholder="请输入" class="wth_150 inputNum" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>

            <el-row>
              <el-col :span="12">
                <el-form-item label="创建人" prop="create_user_name">
                  <el-input v-trim v-model="listQuery.create_user_name" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="预计到货日期">
                  <el-date-picker v-trim v-model="listQuery.arrive_time" value-format="yyyy-MM-dd" style="width: 100%;vertical-align: middle;" type="daterange" range-separator="—" start-placeholder="开始日期" end-placeholder="结束日期"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="修改人" prop="update_user_name">
                  <el-input v-trim v-model="listQuery.update_user_name" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="修改日期">
                  <el-date-picker v-trim v-model="listQuery.update_time" value-format="yyyy-MM-dd" style="width: 100%;vertical-align: middle;" type="daterange" range-separator="—" start-placeholder="开始日期" end-placeholder="结束日期"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="备注" prop="remark">
                  <el-input v-trim v-model="listQuery.remark" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="" prop="is_exception">
                  <el-checkbox v-trim v-model="listQuery.is_exception" true-label="1" false-label="0">异常订单(价格为空)</el-checkbox>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="" prop="is_price_too_high">
                  <el-checkbox v-model="listQuery.is_price_too_high" true-label="1" false-label="0">实际金额大于旺店通金额</el-checkbox>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="" prop="is_price_diff">
                  <el-checkbox v-model="listQuery.is_price_diff" true-label="1" false-label="0">实际金额和旺店通不一致</el-checkbox>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="是否活动" prop="is_activity">
                  <el-select v-trim v-model="listQuery.is_activity" class="w100" clearable placeholder="请选择">
                    <el-option v-for="item in baseInfo.common_bool" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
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
          <el-button round @click="createPrepayment">创建预付申请单</el-button>
          <el-button v-waves round @click="createCheckOrder">创建对账单</el-button>
          <el-button v-waves round @click="handleMultipulePush">批量推送</el-button>
          <el-button v-waves :loading="exportPdfLoading" round @click="handleExportPdf">批量导出PDF</el-button>
          <el-button
            v-waves
            :icon="cgNumDownFlag?'el-icon-loading':'el-icon-download'"
            :disabled="downFlag"
            class="filter-item hasIcon-btn"
            round
            type="default"
            @click="handleDownload(2)">按采购数量批量导出</el-button>
          <el-button
            v-waves
            :icon="rkNumDownFlag?'el-icon-loading':'el-icon-download'"
            :disabled="downFlag"
            class="filter-item hasIcon-btn"
            round
            type="default"
            @click="handleDownload(1)">按入库数量批量导出</el-button>
          <el-button v-waves :loading="exportActivityLoading" round @click="handleExportActivity">活动批量导出</el-button>
        </div>
      </el-col>
    </el-row>
    <CommonTable
      ref="commonTable"
      :list="list"
      :total="total"
      :list-query="listQuery"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      :selection="true"
      :summary-method="summaryMethod"
      :select-init="selectInit"
      height="72vh"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
      @getSelectionData="getSelectionData"
      @handleSelectionChangeAll="handleSelectionChangeAll">
      <template slot="purchase_no" slot-scope="slotProps">
        <a target="_blank" rel="noopener noreferrer" @click="handleOpenDetail(slotProps.row,'3')">{{ slotProps.row.purchase_no }}</a>
      </template>
      <template slot="wdt_purchase_no" slot-scope="slotProps">
        <a target="_blank" rel="noopener noreferrer" @click="handleOpenDetail(slotProps.row,'3')">{{ slotProps.row.wdt_purchase_no }}</a>
      </template>
      <!-- 旺店通状态 -->
      <template slot="wdt_order_status" slot-scope="slotProps">
        <tag v-if="slotProps.row.wdt_order_status!==''" :scene="changeType(slotProps.row)[1]">{{ changeType(slotProps.row)[0] }}</tag>
      </template>
      <!-- 推送状态 -->
      <template slot="push_status" slot-scope="slotProps">
        <span v-if="(slotProps.row.push_status==0 && slotProps.row.oak_order_status!=20)"></span>
        <tag v-else :scene="changeType1(slotProps.row)[1]">{{ changeType1(slotProps.row)[0] }}</tag>
      </template>
      <!-- 中台状态 -->
      <template slot="oak_order_status" slot-scope="slotProps">
        <tag v-if="slotProps.row.oak_order_status!==''" :scene="slotProps.row.oak_order_status_style">{{ slotProps.row.oak_order_status_name }}</tag>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleOpenDetail(activeTableRow,'3')">
          <span>订单详情</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="activeTableRow.oak_order_status==0"
          size="mini"
          icon="el-icon-edit"
          @click.native="handleOpenDetail(activeTableRow,'2')">
          <span>编辑单据</span>
        </el-dropdown-item>
        <!--
          当订单状态为待入库或推送状态>0时显示 推送或取消推送wms
          推送状态为待推送/推送失败/已取消 可点击推送wms
          push_status=-1 为老单子
        -->
        <!-- <el-dropdown-item
          v-if="activeTableRow.zt_order_status == 3||activeTableRow.push_status>0"
          :disabled="activeTableRow.push_status > 30 || activeTableRow.push_status == 10 || activeTableRow.push_status == -1"
          size="mini"
          icon="el-icon-position"
          @click.native="handlePushWMS(activeTableRow)">
          <span>推送WMS</span>
        </el-dropdown-item> -->
        <!-- 推送状态为已推送/取消失败 可点击取消推送wms -->
        <!-- <el-dropdown-item
          v-if="activeTableRow.zt_order_status == 3||activeTableRow.push_status>0"
          :disabled="(activeTableRow.push_status != 40 && activeTableRow.push_status != 10) || activeTableRow.push_status == 30 || activeTableRow.push_status == -1"
          size="mini"
          icon="el-icon-close"
          @click.native="handleRecallPushWMS(activeTableRow)">
          <span>取消推送WMS</span>
        </el-dropdown-item> -->
        <!-- <el-dropdown-item v-if='false' size="mini" icon="el-icon-upload2" @click.native="handleAddUploadFile(activeTableRow)">
          <span>补充附件</span>
        </el-dropdown-item>  -->
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :in-dialog="true" :type="'commission_account_tbl'" :detail-type="'commission_account_detail_tbl'" :id="activeTableRow.id" title="操作记录" show-type="text" />
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-download" @click.native="handleExportDetail(activeTableRow)">
          <span>导出PDF</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog v-if="dialogVisible" :visible.sync="dialogVisible" :close-on-click-modal="false" :append-to-body="true" title="提示以下货品仓库没有是否需要推送？" width="800px" top="8vh">
      <CommonTable
        ref="commonTable1"
        :list="list1"
        :total="0"
        :field-conf="fieldConf1"
        :list-loading="listLoading1"
        height="40vh"
        @refresh="productsDataCheck"/>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button :loading="continuePushLoading" type="primary" @click="continuePushWMS(activeTableRow)">推送</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetUserListField } from '@/api/erpCommon'
import Api from '@/api/purchaseSettlement/purchaseOrderList'
import { GetUserPower, GetBaseData } from '@/api/common'
import {
  getWarehouseList,
  getBaseData,
  getBaseDataInt,
  pickerOption
} from '@/utils/purchaseSettlement'
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import CommonTable from '@/components/CommonTable'
import { number_format, deepClone, parseTime, addClac } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import SupplierTemplate from '@/views/stockcontrol/components/SupplierTemplate'
import '@/styles/purchaseSettlement/index.scss'
import Log from '@/components/Log'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数

export default {
  name: 'PurchaseOrderList',
  directives: { waves },
  components: {
    Contextmenu,
    HeaderContextmenu,
    AdvancedSearch,
    CommonTable,
    SupplierTemplate,
    Log
  },
  data() {
    return {
      cgNumDownFlag: false,
      rkNumDownFlag: false,
      total: 0,
      warehouseList: [],
      baseInfo: {},
      baseInfoInt: {},
      list: [],
      listLoading: false,
      sessionData: {
        query: {}
      }, // 存储 sessionStorage数据
      storageData: {}, // 获取sessionStorage数据
      activeTableRow: {},
      listQuery: {
        purchase_no: '',
        page_size: 50,
        page_no: 1,
        pay_after: '',
        currency_code: '',
        goods_no: '',
        goods_name: '',
        mark: '',
        purchase_user_name: '',
        remark: '',
        create_user_name: '',
        update_user_name: '',
        oak_order_status: [],
        wdt_order_status: [],
        warehouse_no: [],
        is_exception: 0,
        is_price_too_high: 0,
        is_price_diff: 0,
        bpm_approval_status: '10',
        src_order_type: '',
        brand_name: '',
        time1: [
          parseTime(new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1), '{y}-{m}-{d}'),
          parseTime(new Date(), '{y}-{m}-{d}')
        ],
        arrive_time: [],
        update_time: []
      },
      fieldConf: {},
      pickerOptions: pickerOption(),
      isShowSelection: false, // 是否显示选中项顶部显示栏
      downFlag: false, // 导出明细按钮是否禁用
      multipleSelection: [],
      unique_company_nc_org_no: '',
      unique_currency_code: '',
      unique_provider_no: '',
      dialogVisible: false,
      list1: [],
      listLoading1: true,
      fieldConf1: {},
      continuePushLoading: false, // 继续推送WMS loading
      modular_key: 'purchase_order_jjflow',
      exportPdfLoading: false,
      exportActivityLoading: false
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
      this.listQuery = deepClone(this.storageData.query)
      if (this.listQuery.documents_no) {
        this.$set(this.listQuery, 'wdt_purchase_no', this.listQuery.documents_no)
        delete this.listQuery.documents_no
      }
    }
    await this.getInfo()
    await this.getList()
  },
  methods: {
    number_format,
    deepClone,
    parseTime,
    addClac,
    checkPermissionByMeta,

    async getInfo() {
      await getWarehouseList().then(data => {
        this.warehouseList = data
      })
      await getBaseData().then(data => {
        this.baseInfo = data
      })
      await getBaseDataInt().then(data => {
        this.baseInfoInt = data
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
      })
      await GetBaseData({
        codetypes: 'common_bool'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.$set(this, 'baseInfo', { ...this.baseInfo, ...response.data.res_content })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    async getList(data = {}) {
      const apply_order_no = this.$route.query.apply_order_no
      if (apply_order_no) {
        this.$set(this.listQuery, 'apply_order_no', apply_order_no)
      }
      if (data.tableListQuery) var tableListQuery = data.tableListQuery
      this.sessionData.query = Object.assign(this.listQuery, tableListQuery)
      sessionStorage.setItem(this.$route.name, JSON.stringify(this.sessionData))
      const listQuery = deepClone(this.listQuery) // 默认查询
      // 制单起止日期
      if (this.listQuery.time1 && this.listQuery.time1.length > 0) {
        listQuery.create_time_begin = this.listQuery.time1[0]
        listQuery.create_time_end = this.listQuery.time1[1] + ' 23:59:59 '
      } else {
        listQuery.create_time_begin = ''
        listQuery.create_time_end = ''
      }
      // 预计到货起止日期
      if (this.listQuery.arrive_time && this.listQuery.arrive_time.length > 0) {
        listQuery.expected_arrive_time_begin = this.listQuery.arrive_time[0]
        listQuery.expected_arrive_time_end =
          this.listQuery.arrive_time[1] + ' 23:59:59 '
      } else {
        listQuery.expected_arrive_time_begin = ''
        listQuery.expected_arrive_time_end = ''
      }
      // 修改起止日期
      if (this.listQuery.update_time && this.listQuery.update_time.length > 0) {
        listQuery.update_time_begin = this.listQuery.update_time[0]
        listQuery.update_time_end =
          this.listQuery.update_time[1] + ' 23:59:59 '
      } else {
        listQuery.update_time_begin = ''
        listQuery.update_time_end = ''
      }
      this.listQuery['oak_order_status'] && (listQuery.oak_order_status = this.listQuery['oak_order_status'].join(','))
      this.listQuery['wdt_order_status'] && (listQuery.wdt_order_status = this.listQuery['wdt_order_status'].join(','))
      this.listQuery['push_status'] && (listQuery.push_status = this.listQuery['push_status'].join(','))
      this.listQuery['warehouse_no'] && (listQuery.warehouse_no = this.listQuery['warehouse_no'].join(','))
      delete listQuery.time1
      delete listQuery.update_time
      delete listQuery.arrive_time
      this.listLoading = true
      await Api.GetPurchaseOrderList(listQuery, tableListQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          this.fieldConf = res.data.res_content.field_conf
          if (this.storageData && this.storageData.activeTableRow && this.list.length > 0) {
            this.list.forEach(element => {
              if (element.id === this.storageData.activeTableRow.id) {
                this.$refs.commonTable.setCurrentRow(element) // 循环list，点亮进入 详情页前的数据
              }
            })
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 清空查询条件
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.$set(this.listQuery, 'pre_pay_begin', undefined)
      this.$set(this.listQuery, 'paid_begin', undefined)
      this.$set(this.listQuery, 'stockin_begin', undefined)
      this.$set(this.listQuery, 'pre_pay_end', undefined)
      this.$set(this.listQuery, 'paid_end', undefined)
      this.$set(this.listQuery, 'stockin_end', undefined)
      this.$set(this.listQuery, 'is_exception', '0')
      this.$set(this.listQuery, 'is_price_too_high', '0')
      this.$set(this.listQuery, 'is_price_diff', '0')
      this.listQuery.update_time = []
      this.listQuery.arrive_time = []
      this.handleFilter()
    },
    // 新建
    createPurchaseOrder() {
      this.$router.push({
        path: 'createPurchaseOrder',
        query: {
          backUrl: 'purchaseOrderList',
          flagType: 1, // 1 新增 2 修改 3 查看
          parent_t: this.$route.query.t,
          t: +new Date()
        }
      })
    },
    // 详情
    handleOpenDetail(row, flag) {
      this.sessionData.activeTableRow = row
      sessionStorage.setItem(this.$route.name, JSON.stringify(this.sessionData))
      this.$router.push({
        path: 'editPurchaseOrder',
        query: {
          backUrl: 'purchaseOrderList',
          flag: flag, // 1 新增 2 修改 3 查看
          id: row.id,
          parent_t: this.$route.query.t,
          t: +new Date()
        }
      })
    },
    handleAddUploadFile(row) {

    },
    changeType(row) {
      const returnVal = []
      this.baseInfo.wdt_purchase_order_status && this.baseInfo.wdt_purchase_order_status.forEach(element => {
        if (element.value == row.wdt_order_status) {
          returnVal.push(element.name)
          returnVal.push(element.style_label)
        }
      })
      return returnVal
    },
    changeType1(row) {
      const returnVal = []
      this.baseInfo.purchase_order_push_status && this.baseInfo.purchase_order_push_status.forEach(element => {
        if (element.value == row.push_status) {
          returnVal.push(element.name)
          returnVal.push(element.style_label)
        }
      })
      return returnVal
    },
    /**
     * @description: 复选初始化
     * @param {*} row
     * @param {*} index
     * @return {*}
     */
    selectInit(row) {
      return row.oak_order_status != 40
    },
    // 多选
    getSelectionData(data) {
      this.multipleSelection = data
    },
    // 全选
    handleSelectionChangeAll(data) {
      this.multipleSelection = data
    },
    // 关闭头部浮窗
    closeFloatHeader() {
      this.isShowSelection = false
      this.$refs.commonTable.$emit('tableclearSelection', '')
    },

    // 判断是否同供应商，公司，币种
    selectCheck(errMsg, feild = ['company_nc_org_no', 'currency_code', 'provider_no']) {
      let isAllTrue = true
      const cpdata = deepClone(this.multipleSelection)
      let a = ''
      let b = ''
      cpdata.forEach(element => {
        for (let i = 0; i < feild.length; i++) {
          a += element[feild[i]]
          b += cpdata[0][feild[i]]
        }
        if (a !== b || element.oak_order_status == 40) {
          isAllTrue = false
        }
      })
      if (!isAllTrue) {
        return this.$message({
          type: 'error',
          message: errMsg
        })
      }
      return isAllTrue
    },
    // 批量推送
    handleMultipulePush() {
      let isAllTrue = false
      isAllTrue = this.multipleSelection.some(item => {
        if (item.oak_order_status != 20 && (item.push_status != 0 || item.push_status != 30)) {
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
            purchaseNos.push(item.purchase_no)
          })
          Api.BatchPush({ purchaseNos }).then(response => {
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
    // 新建采购对账单
    createCheckOrder() {
      if (!this.selectCheck('请选择相同供应商+公司+币种并且是非作废状态数据')) return
      let isAllTrue = true
      let isHasProvider = true
      this.multipleSelection.forEach(element => {
        // 判断是否有供应商
        if (!element.provider_no || !element.provider_name) {
          isHasProvider = false
        }
        // 判断未申请对账数量是否大于0
        if (element.un_checked_num <= 0) {
          isAllTrue = false
        }
      })
      if (!isHasProvider) {
        this.closeFloatHeader()
        return this.$message({
          type: 'warning',
          message: '缺少供应商，不能创建对账单！'
        })
      }
      if (!isAllTrue) {
        this.closeFloatHeader()
        return this.$message({
          type: 'warning',
          message: '未申请对账数量必须大于0'
        })
      }
      this.routeLink('createPurchaseCheckOrder', '1')
    },

    // 创建预付申请单
    createPrepayment() {
      if (!this.selectCheck('请选择相同供应商+公司+币种并且是非作废状态数据')) return
      let isAllTrue = true
      let isHasProvider = true
      this.multipleSelection.forEach(element => {
        // 判断是否有供应商
        if (!element.provider_no || !element.provider_name) {
          isHasProvider = false
        }
        // 预付金额 - 已申请预付金额 = 未申请预付金额
        if (element.goods_pre_pay_amount - element.applied_goods_pre_pay_amount <= 0) {
          isAllTrue = false
        }
      })
      if (!isHasProvider) {
        this.closeFloatHeader()
        return this.$message({
          type: 'warning',
          message: '缺少供应商，不能创建预付单 ！'
        })
      }
      if (!isAllTrue) {
        this.closeFloatHeader()
        return this.$message({
          type: 'warning',
          message: '未申请预付金额必须大于0'
        })
      }
      this.routeLink('createPurchasePrepayment')
    },
    // 导出采购单pdf
    handleExportDetail(data) {
      Api['ExportPurchaseOrderDetailsToPdf']({ id: data.id }).then((res) => {
        if (+res.data.res_status_code === 0) {
          const _res_content = res.data.res_content
          setTimeout(window.open(_res_content), 500)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 路由跳转
    routeLink(name, type) {
      const ids = this.multipleSelection.map(item => { return item.id }).join(',')
      localStorage.setItem(name, JSON.stringify({ ids: ids }))
      this.$router.push({
        name: name,
        query: {
          flag: 1, // 1 新增 2 修改 3 查看
          type: type,
          isClearStorage: 'true', // 清空localStorage
          backUrl: 'purchaseOrderList',
          t: +new Date(),
          parent_t: +new Date()
        }
      })
    },
    /**
     * @description: 导出
     * @param {*} type 1 入库 2 采购
     * @return {*}
     */
    handleDownload(type) {
      const showErrorMsg = (message) => {
        this.$message({
          type: 'error',
          message
        })
      }

      let params = {}
      const isGreaterThanOne = type > 1
      const loadName = isGreaterThanOne ? 'cgNumDownFlag' : 'rkNumDownFlag'
      const method = isGreaterThanOne ? 'ExportPurchaseOrderList' : 'ExportPurchaseStockinNumOrderList'

      const { multipleSelection } = this
      const len = multipleSelection.length

      if (len > 0) {
        if (len > 10) {
          return showErrorMsg('最多勾选10条')
        }
        params.ids = multipleSelection.map(item => item.id)
        this[loadName] = true
      } else {
        params = { ...this.formatQuery(), ...this.tableListQuery }
      }
      Api[method](params)
        .then(({ data }) => {
          const { res_status_code, res_content, res_message } = data
          if (+res_status_code === 0) {
            window.open(res_content)
          } else {
            showErrorMsg(res_message)
          }
        })
        .finally(() => {
          this[loadName] = false
        })
    },
    // 合计
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['total_amount'] = data.map(item => Number(item['total_amount']))
      values['total_amount_rmb'] = data.map(item => Number(item['total_amount_rmb']))
      values['goods_payed_amount'] = data.map(item => Number(item['goods_payed_amount']))
      values['invoiced_amount'] = data.map(item => Number(item['invoiced_amount']))
      values['num'] = data.map(item => Number(item['num']))
      values['stockin_count'] = data.map(item => Number(item['stockin_count']))
      values['stockin_amount'] = data.map(item => Number(item['stockin_amount']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'total_amount':
            sums[index] = this.sum(values['total_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'total_amount_rmb':
            sums[index] = this.sum(values['total_amount_rmb'])
            sums[index] = this.number_format(sums[index])
            break
          case 'goods_payed_amount':
            sums[index] = this.sum(values['goods_payed_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'invoiced_amount':
            sums[index] = this.sum(values['invoiced_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'num':
            sums[index] = this.sum(values['num'])
            sums[index] = this.number_format(sums[index], 0)
            break
          case 'stockin_count':
            sums[index] = this.sum(values['stockin_count'])
            sums[index] = this.number_format(sums[index], 0)
            break
          case 'stockin_amount':
            sums[index] = this.sum(values['stockin_amount'])
            sums[index] = this.number_format(sums[index])
            break
          default:
            break
        }
      })
      return sums
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return this.addClac(prev, curr)
        } else {
          return prev
        }
      }, 0)
    },
    // 右键操作
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.commonTable.setCurrentRow(row)
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 推送wms
    handlePushWMS(row) {
      this.listLoading = true
      this.productsDataCheck()
    },
    // 检查货品信息是否全部已经推送
    productsDataCheck() {
      Api.ProductsDataCheck({
        purchaseNo: this.activeTableRow.purchase_no
      }).then(res => {
        if (+res.data.res_status_code === 50099) {
          this.dialogVisible = true
          this.listLoading = false
          this.getFieldList()
          this.list1 = res.data.res_content
          this.listLoading1 = false
        } else if (+res.data.res_status_code === 0) {
          // 已全部推送
          this.pushPurchaseOrder()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
          this.listLoading = false
        }
      })
    },
    // 推送
    pushPurchaseOrder() {
      Api.PushPurchaseOrder({
        purchaseNo: this.activeTableRow.purchase_no
      }).then(res => {
        this.continuePushLoading = false
        this.dialogVisible = false
        this.listLoading = false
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
    },
    getFieldList() {
      GetUserListField({
        function_method: 'Jinjia.ERP.API.BasicsDataSync.ProductsDataCheck'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.fieldConf1 = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 取消推送WMS
    handleRecallPushWMS(row) {
      this.listLoading = true
      Api.RecallPurchaseOrder({
        purchaseNo: row.purchase_no
      }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '已取消推送WMS'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 先同步商品 后继续推送
    continuePushWMS(row) {
      const skuList = this.list1.map(item => item.goods_no)
      this.continuePushLoading = true
      Api.ProductDataSync({
        warehouseCode: row.warehouse_no,
        skuList
      }).then(res => {
        if (+res.data.res_status_code === 0) {
          // 同步商品后推送WMS
          this.pushPurchaseOrder()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleExportPdf() {
      const ids = []
      this.multipleSelection.forEach(item => {
        ids.push(item.id)
      })
      this.exportPdfLoading = true
      Api.ExportPurchaseOrderDetailsListToPdf({ ids }).then((res) => {
        if (res.data.res_status_code === '0') {
          const apiList = res.data.res_content
          apiList.forEach(item => setTimeout(window.open(item), 500))
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.exportPdfLoading = false
      })
    },

    handleExportActivity() {
      const ids = []
      this.multipleSelection.forEach(item => {
        ids.push(item.id)
      })
      this.exportActivityLoading = true
      Api.ExportActivityPurchaseOrderDetails({ ids }).then((res) => {
        if (res.data.res_status_code === '0') {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).finally(() => {
        this.exportActivityLoading = false
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.el-dropdown-menu__item{
  text-align: left;
}
</style>
