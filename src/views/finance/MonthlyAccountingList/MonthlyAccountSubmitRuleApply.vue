<!-- 月度账务列表-查看 -->
<template>
  <div>
    <!-- 店铺账单 -->
    <el-dialog title="提交规则申请" :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" width="600px">
          <el-form v-loading="loading" ref="send" :rules="rules" :model="formdata" label-position="top">
            <el-form-item label="确认提交申请？请填写你的规则名称" prop="rule_name">
              <el-input v-trim v-model="formdata.rule_name" placeholder="请输入规则名称" style="width: 80%" />
            </el-form-item>
          </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="btnLoading">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { SubmissionRuleApplication } from '@/api/onlineCelebrity/monthlyAccountingList';
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import _ from 'lodash';
export default {
  name: "MonthlyAccountSubmitRuleApply",
  components: { },
  directives: { waves },
  props: {
    row: {
      type: Object
    }
  },
  data() {
    return {
      detailId: "",
      dialogVisible: false, // 申请付款
      loading: false,
      btnLoading: false,
      formdata: {
        rule_name: ''
      },
      rules: {
        rule_name: [{required: true, message: '请填写规则名', trigger: blur}]
      },
    }
  },
  created() {
    // 获取信息
    this.getInfo();
  },
  methods: {
    getInfo() { },
    getList() {
      this.$emit('getList');
    },
    getDetail() {
      this.$emit('getDetail');
    },
    handleVisible() {
      this.dialogVisible = true;
      this.formdata.id = this.row.id;
      this.$nextTick(() => {
        this.$refs['send'].resetFields();
      })
    },
    // 确定为最终版本
    handleSubmit(row) {
      this.$refs['send'].validate(valid => {
        if(valid) {
          this.btnLoading = true;
          SubmissionRuleApplication(this.formdata).then(res => {
            if(res.data.res_status_code == 0) {
              this.dialogVisible = false;
              this.btnLoading = false;
              this.getList();
              this.getDetail();
              this.$message({
                type: 'success',
                message: '保存成功'
              }); 
            } else {
              this.btnLoading = false;
              this.$message({
                type: 'error',
                message: res.data.res_message
              }); 
            }
          })
        }else {
          return false;
        }
      })
    },
    parseTime,
  }
}
</script>