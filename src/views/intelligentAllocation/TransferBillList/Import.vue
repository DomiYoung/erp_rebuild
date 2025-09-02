<!-- 预调拨单-导入 -->
<template>
  <div>
    <el-dialog title="导入结果" :loading="listLoading" :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" top="2vh" width="800px">
      <el-form ref="send" v-loading="loading" :rules="formrules" :model="formdata" label-position="right" label-width="120px">
        <el-alert
          :title="alertTitle"
          type="warning"
          description="确认后将更新预调拨申请单调拨数量"
          show-icon>
        </el-alert>
        <el-row>
          <h3>以下商品为本次导入数量调整商品。</h3>
        </el-row>
        <el-table stripe key="1" :data="formdata.detail_list" fit highlight-current-row header-cell-class-name="headerstyle2"  style="width: 100%;" height="400">
          <el-table-column
            label="货品名称"
            align="left"
            prop="goods_name"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.goods_name}}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="导入数量"
            align="left"
            prop="goods_name"
          >
            <template slot-scope="scope">
              <el-input-number
                :controls="false"
                :min="0"
                :precision="0"
                v-trim v-model="scope.row.goods_count"
                :class="scope.row.goods_count<scope.row.origin_count?'redc':''"
                style="width: 100%">
              </el-input-number>
            </template>
          </el-table-column>
          <el-table-column
            label="原调拨数量"
            align="left"
            prop="class_name"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.origin_count }}</span>
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submitSave()">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { SavePreTransfer } from '@/api/intelligentAllocation/transferBillList';
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import _ from 'lodash';
export default {
  name: "TransferBillImport",
  components: { Pagination, },
  directives: { waves },
  props: {
    formdata: {
      type: Object,
      default: () => {}
    },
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
      alertTitle: ''
    }
  },
  mounted() {
    
  },
  methods: {
    getInfo() {
      
    },
    // 打开弹框
    async handleOpen() {
      this.loading = true;
      this.submitLoading = false;
      this.dialogVisible = true;
      await this.getInfo();
      this.$nextTick(() => {
        this.loading = false;
        this.alertTitle = `确定要对以下${this.formdata.detail_list.length}个商品进行调拨数量调整嘛？`
      })
    },
    submitSave() {
      this.submitLoading = true;
      this.$confirm(`确定保存吗?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        SavePreTransfer(this.formdata).then(response => {
          if (response.data.res_status_code == 0) {
            this.$message({
              type: "success",
              message: "保存成功"
            });
            this.submitLoading = false;
            this.dialogVisible = false;
            this.$emit('handleGetList');
          } else {
            this.submitLoading = false;
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        })
      })
      .catch((err) => {
        console.log(err)
        this.$message({
          type: "info",
          message: "已取消操作"
        });
      });
    },
    parseTime
  },
}
</script>

<style lang="scss" scoped>
/deep/.addBorder {
  border-right: 1px solid #c6c7c8;
}
/deep/.redc {
  .el-input__inner {
    color: red;
  }
}
</style>
