<template>
  <div class="">
    <div>
      <CommonList ref="commonList" :table-height="visible?'calc(100vh - '+(bottomPopoverHeight+200)+'px)':'72vh'" module-prop="erp" doc-model-prop="QtStockoutApplyOrder" @listRowClick="listRowClick" @rightMenuOperation="rightMenuOperation">
        <template slot="contextMenuItemSlots" slot-scope="slotProps">
          <el-dropdown-item v-if="[30].includes(Number(activeTableRow.push_status))" size="mini" icon="el-icon-edit-outline" loading @click.native="handleSynchronizeAgain(slotProps)">
            <span>再次同步{{ slotProps.row.push_status }}</span>
          </el-dropdown-item>
        </template>
      </CommonList>
    </div>
    <div slot="listCustomeSlot">
      <BottomPopover v-if="visible" ref="BottomPopover" :visible.sync="visible" :height.sync="bottomPopoverHeight" :client-height.sync="clientHeight">
        <div slot="header">
          <el-tabs v-model="activeTabName" v-trim class="topTab" type="border-card">
            <el-tab-pane label="单据详情" name="details" />
            <el-tab-pane label="出库详情" name="stockOutDetails" />
            <el-tab-pane label="同步日志" name="pushLog" />
          </el-tabs>
        </div>
        <div slot="body" class="table-wrapper">
          <CommonTable
            ref="commonTable"
            :list="detailsList"
            :offset-y="clientHeight-80"
            :height="bottomPopoverHeight-30"
            :total="total"
            :table-key="activeTabName"
            :field-conf="detailsFieldConf"
            :list-loading="detailsListLoading"
            :summary-method="getDetailSummary"
            :selection="false"
            :cell-class-name="detailCellClassName"
          >
            <template slot="actual_num" slot-scope="scope">
              <span>{{ scope.row.actual_num }}</span>
            </template>
            <template slot="price" slot-scope="scope">
              <span>{{ number_format(scope.row.price,6) }}</span>
            </template>
            <template slot="totoal_amount" slot-scope="scope">
              <span>{{ amountFormat(scope.row.totoal_amount) }}</span>
            </template>
            <template slot="remark" slot-scope="scope">
              <span>{{ scope.row.remark }}</span>
            </template>
          </CommonTable>
        </div>
      </BottomPopover>
    </div>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import BottomPopover from '@/components/BottomPopover'
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { number_format, addClac, deepClone, amountFormat } from '@/utils/index'
import Apis from '@/api/commonPage/commonList.js'
import { GetStockOutDetailListById, GetPushLogInfo } from '@/api/businessInventoryManagement/qtStockoutApplyOrder'
import { GetUserListField } from '@/api/erpCommon'
import { AgainSyncStockOutOrder } from '@/api/supplyChain'

export default {
  name: 'QtStockoutApplyOrder',
  components: {
    CommonList,
    BottomPopover,
    CommonTable
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      docModel: 'QtStockoutApplyOrder',
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        delete_ids: ''
      },
      activeTableRow: {},
      visible: false,
      activeTabName: 'details',
      total: 0,
      detailsList: [],
      detailsListLoading: false,
      detailsFieldConf: {},
      bottomPopoverHeight: 200,
      clientHeight: 680,
      detailApiList: {
        'details': Apis.GetDocumentPageList,
        'stockOutDetails': GetStockOutDetailListById,
        'pushLog': GetPushLogInfo
      },
      activeTabRow: {},
      module: 'erp',
      detailFiledConf: {
        'stockOutDetails': 'Jinjia.ERP.API.Controllers.QtStockOutOrderController.GetStockOutDetailListById',
        'pushLog': 'Jinjia.ERP.API.Controllers.GetPushLogInfo'
      },
      logData: {} // 日志查询参数

    }
  },
  computed: {},
  watch: {
    'activeTabName': {
      handler: function(newVal) {
        if (newVal) {
          this.getDetailList()
          if (newVal !== 'details') {
            this.getFieldList()
          }
        }
      },
      deep: true // 深度监听
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {

  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    checkPermissionByMeta,
    addClac,
    deepClone,
    number_format,
    amountFormat,

    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },

    listRowClick(data) {
      this.visible = true
      this.activeTabName = 'details'
      this.activeTabRow = deepClone(data.row)
      this.getDetailList()
    },
    getFieldList() {
      GetUserListField({
        function_method: this.detailFiledConf[this.activeTabName]
      }).then(response => {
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
    handleSynchronizeAgain() {
      this.$confirm('是否再次同步？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const params = {
          id: this.activeTableRow.id
        }
        AgainSyncStockOutOrder(params).then(response => {
          if (+response.data.res_status_code === 0) {
            this.$message({
              type: 'success',
              message: response.data.res_message
            })
            this.getDetailList()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }).catch(() => {})
    },
    getDetailList() {
      let params = {}
      if (this.activeTabName === 'details') {
        const queryData = {
          DocModel: this.docModel,
          ...this.listQuery,
          queryName: 'QtStockoutApplyOrder.GetDetailList',
          Query: {
            id: this.activeTabRow.id,
            delete_ids: this.activeTabRow.delete_ids
          }
        }
        params = {
          module: this.module,
          params: { ...queryData }
        }
      } else {
        params = {
          id: this.activeTabRow.id
        }
      }
      this.detailsListLoading = true
      this.detailApiList[this.activeTabName] && this.detailApiList[this.activeTabName](params).then(response => {
        this.detailsListLoading = false
        if (+response.data.res_status_code === 0) {
          if (this.activeTabName === 'details') {
            this.detailsFieldConf = response.data.res_content.field_conf
            this.detailsList = response.data.res_content.data_list
          } else {
            this.detailsList = response.data.res_content
          }
          if (this.$refs.commonTable) this.$refs.commonTable.doLayout()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    detailCellClassName({ row, column, rowIndex, columnIndex }) {
      if (column.property === 'oversea_price' && this.activeTabName === 'productsDetails') {
        if (row.oversea_price > row.last_price) {
          return 'Redbg cp'
        } else if (row.oversea_price < row.last_price) {
          return 'Greenbg cp'
        } else {
          return 'Yellowbg cp'
        }
      }
    },
    // 明细列表合计
    getDetailSummary(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['actual_num'] = data.map(item => Number(item['actual_num']))
      values['actual_qty'] = data.map(item => Number(item['actual_qty']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        if (this.activeTabName === 'details') {
          switch (column.property) {
          case 'actual_num':
            sums[index] = this.sum(values['actual_num'])
            sums[index] = this.number_format(sums[index], 0)
            break
          }
        }
        if (this.activeTabName === 'stockOutDetails') {
          switch (column.property) {
          case 'actual_qty':
            sums[index] = this.sum(values['actual_qty'])
            sums[index] = this.number_format(sums[index], 0)
            break
          }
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
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
.topTab {
  /deep/.el-tabs__header{
    margin: 0;
  }
  /deep/.el-tabs__content{
    padding: 0;
  }
  /deep/.el-tabs__item{
    color: #303133;
    background-color: #fff;
    height: 30px;
    line-height: 30px;
    margin: 0;
    border-left: 1px solid #dcdfe6 !important;
  }
  /deep/.el-tabs__header .el-tabs__item:not(.is-disabled):hover{
    color: #303133;
  }
  /deep/.el-tabs__item.is-active{
    color: #303133;
    background: #D4E2F9;
  }
}
</style>
