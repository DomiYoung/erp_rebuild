<!-- 预调拨单-拆单/合单详情 -->
<template>
  <div>
    <el-dialog
      :loading="listLoading"
      :visible.sync="dialogVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="详情"
      top="2vh"
      width="1350px"
    >
      <el-form
        v-loading="loading"
        ref="send"
        :rules="formrules"
        :model="detailRowdata"
        label-position="right"
        label-width="120px"
      >
        <el-row>
          <el-col :span="8">
            <el-form-item label="预调拨单号" prop="order_no">
              <span>{{ detailRowdata.order_no }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="调入仓库" prop="stockin_warehouse_name">
              <span>{{ detailRowdata.stockin_warehouse_name }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="调出仓库" prop="stockout_warehouse_name">
              <span>{{ detailRowdata.stockout_warehouse_name }}</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-table
          key="1"
          :data="detailRowdata.detail_list"
          :cell-class-name="addclass"
          :header-cell-class-name="addclass"
          stripe
          fit
          highlight-current-row
          style="width: 100%;"
          height="400"
        >
          <el-table-column
            label="货品编码"
            align="left"
            prop="wdt_spec_no"
            width="60"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.wdt_spec_no }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="货品名称"
            align="left"
            width="300"
            prop="goods_name"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.goods_name }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="分类"
            align="left"
            width="60"
            prop="class_name"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.class_name }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="品牌"
            align="left"
            width="120"
            prop="brand_name"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.brand_name }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="是否总代"
            align="left"
            width="60"
            prop="is_ZD"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.is_ZD }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="所属部门"
            align="left"
            width="60"
            prop="dept_name"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.dept_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="箱规" align="left" width="60" prop="quantity">
            <template slot-scope="scope">
              <span>{{ scope.row.quantity }}</span>
            </template>
          </el-table-column>
          <el-table-column
            :render-header="renderHeader"
            label="调拨数量"
            align="center"
            width="90"
            prop="goods_count"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.goods_count }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="需求数量"
            align="right"
            width="60"
            prop="demand_goods_count "
          >
            <template slot-scope="scope">
              <span>{{ scope.row.demand_goods_count }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="安全库存"
            align="right"
            width="60"
            prop="stockin_safety_stock"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.stockin_safety_stock }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="可发库存"
            align="right"
            width="60"
            prop="stockin_avaliable_num "
          >
            <template slot-scope="scope">
              <span>{{ scope.row.stockin_avaliable_num }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="待审核量"
            align="right"
            width="60"
            prop="stockin_order_num "
          >
            <template slot-scope="scope">
              <span>{{ scope.row.stockin_order_num }}</span>
            </template>
          </el-table-column>
          <el-table-column
            :render-header="renderHeader"
            label="剩余库存"
            align="right"
            width="90"
            prop="remainder_stock"
          >
            <template slot-scope="scope">
              <el-popover :open-delay="500" trigger="hover" placement="right">
                <p>可发库存:{{ scope.row.stockin_avaliable_stock }}</p>
                <p>采购在途:{{ scope.row.stockin_purchase_count }}</p>
                <p>调拨在途:{{ scope.row.stockin_transfer_count }}</p>
                <p>锁定库存:{{ scope.row.pretransfer_count }}</p>
                <div slot="reference" class="name-wrapper">
                  <span class="primarycolor cp">{{
                    scope.row.remainder_stock
                  }}</span>
                </div>
              </el-popover>
            </template>
          </el-table-column>
          <el-table-column
            :render-header="renderHeader"
            label="近7天销量"
            align="right"
            width="90"
            prop="stockin_seven_sales"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.stockin_seven_sales }}</span>
            </template>
          </el-table-column>
          <el-table-column
            :render-header="renderHeader"
            label="近14天销量"
            align="right"
            width="90"
            prop="stockin_fourteen_sales"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.stockin_fourteen_sales }}</span>
            </template>
          </el-table-column>
          <el-table-column
            :render-header="renderHeader"
            label="可出库数量"
            align="right"
            width="90"
            prop="avaliable_stock"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.avaliable_stock }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="可发库存"
            align="right"
            width="60"
            prop="stockout_avaliable_num  "
          >
            <template slot-scope="scope">
              <span>{{ scope.row.stockout_avaliable_num }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="待审核量"
            align="right"
            width="60"
            prop="stockout_order_num  "
          >
            <template slot-scope="scope">
              <span>{{ scope.row.stockout_order_num }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="近7天销量"
            align="right"
            width="90"
            prop="stockout_seven_sales"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.stockout_seven_sales }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="近14天销量"
            align="right"
            width="90"
            prop="stockout_fourteen_sales"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.stockout_fourteen_sales }}</span>
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button
          v-if="detailType == 'split'"
          :loading="submitLoading"
          type="primary"
          @click="submitSplitBill()"
        >拆单</el-button
        >
        <el-button
          v-if="detailType == 'combine'"
          :loading="submitLoading"
          type="primary"
          @click="submitCombineBill()"
        >合并</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  SavePreTransfer,
  GetPreTransfer,
  SpiltPreTransfer,
  GetPreTransferDetail
} from '@/api/intelligentAllocation/transferBillList'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import _ from 'lodash'
export default {
  name: 'SplitAndCombine',
  components: { Pagination },
  directives: { waves },
  props: {
    detailRowdata: {
      type: Object,
      default: () => {}
    },
    detailType: {
      type: String,
      default: ''
    },
    combineBillFormdata: {
      type: Object,
      default: () => {}
    },
    splitBillFormdata: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      moreList: [],
      loading: false,
      listLoading: false,
      submitLoading: false,
      dialogVisible: false,
      statusList: [],
      formrules: {}
    }
  },
  mounted() {},
  methods: {
    // 详情列表 GetPreTransferDetail
    PreTransferDetail(a) {
      this.loading = true
      this.listQuery.status = 0
      this.listQuery.stockin_warehouse_no = this.formdata.stockin_warehouse_no
      this.listQuery.stockout_warehouse_no = this.formdata.stockout_warehouse_no
      GetPreTransferDetail(a).then(response => {
        if (response.data.res_status_code == 0) {
          this.loading = false
          this.formdata.detail_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },
    getInfo() {},
    // 打开弹框
    async handleOpen() {
      this.loading = true
      this.submitLoading = false
      this.dialogVisible = true
      await this.getInfo()
      this.$nextTick(() => {
        this.loading = false
      })
    },
    // 拆单提交
    submitSplitBill() {
      this.submitLoading = true
      SpiltPreTransfer(this.splitBillFormdata).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '保存成功',
            duration: '5000'
          })
          this.dialogVisible = false
          this.$emit('handleCloseDialog')
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
        this.submitLoading = false
      })
    },
    // 合单保存
    submitCombineBill() {
      this.submitLoading = true
      SpiltPreTransfer(this.combineBillFormdata).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '保存成功',
            duration: '5000'
          })
          this.dialogVisible = false
          this.dialogSplitBillVisible = false
          this.$emit('handleCloseDialog')
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
        this.submitLoading = false
      })
    },
    addclass(row) {
      if (
        row.column.property == 'goods_count' ||
        row.column.property == 'stockin_fourteen_sales'
      ) {
        return 'addBorder headerstyle2'
      }
    },
    renderHeader(h, { column, $index }, index) {
      const fieldCode = column.property
      const label = column.label
      const tip = (content, label) => {
        return (
          <el-tooltip
            class='item'
            effect='dark'
            content={content}
            placement='top-start'
          >
            <span>
              <span>{label}</span>
              <i class='el-icon-info' />
            </span>
          </el-tooltip>
        )
      }
      switch (fieldCode) {
        case 'goods_count':
          return tip('安全库存*储货天数-剩余库存', label)
          break

        case 'remainder_stock':
          return tip('调入仓实际有效库存+预调拨库存+在途库存', label)
          break

        case 'stockin_seven_sales':
          return tip('近7天支付单商品数量', label)
          break

        case 'stockin_fourteen_sales':
          return tip('近14天支付单商品数量', label)
          break

        case 'avaliable_stock':
          return tip('调出仓实际有效库存-调出仓安全库存', label)
          break

        default:
          return <span>{label}</span>
          break
      }
    },
    parseTime
  }
}
</script>

<style lang="scss" scoped>
/deep/.addBorder {
  border-right: 1px solid #c6c7c8;
}
</style>
