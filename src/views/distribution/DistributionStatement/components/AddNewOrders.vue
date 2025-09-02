<template>
  <el-dialog :visible.sync="dialogVisable" :close-on-click-modal="false" :append-to-body="true" title="新增订单" width="1100px" top="10vh">
    <el-form :inline="true" :model="formdata" class="filter-form">
      <el-form-item>
        <el-input v-trim v-model="formdata.jyNo" clearable placeholder="JY单号" />
      </el-form-item>
      <el-form-item>
        <el-input v-trim v-model="formdata.tkNo" clearable placeholder="TK单号"/>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" class="primary-btn" icon="el-icon-search" @click="handleFilter"/>
      </el-form-item>
    </el-form>
    <div class="mg_bom_10">
      <el-button>已选择{{ multipleSelection.length }}/{{ list.length }}</el-button>
      <el-button class="primary-btn" type="primary" @click="handleSave">批量添加</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      id="goodDetail"
      ref="table"
      :key="999"
      :data="list"
      class="tableStyle2"
      border
      fit
      stripe
      highlight-current-row
      header-cell-class-name="headerstyle2"
      height="500"
      @selection-change="handleSelectionChange">
      <el-table-column label="" align="center" width="40" prop="index" type="selection"/>
      <el-table-column label="订单号" align="left" width="120px" prop="trade_no"/>
      <el-table-column label="退换单号" prop="order_no" align="left" width="120px" />
      <el-table-column label="店铺" align="left" prop="shop_name" width="150px"/>
      <el-table-column label="发货仓库" align="left" prop="send_warehouse_name"/>
      <el-table-column label="退货入库仓" align="left" prop="return_warehouse_name" width="150px"/>
      <el-table-column label="金额" align="left" prop="amount"/>
      <el-table-column label="物流单号" align="left" prop="logistics_no"/>
      <el-table-column label="发货时间" align="left" prop="stockout_time" width="150px"/>
    </el-table>

  </el-dialog>
</template>
<script>
import { deepClone } from '@/utils/index'
import waves from '@/directive/waves'
export default {
  name: 'AddNewOrders',
  components: {
  },
  directives: {
    waves
  },
  props: {
    // 删除数据集合
    deleteOrderList: {
      type: Array,
      default: () => []
    }

  },
  data() {
    return {
      list: [],
      listLoading: false,
      dialogVisable: false,
      multipleSelection: [],
      formdata: {
        jkNo: '',
        tkNo: ''
      },
      tradeNoMap: new Map(), // 存储 trade_no 映射的哈希表
      orderNoMap: new Map() // 存储 order_no 映射的哈希表

    }
  },
  methods: {
    deepClone,

    /**
     * @description: 打开新增订单
     * @param {*} query
     * @return {*}
     */
    handleOpen() {
      this.dialogVisable = true
      this.$set(this, 'multipleSelection', [])
      this.$set(this, 'formdata', {
        jyNo: '',
        tkNo: ''
      })
      this.$nextTick(() => {
        // 初始化 list 和 originalList
        this.list = [...this.deleteOrderList]
        this.originalList = [...this.list]

        // 清空哈希表，防止重复数据
        this.tradeNoMap.clear()
        this.orderNoMap.clear()

        // 构建 tradeNoMap 和 orderNoMap 哈希表
        this.list.forEach(item => {
          // 处理 trade_no 映射
          if (!this.tradeNoMap.has(item.trade_no)) {
            this.tradeNoMap.set(item.trade_no, [])
          }
          this.tradeNoMap.get(item.trade_no).push(item)

          // 处理 order_no 映射
          if (!this.orderNoMap.has(item.order_no)) {
            this.orderNoMap.set(item.order_no, [])
          }
          this.orderNoMap.get(item.order_no).push(item)
        })
      })
    },

    selectInit(row, index) {
      return true
    },

    /**
     * @description: 勾选框选中事件
     * @param {*} query
     * @return {*}
     */
    handleSelectionChange(val) {
      this.multipleSelection = val
    },

    /**
     * @description: 批量添加
     * @param {*} query
     * @return {*}
     */
    handleSave() {
      this.dialogVisable = false
      this.$emit('getNewOrderData', this.multipleSelection)
      // this.$emit('clearDeleteOrderList')
    },
    /**
     * @description: 处理 JY 和 TK 单号的模糊查询，支持逗号分隔的多选筛选功能。
     */
    handleFilter() {
      const jyNoList = this.getFilteredNoList(this.formdata.jyNo)
      const tkNoList = this.getFilteredNoList(this.formdata.tkNo)

      if (this.isNoFilter(jyNoList, tkNoList)) {
        this.resetList()
        return
      }

      let filteredResults = this.filterByJyNo(jyNoList)

      if (tkNoList.length > 0) {
        filteredResults = this.filterByTkNo(tkNoList, filteredResults, jyNoList.length > 0)
      }

      this.updateList(filteredResults)
    },

    /**
     * @description: 根据输入字符串分割并过滤空值，返回单号列表
     * @param {String} noString 输入的单号字符串
     * @return {Array} 过滤后的单号列表
     */
    getFilteredNoList(noString) {
      return noString.split(/[,，]/).map(no => no.trim()).filter(Boolean)
    },

    /**
     * @description: 判断 JY 和 TK 单号列表是否均为空
     * @param {Array} jyNoList JY 单号列表
     * @param {Array} tkNoList TK 单号列表
     * @return {Boolean} 两个列表是否均为空
     */
    isNoFilter(jyNoList, tkNoList) {
      return jyNoList.length === 0 && tkNoList.length === 0
    },

    /**
     * @description: 重置列表为原始列表
     */
    resetList() {
      this.list = [...this.originalList]
    },

    /**
     * @description: 根据 JY 单号列表筛选数据
     * @param {Array} jyNoList JY 单号列表
     * @return {Set} 根据 JY 单号筛选的结果集合
     */
    filterByJyNo(jyNoList) {
      const filteredResults = new Set()
      if (jyNoList.length > 0) {
        jyNoList.forEach(no => {
          if (this.tradeNoMap.has(no)) {
            this.tradeNoMap.get(no).forEach(item => filteredResults.add(item))
          }
        })
      }
      return filteredResults
    },

    /**
     * @description: 根据 TK 单号列表筛选数据，并与 JY 筛选结果取交集
     * @param {Array} tkNoList TK 单号列表
     * @param {Set} filteredResults 初步筛选结果集合
     * @param {Boolean} hasJyFilter 是否已经进行 JY 筛选
     * @return {Set} 最终筛选的结果集合
     */
    filterByTkNo(tkNoList, filteredResults, hasJyFilter) {
      const tkFilteredResults = new Set()
      tkNoList.forEach(no => {
        if (this.orderNoMap.has(no)) {
          this.orderNoMap.get(no).forEach(item => {
            if (!hasJyFilter || filteredResults.has(item)) {
              tkFilteredResults.add(item)
            }
          })
        }
      })
      return tkFilteredResults
    },

    /**
     * @description: 更新最终筛选结果到列表
     * @param {Set} filteredResults 最终筛选结果集合
     */
    updateList(filteredResults) {
      this.list = Array.from(filteredResults)
    }

  }
}
</script>
