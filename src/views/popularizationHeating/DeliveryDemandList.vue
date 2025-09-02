<template>
  <!-- 媒介投放需求表 -->
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.cele_plateform_code" class="filter-item" clearable filterable style="width: 100px;" placeholder="推广平台" @keyup.enter.native="handleFilter">
            <el-option v-for="item in plateformList" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-select v-trim v-model="listQuery.has_link" class="filter-item" clearable filterable style="width: 100px;" placeholder="是否挂链" @keyup.enter.native="handleFilter">
            <el-option v-for="item in hasLinkMap[listQuery.cele_plateform_code]" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-select v-trim v-model="listQuery.put_demand" class="filter-item" clearable filterable style="width: 100px;" placeholder="投放需求" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.Put_DemandType" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-select v-trim v-model="listQuery.launch_operate" class="filter-item" clearable filterable style="width: 100px;" placeholder="投放操作" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.celeb_promote_heat_operate" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-select v-trim v-model="listQuery.heat_status" class="filter-item" clearable filterable style="width: 100px;" placeholder="投放状态" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.celeb_promote_heat_status" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-input v-trim v-model="listQuery.nick_name" placeholder="红人昵称" clearable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.goods_no" placeholder="推广商品编号" clearable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.goods_name" placeholder="推广商品名称" clearable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.actual_cost" :min="0" :step="10000" type="number" placeholder="推广金额大于" clearable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" />
          <el-date-picker
            v-trim
            v-model="listQuery.launch_date_actual_begin"
            type="date"
            clearable
            style="width: 150px;"
            class="filter-item"
            unlink-panels
            range-separator="-"
            format="yyyy-MM-dd "
            value-format="yyyy-MM-dd"
            placeholder="发布时间起"
            @keyup.enter.native="handleFilter" />
          <el-date-picker
            v-trim
            v-model="listQuery.launch_date_actual_end"
            type="date"
            clearable
            style="width: 150px;"
            class="filter-item"
            unlink-panels
            range-separator="-"
            format="yyyy-MM-dd "
            value-format="yyyy-MM-dd"
            placeholder="发布时间止"
            @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.create_user_name" placeholder="创建人" clearable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" />
        </div>
        <div slot="searchButton" class="">
          <el-button v-waves :loading="listLoading" class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter" />
          <el-button v-waves :loading="exportLoading" class="filter-item hasIcon-btn" type="default" round icon="el-icon-download" @click="handleExport">导出</el-button>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="推广单号" prop="work_no">
                  <el-input v-trim v-model="listQuery.work_no" placeholder="请输入" clearable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="店铺平台" prop="platform">
                  <el-select v-trim v-model="listQuery.platform" placeholder="店铺平台" clearable filterable style="width:100%;">
                    <el-option v-for="item in baseInfo.CelebrPromotePlatform" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="带货ID" prop="daihuo_account">
                  <el-input v-trim v-model="listQuery.daihuo_account" placeholder="请输入" clearable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="带货昵称" prop="daihuo_nickname">
                  <el-input v-trim v-model="listQuery.daihuo_nickname" placeholder="请输入" clearable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="视频ID" prop="video_id">
                  <el-input v-trim v-model="listQuery.video_id" placeholder="请输入" clearable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="是否平台下单" prop="is_plateform_order">
                  <el-select v-trim v-model="listQuery.is_plateform_order" class="w100" clearable placeholder="请选择" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in baseInfo.PlatformReportedStatus" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="推广形式" prop="cele_work_type">
                  <el-select v-trim v-model="listQuery.cele_work_type" class="w100" clearable filterable placeholder="请选择" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in worktypeList" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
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
            <!-- <el-row>
              <el-col :span="12">
                <el-form-item label="创建人" prop="create_user_name">
                  <el-input v-trim v-model="listQuery.create_user_name" placeholder="请输入" clearable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row> -->
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable ref="table" :total="total" :list="list" :list-query="listQuery" :field-conf="fieldConf" :list-loading="listLoading" :height="tableHeight + 'px'" @refresh="getList" @rightMenuOperation="rightMenuOperation">
      <template slot="work_no" slot-scope="slotProps">
        <span class="cp back_url_color underline" @click="handleOpenDetail(slotProps.row)">{{ slotProps.row.work_no }}</span>
      </template>
      <template slot="is_plateform_order" slot-scope="slotProps">
        <span>{{ +slotProps.row.is_plateform_order ? '是' :'否' }}</span>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.id" type="celeb_promote_heat_needs_tbl" title="查看操作日志" show-type="text" />
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="editVedioId(activeTableRow)">
          <span>编辑视频ID</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleLaunchOperation(activeTableRow)">
          <span>投放操作</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 编辑视频ID -->
    <EditLaunch ref="EditLaunch" :obj-info="activeTableRow" :title-name="titleName" :operate-type="operateType" :celeb-promote-heat-operate="baseInfo.celeb_promote_heat_operate" @handlerSuccess="handlerSuccess" />
  </div>

</template>

<script>
import {
  GetPromoteHeatNeedsInfo,
  ExportPromoteHeatNeedsInfo
} from '@/api/popularizationHeating'
import { GetBaseDataByCodetype, GetBaseData } from '@/api/common'
import { GetAllCelebPromoteBrand } from '@/api/mediaPromotion/promotionDataStatistics' // 获取品牌
import { deepClone, parseTime } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import AdvancedSearch from '@/components/AdvancedSearch'
import Log from '@/components/Log'
import EditLaunch from './components/EditLaunch'
import Api from '@/api/mediaPromotion/newPromotionPlan'
import resizableTableMixin from '@/utils/resizableTableMixin'

export default {
  name: 'DeliveryDemandList',
  components: {
    Contextmenu,
    CommonTable,
    AdvancedSearch,
    Log,
    EditLaunch
  },
  directives: {
    waves
  },
  mixins: [resizableTableMixin],
  props: {},
  data() {
    return {
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        cele_plateform_code: 'dy'
      }, // 搜索条件
      list: [],
      total: 0,
      activeTableRow: {},
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      multipleSelection: [],
      plateformList: [], // 平台
      promoteHasLink: [], // 是否挂链
      worktypeList: [], // 推广形式
      brandList: [], // 品牌list
      baseInfo: {},
      exportLoading: false,
      titleName: '',
      operateType: 0,
      hasLinkMap: {} // 挂链data
    }
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.$set(this.listQuery, 'launch_date_actual_begin', this.getDay(-30))
    this.$set(
      this.listQuery,
      'launch_date_actual_end',
      parseTime(new Date(), '{y}-{m}-{d}')
    )
    this.getInfo()
    this.getList()
  },

  destroyed() {},
  methods: {
    deepClone,
    parseTime,
    checkPermissionByMeta,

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
      GetBaseData({
        codetypes:
          'PlatformReportedStatus,CelebrPromotePlatform,celeb_promote_heat_operate,Put_DemandType,celeb_promote_heat_status'
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      this.handleCommonReauest('celeb_promote_heat_plateform', 'plateformList') // 平台
      this.handleCommonReauest('promote_has_link_search', 'promoteHasLink') // 是否挂链
      this.handleCommonReauest('cele_work_type', 'worktypeList') // 推广形式
    },
    /**
     * @description: 清空查询条件
     * @param {*}
     * @return {*}
     */
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.listQuery.page_no = 0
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
      GetPromoteHeatNeedsInfo({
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
     * @description: 右键操作
     * @param {*}
     * @return {*}
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.activeTableRow = row
    },
    /**
     * @description: 成功回调
     * @param {*}
     * @return {*}
     */
    handlerSuccess() {
      this.getList()
    },
    /**
     * @description: 导出
     * @param {*}
     * @return {*}
     */
    handleExport() {
      this.exportLoading = true
      ExportPromoteHeatNeedsInfo({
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
    // 投放操作
    handleLaunchOperation() {
      this.$refs.EditLaunch.handleOpenDialog()
      this.titleName = '投放操作'
      this.operateType = 1
    },
    // 编辑视频ID
    editVedioId() {
      this.$refs.EditLaunch.handleOpenDialog()
      this.titleName = '编辑'
      this.operateType = 0
    },
    handleOpenDetail(row) {
      this.$router.push({
        path: 'launchDataEffect',
        query: {
          work_no: row.work_no,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: 'deliveryDemandList'
        }
      })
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
</style>
