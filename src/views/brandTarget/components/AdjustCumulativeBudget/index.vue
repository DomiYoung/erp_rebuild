<template>
  <div>
    <!-- 调整累积预算 -->
    <el-dialog
      title="调整累积预算"
      @close="handleClose"
      :visible.sync="dialogVisible"
      :append-to-body="true"
      style="width: 100%;"
      :close-on-click-modal="false"
    >
      <el-table
        ref="table"
        :data="gridData"
        :key="0"
        style="width:100%;"
        border
        fit
        highlight-current-row
        header-cell-class-name="headerstyle2"
        show-summary
        :summary-method="getSummaries"
        v-loading="listLoading"
      >
        <el-table-column type="index" width="50" label=" "></el-table-column>
        <el-table-column
          prop="brand_name"
          label="品牌"
          width="200"
          header-align="center"
        ></el-table-column>
        <el-table-column
          v-if="adjustType == 1"
          key="1"
          :label="
            `${gridData[0] ? gridData[0].adjust_month : ''}月剩余预算`
          "
          header-align="center"
        >
          <el-table-column
            prop="media_surplus_budget"
            label="媒介推广"
            align="right"
          >
            <template slot-scope="scope">
              <span>
                {{ number_format(scope.row.media_surplus_budget) }}
              </span>
            </template>
          </el-table-column>
          <el-table-column
            prop="live_surplus_budget"
            label="直播"
            align="right"
          >
            <template slot-scope="scope">
              <span>
                {{ number_format(scope.row.live_surplus_budget) }}
              </span>
            </template>
          </el-table-column>
        </el-table-column>
        <el-table-column
          v-if="adjustType == 1"
          key="2"
          :label="
            `调整到${gridData[0] ? gridData[0].adjust_month + 1 : ''}月预算`
          "
          header-align="center"
        >
          <el-table-column label="作废预算" prop="cancel_quota" align="right">
            <template slot-scope="scope">
              <span>{{
                formatNum(
                  scope.row.media_surplus_budget +
                    scope.row.live_surplus_budget -
                    scope.row.next_month_media_quota -
                    scope.row.next_month_live_quota
                )
              }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="媒介推广"
            prop="next_month_media_quota"
            align="right"
          >
            <template slot-scope="scope">
              <el-input-number
                :controls="false"
                name="next_media"
                v-trim v-model.number="scope.row.next_month_media_quota"
                :min="0"
                :max="
                  scope.row.media_surplus_budget + scope.row.live_surplus_budget
                "
                @blur="onBlur($event, scope.row)"
              ></el-input-number>
            </template>
          </el-table-column>
          <el-table-column
            label="直播"
            prop="next_month_live_quota"
            align="right"
          >
            <template slot-scope="scope">
              <el-input-number
                :controls="false"
                name="next_live"
                v-trim v-model.number="scope.row.next_month_live_quota"
                :min="0"
                :max="
                  scope.row.media_surplus_budget + scope.row.live_surplus_budget
                "
                @blur="onBlur($event, scope.row)"
              ></el-input-number>
            </template>
          </el-table-column>
        </el-table-column>
        <el-table-column
          v-if="adjustType == 4"
          key="3"
          prop="media_surplus_budget"
          :label="
            `${gridData[0] ? gridData[0].adjust_month : ''}月剩余站内预算`
          "
          align="right"
        >
          <template slot-scope="scope">
            <span>
              {{ number_format(scope.row.media_surplus_budget) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column
          v-if="adjustType == 4"
          key="4"
          prop="next_month_media_quota"
          :label="
            `调整到${gridData[0] ? gridData[0].adjust_month+1 : ''}月预算`
          "
          align="right"
        >
          <template slot-scope="scope">
            <el-input-number
              :controls="false"
              name="next_media"
              v-trim v-model.number="scope.row.next_month_media_quota"
              :min="0"
              :max="
                scope.row.media_surplus_budget - scope.row.cancel_quota
              "
              @blur="onBlur($event, scope.row)"
            ></el-input-number>
          </template>
        </el-table-column>
        <el-table-column
          v-if="adjustType == 4"
          key="5"
          prop="cancel_quota"
          label="作废预算"
          align="right"
        >
          <template slot-scope="scope">
            <span>
              {{ number_format(scope.row.cancel_quota) }}
            </span>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-alert
          style="display:inline"
          :closable="false"
          title="调整月预算不能大于上月剩余预算"
          type="info"
          show-icon>
        </el-alert>
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="submitData" :loading="loading"
          >提 交</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetAddBudgetAdjustData,
  SubmitAddBudgetAdjustData
} from "@/api/brandTarget/brandBudgetAdjustment";
import { number_format } from "@/utils/index";

export default {
  name: "adjustCumulativeBudget",
  props: {
    ids: {
      type: String
    },
    // 审批id
    approvalId: {
      type: Number
    },
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    adjustType:{
      type: Number // 1站外 4站内
    }
  },
  data() {
    return {
      dialogVisible: false,
      gridData: [],
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        ids: "",
        approval_id: undefined
      },
      listLoading: false,
      loading: false,
      sum: undefined,
      nextSum: undefined
    };
  },
  methods: {
    formatNum(num) {
      return parseInt(num) < 0 ? 0 : this.number_format(num);
    },
    // 弹窗打开
    async handleOpenDialog() {
      this.dialogVisible = true;
      this.listLoading = true;
      this.listQuery.ids = this.ids;
      this.listQuery.approval_id = this.approval_id;
      let listQuery = Object.assign({}, this.listQuery);
      if (listQuery.sync_status) {
        listQuery.sync_status = listQuery.sync_status.join(",");
      }
      const res = await GetAddBudgetAdjustData(listQuery);
      if (res.data.res_status_code == 0) {
        this.gridData = res.data.res_content.data_list;
        this.gridData.forEach(value => {
          if(this.adjustType == 1){
            value.cancel_quota =
              value.media_surplus_budget +
              value.live_surplus_budget -
              value.next_month_media_quota -
              value.next_month_live_quota;
          }else if(this.adjustType == 4){
            value.cancel_quota = 
              value.media_surplus_budget -
              value.next_month_media_quota 
          }
        });
        if (this.$refs.table) {
          this.$refs.table.bodyWrapper.scrollTop = 0;
          this.$refs.table.doLayout()
        }
      } else {
        this.$message.error(res.data.res_message);
      }
      this.listLoading = false;
    },
    // 关闭弹框
    handleClose() {
      this.dialogVisible = false;
      this.$emit("handleBeforeClose");
    },
    // 关闭弹框前事件
    handleBeforeClose() {
      this.$emit("handleBeforeClose");
    },
    getResult(obj) {
      if (obj.cancel_quota < 0) obj.cancel_quota = 0;
      if(this.adjustType == 1){
        this.sum = +obj.media_surplus_budget + +obj.live_surplus_budget;
        this.nextSum =
          +obj.next_month_media_quota +
          +obj.next_month_live_quota +
          +obj.cancel_quota;
      }else if(this.adjustType == 4){
        this.sum = +obj.media_surplus_budget;
        this.nextSum =
          +obj.next_month_media_quota +
          +obj.cancel_quota;
      }
    },
    onBlur(e, item) {
      if (!item.next_month_media_quota)
        item.next_month_media_quota = 0;
      if (!item.next_month_live_quota)
        item.next_month_live_quota = 0;
      this.gridData.forEach(value => {
        if(this.adjustType == 1){
          value.cancel_quota =
            value.media_surplus_budget +
            value.live_surplus_budget -
            value.next_month_media_quota -
            value.next_month_live_quota;
        }else if(this.adjustType == 4){
          item.next_month_media_quota = e.target.value
          item.cancel_quota = 
            item.media_surplus_budget -
            item.next_month_media_quota 
        }
      });
      this.getResult(item);
      if (this.sum >= this.nextSum) return;
      this.$message.warning("调整月预算不能大于上月剩余预算");
      e.target.focus();
    },
    getSummaries(param) {
      const { columns, data } = param;
      let sums = [];
      columns.forEach((column, index) => {
        if (index === 1) {
          sums[index] = "总计";
          return;
        }
        const values = data.map(item => Number(item[column.property]));
        if (index !== 0 && index !== 1) {
          sums[index] = values.reduce((prev, curr) => {
            const value = Number(curr);
            if (!isNaN(value)) {
              return prev + curr;
            } else {
              return prev;
            }
          }, 0);
          sums[index];
        }
      });
      sums = sums.map((item, index) => {
        if (typeof item === "string" && index === 1) return "总计";
        return this.number_format(item);
      });
      return sums;
    },
    // 提交信息
    async submitData() {
      if (this.sum < this.nextSum) return;
      this.loading = true;
      const response = await SubmitAddBudgetAdjustData(this.gridData);
      if (response.data.res_status_code == 0) {
        this.$message.success("提交成功");
        this.dialogVisible = false;
        this.$parent.ids = "";
        this.$parent.approval_id = undefined;
        this.$parent.getList();
      } else {
        this.$message.error(response.data.res_message);
      }
      this.loading = false;
    },
    number_format
  }
};
</script>

<style lang="scss" scoped>
/deep/ {
  .el-input {
    width: 94%;
  }
  .el-input .el-input__inner {
    text-align: right;
  }
}
</style>
