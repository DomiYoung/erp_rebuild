<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: etong
 * @LastEditTime: 2021-01-04 16:12:28
-->
<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <!-- <el-select v-trim v-model='listQuery.warehouse_no' class="filter-item" clearable style="width: 150px;" placeholder='选择公司' @keyup.enter.native="handleFilter">
                      <el-option v-for="item in baseInfo.wms_outsource_bonded_warehouse" :key="item.value" :label="item.name" :value="item.value">
                      </el-option>
                  </el-select> -->
          <el-select v-trim v-model="listQuery.warehouse_no" class="filter-item" clearable style="width: 150px;" placeholder="选择仓库" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.wms_outsource_bonded_warehouse" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.outsource_bonded_no" placeholder="请输入复出境单号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.stockout_no" placeholder="请输入出库单号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.wdt_spec_no" placeholder="请填写货品编号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.sku_no" placeholder="请输入备案编号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.goods_name" placeholder="请填写货品名称" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-date-picker :unlink-panels="false" v-trim v-model="listQuery.time" value-format="yyyy-MM-dd" style="width: 220px;vertical-align: middle;margin-bottom: 10px;" type="daterange" range-separator="——" start-placeholder="出库日期" end-placeholder="结束日期" @keyup.enter.native="handleFilter"/>
          <el-select v-trim v-model="listQuery.push_status" class="filter-item" multiple collapse-tags clearable style="width: 150px;" placeholder="推送状态" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.wms_push_wdt_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="备案产品条码" prop="record_barcode">
                  <el-input v-trim v-model="listQuery.record_barcode" placeholder="请填写" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="货区货架" prop="position_no">
                  <el-input v-trim v-model="listQuery.position_no" placeholder="请填写" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="创建人" prop="create_user_name">
                  <el-input v-trim v-model="listQuery.create_user_name" placeholder="请填写" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="批次号" prop="batch_no">
                  <el-input v-trim v-model="listQuery.batch_no" placeholder="请填写" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="修改人" prop="update_user_name">
                  <el-input v-trim v-model="listQuery.update_user_name" placeholder="请填写" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="修改日期" prop="time2">
                  <el-date-picker v-trim v-model="listQuery.time2" value-format="yyyy-MM-dd" style="width: 100%;vertical-align: middle;margin-bottom: 10px;" type="daterange" range-separator="——" start-placeholder="开始日期" end-placeholder="结束日期" @keyup.enter.native="handleFilter"/>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable :list="list" :total="total" :field-conf="fieldConf" :list-loading="listLoading" height="72vh" @refresh="getList" @rightMenuOperation="rightMenuOperation">
      <!-- <template slot="stockchange_no" slot-scope="slotProps">
                <a @click="handleOpenDetail(slotProps.row)" target="_blank" rel="noopener noreferrer">{{slotProps.row.stockchange_no}}</a>

            </template> -->
      <template slot="push_status" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row)[1]">{{ changeType(slotProps.row)[0] }}</tag>
      </template>
      <template slot="expired_date" slot-scope="slotProps">
        <span>{{ parseTime(slotProps.row.expired_date, '{y}-{m}-{d}') }}</span>
      </template>
      <template slot="stock_out_date" slot-scope="slotProps">
        <span>{{ parseTime(slotProps.row.stock_out_date, '{y}-{m}-{d}') }}</span>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="lookLog(activeTableRow)">
          <span>查看日志</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 推送日志 -->
    <Recombination ref="RecombinationLog" :title="'推送日志'" :icon-flag="false" top="2vh" width="1200" height="650" @handleBeforeClose="handleCloseLogThat">
      <div slot="body" >
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <DetailTrackLog
            v-if="dialogVisibleLog"
            :no="activeTableRow.reference_no"
            height="30vh"
          />
        </transition>
      </div>
    </Recombination>
  </div>

</template>

<script>
import '@/styles/bhStockControl/index.scss'
import Apis from '@/api/bhStockControl/reExitOutStockDetailList'
import { GetBaseData } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import Recombination from '@/components/Recombination'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import DetailTrackLog from '../components/DetailTrackLog'

export default {
  name: 'ReExitOutStockDetailList',
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable,
    Recombination,
    DetailTrackLog
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      time1: '',
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      dialogVisible: false, //
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        wdt_spec_no: '',
        goods_name: '',
        record_barcode: '',
        position_no: '',
        create_user_name: '',
        batch_no: '',
        update_user_name: '',
        push_status: ['3', '4']
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      baseInfo: [],
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      btnPrev: false,
      btnNext: false,
      dialogVisibleLog: false // 日志
    }
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getList()
    this.getInfo()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    parseTime,
    checkPermissionByMeta,
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      // 推送状态
      this.listQuery['push_status'] && (listQuery['push_status'] = this.listQuery['push_status'].join(','))
      // 出库时间
      if (listQuery.time && listQuery.time.length > 0) {
        listQuery.stockout_start_time = listQuery.time[0]
        listQuery.stockout_end_time = listQuery.time[1]
      } else {
        listQuery.stockout_start_time = ''
        listQuery.stockout_end_time = ''
      }
      // 修改时间
      if (listQuery.time2 && listQuery.time2.length > 0) {
        listQuery.update_time_begin = listQuery.time2[0]
        listQuery.update_time_end = listQuery.time2[1]
      } else {
        listQuery.update_time_begin = ''
        listQuery.update_time_end = ''
      }
      Apis.GetReturnExitOrderStockOutSkuList({
        ...listQuery, ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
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
     * @description: 获取下拉框数据
     * @param {*}
     * @return {*}
     */
    async getInfo() {
      await GetBaseData({
        codetypes:
          'wms_push_wdt_status,wms_outsource_bonded_warehouse'
      }).then(response => {
        if (response.data.res_status_code == 0) {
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
     * @description:
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    /**
     * @description: 清空筛选项
     * @param {*}
     * @return {*}
     */
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    /**
     * @description: 查看详情
     * @param {*} obj
     * @return {*}
     */
    handleOpenDetail(obj) {
      this.$router.push({
        path: 'viewStockInChangesDetail',
        query: {
          id: obj.stockchange_no,
          type: 'view',
          backUrl: 'reExitOutStockDetailList'
        }
      })
    },
    changeType(row) {
      const returnVal = []
      this.baseInfo.wms_push_wdt_status && this.baseInfo.wms_push_wdt_status.forEach(element => {
        if (element.value == row.push_status) {
          returnVal.push(element.name)
          returnVal.push(element.style_label)
        }
      })
      return returnVal
    },
    /**
     * @description: 推送日志
     * @param {*}
     * @return {*}
     */
    handleCloseLogThat() {
      this.dialogVisibleLog = false
    },
    /**
     * @description: 查看日志
     * @param {*}
     * @return {*}
     */
    lookLog() {
      this.$refs.RecombinationLog.handleOpenDialog()
      this.dialogVisibleLog = true
    }
  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
    /deep/ .advancedBtn {
        margin: 0px 0 -20px 0;
    }
</style>
