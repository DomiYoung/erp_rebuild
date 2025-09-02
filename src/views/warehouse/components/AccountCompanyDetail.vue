<template>
    <div>
        <el-row style="padding:20px">
            <el-col :span="24">
                <el-card shadow="hover">
                    <div slot="header" class="flex_between_center">
                        <span>账户信息明细</span>
                    </div>
                    <el-form v-loading="loading" ref="ruleForm" :model="formdata" :rules="rules" label-width="130px" class="demo-ruleForm">
                        <el-row>
                            <el-col :span="6">
                                <el-form-item label="账户编号" prop="account_no">
                                    <el-input v-trim v-model="id" disabled placeholder="账户编号" />
                                </el-form-item>
                            </el-col>
                            <el-col :span="6">
                                <el-form-item label="公司名称" prop="company_name">
                                    <el-input v-trim v-model="formdata.company_name" placeholder="公司名称" />
                                </el-form-item>
                            </el-col>
                            <el-col :span="6">
                                <el-form-item label="联系人" prop="contact_person">
                                    <el-input v-trim v-model="formdata.contact_person" placeholder="联系人" />
                                </el-form-item>
                            </el-col>
                             <el-col :span="6">
                                <el-form-item label="联系电话" prop="mobile">
                                    <el-input v-trim v-model="formdata.mobile" placeholder="联系电话" />
                                </el-form-item>
                            </el-col>
                            <el-col :span="6">
                                 <el-form-item label="邮箱" prop="e_mail">
                                    <el-input v-trim v-model="formdata.e_mail" placeholder="邮箱" />
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <div class="detail_bottom">
                            <el-col :span="24" class="pd20_0 flex_center_center">
                                <back :t="parent_t" link="accountList" />
                                <el-button type="primary" style="margin: 0 0 0 30px;" @click="submitForm('ruleForm')">提交</el-button>
                                <el-button type="danger" style="margin: 0 0 0 30px;" @click="submitClose('ruleForm')">停用</el-button>
                            </el-col>
                        </div>
                    </el-form>
                </el-card>
            </el-col>
        </el-row>
    </div>
</template>

<script>
import { GetAgencyInfo, SaveAgencyInfo } from "@/api/account";
import waves from "@/directive/waves"; // Waves directive
import Back from "@/components/Back";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "AccountCompanyDetail",
  directives: { waves },
  components: { Back, Pagination },
  data() {
    return {
      formdata: {},
      loading: false,

      parent_t: this.$route.query.parent_t
    };
  },
  computed: {
    rules: function() {
      const rules = {
        account_name: [
          {
            required: true,
            message: "请输入账户名称",
            trigger: "blur"
          }
        ],
        clearing_type: [
          {
            required: true,
            message: "请选择结算类别",
            trigger: "blur"
          }
        ],
        sel_shop_list: [
          {
            required: true,
            message: "请选择结算店铺",
            trigger: "blur"
          }
        ]
      };
      return rules;
    }
  },
  created() {
    // 获取信息
    this.getInfo();
    if (this.$route.query.account_no) {
      this.id = this.$route.query.account_no;
      this.getDetail();
    }
  },
  methods: {
    getDetail() {
      this.loading = true;
      GetAgencyInfo({
        account_no: this.id
      }).then(response => {
        this.loading = false;
        if (response.data.res_status_code == 0) {
          if (response.data.res_content) {
            this.formdata = response.data.res_content.agency_info;
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },

    getInfo() {},

    // 保存
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          var data = {};
          data = this.formdata;

          this.$confirm("确认提交?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning"
          })
            .then(() => {
              SaveAgencyInfo(this.formdata).then(response => {
                if (response.data.res_status_code == 0) {
                  this.$message({
                    type: "success",
                    message: "保存成功"
                  });
                  this.$store.dispatch("delView", this.$route);
                  this.$router.push({
                    name: "accountList",
                    query: {
                      t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
                    }
                  });
                } else {
                  this.$message({
                    type: "error",
                    message: response.data.res_message
                  });
                }
              });
            })
            .catch(() => {
              this.$message({
                type: "info",
                message: "已取消"
              });
            });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    }
  }
};
</script>
<style scoped>
.demo-ruleForm {
  margin: 40px 0 0 0;
}
.upload_image {
  width: 50px;
  height: 50px;
}
</style>
