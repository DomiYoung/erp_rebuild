<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-02-18 17:23:03
 * @LastEditors: WangQi
 * @LastEditTime: 2023-09-15 10:05:10
-->
<!-- 采购申请单list -->
<template>
  <div class="container">
    <div class="table-wrapper">
      <CommonList ref="commonList" :is-show-contextmenu="false" module-prop="erp" doc-model-prop="PlannedOrder" @listRowClick="listRowClick" >
        <template slot="listTopRightOprSlots">
          <el-button class="filter-item" icon="el-icon-plus" @click="handleCreated">创建采购申请单</el-button>
        </template>
        <template slot-scope="slotProps" slot="contextMenuListSlots">
          <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleCancellationGoodsFor(slotProps)">
            <span>作废商品</span>
          </el-dropdown-item>
        </template>
        <template slot="oprMultipleTopBtns" >
          <el-button v-waves round class="filter-item hasIcon-btn" @click="handleExport()">导出</el-button>
          <el-button v-waves :loading="pushLoading" round class="filter-item hasIcon-btn" @click="handleBatchPush()">批量推送</el-button>
        </template>
      </CommonList>
    </div>
    <CancellationGoodsFor ref="CancellationGoodsFor" :filter_query="{master_id: activeTabRow.id}" @refreshParentList="getList"/>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import BottomPopover from '@/components/BottomPopover'
import CommonTable from '@/components/CommonTable'
import CancellationGoodsFor from './components/CancellationGoodsFor'
import waves from '@/directive/waves' // Waves directive
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { number_format, addClac, deepClone, amountFormat } from '@/utils/index'
import Api from '@/api/purchaseSettlement/purchaseApplyForOrderList'

export default {
  name: 'PurchaseApplyForOrderList',
  components: {
    CommonList,
    BottomPopover,
    CommonTable,
    CancellationGoodsFor
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      docModel: 'PlannedOrder',
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        delete_ids: ''
      },
      module: 'erp',
      visible: false,
      total: 0,
      detailsList: Object.freeze([]),
      bottomPopoverHeight: 200,
      clientHeight: 680,
      detailsFieldConf: {},
      detailsListLoading: false,
      activeTabRow: {},
      pushLoading: false
    }
  },
  mounted() {},
  methods: {
    checkPermissionByMeta,
    addClac,
    deepClone,
    number_format,
    amountFormat,
    listRowClick(data) {
      this.visible = true
      this.activeTabRow = deepClone(data.row)
    },

    getList() {
      this.$refs['commonList'].getList()
    },

    handleCreated() {
      this.$router.push({
        path: '/purchaseSettlement/createApplyForPurchaseOrder',
        query: {
          flag: 1, // 1 新增, 2 编辑 3查看
          backPath: '/erp/commonList/purchaseSettlement/purchaseApplyForOrderList',
          t: +new Date(),
          parent_t: +new Date()
        }
      })
    },

    // 作废商品
    handleCancellationGoodsFor(row) {
      this.activeTabRow = row.scopeRow
      this.$nextTick(() => this.$refs['CancellationGoodsFor'].handleOpen())
    },

    /**
     * @description: 批量导出
     * @param {*}
     * @return {*}
     */

    handleExport() {
      this.$confirm(`确定批量导出?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const idList = this.$refs['commonList'].multipleData.map(item => item.id)
          Api.DownloadPlannedOrderList({ ids: idList }).then(response => {
            if (+response.data.res_status_code === 0) {
              window.open(response.data.res_content)
              this.$message({
                type: 'success',
                message: '导出成功'
              })
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {})
    },

    /**
     * @description: 批量推送
     * @param {*}
     * @return {*}
     */
    handleBatchPush() {
      const multipleData = this.$refs['commonList'].multipleData
      const flag = multipleData.every((item) => {
        return [10, 30].includes(item.push_status) && item.status > 1
      })
      if (!flag) {
        return this.$message.warning('不可推送「草稿」「审核中」状态的申请单，不可推送「推送成功」的申请单')
      }
      this.pushLoading = true
      const idList = multipleData.map(item => item.planned_no)
      Api.BatchPush(idList).then(response => {
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '推送成功'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
        this.pushLoading = false
      })
    }
  }
}
</script>
