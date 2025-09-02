<template>
  <div>
    <!-- FCS对账单 -->
    <div class="app-container padding-10-container">
      <div class="filter-container">
        <AdvancedSearch ref="advancedSearch" :is-show-more= "false" class="filter-item" @clearQuery="clearQuery">
          <div slot="searchHeader">
            <el-input v-trim v-model="listQuery.shop_name" placeholder="店铺名" clearable filterable class="filter-item" style="width: 240px" @keyup.enter.native="handleFilter" />
            <el-input v-trim v-model="listQuery.recon_apply_no" placeholder="对账单号" clearable filterable class="filter-item" style="width: 200px" @keyup.enter.native="handleFilter" />
            <el-date-picker v-trim v-model="listQuery.settlement_time" type="month" placeholder="账期" class="filter-item" value-format="yyyy-MM" format="yyyy-MM" style="width:120px;vertical-align: middle;width: 180px" @keyup.enter.native="handleFilter"/>
            <el-select
              v-model="listQuery.recon_status"
              filterable
              clearable
              placeholder="对账状态"
              style="width: 140px;"
              class="filter-item"
            >
              <el-option v-for="item in baseInfo.DocReconApplicationReconStatus" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
          </div>
          <div slot="searchButton">
            <el-button v-waves class="filter-item" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="handleFilter" />
            <el-button v-waves class="filter-item" icon="el-icon-plus" type="primary" @click="handleCreate()">导入对账单</el-button>
          </div>
          <div slot="searchList" class="filter-container">
          </div>
        </AdvancedSearch>
        <CommonTable
          ref="table"
          :list="list"
          :list-query="listQuery"
          :field-conf="field_conf"
          :total="total"
          :list-loading="listLoading"
          :height="visible?'calc(100vh - '+(bottomPopoverHeight+200)+'px)':tableHeight + 'px'"
          style="padding-top: 10px"
          @rowClick="rowClick"
          @rightMenuOperation="rightMenuOperation"
          @refresh="getList"
        />
        <Contextmenu ref="menu">
          <div slot="menuList">
            <el-dropdown-item v-if="activeTableRow.recon_status === 0" size="mini" icon="el-icon-view" @click.native="handleRepeatRecon(activeTableRow)" >
              <span>对账</span>
            </el-dropdown-item>
            <el-dropdown-item v-if="activeTableRow.data_status === 0" size="mini" icon="el-icon-edit" @click.native="handleCreateInvoiceData(activeTableRow)">
              <span>开票数据准备</span>
            </el-dropdown-item>
            <el-dropdown-item v-if="+activeTableRow.data_status === 2 && activeTableRow.invoice_status === null" size="mini" icon="el-icon-edit" @click.native="handleApplyJDFCSInvoice(activeTableRow)">
              <span>申请开票</span>
            </el-dropdown-item>
            <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleOpenDetail(activeTableRow)" >
              <span>查看详情</span>
            </el-dropdown-item>
            <el-dropdown-item v-if="activeTableRow.recon_status === 0 || activeTableRow.recon_status === 1 " size="mini" icon="el-icon-delete" @click.native="handleDelOpr(activeTableRow)" >
              <span>删除</span>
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
    <SettlementDialog ref="SettlementDialog" @handleSubmit="handleSubmit" />
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Apis from '@/api/commonPage/commonList.js'
import Contextmenu from '@/components/Contextmenu'
import {
  DeleteDocRecon,
  StartRecon,
  CreateInvoiceData
} from '@/api/categoryBox/categoryBoxTableList'
import {
  CreateCheck // 申请开票/申请线下开票-逻辑校验
} from '@/api/distributionStatement/distributionStatementTableList'
import { GetBaseData } from '@/api/common'
import BottomPopover from '@/components/BottomPopover'
import waves from '@/directive/waves' // Waves directive
import SettlementDialog from '@/components/SettlementDialog' // 查看明细
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'FCSStatementTableList',
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable,
    Contextmenu,
    BottomPopover,
    SettlementDialog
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
      activeTableRow: {},
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      baseInfo: {},
      visible: false,
      bottomPopoverHeight: 200,
      clientHeight: 680,
      DetailList: [],
      DetailTotal: 0,
      detailsListLoading: false,
      detail_field_conf: {},
      detailListQuery: {
        page_size: 50,
        page_no: 1
      }
    }
  },
  computed: {

  },
  watch: {
    // 监测变化
  },
  created() {
    this.getInfo()
  },

  mounted() {
    // 页面进入时加载内容时干些事情
    this.getList()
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
      const paramsObj = {
        module: 'recon',
        params: {
          DocModel: 'AlipayBillData',
          queryName: 'GetDocReconApplicationList',
          Query,
          ...PageInfo
        }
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
     * @description: 查询下拉数据源
     * @return {*}
     */
    getInfo() {
      GetBaseData({ codetypes: 'DocReconApplicationReconStatus' }).then(response => {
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
     * @description: 查询对账单明细
     * @param {*} row
     * @return {*}
     */

    getDetailList() {
      this.detailsListLoading = true
      const params = {
        docModel: 'AlipayBillData',
        queryName: 'GetDocReconApplicatioDetailnList',
        page_size: this.detailListQuery.page_size,
        page_no: this.detailListQuery.page_no,
        Query: {
          id: this.activeTableRow.id
        }
      }
      const paramsObj = {
        module: 'recon',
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

    clearQuery() {
      this.$refs['searchForm'].resetFields()
    },

    /**
     * @description: 导入对账单
     * @param {type}
     * @return {type}
     */
    handleCreate() {
      this.$refs.SettlementDialog.handleOpen()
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
      const backPath = 'fCSStatementTableList'
      const { t: parentT } = this.$route.query
      const query = {
        id: obj.id,
        t: +new Date(),
        type: 3, // 1 新增 2 修改 3 查看
        parent_t: parentT,
        backPath
      }
      const path = 'viewFCSStatementDetail'
      this.$router.push({ path, query })
    },

    /**
     * @description: 右键打开菜单
     * @param {*} childProps
     * @return {*}
     */
    rightMenuOperation({ row: tableRow, column, event }) {
      this.$refs.menu.openMenu(tableRow, column, event)
      this.activeTableRow = tableRow
    },

    /**
     * @description: 导入对账单的回调函数
     * @return {*}
     */
    handleSubmit() {
      this.getList()
    },

    /**
     * @description: 单据删除
     * @param {*}
     * @return {*}
     */
    handleDelOpr(row) {
      this.$confirm(`确定删除吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            DeleteDocRecon({ id: row.id }).then(res => {
              if (+res.data.res_status_code === 0) {
                this.$message({
                  type: 'success',
                  message: '删除成功！'
                })
                this.getList()
                this.visible = false // 删除数据的时候，底下的明细需要关闭。有可能删的就是那条明细
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              done()
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch(() => {})
    },

    /**
        * @description: 对账
        * @param {*} row
        * @return {*}
        */
    handleRepeatRecon(row) {
      StartRecon({ id: row.id }).then(response => {
        this.$message.success('操作完成')
        this.getList()
        // if (response.data.res_status_code === '0') {
        //   console.log('触发对账成功')
        // } else {
        //   this.$message({
        //     type: 'error',
        //     message: response.data.res_message,
        //     duration: '5000'
        //   })
        // }
      })
    },

    /**
     * @description: 开票数据准备
     * @param {*} row
     * @return {*}
     */
    handleCreateInvoiceData(row) {
      CreateInvoiceData({ id: row.id }).then(response => {
        if (response.data.res_status_code === '0') {
          this.getList()
          this.$message({
            type: 'success',
            message: response.data.res_message,
            duration: '2000'
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },

    /**
    * @description: 京东FCS申请开票
    * @return {*}
    */
    async handleApplyJDFCSInvoice(row) {
      const bussinessIds = [row.id]
      const checkLinkPath = await this.CreateCheck(bussinessIds, { isOffline: 0 }, { invoiceFrom: 'FCS' }) // 校验
      if (checkLinkPath === 1) return false
      const query = {
        ids: bussinessIds.join(','),
        t: +new Date(),
        isOffline: 0, // 是否线下开票（0-否，1-是）
        parent_t: this.$route.query.t,
        invoice_type: '003',
        backPath: '/distribution/FCSStatement/fCSStatementTableList'
      }
      this.$router.push({ name: 'invoiceApplication', query })
    },

    /**
     * @description: 校验单据
     * @param {*} ids
     * @param {*} isOffline
     * @return {*}
     */
    async CreateCheck(ids, isOffline, invoiceFrom) {
      return await CreateCheck({ ids, ...isOffline, ...invoiceFrom }).then(res => {
        if (res.data.res_status_code === '0' || res.data.res_status_code === '1') {
          res.data.res_status_code === '1' && this.$message.error(res.data.res_message)
          return +res.data.res_status_code
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
      })
    }

  }
}
</script>
<style scoped lang="scss"></style>
