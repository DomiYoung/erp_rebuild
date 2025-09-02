<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-input v-trim v-model="listQuery.mould_code" placeholder="模具编码" clearable filterable class="filter-item" style="width: 150px" @keyup.enter.native="handleFilter" />
          <el-select
            v-model="listQuery.mould_type"
            filterable
            clearable
            placeholder="请选择类型"
            style="width: 150px;"
            class="filter-item"
          >
            <el-option v-for="item in baseInfo.mould_order_type" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select
            v-model="listQuery.rebates_state"
            filterable
            clearable
            placeholder="是否需要返还"
            style="width: 150px;"
            class="filter-item"
          >
            <el-option v-for="item in baseInfo.mould_order_state" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select
            v-model="listQuery.reach"
            filterable
            clearable
            placeholder="是否达到返还标准"
            style="width: 150px;"
            class="filter-item"
          >
            <el-option v-for="item in baseInfo.mould_order_reach" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select
            v-model="listQuery.status"
            filterable
            clearable
            placeholder="状态"
            style="width: 150px;"
            class="filter-item"
          >
            <el-option v-for="item in baseInfo.mould_order_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select
            v-model="listQuery.bpm_approval_status"
            filterable
            clearable
            placeholder="审批状态"
            style="width: 150px;"
            class="filter-item"
          >
            <el-option v-for="item in approvalStatusData" :key="item.strValue" :label="item.strKey" :value="item.strValue"/>
          </el-select>
          <el-select
            v-model="listQuery.achieving_rate"
            filterable
            clearable
            placeholder="达成率"
            style="width: 150px;"
            class="filter-item"
          >
            <el-option v-for="item in baseInfo.mould_order_achieving" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>

          <el-select
            v-model="listQuery.stockin_type"
            filterable
            clearable
            placeholder="入库来源"
            style="width: 150px;"
            class="filter-item"
          >
            <el-option v-for="item in baseInfo.mould_stockin_type" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>

        </div>
        <div slot="searchButton">
          <el-button v-waves class="filter-item" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="handleFilter" />
          <el-button v-waves class="filter-item" icon="el-icon-plus" type="primary" @click="handleCreate()">新增</el-button>
          <el-button v-waves :loading="exportFlag" icon="el-icon-download" class="filter-item" type="primary" @click="handleExport()">导出</el-button>
        </div>
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="模具名称" prop="mould_name">
                  <el-input v-trim v-model="listQuery.mould_name" placeholder="模具名称" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="供应商" prop="provider_no">
                  <el-select
                    v-trim
                    v-model="listQuery.provider_no"
                    :remote-method="remoteMethodCust"
                    :loading="loadingCust"
                    style="width: 100%"
                    class="filter-item"
                    clearable
                    filterable
                    remote
                    reserve-keyword
                    placeholder="供应商"
                  >
                    <el-option
                      v-for="item in logistics_company_custList"
                      :key="item.provider_no"
                      :label="item.provider_name"
                      :value="item.provider_no"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="所属公司" prop="company_nc_org_no">
                  <el-select
                    v-model="listQuery.company_nc_org_no"
                    filterable
                    clearable
                    placeholder="请选择所属公司"
                    style="width: 100%"
                    class="filter-item"
                  >
                    <el-option v-for="item in companyList" :key="item.org_code" :label="item.org_short_name" :value="item.org_code"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="是否开票" prop="invoice_type">
                  <el-select v-trim v-model="listQuery.invoice_type" clearable filterable placeholder="开票类型" style="width: 100%" class="filter-item" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in baseInfo.mould_order_invoice" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>

            <el-row>
              <el-col :span="12">
                <el-form-item label="返款ID" prop="id">
                  <el-input v-trim v-model="listQuery.id" placeholder="返款ID" clearable filterable class="filter-item" style="width: 100%" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>

        </div>
      </AdvancedSearch>
      <CommonTable
        ref="table"
        :list="list"
        :list-query="listQuery"
        :field-conf="field_conf"
        :total="total"
        :list-loading="listLoading"
        :height="tableHeight + 'px'"
        style="padding-top: 10px"
        @rightMenuOperation="rightMenuOperation"
        @refresh="getList"
      >
        <!-- 合同查看 --->
        <template slot="contract_no" slot-scope="scope">
          <ContractFile :contract-no="scope.row.contract_no" :can-edit="false" />
        </template>

        <template slot="achieving_rate" slot-scope="scope">
          {{ scope.row.achieving_rate +'%' }}
        </template>

        <template slot="rebates_reach_total" slot-scope="scope">
          <span v-if="+scope.row.rebates_type === 0"> {{ scope.row.rebates_reach_total +'个' }}</span>
          <span v-if="+scope.row.rebates_type === 1">{{ scope.row.rebates_reach_total +'元' }}</span>
        </template>

        <template slot="stockin_total" slot-scope="scope">
          <span v-if="+scope.row.rebates_type === 0"> {{ scope.row.stockin_total +'个' }}</span>
          <span v-if="+scope.row.rebates_type === 1">{{ scope.row.stockin_total +'元' }}</span>
        </template>

      </CommonTable>
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item size="mini" icon="el-icon-view" loading @click.native="handleOpenDetail(activeTableRow)" >
            <span>查看</span>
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

    </div>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Apis from '@/api/commonPage/commonList.js'
import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log'
import ContractFile from '@/components/ContractFile'
import { exportBlob } from '@/utils/index'
import { GetBaseData } from '@/api/common'
import {
  getCreatePaymentOrgList
} from '@/utils/purchaseSettlement'
import {
  EexcuteDataSource
} from '@/api/system'
import {
  GetProviderListByCondition // 供应商
} from '@/api/stockcontrol'
import { GetUserPower } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'MoldRefundTableList',
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable,
    Contextmenu,
    Log,
    ContractFile
  },
  directives: {
    waves
  },
  mixins: [resizableTableMixin],
  props: {
    // 父辈向子辈传参
  },
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1

      },
      companyList: [],
      logistics_company_custList: [],
      loadingCust: false,
      activeTableRow: {},
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      loading: false,
      logData: {},
      isCustom: true,
      exportFlag: false,
      baseInfo: {},
      approvalStatusData: [],
      firstVlue: null,
      lastVlue: null

    }
  },
  computed: {

  },
  watch: {
    // 监测变化
  },
  created() {
  },

  mounted() {
    // 页面进入时加载内容时干些事情
    this.getInfo()
    this.getCheckUserPermissionResult()
    // this.handleFilter()
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  activated() {
  },
  methods: {
    // 方法
    exportBlob,

    /**
     * @description: 获取审批权限
     * @param {*}
     * @return {*}
     */
    async getCheckUserPermissionResult() {
      await this.checkUserPermission('mould_rebates_first_apply', 'firstVlue')
      await this.checkUserPermission('mould_rebates_last_apply', 'lastVlue')
      if (this.firstVlue || this.lastVlue) {
        this.$set(this.listQuery, 'bpm_approval_status', 10)
      } else {
        this.$set(this.listQuery, 'bpm_approval_status', 30)
      }
      this.getList()
    },

    async checkUserPermission(modular_key, resValue) {
      await GetUserPower({ modular_key: modular_key }).then(res => {
        if (+res.data.res_status_code === 0) {
          this[resValue] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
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
        DocModel: 'MouldOrder',
        queryName: 'GetMouldOrderPageList',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'erp',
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
     * @description: 添加新的模具返款信息
     * @param {type}
     * @return {type}
     */
    handleCreate() {
      this.$router.push({
        path: 'createMoldRefund',
        query: {
          // id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 1, // 1 新增 2 修改 3 查看
          backPath: 'moldRefundTableList'
        }
      })
    },

    /**
     * @description: 查看详情
     * @param {type}
     * @return {type}
     */
    handleOpenDetail(obj) {
      this.list.forEach((item, index) => {
        if (obj.id === item.id) {
          this.listindex = index
        }
      })
      const arr = this.$getMenuChangeToStatus(this.list.length, this.listQuery.page_no, this.listQuery.page_size, this.listindex, this.total)
        ;[this.btnPrev, this.btnNext] = arr
      this.$router.push({
        path: 'viewMoldRefuldDetail',
        query: {
          id: obj.id,
          t: +new Date(),
          type: 3, // 1 新增 2 修改 3 查看
          parent_t: this.$route.query.t,
          backPath: 'moldRefundTableList'
        }
      })
    },

    /**
     * @description: 获取下拉数据源
     * @param {*} query
     * @return {*}
     */

    getInfo() {
      // 获取所属公司
      getCreatePaymentOrgList({ code_type: 'paid_account_pay' }).then(data => {
        this.companyList = data
      })

      EexcuteDataSource({ data_source_code: 'bpm_approval_status', keyword_value: '' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.approvalStatusData = response.data.res_content
        } else {
          this.$message.error(response.data.res_message)
        }
      })

      GetBaseData({ codetypes: 'mould_order_invoice,mould_order_type,mould_order_state,mould_order_status,mould_order_achieving,mould_order_reach,mould_stockin_type' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 获取供应商下拉
     * @return {*}
     */
    remoteMethodCust(query) {
      if (query !== '') {
        this.loadingCust = true
        const params = {
          provider_name: query,
          status: -1
        }
        GetProviderListByCondition(params).then(res => {
          if (res.data.res_status_code === '0') {
            this.loadingCust = false
            const arr = res.data.res_content.data_list
            this.logistics_company_custList = [...arr]
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      } else {
        this.logistics_company_custList = []
      }
    },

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
     * @description: 操作日志
     * @param {*}
     * @return {*}
     */

    handleOpenLog(row) {
      this.logData = {
        listQuery: {
          key: row.id,
          table: 'mould_rebates_order_tbl',
          serviceCode: 'doc'
        }
      }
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
        DocModel: 'MouldOrder',
        queryName: 'GetMouldOrderPageList',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'erp',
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
    }

  }
}
</script>
<style scoped lang="scss"></style>
