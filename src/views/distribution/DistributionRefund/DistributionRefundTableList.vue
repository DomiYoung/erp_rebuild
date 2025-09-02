<template>
  <div>
    <div class="app-container padding-10-container">
      <div class="filter-container">
        <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
          <div slot="searchHeader">
            <el-input v-trim v-model="listQuery.request_code" placeholder="请输入处理单号" clearable filterable class="filter-item" style="width: 150px" @keyup.enter.native="handleFilter" />
            <el-select
              v-model="listQuery.status"
              filterable
              clearable
              placeholder="变更状态"
              style="width: 150px;"
              class="filter-item"
            >
              <el-option v-for="item in baseInfo.balance_refund_status" :key="item.value" :label="item.name" :value="item.value"/>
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
                  <el-form-item label="客户主体" prop="biz_customer_id">
                    <el-select v-model="listQuery.biz_customer_id" :remote-method="remoteCompany" remote clearable style="width: 100%;" placeholder="请输入客户主体名称" filterable @keyup.enter.native="handleFilter">
                      <el-option v-for="item in subjectOrCustomersList" :key="item.id" :label="item.name" :value="item.id" />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="所属公司" prop="us_company_id">
                    <el-select v-model="listQuery.us_company_id" :remote-method="remoteCompany" remote clearable style="width: 100%;" placeholder="请输入客户所属公司" filterable @keyup.enter.native="handleFilter">
                      <el-option v-for="item in subjectOrCustomersList" :key="item.id" :label="item.name" :value="item.id"/>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="钉钉/飞书单号" prop="dingtalk_no">
                    <el-input v-trim v-model="listQuery.dingtalk_no" placeholder="钉钉/飞书单号" clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="创建人" prop="create_user_id">
                    <el-select v-model="listQuery.create_user_id" :remote-method="remotePeople" remote clearable placeholder="请输入创建人" filterable style="width:100%" >
                      <el-option v-for="item in proposerList" :key="item.user_id" :label="item.user_name" :value="item.user_id"/>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="创建时间起" prop="create_start_time">
                    <el-date-picker
                      v-model="listQuery.create_start_time"
                      type="date"
                      clearable
                      filterable
                      placeholder="创建时间起"
                      value-format="yyyy-MM-dd 00:00:00"
                      style="width: 100%"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="创建时间止" prop="create_end_time">
                    <el-date-picker
                      v-model="listQuery.create_end_time"
                      type="date"
                      clearable
                      filterable
                      placeholder="创建时间起"
                      value-format="yyyy-MM-dd 23:59:59"
                      style="width: 100%"
                    />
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
          :table-height="tableHeight + 'px'"
          :height="visible?'calc(100vh - '+(bottomPopoverHeight+200)+'px)': tableHeight + 'px'"
          style="padding-top: 10px"
          @rowClick="rowClick"
          @rightMenuOperation="rightMenuOperation"
          @refresh="getList"
        >
          <template slot="request_code" slot-scope="scope">
            <a target="_blank" @click="handleOpenDetail(scope.row)">{{ scope.row.request_code }}</a>
          </template>
          <template slot="status_name" slot-scope="scope">
            <tag :scene="scope.row.status_style">{{ scope.row.status_name }}</tag>
          </template>
        </CommonTable>
        <Contextmenu ref="menu">
          <div slot="menuList">
            <el-dropdown-item size="mini" icon="el-icon-view" loading @click.native="handleOpenDetail(activeTableRow)" >
              <span>查看详情</span>
            </el-dropdown-item>
          </div>
        </Contextmenu>
      </div>
    </div>
    <BottomPopover v-if="visible" ref="BottomPopover" :visible.sync="visible" :height.sync="bottomPopoverHeight" :client-height.sync="clientHeight">
      <div slot="body" class="table-wrapper">
        <CommonTable
          ref="commonTable"
          :list="DetailList"
          :list-query="detailListQuery"
          :offset-y="clientHeight-80"
          :height="bottomPopoverHeight-80"
          :total="DetailTotal"
          :list-loading="detailsListLoading"
          :selection="false"
          :field-conf="detail_field_conf"
          @refresh="getDetailList"
        />
      </div>
    </BottomPopover>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Apis from '@/api/commonPage/commonList.js'
import Contextmenu from '@/components/Contextmenu'
import { exportBlob } from '@/utils/index'
import { GetBaseData } from '@/api/common'
import BottomPopover from '@/components/BottomPopover'
import {
  GetCompanyArchiveList, // 选择客商主体
  GetBaseUserList // 选择创建人
} from '@/api/distributionRefund/distributionRefundTableList'
import {
  EexcuteDataSource
} from '@/api/system'
import { GetUserPower } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'DistributionRefundTableList',
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable,
    Contextmenu,
    BottomPopover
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
      visible: false,
      bottomPopoverHeight: 200,
      clientHeight: 680,
      activeTableRow: {},
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      loading: false,
      DetailList: [],
      DetailTotal: 0,
      detailsListLoading: false,
      detail_field_conf: {},
      detailListQuery: {
        page_size: 50,
        page_no: 1
      },
      exportFlag: false,
      baseInfo: {},
      approvalStatusData: [],
      subjectOrCustomersList: [],
      proposerList: [],
      modular_key: 'customer_refund_record_jjflow'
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
    this.checkUserPermission()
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
    checkUserPermission() {
      GetUserPower({
        modular_key: this.modular_key
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          // 如果有审核权限，默认选待审核
          if (response.data.res_content) {
            this.$set(this.listQuery, 'bpm_approval_status', 10)
          } else {
            this.$set(this.listQuery, 'bpm_approval_status', 30)
          }
          /** 拿到审批状态的默认值再查询列表 */
          this.getList()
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
        DocModel: 'BalanceRefundOrder',
        queryName: 'GetBalanceRefundPageList',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'fx',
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
     * @description: 点击当前行操作
     * @param {*} childProps
     * @return {*}
     */
    rowClick(childProps) {
      console.log(childProps)
      const { row } = childProps
      this.activeTableRow = row
      this.visible = true
      this.getDetailList()
    },

    /**
     * @description: 查看存款明细
     * @param {*} row master_id
     * @return {*}
     */

    getDetailList() {
      this.detailsListLoading = true
      const params = {
        docModel: 'BalanceRefundOrder',
        queryName: 'GetBalanceRefundDetailPageList',
        page_size: this.detailListQuery.page_size,
        page_no: this.detailListQuery.page_no,
        Query: {
          id: this.activeTableRow.id
        }
      }
      const paramsObj = {
        module: 'fx',
        params: { ...params }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
        this.detailsListLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.DetailList = list
          this.detail_field_conf = res.data.res_content.field_conf
          this.DetailTotal = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
     * @description: 添加分销退款信息
     * @param {type}
     * @return {type}
     */
    handleCreate() {
      this.$router.push({
        path: 'createDistributionRefund',
        query: {
          // id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 1, // 1 新增 2 修改 3 查看
          backPath: 'distributionRefundTableList'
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
        path: 'viewDistributionRefundDetail',
        query: {
          id: obj.id,
          t: +new Date(),
          type: 3, // 1 新增 2 修改 3 查看
          parent_t: this.$route.query.t,
          backPath: 'distributionRefundTableList'
        }
      })
    },

    /**
     * @description: 获取下拉数据源
     * @param {*} query
     * @return {*}
     */

    getInfo() {
      EexcuteDataSource({ data_source_code: 'bpm_approval_status', keyword_value: '' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.approvalStatusData = response.data.res_content
        } else {
          this.$message.error(response.data.res_message)
        }
      })

      GetBaseData({ codetypes: 'balance_refund_status' }).then(response => {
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
        DocModel: 'BalanceRefundOrder',
        queryName: 'GetBalanceRefundPageList',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'fx',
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
     * @description: 客商远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteCompany(query) {
      if (query) {
        this.GetCompanyArchiveList(query)
      } else {
        this.subjectOrCustomersList = []
      }
    },

    GetCompanyArchiveList(query) {
      GetCompanyArchiveList({ name: query }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.subjectOrCustomersList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 创建人远程搜索
     * @param {*} query
     * @return {*}
     */
    remotePeople(query) {
      if (query) {
        this.GetBaseUserList(query)
      } else {
        this.proposerList = []
      }
    },

    GetBaseUserList(query) {
      GetBaseUserList({ user_name: query }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.proposerList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }

  }
}
</script>
<style scoped lang="scss"></style>
