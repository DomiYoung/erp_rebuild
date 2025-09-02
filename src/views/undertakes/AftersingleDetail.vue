<template>
    <div>
        <el-row style="padding:20px">
            <el-col :span="24">
                <el-card shadow="hover">
                    <div slot="header" class="flex_between_center">
                        <span>售后详情</span>
                        <div>
                            <el-button size="mini" @click="AmountCalc(1)">
                                <svg-icon style="margin:0 10px 0 0" icon-class="calculate" />计算</el-button>
                        </div>
                    </div>
                    <el-form v-if="formdata.trade" :model="formdata" :rules="rules" ref="ruleForm" label-width="130px" class="demo-ruleForm">
                        <el-row>
                            <el-col :span="6">
                                <el-form-item label='旺店通单号' prop='trade_no'>
                                    <el-input disabled placeholder='旺店通单号' v-trim v-model='formdata.trade.trade_no'></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="6">
                                <el-form-item label='下单人' prop='buyer_nick'>
                                    <el-input disabled placeholder='下单人' v-trim v-model='formdata.trade.buyer_nick'></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="6">
                                <el-form-item label='仓库' prop='warehouse_name'>
                                    <el-input disabled placeholder='仓库' v-trim v-model='formdata.trade.warehouse_name'></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="6">
                                <el-form-item label='店铺' prop='shop_name'>
                                    <el-input disabled placeholder='店铺' v-trim v-model='formdata.trade.shop_name'></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="6">
                                <el-form-item label='申请状态' prop='status'>
                                    <el-select disabled v-trim v-model='formdata.afterservice.status' clearable placeholder='申请状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                                        <el-option v-for="item in status" :key="item.value" :label="item.label" :value="item.value">
                                        </el-option>
                                    </el-select>
                                    <!-- <el-input disabled placeholder='申请状态' v-trim v-model='formdata.afterservice.status'></el-input> -->
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row>
                            <el-col :span="6">
                                <el-form-item label='缙嘉承担成本' prop='jj_amount'>
                                    <el-input disabled placeholder='缙嘉承担成本' v-trim v-model='formdata.afterservice.jj_amount'></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="6">
                                <el-form-item label='缙嘉承担税费' prop='jj_tax'>
                                    <el-input disabled placeholder='缙嘉承担税费' v-trim v-model='formdata.afterservice.jj_tax'></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="6">
                                <el-form-item label='缙嘉承担运费' prop='jj_freight'>
                                    <el-input disabled placeholder='缙嘉承担运费' v-trim v-model='formdata.afterservice.jj_freight'></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="6">
                                <el-form-item label='缙嘉承担总数' prop='jj_total'>
                                    <el-input disabled placeholder='缙嘉承担总数' v-trim v-model='formdata.afterservice.jj_total'></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="6">
                                <el-form-item label='店铺承担成本' prop='shop_amount'>
                                    <el-input disabled placeholder='店铺承担成本' v-trim v-model='formdata.afterservice.shop_amount'></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="6">
                                <el-form-item label='店铺承担税费' prop='shop_tax'>
                                    <el-input disabled placeholder='店铺承担税费' v-trim v-model='formdata.afterservice.shop_tax'></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="6">
                                <el-form-item label='店铺承担运费' prop='shop_freight'>
                                    <el-input disabled placeholder='店铺承担运费' v-trim v-model='formdata.afterservice.shop_freight'></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="6">
                                <el-form-item label='店铺承担总数' prop='shop_total'>
                                    <el-input disabled placeholder='店铺承担总数' v-trim v-model='formdata.afterservice.shop_total'></el-input>
                                </el-form-item>
                            </el-col>
                        </el-row>

                        <el-table key="1" :data="formdata.goods_list" border fit stripe highlight-current-row style="width: 100%;" height="433" header-cell-class-name="headerstyle">
                            <el-table-column label="序号" type="index" prop="id" align="center">
                            </el-table-column>
                            <el-table-column label="商品编码" width="100" align="center" prop="goods_no">
                                <template slot-scope="scope">
                                    <span>{{ scope.row.goods_no }}</span>
                                </template>
                            </el-table-column>
                            <el-table-column label="商品名称" width="350" align="left" prop="goods_name">
                                <template slot-scope="scope">
                                    <span style="font-size:12px">{{ scope.row.goods_name }}</span>
                                </template>
                            </el-table-column>
                            <el-table-column label='数量' prop='actual_num' align="right">
                                <template slot-scope="scope">
                                    <span>{{ scope.row.actual_num }}</span>
                                </template>
                            </el-table-column>
                            <el-table-column label='运费' prop='freight' align="right">
                                <template slot-scope="scope">
                                    <span>{{ scope.row.freight }}</span>
                                </template>
                            </el-table-column>
                            <el-table-column label='货品成本价' prop='goods_cost' align="right">
                                <template slot-scope="scope">
                                    <span>{{ scope.row.goods_cost }}</span>
                                </template>
                            </el-table-column>
                            <el-table-column label="税" prop="tax" align="center">
                                <template slot-scope="scope">
                                    <span>{{ scope.row.tax }}</span>
                                </template>
                            </el-table-column>
                            <el-table-column label="申请售后" prop="isaplly" align="center">
                                <template slot-scope="scope">
                                    <el-select v-trim v-model='scope.row.isaplly' :disabled="scope.row.goods_cost<0||!isSave" placeholder='申请状态' class="filter-item" @keyup.enter.native="handleFilter">
                                        <el-option v-for="item in isaplly" :key="item.value" :label="item.label" :value="item.value">
                                        </el-option>
                                    </el-select>
                                </template>
                            </el-table-column>
                            <el-table-column label="区分" width="160" prop="type" align="center">
                                <template slot-scope="scope">
                                    <el-select v-trim v-model='scope.row.type' :disabled="scope.row.goods_cost<0||scope.row.isaplly==0||!isSave" @change="changeAmount(scope.row)" placeholder='申请状态' class="filter-item" @keyup.enter.native="handleFilter">
                                        <el-option v-for="item in type" :key="item.value" :label="item.label" :value="item.value">
                                        </el-option>
                                    </el-select>
                                </template>
                            </el-table-column>
                            <el-table-column label="申请件数" width="150" prop="applycount" align="center">
                                <template slot-scope="scope">
                                    <el-input-number v-if="scope.row.goods_cost>=0&&scope.row.isaplly==1&&scope.row.type!=='3'&&isSave" v-trim v-model="scope.row.applycount" :min="0" :max="scope.row.actual_num" size="mini"></el-input-number>
                                    <span v-else>{{scope.row.applycount}}</span>
                                </template>
                            </el-table-column>
                            <el-table-column label="申请金额" width="150" prop="apply_amount" align="center">
                                <template slot-scope="scope">
                                    <el-input-number v-if="scope.row.goods_cost>=0&&scope.row.type=='3'&&scope.row.isaplly==1&&isSave" @change="changeType(scope.row)" v-trim v-model="scope.row.apply_amount" :precision="2" :step="0.1" :max="scope.row.goods_cost*scope.row.actual_num+scope.row.freight+scope.row.tax" :min="0" size="mini"></el-input-number>
                                    <span v-else>{{scope.row.apply_amount}}</span>
                                </template>
                            </el-table-column>
                            <el-table-column label="申请理由" width="250" prop="service_remark" align="center">
                                <template slot-scope="scope">
                                    <el-input v-if="scope.row.goods_cost>=0&&scope.row.isaplly==1&&isSave" v-trim v-model="scope.row.service_remark"></el-input>
                                    <span v-else>{{scope.row.service_remark}}</span>
                                </template>
                            </el-table-column>
                        </el-table>
                        <div class="detail_bottom">
                            <el-col :span="24" class="pd20_0 flex_center_center">
                                <back :t="parent_t" :pn="parent_name" link="applyList"></back>
                                <el-button v-if="isSave" style="margin: 0 0 0 30px;" type="primary" @click="submitForm('ruleForm')">提交</el-button>
                            </el-col>
                        </div>
                    </el-form>
                </el-card>
            </el-col>
        </el-row>

    </div>
</template>
<script>
import {
  SaveAfterService,
  GetServiceDetail,
  ApplyAmountCalc
} from "@/api/undertakes";
import {} from "@/api/common";
import Back from "@/components/Back";
import waves from "@/directive/waves"; // Waves directive
export default {
  name: "aftersingleDetail",
  directives: { waves },
  components: { Back },
  data() {
    return {
      formdata: {},
      type: "create", //操作类型
      rules: {}, //表单规则
      isaplly: [{ label: "是", value: "1" }, { label: "否", value: "0" }],
      type: [
        { label: "货品原因", value: "0" },
        { label: "非货品原因(良品)", value: "1" },
        { label: "非货品原因(劣品)", value: "2" },
        { label: "其他", value: "3" }
      ],
      status: [
        { label: "未申请", value: "0" },
        { label: "已申请", value: "1" },
        { label: "申请通过", value: "2" },
        { label: "申请不通过", value: "3" },
        { label: "已结算", value: "4" }
      ],
      isSave: false,
      parent_t: this.$route.query.parent_t,
      parent_name: this.$route.query.parent_name
    };
  },
  created() {
    // 获取信息
    this.getInfo();
    if (this.$route.query.id) {
      this.id = this.$route.query.id;
      this.getDetail();
    }
  },
  methods: {
    getDetail() {
      GetServiceDetail({
        trade_no: this.id
      }).then(response => {
        if (response.data.res_status_code == 0) {
          if (response.data.res_content) {
            this.formdata = response.data.res_content;
            if (!this.formdata.afterservice) {
              var afterservice = {};
              afterservice.status = "0";
              afterservice.jj_amount = 0;
              afterservice.jj_tax = 0;
              afterservice.jj_freight = 0;
              afterservice.jj_total = 0;
              afterservice.shop_amount = 0;
              afterservice.shop_tax = 0;
              afterservice.shop_freight = 0;
              afterservice.shop_total = 0;
              this.formdata.afterservice = afterservice;
            }
            this.formdata.afterservice.jj_total =
              this.formdata.afterservice.jj_amount +
              this.formdata.afterservice.jj_tax +
              this.formdata.afterservice.jj_freight;
            this.formdata.afterservice.shop_total =
              this.formdata.afterservice.shop_amount +
              this.formdata.afterservice.shop_tax +
              this.formdata.afterservice.shop_freight;
            if (this.formdata.goods_list[0].trade_tmp) {
              this.isSave = true;
            } else {
              this.$message({
                type: "error",
                message: "结算表数据尚未同步，请稍后再试"
              });
            }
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
              this.AmountCalc(2);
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
    },
    AmountCalc(type) {
      var form = {};
      var details = [];
      for (let i = 0; i < this.formdata.goods_list.length; i++) {
        var item = {};
        item.spec_no = this.formdata.goods_list[i].spec_no;
        item.goods_no = this.formdata.goods_list[i].goods_no;
        item.goods_name = this.formdata.goods_list[i].goods_name;
        item.goods_price = this.formdata.goods_list[i].goods_cost;
        item.freight = this.formdata.goods_list[i].freight;
        item.tax = this.formdata.goods_list[i].tax;
        item.goods_count = this.formdata.goods_list[i].actual_num;
        item.count = this.formdata.goods_list[i].applycount;
        item.apply_amount = this.formdata.goods_list[i].apply_amount;
        item.type = this.formdata.goods_list[i].type;
        item.isapply = this.formdata.goods_list[i].isaplly;
        item.remark = this.formdata.goods_list[i].service_remark;
        item.src_oid = this.formdata.goods_list[i].src_oid;
        if (item.isapply == "1" && item.type == "3" && item.apply_amount == 0) {
          this.$message({
            type: "error",
            message: "请填写申请金额"
          });
          return false;
          break;
        }
        if (item.isapply == "1" && item.type !== "3" && item.count == 0) {
          this.$message({
            type: "error",
            message: "请填写申请数量"
          });
          return false;
          break;
        }
        if (item.isapply == "1" && !item.remark) {
          this.$message({
            type: "error",
            message: "请填写申请理由"
          });
          return false;
          break;
        }
        details.push(item);
      }
      form.warehouse = this.formdata.trade.warehouse_no;
      form.details = details;
      ApplyAmountCalc(form).then(response => {
        if (response.data.res_status_code == 0) {
          if (response.data.res_content) {
            if (type == 2) {
              this.saveForm(response.data.res_content);
            }
            var content = response.data.res_content;
            var goods_list = this.formdata.goods_list;
            var afterservice = this.formdata.afterservice;
            afterservice.jj_amount = content.jjamount;
            afterservice.jj_tax = content.jjtax;
            afterservice.jj_freight = content.jjfreight;
            afterservice.jj_total = content.jjtotal;
            afterservice.shop_amount = content.shopamount;
            afterservice.shop_tax = content.shoptax;
            afterservice.shop_freight = content.shopfreight;
            afterservice.shop_total = content.shoptotal;
            this.formdata.afterservice = afterservice;
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    saveForm(data) {
      data.trade_no = this.formdata.trade.trade_no;
      data.shop_no = this.formdata.trade.shop_no;
      SaveAfterService(data).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "保存成功"
          });
          this.$store.dispatch("delView", this.$route);
          this.$router.push({
            name: this.parent_name,
            query: {
              t: +new Date() //保证每次点击路由的query项都是不一样的，确保会重新刷新view
            }
          });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    changeType(a) {
      var goods_list = this.formdata.goods_list;
      var i = goods_list.indexOf(a);
      goods_list[i].type = "3";
      this.formdata.goods_list = goods_list;
    },
    changeAmount(a) {
      var goods_list = this.formdata.goods_list;
      var i = goods_list.indexOf(a);
      if (a.type !== "3") {
        goods_list[i].apply_amount = 0;
      }
      if (a.type == "3") {
        goods_list[i].applycount = 0;
      }
      this.formdata.goods_list = goods_list;
    }
  }
};
//{"search":[{"type":"input","placeholder":"旺店通单号","model":"trade.trade_no","dataname":"","func":"","label":"","value":"","format":""},{"type":"input","placeholder":"下单人","model":"trade.buyer_nick"},{"type":"input","placeholder":"仓库","model":"trade.warehouse_name"},{"type":"input","placeholder":"店铺","model":"trade.shop_name"},{"type":"input","placeholder":"申请状态","model":"afterservice.status"},{"type":"input","placeholder":"缙嘉承担成本","model":"afterservice.jj_amount"},{"type":"input","placeholder":"缙嘉承担税费","model":"afterservice.jj_tax"},{"type":"input","placeholder":"缙嘉承担运费","model":"afterservice.jj_freight"},{"type":"input","placeholder":"缙嘉承担总数","model":"afterservice.jj_total"},{"type":"input","placeholder":"店铺承担成本","model":"afterservice.shop_amount"},{"type":"input","placeholder":"店铺承担税费","model":"afterservice.shop_tax"},{"type":"input","placeholder":"店铺承担运费","model":"afterservice.shop_freight"},{"type":"input","placeholder":"店铺承担总数","model":"afterservice.shop_total"}],"table":[],"name":"aftersingleDetail","file":"undertakes","saveport":"SaveAfterService","getport":"GetServiceDetail","getparam":"trade_no","link":"aftersingleList","title":"售后详情"}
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

