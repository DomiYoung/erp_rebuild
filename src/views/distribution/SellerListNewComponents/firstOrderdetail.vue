<template>
  <div id="launchArea" class="launchArea">
    <el-dialog :visible.sync="visible" :append-to-body="true" title="分销商信息" top="2vh" width="75%">
      <div class="contentDetail">
        <div>
          <span>客户网名：</span>
          <el-input v-trim v-model="cusNetName" type="text" style="width: 400px" class="filter-item" disabled/>
        </div>
        <el-row>
          <p style="font-weight: 700">联系方式</p>
          <el-table
            v-loading="listLoading1"
            ref="table"
            :key="tableKey"
            :data="listContact"
            :height="200"
            border
            fit
            stripe
            highlight-current-row
            style="width: 100%"
            header-cell-class-name="headerstyle"
          >
            <el-table-column label="客户网名" width="220" prop="seller_nickname" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.seller_nickname }}</span>
              </template>
            </el-table-column>
            <el-table-column label="收件人" width="150" prop="receiver_name" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.receiver_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="手机" width="180" prop="receiver_mobile" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.receiver_mobile | capitalPhone }}</span>
              </template>
            </el-table-column>
            <el-table-column label="收件地址" prop="receiver_address" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.receiver_address }}</span>
              </template>
            </el-table-column>
          </el-table>
        </el-row>
        <el-row :gutter="10">
          <p style="font-weight: 700">首次下单SKU</p>
          <el-table
            v-loading="listLoading2"
            ref="table"
            :key="tableKey"
            :data="listPurBrand"
            :height="300"
            border
            fit
            stripe
            highlight-current-row
            style="width: 100%"
            header-cell-class-name="headerstyle"
          >
            <el-table-column label="订单号" width="140" prop="trade_no" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.trade_no }}</span>
              </template>
            </el-table-column>
            <el-table-column label="商品名称" min-width="200" prop="goods_name" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.goods_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="商品编码" width="120" prop="goods_no" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.goods_no }}</span>
              </template>
            </el-table-column>
            <el-table-column label="首次下单日期" width="160" prop="min_pay_time" align="center">
              <template slot-scope="scope">
                <span v-if="scope.row.min_pay_time != '0001-01-01T00:00:00'">{{ parseTime(scope.row.min_pay_time, '{y}-{m}-{d}') }}</span>
              </template>
            </el-table-column>
            <el-table-column label="商品单价" width="120" prop="price" align="right">
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.price) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="商品数量" width="120" prop="actual_num" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.actual_num }}</span>
              </template>
            </el-table-column>
            <el-table-column label="商品总额" width="120" prop="paid" align="right">
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.paid) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="业务员" prop="salesman_name" width="120" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.salesman_name }}</span>
              </template>
            </el-table-column>
          </el-table>
        </el-row>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">关 闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetEarliestGoodsListBySeller, // 首次下单sku
  GetReceiverListBySeller
} from '@/api/distribution'
import { parseTime, amountFormat } from '@/utils/index'
export default {
  name: 'FirstOrderdetail',
  components: {
    // 组件的引用
  },
  props: {
    // 父辈向子辈传参
    rows: {
      type: Object,
      default: Object
    }
  },
  data() {
    return {
      visible: false,
      tableKey: 0,
      listLoading1: false,
      listLoading2: false,
      cusNetName: '', // 客户网名
      listContact: [], // 联系方式
      listPurBrand: [] // 已购品牌
    }
  },
  computed: {
    // 计算属性
  },
  watch: {
    // 监测变化
  },
  created() {
    // 实例被创建之后时干些事情
  },
  mounted() {
    // 页面进入时加载内容时干些事情
    this.visible = true
    this.cusNetName = this.rows.seller_shop
    this.handleGetReceiver(this.cusNetName)
    this.handleGetBuyBrandListBySeller(this.cusNetName)
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  methods: {
    // 方法
    parseTime,
    amountFormat,
    // 联系方式的请求
    handleGetReceiver(seller_nickname) {
      this.listLoading1 = true
      GetReceiverListBySeller({
        seller_nickname,
        seller_nickname_equal: seller_nickname,
        group_by_key: 'brand'
      }).then(res => {
        this.listLoading1 = false
        if (res.data.res_status_code === '0') {
          this.listContact = res.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    // 首次下单sku
    handleGetBuyBrandListBySeller(seller_nickname) {
      this.listLoading2 = true
      GetEarliestGoodsListBySeller({
        seller_nickname,
        seller_nickname_equal: seller_nickname,
        group_by_key: 'brand'
      }).then(res => {
        this.listLoading2 = false
        if (res.data.res_status_code === '0') {
          this.listPurBrand = res.data.res_content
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
<style scoped lang='scss'>
</style>
