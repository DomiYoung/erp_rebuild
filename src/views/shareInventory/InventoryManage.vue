<template>
  <!-- 库存管理 -->
  <div class="">
    <div>
      <div>
        <CommonList ref="commonList" :summary-method="summaryMethod" :table-height="visible?'calc(100vh - '+(bottomPopoverHeight+200)+'px)':'72vh'" module-prop="erp" doc-model-prop="ShareInventoryStockManagerment" @listRowClick="listRowClick" />
      </div>
      <div slot="listCustomeSlot">
        <BottomPopover v-if="visible" ref="BottomPopover" :visible.sync="visible" :height.sync="bottomPopoverHeight" :client-height.sync="clientHeight">
          <div slot="header">
            <el-tabs v-trim v-model="activeTabName" class="topTab" type="border-card">
              <el-tab-pane label="详情" name="details"/>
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
              :list-loading="detailsListLoading" />
          </div>
        </BottomPopover>
      </div>
    </div>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import CommonTable from '@/components/CommonTable'
import BottomPopover from '@/components/BottomPopover'
import Apis from '@/api/commonPage/commonList.js'
import waves from '@/directive/waves' // Waves directive
import { deepClone, addClac } from '@/utils/index'
export default {
  name: 'InventoryManage',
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
      docModel: 'ShareInventoryStockManagerment',
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      },
      module: 'erp',
      activeTabRow: {},
      multipleSelection: [],
      visible: false,
      activeTabName: 'details',
      total: 0,
      detailsList: [],
      detailsListLoading: false,
      detailsFieldConf: {},
      bottomPopoverHeight: 200,
      clientHeight: 680,
      detailApiList: {
        'details': Apis.GetDocumentPageList
      },
      queryName: 'StockManagermentDetail'
    }
  },
  computed: {},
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
    listRowClick(data) {
      this.activeTabName = 'details'
      this.activeTabRow = deepClone(data.row)
      this.getDetailList()
    },
    getDetailList() {
      this.visible = true
      let params = {}
      const queryData = {
        DocModel: this.docModel,
        QueryName: this.queryName,
        Query: {
          goods_no: this.activeTabRow.goods_no
        },
        ...this.listQuery
      }
      params = {
        module: this.module,
        params: { ...queryData }
      }
      this.detailsListLoading = true
      this.detailApiList[this.activeTabName] && this.detailApiList[this.activeTabName](params).then(response => {
        this.detailsListLoading = false
        if (+response.data.res_status_code === 0) {
          this.detailsFieldConf = response.data.res_content.field_conf
          this.detailsList = response.data.res_content.data_list
          if (this.$refs.commonTable) this.$refs.commonTable.doLayout()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    addClac,
    /**
     * @description: 总计
     * @param {type}
     * @return {type}
     */
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['actual_stock'] = data.map(item => Number(item['actual_stock'])) // 可发库存
      values['total_cost'] = data.map(item => Number(item['total_cost'])) // 总成本
      values['purchase_num'] = data.map(item => Number(item['purchase_num'])) // 采购在途
      values['transfer_num'] = data.map(item => Number(item['transfer_num'])) // 调拨在途

      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'actual_stock':
            sums[index] = this.sum(values['actual_stock'])
            break
          case 'total_cost':
            sums[index] = this.sum(values['total_cost'])
            break
          case 'purchase_num':
            sums[index] = this.sum(values['purchase_num'])
            break
          case 'transfer_num':
            sums[index] = this.sum(values['transfer_num'])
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
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
</style>
