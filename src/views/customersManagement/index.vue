<!-- eslint-disable -->
<template>
  <div>
    <div class="app-container padding-10-container">
      <div class="filter-container">
        <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item">
          <div slot="searchHeader">
            <el-input v-model="listQuery.nc_customer_no" v-trim placeholder="财务编码" clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-input v-model="listQuery.name" v-trim placeholder="客户主体" clearable style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-select v-model="listQuery.name_type" v-trim clearable filterable placeholder="账户属性" style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
              <el-option v-for="item in baseInfo.biz_customer_type" :key="item.value" :label="item.name" :value="item.value" />
            </el-select>
            <el-select v-model="listQuery.status" v-trim filterable clearable placeholder="审核状态" style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
              <el-option v-for="item in baseInfo.sku_status" :key="item.value" :label="item.name" :value="item.value" />
            </el-select>
            <el-select v-model="listQuery.credit_status" v-trim clearable filterable placeholder="授信状态" style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
              <el-option v-for="item in baseInfo.erpa_company_credit_status" :key="item.value" :label="item.name" :value="item.value" />
            </el-select>
          </div>
          <div slot="searchButton" class="searchButton">
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <div>
              <el-button v-show="buttonShow('add')" v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
              <el-button v-show="buttonShow('mergeMerchants')" v-waves :disabled="isCanMergeMerchants" class="filter-item" type="primary" icon="el-icon-copy-document" @click="handleMergeMerchants">合并客商</el-button>
              <el-button v-show="buttonShow('mergeHistory')" v-waves class="filter-item" type="primary" icon="el-icon-copy-document" @click="handleMergeHistory">合并历史</el-button>
            </div>

          </div>
        </AdvancedSearch>
      </div>
      <!-- 表格组件 -->
      <CommonTable
        ref="table"
        :total="total"
        :height="heightCom"
        :list="list"
        :field-conf="fieldConf"
        :list-loading="listLoading"
        :summary-method="getSummaries"
        :selection="true"
        @sort-change="sortChange"
        @getSelectionData="handleSelectionChange"
        @rowClick="openMenu"
        @rightMenuOperation="openMenu"
        @refresh="getList"
      >
        <template slot="name" slot-scope="scope">
          <el-row :gutter="8" type="flex" justify="space-between" align="middle">
            <el-col :span="4">
              <el-tag v-if="scope.row.name_type==1" type="success">个人</el-tag>
              <el-tag v-if="scope.row.name_type==0" type="primary">公司</el-tag>
              <el-tag v-if="scope.row.name_type==3" type="info">内部</el-tag>
            </el-col>
            <el-col :span="16" class="word_break">
              <span>{{ scope.row.name }}</span>
            </el-col>
            <el-col :span="4">
              <i v-if="scope.row.status==2" class="el-icon-more addcolor" title="待财务审核"></i>
              <i v-if="scope.row.status==5" class="el-icon-success minuscolor" title="验证通过并推送NC"></i>
            </el-col>
          </el-row>
        </template>
      </CommonTable>
    </div>
    <Contextmenu ref="menu" :offset-y="30" :offset-x="10">
      <div slot="menuList">
        <el-dropdown-item :disabled="activeTableRow.merge_status==1" size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>查看</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="activeTableRow.company_type ===2 &&activeTableRow.source_code !== 0 && activeTableRow.status === 40 "
          size="mini"
          icon="el-icon-edit"
          @click.native="handleConvert(activeTableRow)"
        >
          <span>客商转换</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <BottomPopover v-if="visible" ref="BottomPopover" :visible.sync="visible" :height.sync="bottomPopoverHeight" :client-height.sync="clientHeight">
      <div slot="header">
        <el-tabs v-model="activeTabName" v-trim class="bottom-popover-tab" type="border-card">
          <el-tab-pane label="客户信息" name="customerInformation" />
          <el-tab-pane label="店铺信息" name="storeInformation" />
          <el-tab-pane label="操作日志" name="operationLog" />
        </el-tabs>
      </div>
      <div slot="body" class="table-wrapper">
        <!-- 客户信息 -->
        <el-form v-if="activeTabName === 'customerInformation'" ref="ruleForm" :model="activeTableRow" label-width="180px" class="demo-ruleForm form_bcg">
          <el-row>
            <el-col :span="8">
              <el-form-item label="客户主体" prop="name">
                <el-input v-model="activeTableRow.name" v-trim placeholder="客户主体" disabled />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="客户名称" prop="name_short">
                <el-input v-model="activeTableRow.name_short" v-trim placeholder="客户名称" disabled />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="财务编码" prop="nc_customer_no">
                <el-input v-model="activeTableRow.nc_customer_no" v-trim placeholder="财务编码" disabled />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="注册号/统一社会信用代码" prop="registration_no">
                <el-input v-model="activeTableRow.registration_no" v-trim placeholder="注册号/统一社会信用代码" disabled />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="个人/法人身份证号" prop="legal_person_id_card">
                <el-input v-model="activeTableRow.legal_person_id_card" v-trim placeholder="个人/法人身份证号" disabled />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="账户属性" prop="name_type">
                <el-select v-model="activeTableRow.name_type" v-trim disabled clearable filterable placeholder="账户属性">
                  <el-option v-for="item in baseInfo.biz_customer_type" :key="item.value" :label="item.name" :value="+item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="授信状态" prop="credit_status">
                <el-select v-model="activeTableRow.credit_status" v-trim disabled clearable filterable placeholder="授信状态">
                  <el-option v-for="item in baseInfo.erpa_company_credit_status" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="授信金额" prop="credit_amount">
                <el-input v-model="activeTableRow.credit_amount" v-trim placeholder="授信金额" disabled />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <!-- 店铺信息 -->
        <el-table
          v-if="activeTabName === 'storeInformation'"
          ref="table"
          :key="2"
          v-loading="detailListloading"
          :data="detailList"
          :height="200"
          border
          fit
          stripe
          highlight-current-row
          style="width: 100%;"
          header-cell-class-name="headerstyle"
        >
          <el-table-column label="店铺名称" prop="shop_name" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.shop_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="店铺编号" prop="shop_no" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.shop_no }}</span>
            </template>
          </el-table-column>
          <el-table-column label="店铺链接" prop="shop_url" align="left">
            <template slot-scope="scope">
              <el-link :href="scope.row.shop_url" target="_blank">{{ scope.row.shop_url }}</el-link>
            </template>
          </el-table-column>
        </el-table>
        <!-- 操作日志 -->
        <Log v-if="activeTableRow.id && activeTabName === 'operationLog'" :id="activeTableRow.id" ref="log" :type="'SaveCompany'" :in-dialog="false" height="200" />
      </div>
    </BottomPopover>

    <Recombination ref="merchantRecombination" :is-show-log="false" :icon-flag="false" :title="merchantType=='create'?'新增':'编辑'" top="2vh" width="1200" @handleBeforeClose="handleCloseMerchant">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <MerchantInfo
            v-if="merchantDialogFormVisible"
            :type="merchantType"
            :formdata-object="formdataObject"
            :is-must-upload="false"
            :is-edit="true"
            @handleCloseMerchant="handleCloseMerchant"
            @handleSuccessCb="handleSuccessCb"
          />
        </transition>
      </div>
    </Recombination>
    <Recombination ref="mergeMerchantRecombination" :is-show-log="false" :icon-flag="false" top="2vh" width="800" title="合并客商" @handleBeforeClose="handleCloseMergeMerchant">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <MergeMerchant
            v-if="mergeMerchantDialogFormVisible"
            :type="mergeMerchantType"
            :merge-merchant-array="mergeMerchantArray"
            @handleCloseMergeMerchant="handleCloseMergeMerchant"
          />
        </transition>
      </div>
    </Recombination>
    <Recombination ref="mergeHistoryRecombination" :is-show-log="false" :icon-flag="false" top="2vh" width="1000" title="合并历史" @handleBeforeClose="handleCloseMergeHistory">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <MergeMerchantHistory
            v-if="mergeMerchantHistoryVisible"
            @handleCloseMergeHistory="handleCloseMergeHistory"
          />
        </transition>
      </div>
    </Recombination>
  </div>
</template>

<script>
/*eslint-disable */
import {
  EditMerchantInfo,
  GetMerchantByName,
  GetMerchantDetailListByCondition,
  ChangeCustomerTypeById,
  PushMerchantInfoToNc
} from '@/api/customersManagement'
import waves from '@/directive/waves' // Waves directive
import { amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log'
import MerchantInfo from '@/components/MerchantInfo'
import MergeMerchant from './components/mergeMerchant'
import Recombination from '@/components/Recombination'
import MergeMerchantHistory from './components/history'
import { GetBaseData } from '@/api/common'
import CommonTable from '@/components/CommonTable'
import BottomPopover from '@/components/BottomPopover'
import Apis from '@/api/commonPage/commonList.js'
import resizableTableMixin from '@/utils/resizableTableMixin'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import AdvancedSearch from '@/components/AdvancedSearch'

export default {
  name: 'CustomersManagementList',
  components: { AdvancedSearch, BottomPopover, Pagination, Contextmenu, Log, MerchantInfo, MergeMerchant, Recombination, MergeMerchantHistory, CommonTable },
  directives: { waves },
  mixins: [resizableTableMixin],
  props: {
    height: {
      type: Number,
      default: null
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      detailListloading: true,
      bottomPopoverHeight: 200,
      clientHeight: 680,
      visible: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        name_type: '',
        status: '',
        credit_status: '',
        merchant_type: '',
        name: '',
        nc_customer_no: ''
      }, // 搜索条件
      list: [],
      fieldConf: {},
      activeTableRow: {},
      type: 'create',
      dialogFormVisible: false,
      formdata: {},
      basicDataStatusList: [],
      loading: false,
      options: [],
      detailList: [],
      rules: {
        name: [
          { required: true, message: '请填写客户主体', trigger: 'change' }
        ],
        name_short: [
          { required: true, message: '请填写客户名称', trigger: 'change' }
        ],
        name_type: [
          { required: true, message: '请填写账户属性', trigger: 'change' }
        ],
        credit_status: [
          { required: true, message: '请填写授信状态', trigger: 'change' }
        ],
        credit_amount: [
          { required: true, message: '请填写授信金额', trigger: 'change' }
        ]
      },
      baseInfo: {},
      multipleSelection: [],
      formdataObject: {},
      merchantType: 'create',
      activeTabName: 'customerInformation',
      merchantDialogFormVisible: false, //
      mergeMerchantDialogFormVisible: false, //
      mergeMerchantArray: [],
      mergeMerchantType: 'create', //
      mergeMerchantHistoryVisible: false
    }
  },
  computed: {
    /**
     * @description: 是否可以合并客商
     * @param {*}
     * @return {*}
     */
    isCanMergeMerchants() {
      // 长度不等于2 或者 含有合并中状态
      const multipleSelection = this.multipleSelection
      const selectionLen = multipleSelection.length
      return selectionLen !== 2 || multipleSelection.some(item => +item.merge_status === 1 || !item.nc_customer_no)
    },
    heightCom() {
      return this.visible ? 'calc(100vh - ' + (this.bottomPopoverHeight + 200) + 'px)' : this.tableHeight
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
    this.initInfo()
  },
  methods: {
    checkPermissionByMeta,

    /**
       * @description: 判断按钮权限
       * @param {*} name
       * @return {*}
       */
    buttonShow(val) {
      return checkPermissionByMeta(val, this.$route.meta.page_functions) === '9'
    },

    initInfo() {
      /**
       * @description: 获取品牌
       * @param {*} name
       * @return {*}
       */
      GetBaseData({
        codetypes: 'BasicDataStatus,erpa_company_channel_type,sku_status,erpa_company_credit_status,biz_customer_type'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
          // 初始化数据
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 获取列表
    getList(data = {}) {
      console.log('data.tableListQuery', data.tableListQuery)
      if (data.tableListQuery) {
        const { page_size, page_no } = data.tableListQuery
        this.listQuery.page_size = page_size
        this.listQuery.page_no = page_no
      }
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      const { page_size, page_no, ...Query } = listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'CompanyArchive',
        queryName: 'CompanyArchive',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'erp',
        params: { ...params }
      }
      Apis.GetDocumentPageList(paramsObj).then(response => {
        if (+response.data.res_status_code === 0) {
          const { data_list, total_count, field_conf } = response.data.res_content
          this.list = data_list
          this.fieldConf = field_conf
          this.total = total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      }).finally(() => {
        this.listLoading = false
      })
    },
    getInfo() {},
    sortChange(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuery.direction = 'asc'
      } else {
        this.listQuery.direction = ''
      }
      this.listQuery.order_by = prop
      this.getList()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 新增
    handleAdd() {
      this.$router.push({
        path: '/customersManagement/customersManagementDetail',
        query: {
          t: +new Date(),
          backPath: '/customersManagement/customersManagementList',
          type: 1,
          businessType: 5
        }
      })
    },
    // 查看
    handleEdit() {
      this.$router.push({
        path: '/customersManagement/customersManagementDetail',
        query: {
          t: +new Date(),
          backPath: '/customersManagement/customersManagementList',
          type: '2',
          businessType: 5,
          id: this.activeTableRow.id,
          name: this.activeTableRow.name
        }
      })
    },
    // 转换
    handleConvert(row) {
      const params = {
        id: row.id
      }
      ChangeCustomerTypeById(params).then(response => {
        if (+response.data.res_status_code === 0) {
          this.$message.success('供应商成功转变为客商!')
        } else {
          this.$message.error('供应商转变客商失败!')
        }
      })
    },
    /**
     * @description: 关闭 客商窗口s
     * @param {*}
     * @return {*}
     */
    handleCloseMerchant() {
      this.formdataObject = {}
      this.merchantDialogFormVisible = false
      this.$refs['merchantRecombination'].handleClose()
    },
    // 提交
    submitApply() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          const formdata = Object.assign({}, this.formdata)
          const realform = {}
          if (this.type == 'edit') {
            realform.action_code = 1
            realform.data_id = formdata.id
          } else {
            realform.action_code = 0
          }
          realform.data = formdata
          EditMerchantInfo(realform).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogFormVisible = false
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    remoteMethod(query) {
      if (query !== '') {
        this.loading = true
        GetMerchantByName({ merchant_name: query }).then(response => {
          this.loading = false
          if (response.data.res_status_code == 0) {
            this.options = response.data.res_content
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
    handleGetShopList() {
      GetMerchantDetailListByCondition({
        merchant_id: this.activeTableRow.id
      }).then(response => {
        this.detailListloading = false
        if (response.data.res_status_code == 0) {
          this.detailList = response.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    openMenu({ row, column, event }) {
      this.visible = true
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
      this.$nextTick(() => {
        this.$refs.log.getList()
      })

      this.handleGetShopList()
    },
    // 选择事件
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    // 批量推送nc
    handleSelectPushNc() {
      this.$confirm('确认推送NC?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '关闭',
        type: 'warning'
      })
        .then(() => {
          const data = { company_list: [] }
          this.multipleSelection.forEach(item => {
            data.company_list.push({ id: item.id })
          })
          PushMerchantInfoToNc(data).then(response => {
            if (response.data.res_status_code == 0) {
              this.getList()
              this.$message({
                type: 'success',
                message: '推送成功!'
              })
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {

        })
    },
    // 单个推送nc
    handlePushNc() {
      this.$confirm('确认推送NC?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '关闭',
        type: 'warning'
      })
        .then(() => {
          PushMerchantInfoToNc({
            company_list: [{ id: this.activeTableRow.id }]
          }).then(response => {
            if (response.data.res_status_code == 0) {
              this.getList()
              this.$message({
                type: 'success',
                message: '推送成功!'
              })
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {

        })
    },
    /**
     * @description: 合并客商
     * @param {*}
     * @return {*}
     */
    handleMergeMerchants() {
      const mulitpleSelection = [...this.multipleSelection]
      this.mergeMerchantDialogFormVisible = true
      this.$refs['mergeMerchantRecombination'].handleOpenDialog()
      this.mergeMerchantArray = mulitpleSelection
    },
    /**
     * @description: 合并历史
     * @param {*}
     * @return {*}
     */
    handleMergeHistory() {
      this.mergeMerchantHistoryVisible = true
      this.$refs['mergeHistoryRecombination'].handleOpenDialog()
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return prev + curr
        } else {
          return prev
        }
      }, 0)
    },
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['credit_amount'] = data.map(item => Number(item['credit_amount']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计：'
          return
        }
        switch (column.property) {
        case 'credit_amount':
          sums[index] = this.sum(values['credit_amount'])
          sums[index] = this.amountFormat(sums[index])
          break

        default:
          sums[index] = ''
          break
        }
      })
      return sums
    },
    /**
     * @description: 关闭合并客商
     * @param {*}
     * @return {*}
     */
    handleCloseMergeMerchant() {
      this.mergeMerchantArray = []
      this.mergeMerchantDialogFormVisible = false
      this.$refs['mergeMerchantRecombination'].handleClose()
    },
    /**
     * @description: 关闭合并历史
     * @param {*}
     * @return {*}
     */
    handleCloseMergeHistory() {
      this.mergeMerchantHistoryVisible = false
      this.$refs['mergeHistoryRecombination'].handleClose()
    },
    /**
     * @description: 保存回调
     * @param {*}
     * @return {*}
     */
    handleSuccessCb() {
      this.handleFilter()
    },
    amountFormat
  }
}
// {"search":[{"type":"input","placeholder":"客户主体","model":"name","dataname":"","func":"","label":"","value":"","format":""},{"type":"input","placeholder":"类型","model":"name_type"},{"type":"input","placeholder":"客户类型","model":"merchant_type"},{"type":"input","placeholder":"审核状态","model":"status"},{"type":"input","placeholder":"授信状态","model":"credit_status"},{"type":"input","placeholder":"企业类型","model":"enterprises_type"}],"button":{"add":true,"delete":false,"edit":true},"table":[{"label":"客户主体","prop":"name","type":"text","content":"name","is_edit":true,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"客户主体","placeholder":"客户主体","model":"name","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"客户名称","prop":"name_short","type":"text","content":"name_short","is_edit":true,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"客户名称","placeholder":"客户名称","model":"name_short","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"财务编码","prop":"code","type":"text","content":"code","is_edit":true,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"财务编码","placeholder":"财务编码","model":"code","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"账户属性","prop":"name_type","type":"tag","content":"name_type","is_edit":false,"enum":[{"status_code":"1","status":"个人","type":"success"},{"type":"primary","status_code":"0","status":"公司"}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"注册号/统一社会信用代码","prop":"registration_no","type":"text","content":"registration_no","is_edit":true,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"注册号/统一社会信用代码","placeholder":"注册号/统一社会信用代码","model":"registration_no","isRequire":false,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"个人/法人身份证号","prop":"legal_person_id_card","type":"text","content":"legal_person_id_card","is_edit":true,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"个人/法人身份证号","placeholder":"个人/法人身份证号","model":"legal_person_id_card","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"审核状态","prop":"status","type":"tag","content":"status","is_edit":false,"enum":[{"status_code":"1","status":"待业务审核","type":"primary"},{"type":"primary","status_code":"0","status":"待验证"},{"type":"primary","status_code":"2","status":"待业务审核"},{"type":"success","status_code":"5","status":"验证通过"}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"授信状态","prop":"credit_status","type":"tag","content":"credit_status","is_edit":false,"enum":[{"status_code":"0","status":"未授信","type":"primary"},{"type":"primary","status_code":"2","status":"业务审核中"},{"type":"primary","status_code":"3","status":"财务审核中"},{"type":"success","status_code":"4","status":"已授信"},{"type":"primary","status_code":"1","status":"已申请"}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"授信金额","prop":"credit_amount","type":"text","content":"credit_amount","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}}],"edit_list":[{"type":"input","label":"客户主体","placeholder":"客户主体","model":"name","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""},{"type":"input","label":"客户名称","placeholder":"客户名称","model":"name_short","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""},{"type":"input","label":"财务编码","placeholder":"财务编码","model":"code","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""},{"type":"input","label":"注册号/统一社会信用代码","placeholder":"注册号/统一社会信用代码","model":"registration_no","isRequire":false,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""},{"type":"input","label":"个人/法人身份证号","placeholder":"个人/法人身份证号","model":"legal_person_id_card","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}],"name":"customersManagementList","file":"customersManagementList","pagesize":"50","port":"GetMerchantListByCondition","saveport":"EditMerchantInfo","deleteport":"","iscontextmenu":true,"isCustomize":false}
</script>

<style scoped>
.components-container {
  position: relative;
  height: 100vh;
}

.left-container {
  background-color: #f38181;
  height: 100%;
}

.right-container {
  background-color: #fce38a;
  height: 200px;
}

.top-container {
  background-color: #fce38a;
  width: 100%;
  height: 100%;
}

.bottom-container {
  width: 100%;
  background-color: #95e1d3;
  height: 100%;
}
.form_bcg {
  background: #fff;
  margin-top: 15px;
}
</style>
