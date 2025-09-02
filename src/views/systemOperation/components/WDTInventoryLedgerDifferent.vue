<template>
  <div class="sample-order-settlement-container">
    <div class="filter-container margin_container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item mg_top" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <span class="filter-item">
            <el-date-picker
              v-trim v-model="time"
              value-format="yyyy-MM-dd"
              style="width: 220px"
              type="daterange"
              range-separator="——"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              @keyup="handleFilter"/>
          </span>
          <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编码" clearable filterable style="width: 140px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-select v-trim v-model="listQuery.warehouse_no" style="width:200px;" class="filter-item" clearable filterable placeholder="选择仓库">
            <el-option
              v-for="item in warehouseList"
              :key="item.warehouse_no"
              :label="item.warehouse_name"
              :value="item.warehouse_no"
              @keyup.enter.native="handleFilter"/>
          </el-select>
          <el-select v-trim v-model="listQuery.warehouse_type" style="width:200px;" class="filter-item" clearable filterable placeholder="仓库分类">
            <el-option
              v-for="item in warehouseTypeList"
              :key="item.value"
              :label="item.name"
              :value="item.value"
              @keyup.enter.native="handleFilter"/>
          </el-select>
          <el-select v-trim v-model="listQuery.state" style="width:200px;" class="filter-item" clearable filterable placeholder="处理状态" @keyup.enter.native="handleFilter">
            <el-option
              v-for="item in wdt_diffList"
              :key="item.value"
              :label="item.name"
              :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
          <span class="filter-item hasIcon-btn">
          </span>
        </div>
        <div slot="searchList" class="searchList">
        </div>

      </AdvancedSearch>
      <CommonTable
        :list="list"
        :list-query="listQuery"
        :field-conf="field_conf"
        :total="total"
        :list-loading="listLoading"
        style="padding-top: 10px"
        height="72vh"
        @rightMenuOperation="rightMenuOperation"
        @refresh="getList"
      >
        <template slot="old_num" slot-scope="scope">

          <span :style="{ color: scope.row.old_num !== scope.row.wdtold_num ? 'red' : '' }" >{{ scope.row.old_num }}</span>
        </template>
        <template slot="wdtold_num" slot-scope="scope">
          <span :style="{ color: scope.row.old_num !== scope.row.wdtold_num ? 'red' : '' }" >{{ scope.row.wdtold_num }}</span>
        </template>
        <template slot="new_num" slot-scope="scope">
          <span :style="{ color: scope.row.new_num !== scope.row.wdtnew_num ? 'red' : '' }" >{{ scope.row.new_num }}</span>
        </template>
        <template slot="wdtnew_num" slot-scope="scope">
          <span :style="{ color: scope.row.new_num !== scope.row.wdtnew_num ? 'red' : '' }" >{{ scope.row.wdtnew_num }}</span>
        </template>

        <template slot="state" slot-scope="scope">
          <span v-if="scope.row.state === 0">未处理</span>
          <span v-if="scope.row.state === 1">已处理</span>
          <span v-if="scope.row.state === 2">已完成</span>
        </template>

      </CommonTable>

    </div>

    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleDetail(activeTableRow)">
          <span>查看明细</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.id" :is-custom="true" :custom-data="customData" api-log-type="DiffDealLog" title="操作日志" show-type="text" />
        </el-dropdown-item>
      </div>
    </Contextmenu>

    <el-dialog :visible.sync="dialogTableVisibleDetail" :append-to-body="true" :close-on-click-modal="false" :title="titleName" width="1700px">
      <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
        <el-tab-pane label="全部" name="first">
          <MiddleDetailDiff ref="MiddleDetailDiff1" :detail-data="detailData" :height="height-50" @handlerCloseDialogDetail="handlerCloseDialogDetail" />
        </el-tab-pane>
        <el-tab-pane label="出库" name="second">
          <MiddleDetailDiff ref="MiddleDetailDiff2" :detail-data="detailData" :height="height-50" @handlerCloseDialogDetail="handlerCloseDialogDetail" />
        </el-tab-pane>
        <el-tab-pane label="入库" name="third">
          <MiddleDetailDiff ref="MiddleDetailDiff3" :detail-data="detailData" :height="height-50" @handlerCloseDialogDetail="handlerCloseDialogDetail" />
        </el-tab-pane>

      </el-tabs>
    </el-dialog>
  </div>
</template>
<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import Log from '@/components/Log'
import {
  QueryDifferenceHistory
} from '@/api/systemOperation'
import { GetWarehouseList, GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Contextmenu from '@/components/Contextmenu'
import MiddleDetailDiff from './MiddleDetailDiff'
import CommonTable from '@/components/CommonTable'
export default {
  name: 'InventoryLedgerList',
  components: { AdvancedSearch, CommonTable, Contextmenu, MiddleDetailDiff, Log },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default: Number
    }
  },
  data() {
    return {
      tableKey: 0,
      listQuery: {
        page_size: 50,
        page_no: 1
      }, // 搜索条件
      time: [
        parseTime(
          new Date(new Date().getTime() - 1 * 24 * 60 * 60 * 1000),
          '{y}-{m}-{d}'
        ),
        parseTime(
          new Date(new Date().getTime() - 1 * 24 * 60 * 60 * 1000),
          '{y}-{m}-{d}'
        )
      ],
      wdt_diffList: [],
      warehouseTypeList: [],
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      activeTableRow: {},
      warehouseList: [],
      dialogTableVisibleDetail: false,
      detailData: {},
      titleName: null,
      activeName: 'first',
      customData: {}
    }
  },
  mounted() {
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    clearQuery() {
      this.$refs['searchForm'].resetFields()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    getList() {
      this.listLoading = true
      // const listQuery = Object.assign({}, this.listQuery)
      if (this.time && this.time.length > 0) {
        this.listQuery.start_time = this.time[0]
        this.listQuery.end_time = this.time[1]
      } else {
        this.listQuery.start_time = ''
        this.listQuery.end_time = ''
      }
      QueryDifferenceHistory(this.listQuery).then(res => {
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
    async getInfo() {
      await GetWarehouseList().then((response) => {
        if (response.data.res_status_code === '0') {
          this.warehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      await this.handleGetBaseDataByCodetype('wdt_diff_his_state', 'wdt_diffList')
      await this.handleGetBaseDataByCodetype('warehouse_type_oakornot','warehouseTypeList')
    },
    async handleGetBaseDataByCodetype(codetype, obj) {
      await GetBaseDataByCodetype({ codetype }).then(res => {
        if (res.data.res_status_code === '0') {
          this[obj] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 右键点击打开菜单
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
      this.customData = {
        goods_no: row.goods_no,
        warehouse_no: row.warehouse_no,
        process_time: row.statistic_date
      }
    },
    // 查看明细
    handleDetail(row) {
      // console.log(row)
      this.titleName = `查看明细：${'【' + row.goods_no + '】' + row.goods_name}`
      this.detailData = row
      this.$nextTick(() => {
        this.dialogTableVisibleDetail = true
      })
      setTimeout(() => {
        this.detailData.type_name = ''
        this.$refs.MiddleDetailDiff1.getList()
      }, 50)
    },

    handlerCloseDialogDetail() {
      this.dialogTableVisibleDetail = false
    },

    handleClick(tab, event) {
      if (this.activeName === 'first') {
        // 查询全部详情信息
        this.detailData.type_name = ''
        this.$refs.MiddleDetailDiff1.getList()
      } else if (this.activeName === 'second') {
        this.detailData.type_name = '出库'
        this.$refs.MiddleDetailDiff2.getList()
      } else {
        this.detailData.type_name = '入库'
        this.$refs.MiddleDetailDiff3.getList()
      }
    },
    parseTime
  }
}
</script>
<style scoped lang='scss'>
.mg_top{
  margin-top: 10px;
}

</style>

