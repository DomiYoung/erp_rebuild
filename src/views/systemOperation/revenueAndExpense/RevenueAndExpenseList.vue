<template>
  <!-- 收支项目列表 -->
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more = "false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-input v-trim v-model="listQuery.itemName" placeholder="收支项目" clearable filterable class="filter-item" style="width: 150px" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.level" placeholder="层级" clearable filterable class="filter-item" style="width: 150px" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.createUser" placeholder="创建人" clearable filterable class="filter-item" style="width: 150px" @keyup.enter.native="handleFilter" />
          <el-select
            v-model="listQuery.isEnable"
            filterable
            clearable
            placeholder="启用状态"
            style="width: 150px;"
            class="filter-item"
          >
            <el-option v-for="item in baseInfo.action_flag" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.remark" placeholder="描述" clearable filterable class="filter-item" style="width: 250px" @keyup.enter.native="handleFilter" />
          <el-select
            v-model="listQuery.alipay_type"
            filterable
            clearable
            placeholder="入账分类"
            style="width: 140px;"
            class="filter-item"
          >
            <el-option v-for="item in baseInfoInt.alipay_type" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-model="listQuery.config_customer_id" :remote-method="remoteCompany" remote clearable class="filter-item" placeholder="请输入配置客商" filterable @keyup.enter.native="handleFilter">
            <el-option v-for="item in subjectOrCustomersList" :key="item.value" :label="item.describe" :value="item.value" />
          </el-select>
          <el-select
            v-model="listQuery.channel"
            filterable
            clearable
            placeholder="渠道"
            style="width: 150px;"
            class="filter-item"
          >
            <el-option v-for="item in baseInfo.Channel" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton">
          <el-button v-waves class="filter-item" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="handleFilter" />
          <el-button v-waves class="filter-item" icon="el-icon-plus" type="primary" @click="handleCreate()">新建</el-button>
          <el-button v-waves :loading="exportFlag" icon="el-icon-download" class="filter-item" type="primary" @click="handleExport()">导出</el-button>
        </div>
        <div slot="searchList" class="filter-container">
        </div>
      </AdvancedSearch>
      <el-row v-if="multipleSelection.length" type="flex" align="middle">
        <el-col :span="24" class="listChoose-floatHeader-container">
          <div class="opr-button-container">
            <el-button :loading="enableLoading" @click="handelBatchEnable()" >启用</el-button>
            <el-button v-waves :loading="disableLoading" @click="handelBatchDisable()">禁用</el-button>
            <el-button v-waves :loading="delLoading" @click="handelDelete()">删除</el-button>
          </div>
        </el-col>
      </el-row>
      <CommonTable
        ref="table"
        :list="list"
        :list-query="listQuery"
        :field-conf="field_conf"
        :total="total"
        :selection="true"
        :select-init="selectInit"
        :list-loading="listLoading"
        :style="!multipleSelection.length ? { 'padding-top': '10px' } : {}"
        :height="tableHeight"
        @getSelectionData="getSelectionData"
        @rightMenuOperation="rightMenuOperation"
        @refresh="getList"
      >
        <template slot="itemName" slot-scope="scope">
          <span style="white-space: pre-wrap">{{ scope.row.itemName }}</span>
        </template>
      </CommonTable>
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleAddChild(activeTableRow.id)">
            <span>修改</span>
          </el-dropdown-item>
          <el-dropdown-item v-if="activeTableRow.level < maxLevel" size="mini" icon="el-icon-edit" @click.native="handleAddChild(0)">
            <span>新建子级</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenLog(activeTableRow)">
            <Log
              :is-custom="isCustom"
              :is-low-code-tablelist="isCustom"
              :is-low-code-type="true"
              :custom-data="logData"
              show-type="text"
              title="操作日志" />
          </el-dropdown-item>
        </div>
      </Contextmenu>
      <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="新增收支项目" width="850px">
        <el-form ref="formdata" :model="formdata" :rules="rules" label-position="right" label-width="110px">
          <el-row>
            <el-col :span="12">
              <el-form-item label="收支项目编码" prop="itemNo">
                <el-input v-trim v-model="formdata.itemNo" placeholder="请录入收支项目编码" clearable filterable class="w100" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="收支项目名称" prop="itemName">
                <el-input v-trim v-model="formdata.itemName" placeholder="请录入收支项目名称" clearable filterable class="w100" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="父级收支项目" prop="parentItemNo">
                <el-select
                  v-model="formdata.parentItemNo"
                  disabled
                  filterable
                  clearable
                  placeholder="请选择父级收支项目"
                  class="filter-item w100">
                  <el-option v-for="item in target_value_list" :label="item.name" :key="item.value" :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="级次" prop="level">
                <el-select
                  v-model="formdata.level"
                  filterable
                  clearable
                  disabled
                  placeholder="请选择级次"
                  class="filter-item w100">
                  <el-option v-for="item in baseInfo.TreeLevel" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="结算类型" prop="settlementType">
                <el-select
                  v-model="formdata.settlementType"
                  filterable
                  clearable
                  placeholder="请选择结算类型"
                  class="filter-item w100">
                  <el-option v-for="item in baseInfoInt.SettlementType" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="" prop="isEnable">
                <el-checkbox v-model="formdata.isEnable" :true-label="1" :false-label="0" label="启用" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="入账分类" prop="alipay_type">
                <el-select
                  v-model="formdata.alipay_type"
                  filterable
                  clearable
                  placeholder="请选择入账分类"
                  class="filter-item w100">
                  <el-option v-for="item in baseInfoInt.alipay_type" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="配置客商" prop="customer_id">
                <el-select v-model="formdata.customer_id" :remote-method="remoteCompany" remote clearable class="filter-item w100" placeholder="请输入配置客商" filterable @keyup.enter.native="handleFilter">
                  <el-option v-for="item in subjectOrCustomersList" :key="item.value" :label="item.describe" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="税率" prop="taxRate">
                <el-select
                  v-model="formdata.taxRate"
                  filterable
                  clearable
                  placeholder="请选择税率"
                  class="filter-item w100"
                >
                  <el-option v-for="item in baseInfo.TaxRate" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="渠道" prop="channel">
                <el-select
                  v-model="formdata.channel"
                  filterable
                  clearable
                  placeholder="请选择渠道"
                  class="filter-item w100">
                  <el-option v-for="item in baseInfo.Channel" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="是否开票" prop="is_invoice">
                <el-select
                  v-model="formdata.is_invoice"
                  filterable
                  clearable
                  placeholder="请选择"
                  class="filter-item w100"
                >
                  <el-option v-for="item in baseInfo.is_invoice" :key="item.value" :label="item.name" :value="+item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="费用科目" prop="account_no_list">
                <el-select
                  v-model="formdata.account_no_list"
                  :remote-method="remoteAccount"
                  filterable
                  multiple
                  collapse-tags
                  remote
                  clearable
                  placeholder="请选择"
                  class="filter-item w100">
                  <el-option v-for="item in accountList" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="是否需要记账" prop="is_need">
                <el-select
                  v-model="formdata.is_need"
                  filterable
                  clearable
                  placeholder="请选择"
                  class="filter-item w100"
                >
                  <el-option v-for="item in baseInfo.is_invoice" :key="item.value" :label="item.name" :value="+item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="项目归属账户" prop="account_type">
                <el-select
                  v-model="formdata.account_type"
                  filterable
                  clearable
                  placeholder="请选择"
                  class="filter-item w100">
                  <el-option v-for="item in baseInfo.account_type" :key="item.value" :label="item.name" :value="+item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="是否需要客商" prop="isCompanyRequired">
                <el-select
                  v-model="formdata.isCompanyRequired"
                  filterable
                  clearable
                  placeholder="请选择"
                  class="filter-item w100"
                >
                  <el-option v-for="item in baseInfo.is_invoice" :key="item.value" :label="item.name" :value="+item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="账单来源" prop="income_data_source">
                <el-select
                  v-model="formdata.income_data_source"
                  filterable
                  clearable
                  placeholder="请选择"
                  class="filter-item w100">
                  <el-option v-for="item in baseInfo.income_data_source" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="是否参与应收对账" prop="is_receivables_reconciliation">
                <el-select
                  v-model="formdata.is_receivables_reconciliation"
                  filterable
                  clearable
                  placeholder="请选择"
                  class="filter-item w100"
                >
                  <el-option v-for="item in baseInfo.common_bool" :key="item.value" :label="item.name" :value="+item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="描述" prop="remark">
                <el-input v-trim v-model="formdata.remark" :rows="3" placeholder="请输入收支项目描述" type="textarea" clearable filterable class="w100" />
              </el-form-item>
            </el-col>
          </el-row>

        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button :loading="loading" type="primary" @click="handleSubmit()">确定</el-button>
        </div>
      </el-dialog>

    </div>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Apis from '@/api/commonPage/commonList.js'
import Contextmenu from '@/components/Contextmenu'
import { CreateOrUpdate, Delete, Enable, Disabled, nccustomercode } from '@/api/revenueAndExpense/revenueAndExpenseList'
import { TargetValue, GetSingleById } from '@/api/systemOperation'
import { exportBlob, deepClone } from '@/utils/index'
import { GetBaseData, GetBaseDataInt } from '@/api/common'
import { debounce } from 'lodash'
import Log from '@/components/Log'
import lowCodeApiList from '@/api/commonPage/commonList'
import resizableTableMixin from '@/utils/resizableTableMixin'
import waves from '@/directive/waves' // Waves directive
export default {
  name: 'RevenueAndExpenseList',
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable,
    Contextmenu,
    Log
  },
  directives: {
    waves
  },
  mixins: [resizableTableMixin],
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1
      },
      activeTableRow: {},
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      loading: false,
      exportFlag: false,
      baseInfo: {},
      baseInfoInt: {},
      target_value_list: [],
      dialogVisible: false,
      formdata: {},
      maxLevel: null,
      multipleSelection: [],
      delLoading: false,
      enableLoading: false,
      disableLoading: false,
      logData: {},
      isCustom: true,
      subjectOrCustomersList: [],
      rules: {
        itemNo: [
          { required: true, message: '请输入收支项目编码', trigger: 'blur' },
          { max: 10, message: '收支项目编码不能超过10个字符', trigger: 'blur' }
        ],
        itemName: [
          { required: true, message: '请输入收支项目名称', trigger: 'blur' },
          { max: 100, message: '收支项目名称不能超过100个字符', trigger: 'blur' }
        ],
        level: [
          { required: true, message: '请选择级次', trigger: 'change' }
        ],
        remark: [
          { max: 200, message: '描述不能超过200个字符', trigger: 'blur' }
        ],
        income_data_source: [
          { required: true, message: '请选择', trigger: 'change' }
        ],
        is_need: [
          { required: true, message: '请选择', trigger: 'change' }
        ],
        account_type: [
          { required: true, message: '请选择', trigger: 'change' }
        ],
        is_invoice: [
          { required: true, message: '请选择', trigger: 'change' }
        ],
        isCompanyRequired: [
          { required: true, message: '请选择', trigger: 'change' }
        ],
        is_receivables_reconciliation: [
          { required: true, message: '请选择', trigger: 'change' }
        ]
      },
      accountList: []
    }
  },
  created() {
    this.getInfo()
  },

  mounted() {
    // 页面进入时加载内容时干些事情
    this.TargetValue()
    this.handleFilter()
  },
  methods: {
    // 方法
    exportBlob,
    deepClone,
    /**
     * @description: 勾选数据
     * @param {type}
     * @return {type}
     */
    getSelectionData(val) {
      this.multipleSelection = val
    },

    // 禁用条件
    selectInit(row, index) {
      return true
    },

    /**
     * @description: 查询方法
     * @param {type}
     * @return {type}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    getList() {
      this.listLoading = true
      const { page_size, page_no, ...Query } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'IncomeExpenseTemplate',
        queryName: 'IncomeExpenseTemplateList',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'nc',
        params: { ...params }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.list = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    clearQuery() {
      this.$refs['searchForm'].resetFields()
    },

    /**
     * @description: 新增数据
     * @param {type}
     * @return {type}
     */
    handleCreate() {
      this.dialogVisible = true
      this.$nextTick(() => {
        this.formdata = {
          settlementType: 0, // 默认不控制
          isEnable: 1, // 默认勾选
          level: 1, // 直接新增默认是 1
          account_type: 0
        }
        this.$refs['formdata'].resetFields()
      })
      this.accountList = []
    },

    handleOpenLog(row) {
      this.logData = {
        listQuery: {
          key: row.id,
          table: 'income_expense_template',
          serviceCode: 'doc'
        }
      }
    },

    /**
     * @description: 获取下拉数据源
     * @param {*} query
     * @return {*}
     */
    getInfo() {
      GetBaseData({ codetypes: 'action_flag,TreeLevel,TaxRate,Channel,account_type,is_invoice,income_data_source,common_bool' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
          // 取到最大的等级，禁用右键 n-1 等级
          this.maxLevel = this.baseInfo.TreeLevel.reduce((acc, curr) => {
            return (parseInt(curr.value) > parseInt(acc)) ? curr.value : acc
          }, 0)
          // 将 TaxRate 转换为 浮点型
          for (let i = 0; i < this.baseInfo.TaxRate.length; i++) {
            this.baseInfo.TaxRate[i].value = parseFloat(this.baseInfo.TaxRate[i].value)
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataInt({ codetypes: 'SettlementType,alipay_type' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfoInt = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 父级收支项目下拉数据源
     * @return {*}
     */
    TargetValue() {
      TargetValue({ 'financialType': 1 }).then(response => {
        if (response.data.res_status_code === '0') {
          this.target_value_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 客商远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteCompany(query) {
      if (query) {
        this.GetCompanyCode(query)
      } else {
        this.subjectOrCustomersList = []
      }
    },

    GetCompanyCode: debounce(async function(query) {
      try {
        const res = await nccustomercode({ name: query })
        if (+res.data.res_status_code === 0) {
          this.subjectOrCustomersList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    /**
     * @description: 右键打开菜单
     * @param {*} childProps
     * @return {*}
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    /**
     * @description: 通过id获取单条数据
     * @return {Promise}
     */
    GetSingleById() {
      return GetSingleById({ id: this.activeTableRow.id }).then(res => {
        if (res.data.res_status_code === '0') {
          this.formdata = res.data.res_content
          this.accountList = this.formdata['account_no_lists']
          this.dialogVisible = true
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 编辑或新增子级
     * @param {Number} id
     * @return {void}
     */
    handleAddChild(id) {
      this.GetSingleById().then(() => {
        // id 为 0 时新增子级
        this.dialogVisible = true
        const { level, itemNo, parentItemNo, customer_id } = this.formdata
        this.formdata = {
          ...this.formdata,
          level: id ? level : level + 1,
          parentItemNo: id ? parentItemNo : itemNo,
          customer_id: id ? customer_id : '',
          id,
          account_no_list: (this.accountList && this.accountList.length > 0) ? this.accountList.map(item => item.value) : []
        }
        if (id) {
          this.formdata.itemName = this.formdata.itemName.trim()
        } else {
          this.formdata.itemName = ''
          this.formdata.remark = ''
        }
        // 远程搜索回显客商数据
        this.remoteCompany(this.formdata.customer_name)
        // 把列表的数据转成字符串，回显客商数据
        if (this.formdata.customer_id) {
          this.formdata.customer_id = this.formdata.customer_id.toString()
        }
        this.$nextTick(() => {
          this.$refs['formdata'].clearValidate()
        })
      })
    },

    /**
     * @description: 新增确定
     * @return {*}
     */
    handleSubmit() {
      this.$refs['formdata'].validate((valid) => {
        if (valid) {
          this.loading = true
          const keysToCheck = ['customer_id', 'alipay_type']
          keysToCheck.forEach(key => {
            if (this.formdata[key] === '') {
              this.formdata[key] = null
            }
          })

          CreateOrUpdate(this.formdata).then(res => {
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '操作成功'
              })
              this.dialogVisible = false
              this.TargetValue()
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          }).catch(err => {
            console.log(err)
          })
            .finally(() => {
              this.loading = false
            })
        }
      })
    },

    /**
     * @description: 批量删除
     * @param {type}
     * @return {type}
     */
    handelDelete() {
      const id_list = []
      this.multipleSelection.forEach(item => {
        id_list.push(item.id)
      })
      this.delSubmit(id_list)
    },

    delSubmit(id_list) {
      this.$confirm('确定删除吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.delLoading = true
          Delete(id_list).then(res => {
            this.delLoading = false
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '删除成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {})
    },

    /**
     * @description: 批量启用
     * @return {*}
     */
    handelBatchEnable() {
      const id_list = []
      this.multipleSelection.forEach(item => {
        id_list.push(item.id)
      })
      this.batchEnableSubmit(id_list)
    },

    batchEnableSubmit(id_list) {
      this.$confirm('确定批量启用吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.enableLoading = true
          Enable(id_list).then(res => {
            this.enableLoading = false
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '启用成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {})
    },

    /**
     * @description: 批量禁用
     * @return {*}
     */
    handelBatchDisable() {
      const id_list = []
      this.multipleSelection.forEach(item => {
        id_list.push(item.id)
      })
      this.batchDisableSubmit(id_list)
    },

    batchDisableSubmit(id_list) {
      this.$confirm('确定批量禁用吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.disableLoading = true
          Disabled(id_list).then(res => {
            this.disableLoading = false
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '禁用成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {})
    },

    /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    handleExport() {
      this.exportFlag = true
      const { page_size, page_no, ...Query } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'IncomeExpenseTemplate',
        queryName: 'IncomeExpenseTemplateList',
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
     * @description: 费用远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteAccount(query) {
      if (query) {
        this.GetAccountList(query)
      } else {
        this.shopList = []
      }
    },
    GetAccountList(query) {
      let params = {}
      params = Object.assign({}, {
        docModel: 'DropDownList',
        queryName: 'GetAccountDocumentList',
        query: {
          'name': query
        },
        'page_size': 9999,
        'page_no': 1
      })
      const paramsData = {
        module: 'nc',
        params: { ...params }
      }
      lowCodeApiList.GetList({
        ...paramsData }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.accountList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }

  }
}
</script>
