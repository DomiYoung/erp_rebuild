<template>
  <!-- 投放数据效果表 -->
  <div>
    <div class="app-container padding-10-container">
      <div class="filter-container">
        <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
          <div slot="searchHeader">
            <el-select v-trim v-model="listQuery.cele_plateform_code" class="filter-item" clearable style="width: 100px;" placeholder="推广平台" @keyup.enter.native="handleFilter">
              <el-option v-for="item in plateformList" :key="item.value" :label="item.name" :value="item.value" />
            </el-select>
            <el-input v-trim v-model="listQuery.nick_name" placeholder="红人昵称" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" />
            <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编号" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" />
            <el-input v-trim v-model="listQuery.goods_name" placeholder="商品名称" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" />
            <el-input
              v-trim
              v-model="listQuery.actual_cost"
              :min="0"
              :step="10000"
              type="number"
              placeholder="推广金额大于"
              clearable
              filterable
              class="filter-item"
              style="width: 140px;"
              @keyup.enter.native="handleFilter" />
            <el-date-picker
              v-trim
              v-model="listQuery.launch_date_actual_begin"
              type="date"
              style="width: 150px;"
              class="filter-item"
              unlink-panels
              range-separator="-"
              format="yyyy-MM-dd "
              value-format="yyyy-MM-dd"
              placeholder="发布日期起"
              @keyup.enter.native="handleFilter" />
            <el-date-picker
              v-trim
              v-model="listQuery.launch_date_actual_end"
              type="date"
              style="width: 150px;"
              class="filter-item"
              unlink-panels
              range-separator="-"
              format="yyyy-MM-dd "
              value-format="yyyy-MM-dd"
              placeholder="发布日期止"
              @keyup.enter.native="handleFilter" />
            <el-date-picker
              v-trim
              v-model="listQuery.launch_date_last_begin"
              type="date"
              style="width: 150px;"
              class="filter-item"
              unlink-panels
              range-separator="-"
              format="yyyy-MM-dd "
              value-format="yyyy-MM-dd"
              placeholder="投放日期起"
              @keyup.enter.native="handleFilter" />
            <el-date-picker
              v-trim
              v-model="listQuery.launch_date_last_end"
              type="date"
              style="width: 150px;"
              class="filter-item"
              unlink-panels
              range-separator="-"
              format="yyyy-MM-dd "
              value-format="yyyy-MM-dd"
              placeholder="投放日期止"
              @keyup.enter.native="handleFilter" />
          </div>
          <div slot="searchButton" class="searchButton">
            <el-button v-waves :loading="listLoading" class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter" />
            <el-button v-waves :loading="exportLoading" class="filter-item hasIcon-btn" type="default" round icon="el-icon-download" @click="handleExport">导出</el-button>
          </div>
          <!-- 表格得查询条件 -->
          <div slot="searchList" class="filter-container">
            <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
              <el-row>
                <el-col :span="12">
                  <el-form-item label="销售额">
                    <el-input v-trim v-model="listQuery.payment_daihuo_lower" type="number" style="width: 157px;" placeholder="请输入" clearable @keyup.enter.native="handleFilter" /> 至
                    <el-input v-trim v-model="listQuery.payment_daihuo_upper" type="number" style="width: 157px;" placeholder="请输入" clearable @keyup.enter.native="handleFilter" />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="播放量/曝光量">
                    <el-input v-trim v-model="listQuery.video_play_qty_lower" type="number" style="width: 157px;" placeholder="请输入" clearable @keyup.enter.native="handleFilter" /> 至
                    <el-input v-trim v-model="listQuery.video_play_qty_upper" type="number" style="width: 157px;" placeholder="请输入" clearable @keyup.enter.native="handleFilter" />
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="加热ROI">
                    <el-input v-trim v-model="listQuery.heat_roi_lower" type="number" style="width: 157px;" placeholder="请输入" clearable @keyup.enter.native="handleFilter" /> 至
                    <el-input v-trim v-model="listQuery.heat_roi_upper" type="number" style="width: 157px;" placeholder="请输入" clearable @keyup.enter.native="handleFilter" />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="累计ROI">
                    <el-input v-trim v-model="listQuery.add_roi_lower" type="number" style="width: 157px;" placeholder="请输入" clearable @keyup.enter.native="handleFilter" /> 至
                    <el-input v-trim v-model="listQuery.add_roi_upper" type="number" style="width: 157px;" placeholder="请输入" clearable @keyup.enter.native="handleFilter" />
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="CPM">
                    <el-input v-trim v-model="listQuery.cpm_lower" type="number" style="width: 157px;" placeholder="请输入" clearable @keyup.enter.native="handleFilter" /> 至
                    <el-input v-trim v-model="listQuery.cpm_upper" type="number" style="width: 157px;" placeholder="请输入" clearable @keyup.enter.native="handleFilter" />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="CPE">
                    <el-input v-trim v-model="listQuery.cpe_lower" type="number" style="width: 157px;" placeholder="请输入" clearable @keyup.enter.native="handleFilter" /> 至
                    <el-input v-trim v-model="listQuery.cpe_upper" type="number" style="width: 157px;" placeholder="请输入" clearable @keyup.enter.native="handleFilter" />
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="实际消耗">
                    <el-input v-trim v-model="listQuery.consume_amount_lower" type="number" style="width: 157px;" placeholder="请输入" clearable @keyup.enter.native="handleFilter" /> 至
                    <el-input v-trim v-model="listQuery.consume_amount_upper" type="number" style="width: 157px;" placeholder="请输入" clearable @keyup.enter.native="handleFilter" />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="引流成本">
                    <el-input v-trim v-model="listQuery.transform_cost_lower" type="number" style="width: 157px;" placeholder="请输入" clearable @keyup.enter.native="handleFilter" /> 至
                    <el-input v-trim v-model="listQuery.transform_cost_upper" type="number" style="width: 157px;" placeholder="请输入" clearable @keyup.enter.native="handleFilter" />
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="引流率">
                    <el-input v-trim v-model="listQuery.transform_rate_lower" type="number" style="width: 157px;" placeholder="请输入" clearable @keyup.enter.native="handleFilter" /> 至
                    <el-input v-trim v-model="listQuery.transform_rate_upper" type="number" style="width: 157px;" placeholder="请输入" clearable @keyup.enter.native="handleFilter" />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="推广单号" prop="work_no">
                    <el-input v-trim v-model="listQuery.work_no" placeholder="请输入" clearable @keyup.enter.native="handleFilter" />
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="创建人" prop="create_user_name">
                    <el-input v-trim v-model="listQuery.create_user_name" placeholder="请输入" clearable @keyup.enter.native="handleFilter" />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="品牌" prop="brand_code">
                    <el-select v-trim v-model="listQuery.brand_code" class="w100" clearable filterable placeholder="请选择" @keyup.enter.native="handleFilter">
                      <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code" />
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="是否挂链" prop="has_link">
                    <el-select v-trim v-model="listQuery.has_link" clearable class="w100" placeholder="是否挂链" @keyup.enter.native="handleFilter">
                      <el-option v-for="item in hasLinkMap[listQuery.cele_plateform_code]" :key="item.value" :label="item.name" :value="item.value" />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="淘宝客昵称" prop="daihuo_nickname">
                    <el-input v-trim v-model="listQuery.daihuo_nickname" clearable class="w100" placeholder="请输入" @keyup.enter.native="handleFilter" />
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form>
          </div>
        </AdvancedSearch>
      </div>
      <CommonTable
        ref="commonTable"
        :total="total"
        :list="list"
        :summary-method="summaryMethod"
        :list-query="listQuery"
        :field-conf="fieldConf"
        :list-loading="listLoading"
        :height="visible?'calc(100vh - '+(bottomPopoverHeight+200)+'px)':tableHeight + 'px'"
        :cell-class-name="cellClassName"
        @refresh="getList"
        @rowClick="rowClick">
        <template slot="work_no" slot-scope="slotProps">
          <span class="cp back_url_color underline" @click="handleOpenDetail(slotProps.row)">{{ slotProps.row.work_no }}</span>
        </template>
      </CommonTable>
    </div>
    <div>
      <BottomPopover v-if="visible" ref="BottomPopover" :visible.sync="visible" :height.sync="bottomPopoverHeight" :client-height.sync="clientHeight">
        <div slot="header">
          <el-tabs v-trim v-model="activeTabName" class="topTab" type="border-card">
            <el-tab-pane label="加热详情" name="details" />
          </el-tabs>
        </div>
        <div slot="body" class="table-wrapper">
          <CommonTable ref="commonTable" :list="detailsList" :offset-y="clientHeight-80" :height="bottomPopoverHeight-30" :total="detailsTotal" :table-key="activeTabName" :field-conf="detailsFieldConf" :list-loading="detailsListLoading" :cell-class-name="detailCellClassName" @rightMenuOperation="rightMenuOperation" />
        </div>
      </BottomPopover>
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleEditTransformQty(activeTableRow)">
            <span>编辑引流量</span>
          </el-dropdown-item>
        </div>
      </Contextmenu>
    </div>
    <el-dialog v-if="isShow" :visible.sync="isShow" :close-on-click-modal="false" :append-to-body="true" title="编辑" width="400px">
      <el-form ref="formdata" :model="formdata" :rules="rules" label-position="right" label-width="80px">
        <el-row>
          <el-col>
            <el-form-item label="引流量" prop="transform_qty">
              <el-input v-trim v-model="formdata.transform_qty" type="number" class="filter-item w100" clearable placeholder="引流量" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="isShow = false">取消</el-button>
        <el-button :loading="submitLoading" type="primary" @click="handleSubmit()">保存</el-button>
      </div>
    </el-dialog>
  </div>

</template>

<script>
import {
  GetPromoteHeatResult,
  GetPromoteHeatResultDetail,
  ExportPromoteHeatResult,
  EditPromoteHeatResultDetail
} from '@/api/popularizationHeating'
import { GetUserListField } from '@/api/erpCommon'
import { GetBaseDataByCodetype, GetBaseData } from '@/api/common'
import { GetAllCelebPromoteBrand } from '@/api/mediaPromotion/promotionDataStatistics' // 获取品牌
import { deepClone, parseTime, addClac, number_format } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import AdvancedSearch from '@/components/AdvancedSearch'
import BottomPopover from '@/components/BottomPopover'
import Api from '@/api/mediaPromotion/newPromotionPlan'

export default {
  name: 'LaunchDataEffect',
  components: {
    Contextmenu,
    CommonTable,
    AdvancedSearch,
    BottomPopover
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      tableHeight: 0, // 初始高度
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        cele_plateform_code: 'dy'
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      plateformList: [], // 平台
      promoteHasLink: [], // 是否挂链
      brandList: [], // 品牌list
      total: 0,
      baseInfo: {},
      activeTabName: '',
      detailsList: [],
      detailsListLoading: false,
      detailsFieldConf: {},
      bottomPopoverHeight: 200,
      clientHeight: 680,
      detailsTotal: 0,
      visible: false,
      exportLoading: false,
      detailFiledConf: {
        details:
          'ERPAssistant.Api.Controllers.CelebPromoteController GetPromoteHeatResultDetail'
      },
      isShow: false,
      formdata: {
        transform_qty: ''
      },
      rules: {
        transform_qty: [
          { required: true, message: '请输入引流量', trigger: 'change' }
        ]
      },
      submitLoading: false,
      activeTabRow: {},
      hasLinkMap: {} // 挂链data
    }
  },
  computed: {},
  watch: {
    visible: {
      handler: function(newVal) {
        if (newVal) {
          this.getFieldList()
        }
      },
      deep: true // 深度监听
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.$set(this.listQuery, 'launch_date_actual_begin', this.getDay(-30))
    this.$set(
      this.listQuery,
      'launch_date_actual_end',
      parseTime(new Date(), '{y}-{m}-{d}')
    )
    this.getInfo()
    if (this.$route.query.work_no) {
      this.$set(this.listQuery, 'work_no', this.$route.query.work_no)
      this.$set(this.listQuery, 'launch_date_actual_begin', null)
      this.$set(this.listQuery, 'launch_date_actual_end', null)
      this.$set(this.listQuery, 'cele_plateform_code', '')
    }
    this.getList()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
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

  destroyed() {},
  methods: {
    deepClone,
    parseTime,
    checkPermissionByMeta,
    addClac,
    number_format,
    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$refs.commonTable.$el
      const offsetTop = table.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 60
    },

    getDay(day) {
      var today = new Date()
      var targetday_milliseconds = today.getTime() + 1000 * 60 * 60 * 24 * day
      today.setTime(targetday_milliseconds)
      var tYear = today.getFullYear()
      var tMonth = today.getMonth()
      var tDate = today.getDate()
      tMonth = this.doHandleMonth(tMonth + 1)
      tDate = this.doHandleMonth(tDate)
      return tYear + '-' + tMonth + '-' + tDate
    },
    doHandleMonth(month) {
      var m = month
      if (month.toString().length == 1) {
        m = '0' + month
      }
      return m
    },
    // 公用请求
    handleCommonReauest(str, strList) {
      GetBaseDataByCodetype({ codetype: str }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this[strList] = response.data.res_content
          if (strList === 'plateformList') {
            this.strPlateformList = response.data.res_content
              .map((item) => item.value)
              .join(',')

            this.getPromoteLinkByCode(this.strPlateformList)
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    async getPromoteLinkByCode(strPlateformList) {
      Api.GetPromoteLinkByCode({ plateform_code: strPlateformList }).then(
        (res) => {
          if (res.data.res_status_code === '0') {
            this.hasLinkMap = res.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        }
      )
    },
    getInfo() {
      GetAllCelebPromoteBrand().then((response) => {
        if (+response.data.res_status_code === 0) {
          this.brandList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      this.handleCommonReauest('celeb_promote_heat_plateform', 'plateformList') // 平台
      this.handleCommonReauest('promote_has_link_search', 'promoteHasLink') // 是否挂链
    },
    getFieldList() {
      GetUserListField({
        function_method: this.detailFiledConf[this.activeTabName]
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.detailsFieldConf = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 清空查询条件
     * @param {*}
     * @return {*}
     */

    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.listQuery.page_no = 0
      const arr = [
        'payment_daihuo_lower',
        'payment_daihuo_upper',
        'video_play_qty_lower',
        'video_play_qty_upper',
        'heat_roi_lower',
        'heat_roi_upper',
        'add_roi_lower',
        'add_roi_upper',
        'cpm_lower',
        'cpm_upper',
        'cpe_lower',
        'cpe_upper',
        'consume_amount_lower',
        'consume_amount_upper',
        'transform_cost_lower',
        'transform_cost_upper',
        'transform_rate_lower',
        'transform_rate_upper'
      ]
      arr.forEach((item) => {
        this.listQuery[item] = undefined
      })
      this.handleFilter()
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
      GetPromoteHeatResult({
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
    rowClick(childProps) {
      const { row } = childProps
      this.visible = true
      this.activeTabName = 'details'
      this.activeTabRow = deepClone(row)
      this.getDetailList()
    },
    getDetailList() {
      this.detailsListLoading = true
      GetPromoteHeatResultDetail({
        video_id: this.activeTabRow.video_id
      }).then((response) => {
        this.detailsListLoading = false
        if (+response.data.res_status_code === 0) {
          this.detailsList = response.data.res_content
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
    /**
     * @description: 导出
     * @param {*}
     * @return {*}
     */
    handleExport() {
      this.exportLoading = true
      ExportPromoteHeatResult({
        ...this.listQuery
      }).then((response) => {
        this.exportLoading = false
        if (+response.data.res_status_code === 0) {
          window.open(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 右键操作
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 编辑引流量
    handleEditTransformQty(row) {
      this.isShow = true
      this.formdata = deepClone(row)
    },
    handleSubmit() {
      this.$refs.formdata.validate((valid) => {
        if (valid) {
          this.submitLoading = true
          EditPromoteHeatResultDetail({
            id: this.formdata.id,
            transform_qty: this.formdata.transform_qty
          }).then((response) => {
            this.submitLoading = false
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.isShow = false
              this.getList()
              this.getDetailList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        }
      })
    },
    cellClassName({ row, column, rowIndex, columnIndex }) {
      return this.activeTabRow && +this.activeTabRow.id === +row.id
        ? 'current-row'
        : ''
    },
    detailCellClassName({ row, column, rowIndex, columnIndex }) {
      return this.activeTableRow && +this.activeTableRow.id === +row.id
        ? 'current-row'
        : ''
    },
    handleOpenDetail(row) {
      this.$router.push({
        path: '/media/promotionDetail',
        query: {
          work_no: row.work_no,
          t: +new Date(),
          parent_t: this.$route.query.t
        }
      })
    },
    // 合计
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['actual_cost'] = data.map(item => Number(item['actual_cost']))
      values['consume_amount'] = data.map(item => Number(item['consume_amount']))
      values['heat_cost_dou'] = data.map(item => Number(item['heat_cost_dou']))
      values['heat_cost_content'] = data.map(item => Number(item['heat_cost_content']))
      values['payment_daihuo'] = data.map(item => Number(item['payment_daihuo']))
      values['sales_service_daihuo'] = data.map(item => Number(item['sales_service_daihuo']))
      values['add_payment_daihuo'] = data.map(item => Number(item['add_payment_daihuo']))
      values['add_sales_service_daihuo'] = data.map(item => Number(item['add_sales_service_daihuo']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'actual_cost':
            sums[index] = this.sum(values['actual_cost'])
            sums[index] = this.number_format(sums[index])
            break
          case 'consume_amount':
            sums[index] = this.sum(values['consume_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'payment_daihuo':
            sums[index] = this.sum(values['payment_daihuo'])
            sums[index] = this.number_format(sums[index])
            break
          case 'heat_cost_dou':
            sums[index] = this.sum(values['heat_cost_dou'])
            sums[index] = this.number_format(sums[index])
            break
          case 'heat_cost_content':
            sums[index] = this.sum(values['heat_cost_content'])
            sums[index] = this.number_format(sums[index])
            break
          case 'sales_service_daihuo':
            sums[index] = this.sum(values['sales_service_daihuo'])
            sums[index] = this.number_format(sums[index])
            break
          case 'add_payment_daihuo':
            sums[index] = this.sum(values['add_payment_daihuo'])
            sums[index] = this.number_format(sums[index])
            break
          case 'add_sales_service_daihuo':
            sums[index] = this.sum(values['add_sales_service_daihuo'])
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
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
/deep/.advancedBtn {
  margin: 0px 0 -20px 0;
}
/deep/ .el-input .el-input__inner {
  text-align: left;
}
.topTab {
  /deep/.el-tabs__header {
    margin: 0;
  }
  /deep/.el-tabs__content {
    padding: 0;
  }
  /deep/.el-tabs__item {
    color: #303133;
    background-color: #fff;
    height: 30px;
    line-height: 30px;
    margin: 0;
    border-left: 1px solid #dcdfe6 !important;
  }
  /deep/.el-tabs__header .el-tabs__item:not(.is-disabled):hover {
    color: #303133;
  }
  /deep/.el-tabs__item.is-active {
    color: #303133;
    background: #d4e2f9;
  }
}
/deep/ .tableStyle2 .el-table__body tr > td.current-row {
  background-color: #b8cfce !important;
}
</style>
