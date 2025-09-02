<!-- 预调拨单-作废/撤销详情 -->
<template>
  <div>
    <el-dialog :loading="listLoading" :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="详情" top="2vh" width="1350px">
      <el-form v-loading="loading" ref="send" :rules="formrules" :model="rowdata" label-position="right" label-width="120px">
        <el-row>
          <el-col :span="6">
            <el-form-item label="预调拨单号" prop="order_no">
              <span>{{ rowdata.order_no }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="调入仓库" prop="stockin_warehouse_name">
              <span>{{ rowdata.stockin_warehouse_name }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="调出仓库" prop="stockout_warehouse_name">
              <span>{{ rowdata.stockout_warehouse_name }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item :label="rowdata.status==9?'作废时间':'撤销时间'" prop="update_time_yyyymmdd">
              <span>{{ rowdata.update_time_yyyymmdd }}</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-table key="1" :data="rowdata.detail_list" :cell-class-name="addclass" :header-cell-class-name="addclass" stripe fit highlight-current-row style="width: 100%;" height="400">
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
                  <span class="primarycolor cp">{{ scope.row.remainder_stock }}</span>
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
        <el-button :loading="submitLoading" type="primary" @click="submitSave()">撤回</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { UpdateStatus } from '@/api/intelligentAllocation/transferBillList'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import _ from 'lodash'
export default {
  name: 'TransferBillFinishDetail',
  components: { Pagination },
  directives: { waves },
  props: {
    rowdata: {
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
  mounted() {

  },
  methods: {
    getInfo() {

    },
    // 打开弹框
    async handleOpen() {
      this.submitLoading = false
      this.dialogVisible = true
      await this.getInfo()
    },
    submitSave() {
      this.submitLoading = true
      this.$confirm(`确定撤回吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const myrow = _.cloneDeep(this.rowdata)
        myrow.status = 0
        UpdateStatus([myrow]).then(response => {
          if (response.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '保存成功'
            })
            this.submitLoading = false
            this.dialogVisible = false
            this.$emit('handleGetList')
          } else {
            this.submitLoading = false
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      })
        .catch((err) => {
          console.log(err)
          this.$message({
            type: 'info',
            message: '已取消操作'
          })
        })
    },
    addclass(row) {
      if (row.column.property == 'goods_count' || row.column.property == 'stockin_fourteen_sales') {
        return 'addBorder headerstyle2'
      }
    },
    renderHeader(h, { column, $index }, index) {
      const fieldCode = column.property
      const label = column.label
      const tip = (content, label) => {
        return (
          <el-tooltip class='item' effect='dark' content={content} placement='top-start'>
            <span><span>{label}</span>
              <i class='el-icon-info'></i></span>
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
