<!-- 标准成本表 -->
<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch
        ref="advancedSearch"
        :is-show-more="false"
        class="filter-item"
        @clearQuery="clearQuery">
        <div slot="searchHeader" >
          <el-input
            v-model="listQuery.statement_no"
            placeholder="结算对账单号"
            clearable
            filterable
            style="width: 180px;"
            class="filter-item"
            @keyup.enter.native="handleFilter" />
          <el-select
            v-model="listQuery.us_company"
            clearable
            filterable
            collapse-tags
            multiple
            placeholder="全部公司"
            style="width: 150px;"
            class="filter-item"
            @keyup.enter.native="handleFilter">
            <el-option
              v-for="item in organizationList"
              :key="item.id"
              :label="item.org_name"
              :value="item.id"/>
          </el-select>
          <el-select
            v-model.trim="listQuery.provider_id"
            clearable
            filterable
            collapse-tags
            multiple
            placeholder="委外供应商"
            style="width: 150px"
            class="filter-item"
            @keyup.enter.native="handleFilter">
            <el-option
              v-for="item in providerList"
              :key="item.provider_id"
              :label="item.provider_name"
              :value="item.provider_id"/>
          </el-select>
          <el-date-picker
            v-model="listQuery.period"
            style="width: 220px;vertical-align: middle;margin-bottom: 10px;"
            type="month"
            value-format="yyyy-MM"
            placeholder="选择账期"
            @keyup.enter.native="handleFilter"/>
          <el-date-picker
            v-model="listQuery.sdeliveryDate"
            style="width: 220px;vertical-align: middle;margin-bottom: 10px;"
            type="daterange"
            value-format="yyyy-MM-dd"
            range-separator="——"
            placeholder="选择结算日期"
            start-placeholder="结算开始日期"
            end-placeholder="结算结束日期"
            @keyup.enter.native="handleFilter"/>
          <el-select
            v-model.trim="listQuery.audit_status"
            class="filter-item"
            style="width: 150px;"
            filterable
            clearable
            placeholder="审批状态"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in baseInfo.MapleStatementAuditStatus"
              :key="item.value"
              :label="item.name"
              :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <div>
            <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
          </div>
          <div>
            <el-button
              v-waves
              v-if="checkPermissionByMeta('edit',this.$route.meta.page_functions)=='9'"
              class="filter-item primary-btn"
              type="primary"
              icon="el-icon-plus"
              round
              @click="handleCreated">新建</el-button>
            <!-- v-if="checkPermissionByMeta('downLoad',this.$route.meta.page_functions)=='9'" -->
            <el-button
              :loading="exportLoading"
              class="filter-item"
              icon="el-icon-download"
              round
              @click="handleDownLoad">导出</el-button>
          </div>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      ref="commonTable"
      :list-query="listQuery"
      :total="total"
      :list="list"
      :field-conf="field_conf"
      :list-loading="listLoading"
      height="72vh"
      @refresh="getList"
      @rightMenuOperation="openMenu">
      <template slot="already_goods_num" slot-scope="scope">
        <div>{{ amountFormatForSix(scope.row.already_goods_num) }}</div>
      </template>
      <!-- 订单状态 -->
      <template slot="audit_status" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row)[1]">{{ changeType(slotProps.row)[0] }}</tag>
      </template>
      <template slot="total_num" slot-scope="scope">
        <div>{{ amountFormatForSix(scope.row.total_num) }}</div>
      </template>
      <template slot="attrition_rate" slot-scope="scope">
        <div>{{ (scope.row.attrition_rate * 100).toFixed(2) }}%</div>
      </template>
      <template slot="yield_rate" slot-scope="scope">
        <div>{{ (scope.row.yield_rate * 100).toFixed(2) }}%</div>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-view"
          @click.native="handleDetail(activeTableRow)">
          <span>查看</span>
        </el-dropdown-item>
        <el-dropdown-item
          :disabled="activeTableRow.audit_value > 0 "
          size="mini"
          icon="el-icon-position"
          @click.native="onSubmitCheck()">
          <span>提交审核</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <HeaderContextmenu
      ref="headerMenu"
      :method="field_conf.function_method"
      @refresh="getList"/>
    <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc" />
  </div>
</template>
<script>
import {
  StatementsList,
  ExportStatementsList
} from '@/api/finance'
import { GetErpaOrgBaseList, GetOutProvider } from '@/api/baseInfo'
import * as Apis from '@/api/materialListing'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormatForSix, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Approvedepartment from '@/components/Approvedepartment'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import lowCodeApis from '@/api/commonPage/commonForm'
import { debounce, cloneDeep } from 'lodash'
import {
  GetBaseData
} from '@/api/common'
export default {
  name: 'BalanceStateMentList',
  components: { Pagination, AdvancedSearch, Contextmenu, HeaderContextmenu, CommonTable, Approvedepartment },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default: 100
    }
  },
  data() {
    return {
      sdeliveryDate: [],
      providerList: [],
      baseInfo: {},
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        sdeliveryDate: [],
        audit_status: '10',
        pay_status: '',
        statement_no: '',
        us_company: '',
        provider_id: ''
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      action_flag_list: [],
      type: '1',
      multipleSelection: [],
      organizationList: [],
      material_category_list: Object.freeze([]),
      goods_class_list1: Object.freeze([]),
      docModel: 'MapleStatement',
      module: 'maple',
      dialogFormVisible: false,
      exportLoading: false

    }
  },
  mounted() {
    this.$refs.commonTable.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    checkPermissionByMeta,
    initListQuery() {
      if (this.listQuery.sdeliveryDate && this.listQuery.sdeliveryDate.length > 0) {
        this.listQuery.settlement_date_start = this.listQuery.sdeliveryDate[0]
        this.listQuery.settlement_date_end = this.listQuery.sdeliveryDate[1]
      } else {
        this.listQuery.settlement_date_start = ''
        this.listQuery.settlement_date_end = ''
      }
    },
    // 获取列表
    getList(data = {}) {
      this.listLoading = true
      this.initListQuery()

      StatementsList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.list = response.data.res_content.data_list
          this.field_conf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    },
    getInfo() {
      GetBaseData({
        codetypes: 'MapleStatementAuditStatus'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 公司下拉
      GetErpaOrgBaseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.organizationList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
      // 供应商
      GetOutProvider({
        is_outsource: 1 // 委外
      }).then(response => {
        this.loading2 = false
        if (response.data.res_status_code === '0') {
          this.providerList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },
    specNoBlur(val) {
      if (!val) return
      this.getSpecNo(val)
    },
    // 查询货品名称
    getSpecNo: debounce(async function(query) {
      Apis.GetByWdtSpecNolist({ spec_no: query }).then(response => {
        if (response.data.res_status_code === '0') {
          if (response.data.res_content !== null) {
            const { goods_name, oak_spec_no, spec_no } = response.data.res_content
            this.$set(this.formdata, 'goods_name', goods_name)
            this.$set(this.formdata, 'oak_spec_no', oak_spec_no)
            this.$set(this.formdata, 'wdt_spec_no', spec_no)
          } else {
            this.$message({
              type: 'error',
              message: '旺店通没有此货品编码'
            })
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    }, 700),
    handleCreated() {
      this.dialogFormVisible = true
      this.formdata = Object.assign({}, { material_id: 0 })
      if (this.$refs['ruleForm']) {
        this.$nextTick(() => {
          this.$refs['ruleForm'].clearValidate()
        })
      }
      this.type = '1'
    },
    handleEdit(row) {
      this.type = '2'
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$set(this, 'formdata', cloneDeep(row))
      })
    },
    handleDetail(row) {
      const id = row.statement_id
      this.$router.push({
        path: 'balanceStateMentDetail',
        query: {
          type: '3',
          id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: 'balanceStateMentList'
        }
      })
    },
    handleDownLoad() {
      this.initListQuery()
      this.exportLoading = true
      ExportStatementsList(this.listQuery).then(res => {
        const { data } = res
        this.exportLoading = false
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        } else {
          const blob = new Blob([data])
          const disposition = decodeURI(res.headers['content-disposition'])
          // 从响应头中获取文件名称
          const fileName = disposition.substring(disposition.indexOf('filename*=') + 17, disposition.length)
          if ('download' in document.createElement('a')) {
          // 非IE下载
            const elink = document.createElement('a')
            elink.download = fileName || '文件出错'
            elink.style.display = 'none'
            elink.href = URL.createObjectURL(blob)
            document.body.appendChild(elink)
            elink.click()
            URL.revokeObjectURL(elink.href) // 释放URL 对象
            document.body.removeChild(elink)
          } else {
          // IE10+下载
            navigator.msSaveBlob(blob, fileName)
          }
        }
      }).catch(err => {
        this.exportLoading = false
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    // 右键表头
    openMenu(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    DepIdFunc(data) {
      const FlowForm = {}
      if (data) {
        FlowForm.department_id = data
        this.onSubmitCheck(FlowForm)
      }
    },
    onSubmitCheck(FlowForm) {
      let params = {}
      params = Object.assign({}, {
        docModel: this.docModel,
        id: this.activeTableRow.statement_id
      })
      // 若其他参数为空则不传递
      FlowForm && this.$set(params, 'FlowForm', FlowForm)
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      lowCodeApis.CreateJJFlow({
        ...paramsData
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.getList()
        } else if (+res.data.res_status_code === 99099) {
        // 找不到上级审批人，调用选择部门组件
          this.$refs.approvedepartment.getDepartmentList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    changeType(row) {
      const returnVal = []
      this.baseInfo.MapleStatementAuditStatus &&
        this.baseInfo.MapleStatementAuditStatus.forEach(element => {
          if (element.value === row.audit_value) {
            if (row.audit_by && row.audit_value === '10') {
              const approverList = row.audit_by.split(',')
              if (approverList.length > 1) {
                row.name = approverList[0] + '等' + approverList.length + '人审核中'
              } else {
                row.name = approverList[0] + '审核中'
              }
            } else {
              row.name = element.name
            }
            returnVal.push(row.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
    },
    parseTime,
    amountFormatForSix,
    amountFormat
  }
}
</script>

<style lang="scss" scoped>
.filter-container {
  padding: 10px 0;
}
.text-right .el-input__inner {
    text-align: right;
}
</style>

