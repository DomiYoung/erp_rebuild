<template>
  <div >
    <div class="app-container padding-tabs">
      <div class="filter-container">
        <el-select
          v-trim
          v-model="listQuery.status"
          class="filter-item"
          clearable
          filterable
          style="width: 100px;"
          placeholder="状态"
          @keyup.enter.native="handleFilter">
          <el-option
            v-for="item in baseInfo.celeb_promote_adunit_status"
            :key="item.value"
            :label="item.name"
            :value="item.value" />
        </el-select>
        <el-input
          v-trim
          v-model="listQuery.work_no"
          placeholder="推广号"
          clearable
          class="filter-item wth_150"
          @keyup.enter.native="handleFilter" />
        <el-select
          v-trim
          v-model="listQuery.shop_no"
          :remote-method="remoteShop"
          class="filter-item"
          filterable
          remote
          clearable
          style="width: 150px;"
          placeholder="店铺名称"
        >
          <el-option
            v-for="item in fyShopList"
            :key="item.shop_no"
            :label="item.shop_name"
            :value="item.shop_no"/>
        </el-select>
        <el-input
          v-trim
          v-model="listQuery.nick_name"
          placeholder="博主名称"
          clearable
          class="filter-item wth_150"
          @keyup.enter.native="handleFilter" />
        <el-input
          v-trim
          v-model="listQuery.promote_plan"
          placeholder="推广计划"
          clearable
          class="filter-item wth_150"
          @keyup.enter.native="handleFilter" />
        <el-input
          v-trim
          v-model="listQuery.promote_unit"
          placeholder="推广单元"
          clearable
          class="filter-item wth_150"
          @keyup.enter.native="handleFilter" />
        <el-button
          v-waves
          :loading="listLoading"
          class="filter-item"
          type="primary"
          icon="el-icon-search"
          @click="handleFilter" />
        <el-button
          v-waves
          :loading="exportLoading"
          class="filter-item hasIcon-btn"
          type="default"
          round
          icon="el-icon-download"
          @click="handleExport">导出</el-button>
        <el-button
          v-waves
          class="filter-item"
          type="primary"
          icon=""
          @click="handleUpload">
          <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入
        </el-button>
      </div>
      <CommonTable
        ref="commonTable"
        :table-class-name="'tableS'"
        :total="total"
        :list="list"
        :list-query="listQuery"
        :field-conf="fieldConf"
        :list-loading="listLoading"
        :summary-method="summaryMethod"
        :height="visible?'calc(100vh - '+(bottomPopoverHeight+300)+'px)':tableHeight + 'px'"
        @rightMenuOperation="rightMenuOperation"
        @refresh="getList">
        <template slot="validity_time" slot-scope="slotProps">
          <span>{{ slotProps.row.validity_time }}-</span>
          <span >{{ slotProps.row.validity_time_end }}</span>
        </template>
        <template slot="settlement_period" slot-scope="slotProps">
          <span :class="slotProps.row.settlement_period!==30?'red':''">{{ slotProps.row.settlement_period }}</span>
        </template>
        <template slot="promote_unit" slot-scope="slotProps">
          <el-link @click="handleOpenDetail(slotProps.row)">{{ slotProps.row.promote_unit }}</el-link>
        </template>

        <template
          slot="back_commission_amount"
          slot-scope="slotProps">
          <el-tooltip v-if="slotProps.row.commission_changed==1" content="手工调整佣金" placement="top" effect="light">
            <i v-if="slotProps.row.commission_changed==1" class="el-icon-warning red"></i>
          </el-tooltip>
          <span>{{ number_format(slotProps.row.back_commission_amount) }}</span>
        </template>
        <template
          slot="validity_time"
          slot-scope="slotProps">
          <span v-if="slotProps.row.validity_time !== '0001-01-01' && slotProps.row.validity_time_end !== '0001-01-01'">
            {{ slotProps.row.validity_time }} ~ {{ slotProps.row.validity_time_end }}
          </span>
        </template>
        <template slot="status" slot-scope="slotProps">
          <span v-if="slotProps.row.status === 9 || slotProps.row.status === 0 && checkPermissionByMeta('confirmTheCommission',$route.meta.page_functions)!=='9'">{{ slotProps.row.status_name }}</span>
          <el-button
            v-waves
            v-if="slotProps.row.status === 0 && checkPermissionByMeta('confirmTheCommission',$route.meta.page_functions)=='9'"
            type="primary"
            @click="handleComfirm(slotProps.row)">确认佣金</el-button>

        </template>
      </CommonTable>

      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item
            v-if="activeTableRow.status == 0 && checkPermissionByMeta('settlementPeriod',this.$route.meta.page_functions)=='9'"
            size="mini"
            icon="el-icon-edit"
            @click.native="handleSettlementPeriod(activeTableRow)">
            <span>修改结算周期</span>
          </el-dropdown-item>
          <el-dropdown-item
            v-if="activeTableRow.status == 0 && checkPermissionByMeta('backCommission',this.$route.meta.page_functions)=='9'"
            size="mini"
            icon="el-icon-money"
            @click.native="handleBackCommission(activeTableRow)">
            <span>修改返佣金额</span>
          </el-dropdown-item>
          <el-dropdown-item
            v-if="activeTableRow.status == 9 && checkPermissionByMeta('revocation',this.$route.meta.page_functions)=='9'"
            size="mini"
            icon="el-icon-folder"
            @click.native="handleCancel(activeTableRow)">
            <span>撤销</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenLog()">
            <Log
              :is-custom="true"
              :is-low-code-tablelist="true"
              :is-low-code-type="true"
              :custom-data="logData"
              show-type="text"
              title="操作日志" />
          </el-dropdown-item>
        </div>
      </Contextmenu>
      <!-- 修改返佣金额 -->
      <BackCommission ref="BackCommission" :coupon_data="coupon_data" @saveCommissionInfo="getList"/>
      <!-- 修改结算周期 -->
      <SettlementPeriod ref="SettlementPeriod" :coupon_data="coupon_data" @savePeriodInfo="getList"/>
      <UploadTemplate
        ref="uploadTemplate"
        template-code="group_adunit_import"
        @changeFile="clearErrorData"
        @submitFile="submitFile">
        <div v-if="errorList.length>0" slot="errorTable">
          <p class="bold color7f">错误信息</p>
          <el-table
            ref="table"
            :data="errorList"
            :height="300"
            border
            fit
            stripe
            highlight-current-row
            header-cell-class-name="headerstyle2"
            class="tableStyle2">
            <el-table-column label="行数" prop="row_index" align="center" width="50"/>
            <el-table-column label="错误信息" prop="error_list" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.error_list.join("，") }}</span>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </UploadTemplate>
    </div>
    <div>
      <BottomPopover v-if="visible" ref="BottomPopover" :visible.sync="visible" :height.sync="bottomPopoverHeight" :client-height.sync="clientHeight">
        <div slot="header">
          <el-tabs v-trim v-model="activeTabName" class="topTab" type="border-card">
            <el-tab-pane label="推广单元结算详情" name="details" />
          </el-tabs>
        </div>
        <div slot="body" class="table-wrapper">
          <CommonTable ref="commonTable" :list="detailsList" :offset-y="clientHeight-80" :height="bottomPopoverHeight-30" :total="detailsTotal" :field-conf="fieldConfDetail" :list-loading="detailsListLoading" />
        </div>
      </BottomPopover>
    </div>

  </div>
</template>

<script>
import Api from '@/api/mediaPromotion/celebSmartPall'
import { GetBaseData } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import { exportBlob, number_format, parseTime, deepClone, addClac } from '@/utils/index'
import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log'
import checkPermissionByMeta from '@/utils/permissionByMeta'
import BackCommission from '../components/BackCommission'
import SettlementPeriod from '../components/SettlementPeriod'
import { GetShopList } from '@/api/common'
import BottomPopover from '@/components/BottomPopover'
import UploadTemplate from '@/components/UploadTemplate'
export default {
  name: 'CelebSmartPall',
  components: {
    CommonTable,
    Contextmenu,
    Log,
    BackCommission,
    SettlementPeriod,
    UploadTemplate,
    BottomPopover
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      listLoading: false,
      exportLoading: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      total: 0,
      fieldConf: {},
      fieldConfDetail: {},
      baseInfo: {},
      formdata: {},
      activeTableRow: {},
      logData: {},
      coupon_data: {},
      fyShopList: [],
      errorList: [],
      uploadFormdata: {},
      detailsList: [],
      detailsListLoading: false,
      bottomPopoverHeight: 200,
      clientHeight: 680,
      visible: false,
      detailsTotal: 0,
      tableHeight: 0
    }
  },
  computed: {},
  watch: {},
  created() {
    this.getInfo()
    this.getList()
  },
  mounted() {
    this.$nextTick(() => {
      this.resizeTable()
    })
    // 监听窗口调整大小事件
    window.addEventListener('resize', this.resizeTable)
  },
  beforeDestroy() {
    // 移除窗口调整大小事件监听
    window.removeEventListener('resize', this.resizeTable)
  },

  methods: {
    parseTime,
    exportBlob,
    number_format,
    checkPermissionByMeta,
    deepClone,
    addClac,

    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$refs.commonTable.$el
      const offsetTop = table.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 60
    },

    handleOpenDetail(row) {
      this.visible = true
      this.activeTabName = 'details'
      this.activeTabRow = deepClone(row)
      this.getDetailList()
    },
    getDetailList() {
      console.log(1, this.activeTabRow)
      this.detailsListLoading = true
      Api.GetCelebSmartPallDetailPageList({
        adunit_id: this.activeTabRow.id
      }).then((response) => {
        this.detailsListLoading = false
        if (+response.data.res_status_code === 0) {
          this.detailsList = response.data.res_content.data_list
          this.fieldConfDetail = response.data.res_content.field_conf
          if (this.$refs.commonTable) {
            this.$refs['commonTable'].doLayout()
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetBaseData({
        codetypes:
          'celeb_promote_adunit_status'
      }).then((res) => {
        if (+res.data.res_status_code === 0) {
          this.baseInfo = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 品牌远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteShop(query) {
      if (query) {
        this.remoteGetShopList(query)
      } else {
        this.fyShopList = []
      }
    },
    /**
     * @description: 获取品牌
     * @param {*} name
     * @return {*}
     */
    remoteGetShopList(name) {
      GetShopList({ is_use: true, shop_name: name }).then(res => {
        if (res.data.res_status_code == 0) {
          this.fyShopList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      Api.GetCelebSmartPallPageList({
        ...listQuery,
        ...tableListQuery
      }).then((response) => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.list = response.data.res_content.data_list
          this.fieldConf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    /**
     * @description: 导入
     * @param {*}
     * @return {*}
     */
    handleUpload() {
      this.uploadFormdata.path = ''
      this.clearErrorData()
      this.$refs.uploadTemplate.handleOpen()
    },
    submitFile(path) {
      Api.AdUnitUpload({ file_path: path }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '导入成功'
          })
          this.$refs.uploadTemplate.handleClose()
          this.handleFilter()
        } else if (res.data.res_status_code == 50001) {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
          this.errorList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
        this.$refs.uploadTemplate.handleChangeSubmitLoading()
      }
      )
    },
    clearErrorData() {
      this.errorList = []
    },
    /**
     * @description: 导出
     * @param {*}
     * @return {*}
     */
    handleExport() {
      this.exportLoading = true
      Api.ExportCelebSmartPallPageList({
        ...this.listQuery
      }).then((response) => {
        this.exportLoading = false
        this.exportBlob(response)
      })
    },
    handleComfirm(row) {
      this.$confirm('<strong>确认佣金后，将使用当前返佣金额给红<br>人进行佣金的结算。</strong>', {
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        dangerouslyUseHTMLString: true,
        center: true
      }).then(() => {
        const coupon_info = {}
        coupon_info.id = row.id
        coupon_info.action_name = 'confirm'
        this.saveInfo(coupon_info)
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消操作'
        })
      })
    },
    // 撤销
    handleCancel(row) {
      const coupon_info = {}
      coupon_info.id = row.id
      coupon_info.action_name = 'cancel'
      this.saveInfo(coupon_info)
    },
    // 修改结算周期
    handleSettlementPeriod(row) {
      const coupon_data = Object.assign({}, row)
      coupon_data['action_type'] = 'celebSmartPall'
      this.$set(this, 'coupon_data', coupon_data)
      this.$refs.SettlementPeriod.handleOpen()
    },
    // 修改返佣金额
    handleBackCommission(row) {
      const coupon_data = Object.assign({}, row)
      coupon_data['action_type'] = 'celebSmartPall'
      this.$set(this, 'coupon_data', coupon_data)
      this.$refs.BackCommission.handleOpen()
    },
    // 修改状态
    saveInfo(coupon_info) {
      Api.ModifyCommission(coupon_info).then((res) => {
        if (res.data.res_status_code == 0) {
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 右键操作
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.commonTable.setCurrentRow(row)
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    handleOpenLog() {
      this.logData = {
        listQuery: {
          key: this.activeTableRow.id,
          table: 'celeb_promote_adunit_tbl',
          serviceCode: 'celeb'
        }
      }
    },
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      const sumList = ['alipay_amount', 'back_commission_amount']
      sumList.forEach(property => {
        values[property] = data.map(item => Number(item[property]))
      })
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
        }
        if (sumList.includes(column.property)) {
          sums[index] = this.number_format(this.sum(values[column.property]))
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
    }
  }
}
</script>

<style lang='scss' scoped>
/deep/ .bottom-popover-main{
  bottom: 72px !important;
}
</style>
