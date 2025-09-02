<!-- 预警单-批量 -->
<template>
  <div>
    <el-dialog
      :title="title"
      :loading="listLoading"
      :visible.sync="dialogVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      top="2vh"
      width="1500px"
    >
      <el-table
        stripe
        key="1"
        :data="moreList"
        fit
        highlight-current-row
        :cell-class-name="addclass"
        :header-cell-class-name="addclass"
        style="width: 100%;"
        height="400"
      >
        <el-table-column label="操作" width="50" align="left">
          <template slot-scope="scope">
            <el-button
              type="text"
              size="mini"
              icon="el-icon-delete"
              style="color:red;font-size: 15px;"
              :disabled="moreList.length === 1"
              @click="handleDelete(scope.$index)"
            ></el-button>
          </template>
        </el-table-column>
        <el-table-column
          label="货品编码"
          align="left"
          prop="oak_goods_no"
          width="60"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.oak_goods_no }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="货品名称"
          align="left"
          width="200"
          prop="goods_name"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="分类" align="left" width="60" prop="class_name">
          <template slot-scope="scope">
            <span>{{ scope.row.class_name }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="品牌"
          align="left"
          width="100"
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
          prop="brand_type_name"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.brand_type_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="箱规" align="left" width="60" prop="quantity">
          <template slot-scope="scope">
            <span>{{ scope.row.quantity }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="调拨数量"
          align="center"
          width="90"
          prop="goods_count"
          :render-header="renderHeader"
        >
          <!-- :max="scope.row.avaliable_stock" -->
          <template slot-scope="scope">
            <el-input-number
              :controls="false"
              :min="0"
              :precision="0"
              v-trim v-model="scope.row.goods_count"
              style="width: 100%"
            >
            </el-input-number>
          </template>
        </el-table-column>
        <el-table-column
          label="状态"
          align="center"
          width="90"
          prop="label_name"
        >
          <template slot-scope="scope">
            <tag :scene="formatStatusStyle(scope.row.label_name)" size="mini">{{
              scope.row.label_name
            }}</tag>
          </template>
        </el-table-column>
        <el-table-column
          label="调入仓库"
          align="left"
          width="120"
          prop="stockin_warehouse_name"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.stockin_warehouse_name }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="需求数量"
          align="left"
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
          label="剩余库存"
          align="right"
          width="80"
          prop="remainder_stock"
          :render-header="renderHeader"
        >
          <template slot-scope="scope">
            <el-popover trigger="hover" placement="right" :open-delay="500">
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
          label="可发库存"
          align="right"
          width="80"
          prop="stockin_avaliable_num "
          :render-header="renderHeader"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.stockin_avaliable_num }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="待审核量"
          align="right"
          width="80"
          prop="stockin_order_num "
          :render-header="renderHeader"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.stockin_order_num }}</span>
          </template>
        </el-table-column>

        <el-table-column
          label="近7天销量"
          align="right"
          width="80"
          prop="stockin_seven_sales"
          :render-header="renderHeader"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.stockin_seven_sales }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="近14天销量"
          align="right"
          width="100"
          prop="stockin_fourteen_sales"
          :render-header="renderHeader"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.stockin_fourteen_sales }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="调出仓库"
          align="left"
          width="60"
          prop="stockout_warehouse_name"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.stockout_warehouse_name }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="可出库数量"
          align="right"
          width="90"
          prop="avaliable_stock"
          :render-header="renderHeader"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.avaliable_stock }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="可发库存"
          align="right"
          width="80"
          prop="stockout_avaliable_num  "
          :render-header="renderHeader"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.stockout_avaliable_num }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="待审核量"
          align="right"
          width="80"
          prop="stockout_order_num  "
          :render-header="renderHeader"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.stockout_order_num }}</span>
          </template>
        </el-table-column>

        <el-table-column
          label="近7天销量"
          align="right"
          width="80"
          prop="stockout_seven_sales"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.stockout_seven_sales }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="近14天销量"
          align="right"
          width="80"
          prop="stockout_fourteen_sales"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.stockout_fourteen_sales }}</span>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submitSave()"
          >确定</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  UpdateWarning,
  UpdateCommittedStatus
} from "@/api/intelligentAllocation/warningBillList";
import { GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import _ from "lodash";
export default {
  name: "AddWarningBillList",
  components: { Pagination },
  directives: { waves },
  props: {
    list: {
      type: Array,
      default: []
    },
    actionType: {
      type: String,
      default: ""
    },
    title: {
      type: String,
      default: ""
    }
  },
  data() {
    return {
      moreList: [],
      listLoading: false,
      submitLoading: false,
      dialogVisible: false,
      statusList: []
    };
  },
  mounted() {},
  computed: {
    formatStatusStyle(name) {
      return function(name) {
        let scene = "";
        for (let i = 0; i < this.statusList.length; i++) {
          const element = this.statusList[i];
          if (element.name == name) {
            scene = element.memo;
          }
        }
        return scene !== "" ? scene : "primary";
      };
    }
  },
  methods: {
    getInfo() {
      GetBaseDataByCodetype({ codetype: "TransferWarningLabel" }).then(res => {
        if (res.data.res_status_code == 0) {
          this.statusList = res.data.res_content;
          this.statusList.unshift({ value: "", name: "全部状态" });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
            duration: "5000"
          });
        }
      });
    },
    initList() {
      this.moreList = _.cloneDeep(this.list);
      this.moreList.forEach(item => {
        item.goods_count = item.goods_count.value;
        item.label = this.actionType;
      });
    },
    // 打开弹框
    async handleOpen() {
      this.submitLoading = false;
      this.dialogVisible = true;
      await this.getInfo();
      setTimeout(() => {
        this.initList();
      }, 400);
    },
    submitSave() {
      this.submitLoading = true;
      if (this.actionType === "committed") {
        UpdateCommittedStatus(this.moreList).then(response => {
          if (response.data.res_status_code == 0) {
            this.$message({
              type: "success",
              message: "保存成功"
            });
            this.dialogVisible = false;
            this.$emit("handleGetList");
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
            this.submitLoading = false;
          }
        });
      } else {
        UpdateWarning(this.moreList).then(response => {
          if (response.data.res_status_code == 0) {
            this.$message({
              type: "success",
              message: "保存成功"
            });
            this.dialogVisible = false;
            this.$emit("handleGetList");
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
          this.submitLoading = false;
        });
      }
    },
    handleDelete(index, list) {
      this.moreList.splice(index, 1);
    },
    addclass(row) {
      if (
        row.column.property == "label_name" ||
        row.column.property == "stockin_fourteen_sales"
      ) {
        return "addBorder headerstyle2";
      }
    },
    renderHeader(h, { column, $index }, index) {
      const fieldCode = column.property;
      const label = column.label;
      const tip = (content, label) => {
        return (
          <el-tooltip
            class="item"
            effect="dark"
            content={content}
            placement="top-start"
          >
            <span>
              <span>{label}</span>
              <i class="el-icon-info" />
            </span>
          </el-tooltip>
        );
      };
      switch (fieldCode) {
        case "goods_count":
          return tip("安全库存*储货天数-剩余库存", label);
          break;

        case "remainder_stock":
          return tip("调入仓实际有效库存+预调拨库存+在途库存", label);
          break;

        case "stockin_seven_sales":
          return tip("近7天支付单商品数量", label);
          break;

        case "stockin_fourteen_sales":
          return tip("近14天支付单商品数量", label);
          break;

        case "avaliable_stock":
          return tip("调出仓实际有效库存-调出仓安全库存", label);
          break;

        default:
          return <span>{label}</span>;
          break;
      }
    },
    parseTime
  }
};
</script>

<style lang="scss" scoped>
/deep/.addBorder {
  border-right: 1px solid #c6c7c8;
}
</style>
