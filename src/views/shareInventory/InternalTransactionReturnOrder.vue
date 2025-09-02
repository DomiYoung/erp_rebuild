<template>
  <!-- 内部交易退货订单 -->
  <div class="">
    <div>
      <div>
        <CommonList ref="commonList" :summary-method="summaryMethod" :table-height="visible?'calc(100vh - '+(bottomPopoverHeight+200)+'px)':'72vh'" module-prop="erp" doc-model-prop="ShareInventoryInternalRefund" @listRowClick="listRowClick" />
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
  name: 'InternalTransactionReturnOrder',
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
      docModel: 'ShareInventoryInternalRefund',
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
      queryName: 'DetailList'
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
          refund_no: this.activeTabRow.refund_no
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
      values['goods_amount'] = data.map(item => Number(item['goods_amount'])) // 退货总金额
      values['rmb_goods_amount'] = data.map(item => Number(item['rmb_goods_amount'])) // 退货总金额￥

      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'goods_amount':
            sums[index] = this.sum(values['goods_amount'])
            break
          case 'rmb_goods_amount':
            sums[index] = this.sum(values['rmb_goods_amount'])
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
