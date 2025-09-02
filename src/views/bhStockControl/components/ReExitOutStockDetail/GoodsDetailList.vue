<!--
 * @Descripttion: 货品详情
 * @version:
 * @Author: cc
 * @Date: 2020-10-27 11:33:20
 * @LastEditors: etong
 * @LastEditTime: 2020-12-02 14:43:01
-->
<template>
  <div>
    <el-table
      ref="table"
      :key="0"
      :summary-method="getSum"
      :data="formdata.skus"
      show-summary
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle2"
      class="tableStyle2">
      <el-table-column type="index" prop="index" width="40" align="center" label=" "/>
      <el-table-column label="货品编号" width="120" sortable prop="goods_no" align="left">
        <template slot-scope="scope">
          <span> {{ scope.row.goods_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="备案编号" width="120" sortable prop="sku_no" align="left">
        <template slot-scope="scope">
          <span> {{ scope.row.sku_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="货品名称" prop="goods_name" sortable align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="货品货架" prop="position_no" sortable width="200" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.position_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="原收货单号" prop="stockin_no" sortable width="120" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.stockin_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="批次号" width="180" sortable prop="batch_no" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.batch_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="效期" width="80" prop="expired_date" align="left">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.expired_date, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="出库数" width="80" sortable prop="out_qty" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.out_qty }}</span>
        </template>
      </el-table-column>
      <el-table-column label="已推旺店通数量" width="120" sortable prop="push_num" align="right">
        <template slot-scope="scope">
          <span :class="scope.row.push_num!==scope.row.out_qty?'addcolor bold':'bold'">{{ scope.row.push_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新时间" width="140" prop="update_time" align="left">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.update_time) }}</span>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
import Apis from '@/api/bhStockControl/reExitDetail'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import { parseTime, amountFormat, deepClone, addClac } from '@/utils/index'
export default {
  name: 'GoodsDetailList',
  components: {
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    formdata: {
      type: Object,
      default: {}
    }
  },
  data() {
    return {}
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {

  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.$nextTick(() => {
      this.$refs.table && this.$refs.table.doLayout()
    })
  },
  destroyed() {},
  methods: {
    parseTime,
    addClac,
    /**
         * @description: 总计
         * @param {type}
         * @return {type}
         */
    getSum(param) {
      const {
        columns,
        data
      } = param
      const sums = []
      const values = {}
      values['push_num'] = data.map(item => Number(item['push_num']))
      values['out_qty'] = data.map(item => Number(item['out_qty']))
      values['sku_no'] = data.map(item => item['sku_no'])

      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'sku_no':
            sums[index] = this.sumType(values['sku_no'])
            break
          case 'out_qty':
            sums[index] = this.sum(values['out_qty'])
            break
          case 'push_num':
            sums[index] = this.sum(values['push_num'])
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
    },
    /**
         * @description: 区分货品种类
         * @param {*}
         * @return {*}
         */
    sumType(val) {
      var setData = new Set()
      if (val.length > 0) {
        let i = 0
        while (i < val.length) {
          val[i] && setData.add(val[i])
          i++
        }
        return setData.size + '种'
      } else {
        return 0 + '种'
      }
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
a {
  color: rgb(66, 185, 131);
  text-decoration: underline;
}
</style>
