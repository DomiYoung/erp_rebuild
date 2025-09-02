<!--
 * @Descripttion: 旺店通入库详情
 * @version:
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: etong
 * @LastEditTime: 2020-12-04 17:43:48
-->
<template>
  <div>
    <el-table
      ref="table"
      :key="0"
      :summary-method="getSum"
      :data="formdata.detail_list"
      show-summary
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle2"
      class="tableStyle2">
      <el-table-column label="备案编号" width="120" prop="sku_no" align="left">
        <template slot-scope="scope">
          <span> {{ scope.row.sku_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="货品名称" prop="product_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.product_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="货区货架" width="140" prop="goods_stock_num" align="left">
        <template slot-scope="scope">
          <div
            v-html="switchWord( {
              'key': 'position_no',
              'origin': scope.row.down_position_no,
              'destination': scope.row.put_position_no,
              'row': scope.row,
          } )"></div>
        </template>
      </el-table-column>
      <el-table-column label="货区类型" width="100" prop="goods_stock_num" align="left">
        <template slot-scope="scope">
          <div
            v-html="switchWord(
              {
                'key': 'stock_area_type',
                'origin': scope.row.down_stock_area_type,
                'destination': scope.row.put_stock_area_type,
                'row': scope.row,
          })"></div>
        </template>
      </el-table-column>
      <el-table-column label="数量" width="80" sortable prop="change_qty" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.change_qty }}</span>
        </template>
      </el-table-column>
      <el-table-column label="待推旺店通" width="120" sortable prop="push_wdt_qty" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.push_wdt_qty }}</span>
        </template>
      </el-table-column>
      <el-table-column label="原收货单号" width="120" prop="stockin_no" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.stockin_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="批次号" width="180" prop="batch_no" align="left">
        <template slot-scope="scope">
          <div
            v-html="switchWord( {
              'key': 'batch_no',
              'origin': scope.row.old_batch_no,
              'destination': scope.row.batch_no,
              'row': scope.row,
          } )"></div>
        </template>
      </el-table-column>
      <el-table-column label="生产日期" width="120" prop="old_production_date" align="left">
        <template slot-scope="scope">
          <div
            v-html="switchWord( {
              'key': 'production_date',
              'origin': scope.row.old_production_date,
              'destination': scope.row.production_date,
              'row': scope.row,
              'type': 'Time'
          } )"></div>
        </template>
      </el-table-column>
      <el-table-column label="效期" width="120" prop="old_expired_date" align="left">
        <template slot-scope="scope">
          <div
            v-html="switchWord( {
              'key': 'expired_date',
              'origin': scope.row.old_expired_date,
              'destination': scope.row.expired_date,
              'row': scope.row,
              'type': 'Time'
          } )"></div>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
import '@/styles/bhStockControl/index.scss'
import APIS from '@/api/bhStockControl/stockInChangesDetail'
import { GetBaseDataByCondition, GetWarehouseList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat, addClac } from '@/utils/index'
import CommonTable from '@/components/CommonTable'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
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
      default: () => {}
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      fieldConf: {},
      slotProps: {} // commonTable点击右键回传的当前条对应的所有数据
    }
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    // this.getInfo();
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  destroyed() {},
  methods: {
    addClac,
    checkPermissionByMeta,
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList() {
      this.listLoading = true
      APIS.GetStockChangeDetailSku({
        stockchangeNo: this.$route.query.id,
        ...listQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.fieldConf = response.data.res_content.field_conf
          this.$nextTick(() => {
            this.$refs.table && this.$refs.table.doLayout()
          })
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
     * @param {*} origin 源
     * @param {*} destination 目的
     * @return {*}
     */
    switchWord(data) {
      const { origin, destination, row, type = 'String', key } = data
      let str = ''
      switch (type) {
        case 'Time':
          if (origin === destination) {
            if (!origin) return
            str = `<span>${parseTime(origin, '{y}-{m}-{d}')}</span>`
          } else {
            str += `<p><span>来源：${
              origin ? parseTime(origin, '{y}-{m}-{d}') : ''
            }</span></p>`
            str += `<p><span>目的：${
              destination ? parseTime(destination, '{y}-{m}-{d}') : ''
            }</span></p>`
          }
          break
        default:
          const isSpecial = key === 'stock_area_type'
          if (origin === destination) {
            str = `<span>${(isSpecial
              ? row.down_stock_area_type_name
              : origin) || ''}</span>`
          } else {
            str = `<p><span class=${row.down_stock_area_type}>来源：${(isSpecial
              ? row.down_stock_area_type_name
              : origin) || ''}</span></p><p><span class=${
              row.put_stock_area_type
            }>目的：${(isSpecial
              ? row.put_stock_area_type_name
              : destination) || ''}</span></p>`
          }
          break
      }
      return str
    },
    /**
     * @description: 总计
     * @param {type}
     * @return {type}
     */
    getSum(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['change_qty'] = data.map(item => Number(item['change_qty']))
      values['push_wdt_qty'] = data.map(item => Number(item['push_wdt_qty']))

      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'change_qty':
            sums[index] = this.sum(values['change_qty'])
            break
          case 'push_wdt_qty':
            sums[index] = this.sum(values['push_wdt_qty'])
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
}
</script>
<style lang='scss' scoped>
a {
  color: rgb(66, 185, 131);
  text-decoration: underline;
}
</style>
