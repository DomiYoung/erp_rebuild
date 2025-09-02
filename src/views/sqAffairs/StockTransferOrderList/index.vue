<!--
 * @Descripttion: 调拨单管理
 * @Author: etong
 * @Date: 2021-12-22 17:46:06
 * @LastEditors: WangQi
 * @LastEditTime: 2022-01-10 15:10:10
-->
<template>
  <div>
    <div class="app-container padding-10-container">
      <div class="filter-container">
        <el-date-picker v-trim v-model="listQuery.create_time_from" type="date" style="width:150px" value-format="yyyy-MM-dd" placeholder="创建时间起" />
        <el-date-picker v-trim v-model="listQuery.create_time_to" type="date" style="width:150px" value-format="yyyy-MM-dd 23:59:59" placeholder="创建时间止" />
        <el-select v-trim v-model="listQuery.from_warehouse_no" class="wth_150" clearable filterable placeholder="选择源仓库">
          <el-option v-for="item in fromWarehouseList" :key="item.code" :label="item.name" :value="item.code"/>
        </el-select>
        <el-select v-trim v-model="listQuery.to_warehouse_no" class="wth_150" clearable filterable placeholder="选择目标仓库">
          <el-option v-for="item in toWarehouseList" :key="item.code" :label="item.name" :value="item.code"/>
        </el-select>
        <el-select v-trim v-model="listQuery.status" class="wth_150" clearable filterable placeholder="选择状态">
          <el-option v-for="item in baseInfo.StockTransferOrderStatus" :key="item.value" :label="item.name" :value="item.value"/>
        </el-select>
        <el-input v-trim v-model="listQuery.transfer_no" placeholder="旺店通调拨单号" clearable filterable class="wth_150" @keyup.enter.native="handleFilter" />
        <el-input v-trim v-model="listQuery.wdt_spec_no" placeholder="旺店通商品编码" clearable filterable class="wth_150" @keyup.enter.native="handleFilter" />
        <el-input v-trim v-model="listQuery.goods_name" placeholder="商品名称" clearable filterable class="wth_150" @keyup.enter.native="handleFilter" />
        <el-button v-waves type="primary" icon="el-icon-search" @click="handleFilter"/>
        <!-- <el-button v-waves class="primary-btn fr" round type="primary" @click="pushGoodsTransfer">一键调拨</el-button> -->
      </div>
      <CommonTable
        :list-query="listQuery"
        :field-conf-method="'Jinjia.ERP.API.Controllers.WdtStockTransferOrderController.GetWdtStockTransferOrderList'"
        :list="list"
        :total="total"
        :list-loading="listLoading"
        :height="visible?'calc(100vh - '+(bottomPopoverHeight+200)+'px)':'72vh'"
        @refresh="getList"
        @rowClick="rowClick"
        @rightMenuOperation="rightMenuOperation"
      />
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item size="mini">
            <span @click="handleDownLoad(activeTableRow)">下载调拨明细</span>
          </el-dropdown-item>
        </div>
      </Contextmenu>
    </div>
    <BottomPopover v-if="visible" ref="BottomPopover" :visible.sync="visible" :height.sync="bottomPopoverHeight" :client-height.sync="clientHeight">
      <div slot="header">
        <el-tabs v-trim v-model="activeTabName" class="bottom-popover-tab" type="border-card">
          <el-tab-pane label="调拨单详情" name="wdtStockTransferOrderDetail"/>
          <el-tab-pane label="出库单详情" name="wdtStockOutOrderDetail"/>
          <el-tab-pane label="入库单详情" name="wdtStockInOrderDetail"/>
          <el-tab-pane label="操作日志" name="operationLog"/>
        </el-tabs>
      </div>
      <div slot="body" class="table-wrapper">
        <CommonTable
          ref="commonTable"
          :list="detailsList"
          :offset-y="clientHeight-80"
          :height="bottomPopoverHeight-30"
          :total="detailTotal"
          :table-key="activeTabName"
          :field-conf-method="detailFnMethod"
          :list-loading="detailsListLoading"
          :selection="false" />
      </div>
    </BottomPopover>
  </div>
</template>
<script>
import Api from '@/api/sqAffair/stockTransferOrderList'
import { GetBaseData } from '@/api/common'
import CommonTable from '@/components/CommonTable'
import BottomPopover from '@/components/BottomPopover'
import waves from '@/directive/waves'
import Contextmenu from '@/components/Contextmenu'

export default {
  name: 'StockTransferOrderList',
  directives: {
    waves
  },
  components: {
    CommonTable,
    BottomPopover,
    Contextmenu
  },
  data() {
    return {
      total: 0,
      listQuery: {
        page_size: 50,
        page_no: 1
        // status: '62'
      },
      listLoading: false,
      list: [],
      fromWarehouseList: [], // 源仓库下拉列表
      toWarehouseList: [], // 目标仓库下拉列表
      baseInfo: {},
      activeTableRow: {},
      visible: false, // 是否显示底部详情
      activeTabName: 'wdtStockTransferOrderDetail',
      detailTotal: 0,
      detailsList: [],
      detailsListLoading: false,
      bottomPopoverHeight: 200,
      clientHeight: 680,
      detailFnMethod: '',
      detailApiList: {
        'wdtStockTransferOrderDetail': Api.GetWdtStockTransferOrderDetailList,
        'wdtStockOutOrderDetail': Api.GetWdtStockOutOrderDetailList,
        'wdtStockInOrderDetail': Api.GetWdtStockInOrderDetailList,
        'operationLog': Api.GetTransferOrderPeriodList
      },
      fieldFnNameList: {
        'wdtStockTransferOrderDetail': 'Jinjia.ERP.API.Controllers.WdtStockTransferOrderController.GetWdtStockTransferOrderDetailList',
        'wdtStockOutOrderDetail': 'Jinjia.ERP.API.Controllers.WdtStockTransferOrderController.GetWdtStockOutOrderDetailList',
        'wdtStockInOrderDetail': 'Jinjia.ERP.API.Controllers.WdtStockTransferOrderController.GetWdtStockInOrderDetailList',
        'operationLog': 'Jinjia.ERP.API.Controllers.WdtStockTransferOrderController.GetTransferOrderPeriodList'
      }
    }
  },
  watch: {
    activeTabName: {
      handler: function(newVal, oldVal) {
        if (newVal) {
          this.$set(this, 'detailFnMethod', this.fieldFnNameList[newVal])
          if (this.activeTableRow.transfer_id) this.getDetailList()
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {
    this.getInfo()
    this.getList()
  },
  methods: {
    getInfo() {
      GetBaseData({
        codetypes:
          'StockTransferOrderStatus'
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
      Api.GetWdtStockTransferFromWarehouse().then(res => {
        if (res.data.res_status_code === '0') {
          this.fromWarehouseList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      Api.GetWdtStockTransferToWarehouse().then(res => {
        if (res.data.res_status_code === '0') {
          this.toWarehouseList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取列表
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      Api.GetWdtStockTransferOrderList({
        ...this.listQuery,
        ...tableListQuery
      }).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取详情列表
    getDetailList() {
      let params = {}
      if (this.activeTabName === 'wdtStockTransferOrderDetail') {
        params = {
          transfer_id: this.activeTableRow.transfer_id
        }
      } else {
        params = {
          transfer_no: this.activeTableRow.transfer_no
        }
      }
      this.detailsListLoading = true
      this.detailApiList[this.activeTabName] && this.detailApiList[this.activeTabName]({ ...params }).then(response => {
        this.detailsListLoading = false
        if (+response.data.res_status_code === 0) {
          this.detailsList = response.data.res_content
          this.$refs.commonTable && this.$refs.commonTable.doLayout()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 一键调拨
    pushGoodsTransfer() {
      const conMsg = `此操作会生成将<span style="color:#F61010">无锡退货仓</span>内当前全部良品调拨至<span style="color:#F61010">无锡新</span>的调拨单，是否继续执行？`
      this.$confirm(`${conMsg}`, '无锡退货仓调拨', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        dangerouslyUseHTMLString: true,
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            Api.PushGoodsTransfer().then(res => {
              if (res.data.res_status_code === '0') {
                this.$message({
                  type: 'success',
                  message: '调拨成功!'
                })
              } else {
                this.$alert(`${res.data.res_message}`, '调拨异常', {
                  showConfirmButton: false
                }).catch(() => {})
              }
              instance.confirmButtonLoading = false
            })
          }
          done()
        }
      }).catch(() => {})
    },
    rowClick(childProps) {
      const { row } = childProps
      this.activeTableRow = row
      this.visible = true
      this.getDetailList()
    },
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.activeTableRow = row
    },
    handleDownLoad(row) {
      Api.DownloadWdtStockTransferInfo({ transfer_no: row.transfer_no }).then(res => {
        if (+res.data.res_status_code === 0) {
          window.open(res.data.res_content)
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

