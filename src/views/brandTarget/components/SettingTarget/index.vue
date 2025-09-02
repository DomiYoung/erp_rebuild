<template>
  <Recombination ref="Recombination" :iconFlag="false" :width="650" :isShowLog="false" :title="title">
    <div slot="body" v-loading="loading">
      <el-table class="tableStyle2 setTarget" ref="table" :data="list" border fit highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle2">
        <el-table-column label='销售额' prop="amount" align="center">
          <template slot-scope="scope">
            <div class="flex_between_center">
              <span>{{scope.row.amount_name}}</span>
              <span>{{ number_format(scope.row.amount,0) }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label='目标' prop="target" align="center">
          <template slot-scope="scope">
            <div class="flex_between_center">
              <span>{{scope.row.target_name}}</span>
              <span>{{ number_format(scope.row.target,0) }}</span>
            </div>
          </template>
        </el-table-column>
      </el-table>
      <div>
        <div v-if="operate=='edit'" class="flex_start_center mg_10_0">
          <el-form ref="formdata" :model="formdata" :rules="rules" label-position="left" label-width="85px">
            <el-form-item label="修改目标:" prop="target_amount">
              <el-input-number v-trim v-model="formdata.target_amount" :controls="false" placeholder='请输入目标' @change="handleChangeAmount" class="inputNum" style="width:310px;margin-right: 10px;" clearable></el-input-number>
            </el-form-item>
          </el-form>
          <el-input-number v-trim v-model="formdata.rate" :controls="false" placeholder='请输入比例' @change="handleChangeRate" class="inputNum inputRate" style="width:180px" clearable> </el-input-number>
          <span class="rateAppend">%</span>
        </div>
        <div class="flex_between_center" v-if="showRate && operate=='view'">
          <div class="w100 flex_between_center mg_5">
            <span>当前目标：</span>
            <span>{{number_format(formdata.target_amount,0)}}</span>
          </div>
          <div class="w100 flex_between_center mg_5">
            <span>环比：</span>
            <span>
              {{ !formdata.rate ?'':formdata.rate > 0 ?"↑":"↓"}} {{ formdata.rate ? formdata.rate + '%':""}}
            </span>
          </div>
        </div>
        <div v-if="operate=='edit'" class="coloraaa fr">以上一年度实际销售额的百分进行显示</div>
      </div>
    </div>
    <div v-if="operate=='edit'" slot="footer" class="flex_center_center">
      <el-button @click="close">取消</el-button>
      <el-button type="primary" @click="saveCellTarget()">保存</el-button>
    </div>
  </Recombination>

</template>

<script>
import Recombination from "@/components/Recombination";
import CommonApi from "@/api/brandTarget/common";
import { number_format } from "@/utils/index";
import "@/styles/brandTarget/index.scss";

export default {
  name: "SettingTarget",
  components: { Recombination },
  props: {
    // 弹框标题
    title: {
      type: String
    },
    // 操作类型:edit/view 编辑/查看
    operate: {
      type: String
    },
    // 请求参数
    // {year:"",month:"",brand_code:"",celebrity_id:"",group_rch_id:""}
    query: {
      type: Object
    },
    //当前目标
    target: {
      type: Number
    },
    // 请求api类型  品牌 :brand  红人：celeb  小组 shopOrmember
    targetType: {
      type: String,
      default: "brand"
    },
    // 是否显示当前目标和环比
    showRate:{
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      loading: false,
      list: [],
      formdata: {},
      apiList: {
        brand: { api: "GetBcstBrandChannelSalesCellDetailList" },
        celeb: { api: "GetBcstCelebritySalesCellDetailList" },
        shopOrmember: { api: "GetGroupHistorySaleDetailList" }
      },
      rules: {
        target_amount: [
          { required: true, message: "请输入目标", trigger: "blur" }
        ]
      }
    };
  },
  created() {},
  methods: {
    number_format,
    // 打开弹框
    open() {
      this.$refs.Recombination.handleOpenDialog();
      this.getInfo();
    },
    //   关闭弹框
    close() {
      this.$refs.Recombination.handleClose();
    },
    // 获取目标值
    getInfo() {
      CommonApi[this.apiList[this.targetType].api](this.query).then(res => {
        if (res.data.res_status_code == 0) {
          if (this.targetType == "brand" || this.targetType == "celeb") {
            let list = [];
            let item = {
              amount: res.data.res_content.last_before_year_amount,
              amount_name: Number(this.query.year) - 2 + "年：",
              target: res.data.res_content.original_target_amount,
              target_name: "初始目标："
            };
            let item1 = {
              amount: res.data.res_content.last_year_amount,
              amount_name: Number(this.query.year) - 1 + "年：",
              target: res.data.res_content.current_target_amount,
              target_name: "上次目标："
            };
            list.push(item);
            list.push(item1);
            this.list = list;
          } else if (this.targetType == "shopOrmember") {
            let list = res.data.res_content;
            list.forEach((element, index) => {
              this.$set(element, "amount", element.actual_amount);
              this.$set(element, "amount_name", element.year + "年：");
              this.$set(element, "target", element.new_target_amount);
              this.$set(
                element,
                "target_name",
                index > 0 ? "上次目标：" : "初始目标："
              );
            });
            this.list = list;
          }
          this.$set(
            this.formdata,
            "rate",
            this.target && this.list[1].amount
              ? (
                  (this.target - this.list[1].amount) /
                  this.list[1].amount *
                  100
                ).toFixed(0)
              : undefined
          );
          this.$set(
            this.formdata,
            "target_amount",
            this.target ? this.target : undefined
          );
          this.$nextTick(() => {
            if (this.$refs["formdata"]) {
              this.$refs["formdata"].clearValidate();
            }
          });
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 修改目标，改变比例
    handleChangeAmount() {
      if (this.list[1].amount !== 0) {
        this.$set(
          this.formdata,
          "rate",
          (
            (this.formdata.target_amount - this.list[1].amount) /
            this.list[1].amount *
            100
          ).toFixed(0)
        );
      } else {
        this.$set(this.formdata, "rate", "");
      }
    },

    // 修改比例，改变目标
    handleChangeRate(val) {
      if (val) {
        this.$set(
          this.formdata,
          "target_amount",
          (this.list[1].amount * (1 + this.formdata.rate / 100)).toFixed(0)
        );
      } else {
        this.$set(this.formdata, "target_amount", "");
      }
    },
    // 返回父组件
    saveCellTarget() {
      this.$refs["formdata"].validate(valid => {
        if (valid) {
          this.$emit("updateTarget", this.formdata.target_amount);
          this.close();
        }
      });
    }
  }
};
</script>
<style lang="scss" scoped>
.recombination .recombination_body .el-form-item--mini.el-form-item {
  margin: 0;
}
/deep/.setTarget tr,.setTarget th{
  height: 33px;
  background-color: #fff !important;
}
</style>
