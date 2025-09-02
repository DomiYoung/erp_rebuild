<!-- 预调拨单-已审核详情 -->
<template>
  <div>
    <el-dialog
      :loading="listLoading"
      :visible.sync="dialogVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="详情"
      top="2vh"
      width="800px"
    >
      <el-form
        v-loading="loading"
        ref="send"
        :rules="formrules"
        :model="formdata"
        label-position="right"
        label-width="120px"
      >
        <el-tabs v-trim v-model="activeName">
          <el-tab-pane label="预调拨单" name="first">
            <el-row>
              <el-col :span="12">
                <el-form-item label="预调拨单号" prop="order_no">
                  <span>{{ formdata.YTF_order.order_no }}</span>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="创建时间" prop="create_time">
                  <span>{{ parseTime(formdata.YTF_order.create_time) }}</span>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="调入仓库" prop="stockin_warehouse_name">
                  <span>{{ formdata.YTF_order.stockin_warehouse_name }}</span>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="调出仓库" prop="stockout_warehouse_name">
                  <span>{{ formdata.YTF_order.stockout_warehouse_name }}</span>
                </el-form-item>
              </el-col>
            </el-row>
            <el-table
              key="1"
              :data="formdata.YTF_order.detail"
              stripe
              fit
              highlight-current-row
              header-cell-class-name="headerstyle2"
              style="width: 100%;"
              height="350"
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
                label="调拨数量"
                align="right"
                width="90"
                prop="goods_count"
              >
                <template slot-scope="scope">
                  <span>{{ scope.row.goods_count }}</span>
                </template>
              </el-table-column>

              <el-table-column
                label="剩余库存"
                align="right"
                width="60"
                prop="stockin_safety_stock"
              >
                <template slot-scope="scope">
                  <span>{{ scope.row.stockin_safety_stock }}</span>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="调拨单" name="second">
            <el-row>
              <el-col :span="12">
                <el-form-item label="调拨单号" prop="order_no">
                  <span>{{ formdata.TF_order.order_no }}</span>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="制单时间" prop="create_time">
                  <span>{{ parseTime(formdata.TF_order.create_time) }}</span>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="调入仓库" prop="stockin_warehouse_name">
                  <span>{{ formdata.TF_order.stockin_warehouse_name }}</span>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="调出仓库" prop="stockout_warehouse_name">
                  <span>{{ formdata.TF_order.stockout_warehouse_name }}</span>
                </el-form-item>
              </el-col>
            </el-row>
            <el-table
              key="2"
              :data="formdata.TF_order.detail"
              stripe
              fit
              highlight-current-row
              header-cell-class-name="headerstyle2"
              style="width: 100%;"
              height="350"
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
              <el-table-column label="货品名称" align="left" prop="goods_name">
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
                align="right"
                width="90"
                prop="goods_count"
              >
                <template slot-scope="scope">
                  <span>{{ scope.row.goods_count }}</span>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="出库单" name="third">
            <el-row>
              <el-col :span="12">
                <el-form-item label="出库单号" prop="order_no">
                  <span>{{ formdata.CK_order.order_no }}</span>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="出库时间" prop="create_time">
                  <span>{{ parseTime(formdata.CK_order.create_time) }}</span>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="调入仓库" prop="stockin_warehouse_name">
                  <span>{{ formdata.CK_order.stockin_warehouse_name }}</span>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="调出仓库" prop="stockout_warehouse_name">
                  <span>{{ formdata.CK_order.stockout_warehouse_name }}</span>
                </el-form-item>
              </el-col>
            </el-row>
            <el-table
              key="3"
              :data="formdata.CK_order.detail"
              stripe
              fit
              highlight-current-row
              header-cell-class-name="headerstyle2"
              style="width: 100%;"
              height="350"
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
              <el-table-column label="货品名称" align="left" prop="goods_name">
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
                label="条形码"
                align="right"
                width="90"
                prop="barcode"
              >
                <template slot-scope="scope">
                  <span>{{ scope.row.barcode }}</span>
                </template>
              </el-table-column>
              <el-table-column
                label="出库数量"
                align="right"
                width="90"
                prop="goods_count"
              >
                <template slot-scope="scope">
                  <span>{{ scope.row.goods_count }}</span>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="入库单" name="fourth">
            <el-row>
              <el-col :span="12">
                <el-form-item label="入库单号" prop="order_no">
                  <span>{{ formdata.RK_order.order_no }}</span>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="入库时间" prop="create_time">
                  <span>{{ parseTime(formdata.RK_order.create_time) }}</span>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="调入仓库" prop="stockin_warehouse_name">
                  <span>{{ formdata.RK_order.stockin_warehouse_name }}</span>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="调出仓库" prop="stockout_warehouse_name">
                  <span>{{ formdata.RK_order.stockout_warehouse_name }}</span>
                </el-form-item>
              </el-col>
            </el-row>
            <el-table
              key="4"
              :data="formdata.RK_order.detail"
              stripe
              fit
              highlight-current-row
              header-cell-class-name="headerstyle2"
              style="width: 100%;"
              height="350"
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
              <el-table-column label="货品名称" align="left" prop="goods_name">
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
                label="条形码"
                align="right"
                width="90"
                prop="barcode"
              >
                <template slot-scope="scope">
                  <span>{{ scope.row.barcode }}</span>
                </template>
              </el-table-column>
              <el-table-column
                label="入库数量"
                align="right"
                width="90"
                prop="goods_count"
              >
                <template slot-scope="scope">
                  <span>{{ scope.row.goods_count }}</span>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
        </el-tabs>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">关闭</el-button>
        <!-- <el-button type="primary" :disabled="submitLoading" @click="submitSave()">撤回</el-button> -->
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  UpdateStatus,
  QueryPreTransfer
} from '@/api/intelligentAllocation/transferBillList'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import _ from 'lodash'
export default {
  name: 'TransferBillDetail',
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
      formrules: {},
      formdata: {
        CK_order: {},
        RK_order: {},
        TF_order: {},
        YTF_order: {}
      },
      activeName: 'first'
    }
  },
  mounted() {},
  methods: {
    getInfo() {},
    getDetail() {
      QueryPreTransfer({ id: this.rowdata.id }).then(res => {
        if (res.data.res_status_code == 0) {
          this.formdata = res.data.res_content
          this.loading = false
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
      })
    },
    // 打开弹框
    async handleOpen() {
      this.loading = true
      this.submitLoading = false
      this.dialogVisible = true
      this.$nextTick(async() => {
        await this.getInfo()
        await this.getDetail()
      })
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
