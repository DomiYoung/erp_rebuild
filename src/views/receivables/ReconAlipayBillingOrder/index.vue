<!--
 * @Descripttion: 红人广告验收
 * @Author: etong
 * @Date: 2022-04-27 15:38:25
 * @LastEditors: WangQi
 * @LastEditTime: 2022-05-10 09:38:19
-->
<template>
  <div>
    <CommonList
      ref="commonList"
      :module-prop="module"
      doc-model-prop="ReconAlipayBillingOrder"
      @rightMenuOperation="rightMenuOperation"
    >
      <template slot="listTopRightOprSlots">
        <el-button
          class="filter-item primary-btn hasIcon-btn"
          round
          :loading="loading"
          type="primary"
          @click="handleUpdate()"
          >更新单号</el-button
        >
      </template>
      <template slot="contextMenuListSlots">
        <el-dropdown-item
          size="mini"
          icon="el-icon-document"
          @click.native="handleSupplementary(activeTableRow)"
        >
          <span>补充单号</span>
        </el-dropdown-item>
      </template>
    </CommonList>
    <!-- 更新单号弹框 -->
    <el-dialog
      :visible.sync="updateDialogVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      title="补充单号"
      width="20%"
    >
      <!-- 输入框：原始单号 -->
      <el-form :model="updateForm" ref="updateForm" label-width="100px">
        <el-form-item label="补充单号" prop="originalOrderNo">
          <el-input
            v-model="updateForm.originalOrderNo"
            placeholder="请输入补充单号"
          ></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="updateDialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSubmit">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import CommonList from "@/views/commonPage/commonList";
import { SyncOrder, SetOrder } from "@/api/receivables/closingRecords";
export default {
  name: "ReconAlipayBillingOrderList",
  components: {
    CommonList
  },
  props: {},
  data() {
    return {
      module: "recon",
      activeTableRow: {},
      loading: false,
      updateDialogVisible: false,
      updateForm: {
        originalOrderNo: ""
      }
    };
  },
  methods: {
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row;
    },

    // 更新单号
    handleUpdate() {
      this.loading = true;
      SyncOrder()
        .then(response => {
          if (response.data.res_status_code === "0") {
            this.$message.success("更新单号成功");
            this.$refs.commonList.getList();
          } else {
            this.$message.error(response.data.res_message);
          }
        })
        .finally(() => {
          this.loading = false;
        });
    },

    // 补充单号
    handleSupplementary() {
      this.updateDialogVisible = true;
    },

    // 提交补充单号
    handleSubmit() {
      // 必填校验
      const params = {
        id: this.activeTableRow.id,
        order_id: this.updateForm.originalOrderNo
      };
      SetOrder(params).then(response => {
        if (response.data.res_status_code === "0") {
          this.$message.success("补充单号成功");
          this.$refs.commonList.getList();
        } else {
          this.$message.error(response.data.res_message);
        }
      })
      .finally(() => {
        this.updateDialogVisible = false;
      });
    }
  }
};
</script>
<style lang="scss" scoped></style>
