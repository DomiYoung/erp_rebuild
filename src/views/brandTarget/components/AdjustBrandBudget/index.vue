<template>
  <div>
    <el-dialog :title="adjustType == 1 ? '调整品牌站外预算': '调整品牌站内预算'" :visible.sync="dialogEditVisible" :append-to-body="true" top="2vh" :close-on-click-modal="false" width="1200px" @close="closeDialog">
      <div v-loading="adjustLoading">
        <!--EVERBAB   2021年销售目标及完成情况  -->
        <div class="objectivesCompletion">
          <!-- {{ budgetarrayone.fourSeason_sales }} -->
          <b style="strong:800">
            {{ formData.brand_name }} {{ formData.budget_year }}年销售目标及完成情况</b><br />
          <el-table class="tableStyle2 table_bugdet" :key="0" ref="tablezz" :data="formData.target_sales" border fit stripe highlight-current-row header-cell-class-name="headerstyle2">
            <el-table-column prop="date" label="">
              <template slot-scope="scope" height="150">
                <span> {{ scope.row.channel_name }}</span>
              </template>
            </el-table-column>
            <template v-for="(item, index) in quarterlyTarget">
              <el-table-column :key="index" align="right" prop="date" :label="item.lable">
                <template slot-scope="scope" height="150">
                  <span v-show="scope.row.type == 9">
                    ({{ number_format(scope.row[item.target + "_rate"] * 100, 1) }}%)
                  </span>
                  <span v-show="scope.row.type == 9">
                    {{ number_format(scope.row[item.target + "_sales"], 0) }}
                  </span>
                  <span v-show="scope.row.type != 9">
                    {{ number_format(scope.row[item.target + "_target"], 0) }}
                  </span>
                </template>
              </el-table-column>
            </template>
            <el-table-column align="right" prop="date" label="全年">
              <template slot-scope="scope" height="150">
                <span v-show="scope.row.type == 9">
                  ( {{ number_format( (scope.row.fourSeason_rate + scope.row.threeSeason_rate + scope.row.twoSeason_rate + scope.row.oneSeason_rate) * 100, 1 ) }}%)
                </span>
                <span v-show="scope.row.type == 9">
                  {{ number_format( scope.row.oneSeason_sales + scope.row.twoSeason_sales + scope.row.fourSeason_sales + scope.row.threeSeason_sales, 0 ) }}
                </span>
                <span v-show="scope.row.type != 9">{{ number_format( scope.row.oneSeason_target + scope.row.twoSeason_target + scope.row.fourSeason_target + scope.row.threeSeason_target, 0 ) }}
                </span>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <!-- 配置站外推广季度预算 (占季度销售目标比例) -->
        <div v-if="adjustType==1" class="OffSitePromotion">
          <b style="strong:800;margin-top:20px">配置站外推广季度预算 (占季度销售目标比例)</b><br />
          <el-table class="tableStyle2 table_bugdet" :key="0" ref="tablezz" :data="formData.season_all" border fit stripe highlight-current-row header-cell-class-name="headerstyle2">
            <el-table-column prop="date" label="">
              <template slot-scope="scope" height="150">
                <div>
                  <span>{{ scope.row.channel }}</span>
                </div>
              </template>
            </el-table-column>
            <template v-for="(item, index) in quarterlyTarget">
              <el-table-column :key="item.children[0].target" align="right" prop="date" :label="item.lable + '比例'">
                <template slot-scope="scope" height="150">
                  <div v-if="currentQuarter <= item.season">
                    <el-input-number type="Number" :controls="false" :max="100" :min="0" v-trim v-model="scope.row[item.target + '_budget_rate']" placeholder="" @change="outsideTheStation(index, scope.row, item.target)" style="width:70%;margin-left:10px"></el-input-number>&nbsp;%
                  </div>
                  <div v-if="currentQuarter > item.season">
                    <span>{{ scope.row[item.target + "_budget_rate"] * 100 }}%
                    </span>
                  </div>
                </template>
              </el-table-column>
              <el-table-column :key="index" align="right" prop="date" :label="item.lable + '预算额'">
                <template slot-scope="scope" height="150">
                  <span>{{ number_format(scope.row[item.target + "_budget"], 0) }}
                  </span>
                </template>
              </el-table-column>
            </template>
            <el-table-column align="right" prop="date" label="全年预算额">
              <template slot-scope="scope" height="150">
                <span>{{ number_format(scope.row.allYear_budget, 0) }}</span>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <!-- 配置各渠道预算比例（占季度预算比例） -->
        <div v-if="adjustType==1" class="channelBudgetRatio">
          <b style="strong:800">配置各渠道预算比例（占季度预算比例）</b><br />
          <el-table class="tableStyle2 table_bugdet" :key="0" ref="tablezz" :data="formData.season_other" border fit stripe highlight-current-row header-cell-class-name="headerstyle2">
            <el-table-column prop="date" label="">
              <template slot-scope="scope" height="150">
                <div>
                  <span>{{ scope.row.channel }}</span>
                </div>
              </template>
            </el-table-column>
            <template v-for="(item, index) in quarterlyTarget">
              <el-table-column :key="item.children[0].target" align="right" prop="date" :label="item.lable + '比例'">
                <template slot-scope="scope" height="150">
                  <div :class="
                      scope.row[item.target + '_isShowError']
                        ? 'proportionalInput'
                        : ''
                    " v-if="currentQuarter <= item.season">
                    <el-input-number type="Number" :controls="false" :max="100" :min="0" v-trim v-model="scope.row[item.target + '_budget_rate']" placeholder="" @change="channelBudget" style="width:70%;margin-left:10px"></el-input-number>&nbsp;%
                  </div>
                  <div v-if="currentQuarter > item.season">
                    <span>{{ scope.row[item.target + "_budget_rate"] * 100 }}%
                    </span>
                  </div>
                </template>
              </el-table-column>
              <el-table-column :key="index" align="right" prop="date" :label="item.lable + '预算额'">
                <template slot-scope="scope" height="150">
                  <span>{{ number_format(scope.row[item.target + "_budget"], 0) }}
                  </span>
                </template>
              </el-table-column>
            </template>
            <el-table-column align="right" prop="date" label="全年预算额">
              <template slot-scope="scope" height="150">
                <span>{{ number_format(scope.row.allYear_budget, 0) }}</span>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <!-- 配置单月媒介推广预算 -->
        <div v-if="adjustType==1" class="monthlyMedia">
          <!-- {{ budgetarrayone.fourSeason_sales }} -->
          <b style="strong:800">配置单月媒介推广预算</b><br />
          <el-table v-cloak class="tableStyle2 table_bugdet" :key="tableKeyz" ref="tablezz" :data="formData.month_media" border fit stripe highlight-current-row header-cell-class-name="headerstyle2">
            <template v-for="(item, index) in quarterlyTarget">
              <el-table-column :key="index" align="right">
                <template slot="header" slot-scope="scope">
                  <span>{{ item.lable + "待分配：" }}</span>
                  <span v-if="!listLoading" :class="
                      formData.month_media[0] && formData.month_media[0][item.target + '_todoAmount'] != 0
                        ? 'tab_active'
                        : 'tab_default '
                    ">{{ formData.month_media[0] && formData.month_media[0][item.target + "_todoAmount"] }}
                  </span>
                </template>
                <template v-for="(im, index) in item.children">
                  <el-table-column align="right" :key="index" prop="date" :label="im.label">
                    <template slot-scope="scope" height="150">
                      <div v-if="currentMonth <= im.month">
                        <!-- <div> -->
                        <el-input type="Number" :controls="false" v-trim v-model="scope.row[im.target + '_budget']" placeholder="" @change="handleRendering('month_media','season_other',0)" width="100%" style="width:100%; "></el-input>
                      </div>
                      <div v-if="currentMonth > im.month">
                        <span>{{ number_format(scope.row[im.target + "_budget"]) }}
                        </span>
                      </div>
                    </template>
                  </el-table-column>
                </template>
              </el-table-column>
            </template>
          </el-table>
        </div>
        <!-- 配置单月直播预算 -->
        <div v-if="adjustType==1" class="liveBroadcastt">
          <b style="strong:800">配置单月直播预算</b><br />
          <el-table class="tableStyle2 table_bugdet" :key="tableKeyz" ref="tablezz" :data="formData.month_live" border fit stripe highlight-current-row header-cell-class-name="headerstyle2">
            <template v-for="(item, index) in quarterlyTarget">
              <el-table-column :key="index" align="right">
                <template slot="header" slot-scope="scope">
                  <span>{{ item.lable + "待分配：" }}</span>
                  <span v-if="!listLoading" :class="
                     formData.month_live[0] && formData.month_live[0][item.target + '_todoAmount'] != 0
                        ? 'tab_active'
                        : 'tab_default '
                    ">{{ formData.month_live[0] && formData.month_live[0][item.target + "_todoAmount"] }}
                  </span>
                </template>
                <template v-for="(im, index) in item.children">
                  <el-table-column align="right" :key="index" prop="date" :label="im.label">
                    <template slot-scope="scope" height="150">
                      <div v-if="currentMonth <= im.month">
                        <el-input type="Number" :controls="false" v-trim v-model="scope.row[im.target + '_budget']" placeholder="" @change="handleRendering('month_live','season_other',1)" width="100%" style="width:100%; "></el-input>
                      </div>
                      <div v-if="currentMonth > im.month">
                        <span>{{ number_format(scope.row[im.target + "_budget"]) }}
                        </span>
                      </div>
                    </template>
                  </el-table-column>
                </template>
              </el-table-column>
            </template>
          </el-table>
        </div>
        <!-- 配置站内季度预算（占季度销售目标比例） -->
        <div v-if="adjustType==2">
          <b style="strong:800;margin-top:20px">配置站内季度预算（占季度销售目标比例）</b><br />
          <el-table class="tableStyle2 table_bugdet" :key="0" ref="tablezz" :data="formData.season_in" border fit stripe highlight-current-row header-cell-class-name="headerstyle2">
            <el-table-column prop="date" label="">
              <template slot-scope="scope" height="150">
                <div>
                  <span>{{ scope.row.channel }}</span>
                </div>
              </template>
            </el-table-column>
            <template v-for="(item, index) in quarterlyTarget">
              <el-table-column :key="item.children[0].target" align="right" prop="date" :label="item.lable + '比例'">
                <template slot-scope="scope" height="150">
                  <div v-if="currentQuarter <= item.season">
                    <el-input-number type="Number" :controls="false" :max="100" :min="0" v-trim v-model="scope.row[item.target + '_budget_rate']" placeholder="" @change="insideTheStation(index, scope.row, item.target)" style="width:70%;margin-left:10px"></el-input-number>&nbsp;%
                  </div>
                  <div v-if="currentQuarter > item.season">
                    <span>{{ scope.row[item.target + "_budget_rate"] * 100 }}%
                    </span>
                  </div>
                </template>
              </el-table-column>
              <el-table-column :key="index" align="right" prop="date" :label="item.lable + '预算额'">
                <template slot-scope="scope" height="150">
                  <span>{{ number_format(scope.row[item.target + "_budget"], 0) }}
                  </span>
                </template>
              </el-table-column>
            </template>
            <el-table-column align="right" prop="date" label="全年预算额">
              <template slot-scope="scope" height="150">
                <span>{{ number_format(scope.row.allYear_budget, 0) }}</span>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <!-- 配置站内单月预算 -->
        <div v-if="adjustType==2" class="monthlyMedia">
          <!-- {{ budgetarrayone.fourSeason_sales }} -->
          <b style="strong:800">配置站内单月预算</b><br />
          <el-table v-cloak class="tableStyle2 table_bugdet" :key="tableKeyz" ref="tablezz" :data="formData.month_in" border fit stripe highlight-current-row header-cell-class-name="headerstyle2">
            <template v-for="(item, index) in quarterlyTarget">
              <el-table-column :key="index" align="right">
                <template slot="header" slot-scope="scope">
                  <span>{{ item.lable + "待分配：" }}</span>
                  <span v-if="!listLoading" :class="
                      formData.month_in[0] && formData.month_in[0][item.target + '_todoAmount'] != 0
                        ? 'tab_active'
                        : 'tab_default '
                    ">{{ formData.month_in[0] && formData.month_in[0][item.target + "_todoAmount"] }}
                  </span>
                </template>
                <template v-for="(im, index) in item.children">
                  <el-table-column align="right" :key="index" prop="date" :label="im.label">
                    <template slot-scope="scope" height="150">
                      <div v-if="currentMonth <= im.month">
                        <!-- <div> -->
                        <el-input type="Number" :controls="false" v-trim v-model="scope.row[im.target + '_budget']" placeholder="" @change="handleRendering('month_in','season_in',0)" width="100%" style="width:100%; "></el-input>
                      </div>
                      <div v-if="currentMonth > im.month">
                        <span>{{ number_format(scope.row[im.target + "_budget"]) }}
                        </span>
                      </div>
                    </template>
                  </el-table-column>
                </template>
              </el-table-column>
            </template>
          </el-table>
        </div>
      </div>
      <!-- 提交与退出 -->
      <div slot="footer" class="dialog-footer">
        <p v-show="isShowError" class="promptText">
          预算没有全部分配，请调整后提交
        </p>
        <el-button @click="popupcancel">取 消</el-button>
        <el-button type="primary" @click="submitData" :loading="loading">提 交</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
// 接口数据
import {
  QueryeGetBrandBudgetAdjustInfo, //调整预算
  GetBrandBudgetAdjustInfoTemp //审批
} from "@/api/brandTarget/promotionBudgetInterface";
import checkPermission from "@/utils/permission"; // 权限判断函数
import { GetAddBudgetAdjustData } from "@/api/brandTarget/brandBudgetAdjustment";
import { QueryeSubmitAdjustInfo } from "@/api/brandTarget/promotionBudgetInterface";
import { number_format } from "@/utils/index";
export default {
  name: "AdjustPromotionBudgets",
  props: {
    rowData: {
      //当前行所有信息
      type: Object,
      required: true
    },
    editType: {
      type: String,
      required: true
    },
    adjustType: {
      type: Number //1:站外 2：站内
    }
  },
  data() {
    return {
      // 自定义数据字段源
      quarterlyTarget: [
        {
          lable: "一季度",
          target: "oneSeason",
          season: 1,
          children: [
            { label: "一月", target: "january", month: 1 },
            { label: "二月", target: "february", month: 2 },
            { label: "三月", target: "march", month: 3 }
          ]
        },
        {
          lable: "二季度",
          target: "twoSeason",
          season: 2,
          children: [
            { label: "四月", target: "april", month: 4 },
            { label: "五月", target: "may", month: 5 },
            { label: "六月", target: "june", month: 6 }
          ]
        },
        {
          lable: "三季度",
          target: "threeSeason",
          season: 3,
          children_str: "7,8,9",
          children: [
            { label: "七月", target: "july", month: 7 },
            { label: "八月", target: "august", month: 8 },
            { label: "九月", target: "september", month: 9 }
          ]
        },
        {
          lable: "四季度",
          target: "fourSeason",
          children_str: "10,11,12",
          season: 4,
          children: [
            { label: "十月", target: "october", month: 10 },
            { label: "十一月", target: "november", month: 11 },
            { label: "十二月", target: "december", month: 12 }
          ]
        }
      ],
      loading: false,
      currentMonth: "", //当前月份
      currentQuarter: "", //当前季度 currentQuarter
      tableKeyz: 0,
      activeTableRow: {},
      formData: {},
      dialogEditVisible: false,
      listLoading: true, //加载loading
      adjustLoading: false,
      isShowError: 0 //提交时候  季度待分配没全分配完成  提示信息
    };
  },
  mounted() {
    this.quarteMonth();
  },
  methods: {
    //初始状态清除
    closeDialog() {
      //窗口关闭状态清除
      this.dialogEditVisible = false;
      this.isShowError = 0;
    },
    number_format, //转换金额
    //获取品牌调整数据  弹出框
    async getAdjustmentList() {
      let query = {
        //获取当前行参数
        year: this.rowData.budget_year || this.rowData.year,
        brand_code: this.rowData.brand_code,
        brand_name: this.rowData.brand_name
      };
      this.adjustLoading = true;
      this.listLoading = true;
      // 当this.editType==brandBudgetCheck    为推广预算审批中调用
      if (this.editType == "brandPromotionBudget") {
        QueryeGetBrandBudgetAdjustInfo(query).then(res => {
          this.listLoading = false;
          this.adjustLoading = false;
          if (res.data.res_status_code == 0) {
            this.formData = res.data.res_content;
            this.stationRatio();
            this.channelProportion();
            if (this.$refs.tabless) {
              this.$refs.tabless.bodyWrapper.scrollTop = 0;
            }
            if(this.adjustType==1) this.channelBudget();
            if(this.adjustType==2) this.handleRendering("month_in", "season_in", 0);
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        });
      } else if (this.editType == "brandBudgetCheck") {
        GetBrandBudgetAdjustInfoTemp({
          approval_id: this.rowData.approval_id
        }).then(res => {
          this.listLoading = false;
          this.adjustLoading = false;
          if (res.data.res_status_code == 0) {
            this.formData = res.data.res_content;
            this.stationRatio();
            this.channelProportion();
            if (this.$refs.tabless) {
              this.$refs.tabless.bodyWrapper.scrollTop = 0;
            }
            if(this.adjustType==1) this.channelBudget();
            if(this.adjustType==2) this.handleRendering("month_in", "season_in", 0);
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        });
      }
    },
    //初始比例乘100
    stationRatio() {
      this.quarterlyTarget.forEach(a => {
        if(this.formData.season_all.length > 0){
          this.$set(
            this.formData.season_all[0],
            a.target + "_budget_rate",
            this.formData.season_all[0][a.target + "_budget_rate"] * 100
          );
        }
        if(this.formData.season_in.length > 0){
          this.$set(
            this.formData.season_in[0],
            a.target + "_budget_rate",
            this.formData.season_in[0][a.target + "_budget_rate"] * 100
          );
        }
      });
    },
    // 保存比列除100
    saveRatio() {
      let formData = JSON.parse(JSON.stringify(this.formData));
      this.quarterlyTarget.forEach(a => {
        if(this.formData.season_all.length > 0){
        this.$set(
          formData.season_all[0],
          a.target + "_budget_rate",
          formData.season_all[0][a.target + "_budget_rate"] / 100
        );
        }
        if(this.formData.season_in.length > 0){
        this.$set(
          formData.season_in[0],
          a.target + "_budget_rate",
          formData.season_in[0][a.target + "_budget_rate"] / 100
        );
        }
      });
      if(this.formData.season_other.length > 0){
      formData.season_other.forEach(element => {
        this.quarterlyTarget.forEach(a => {
          this.$set(
            element,
            a.target + "_budget_rate",
            element[a.target + "_budget_rate"] / 100
          );
        });
      });
      }
      return formData;
    },
    channelProportion() {
      this.formData.season_other.forEach(element => {
        this.quarterlyTarget.forEach(a => {
          this.$set(
            element,
            a.target + "_budget_rate",
            element[a.target + "_budget_rate"] * 100
          );
        });
      });
      // console.log(this.formData.season_other[1].oneSeason_budget_rate);
    },
    // 更新站外推广季度预算
    // e:行id obj:行内容 target:季度
    outsideTheStation(e, obj, target) {
      this.$set(
        this.formData.season_all[0],
        target + "_budget",
        this.formData.target_sales[0][target + "_target"] *
          obj[target + "_budget_rate"] /
          100
      );
      this.$set(
        this.formData.season_all[0],
        "allYear_budget",
        obj.oneSeason_budget +
          obj.twoSeason_budget +
          obj.threeSeason_budget +
          obj.fourSeason_budget
      );
      this.channelBudget();
    },
    //配置各渠道预算比例（占季度预算比例）
    channelBudget() {
      this.formData.season_other.forEach(element => {
        this.quarterlyTarget.forEach(a => {
          this.$set(
            element,
            a.target + "_budget",
            element[a.target + "_budget_rate"] /
              100 *
              this.formData.season_all[0][a.target + "_budget"]
          );
        });
      });
      for (var li = 0; li < this.formData.season_other.length; li++) {
        this.formData.season_other[li].allYear_budget =
          this.formData.season_other[li].oneSeason_budget +
          this.formData.season_other[li].twoSeason_budget +
          this.formData.season_other[li].threeSeason_budget +
          this.formData.season_other[li].fourSeason_budget;
      }
      this.handleRendering("month_media", "season_other", 0);
      this.handleRendering("month_live", "season_other", 1);
      this.clearTextBox();
    },
    // 渲染待分配数据  配置单月媒介推广预算
    handleRendering(key, tableName, index) {
      this.formData[key].forEach(element => {
        this.quarterlyTarget.forEach(a => {
          //  给待分配金额赋值
          this.$set(
            element,
            a.target + "_todoAmount",
            parseInt(
              this.formData[tableName][index][a.target + "_budget"] -
                element[a.children[0].target + "_budget"] -
                element[a.children[1].target + "_budget"] -
                element[a.children[2].target + "_budget"]
            )
          );
        });
      });
    },
    // 更新站内季度预算
    // e:行id obj:行内容 target:季度
    insideTheStation(e, obj, target) {
      this.$set(
        this.formData.season_in[0],
        target + "_budget",
        this.formData.target_sales[0][target + "_target"] *
          obj[target + "_budget_rate"] /
          100
      );
       this.$set(
        this.formData.season_in[0],
        "allYear_budget",
          obj.oneSeason_budget +
          obj.twoSeason_budget +
          obj.threeSeason_budget +
          obj.fourSeason_budget
      );

      this.handleRendering("month_in", "season_in", 0);
    },
    async handleVisible() {
      //弹窗打开
      this.dialogEditVisible = true;
      await this.$nextTick();
      this.getAdjustmentList();
    },
    popupcancel() {
      //弹窗取消
      this.dialogEditVisible = false;
      this.isShowError = 0;
    },
    // 输入总和超出100清除 单季度三个渠道的比例之和应=100，失焦后校验，如大于100则清空文本框。
    clearTextBox() {
      this.formData.season_other.forEach((element, index) => {
        this.quarterlyTarget.forEach(a => {
          //  给待分配金额赋值
          if (
            this.formData.season_other[0][a.target + "_budget_rate"] +
              this.formData.season_other[1][a.target + "_budget_rate"] +
              this.formData.season_other[2][a.target + "_budget_rate"] >
            100
          ) {
            this.$set(
              this.formData.season_other[0],
              a.target + "_budget_rate",
              ""
            );
            this.$set(
              this.formData.season_other[1],
              a.target + "_budget_rate",
              " "
            );
            this.$set(
              this.formData.season_other[2],
              a.target + "_budget_rate",
              ""
            );
          }
        });
      });
    },
    // 获取季度月份
    quarteMonth() {
      var myDate = new Date();
      var tYear = myDate.getFullYear(); //年份
      this.currentMonth = myDate.getMonth() + 1; //月份
      this.currentQuarter = Math.floor((myDate.getMonth() + 3) / 3); //季度
    },
    // 校验信息
    validate() {
      if (this.adjustType == 1) {
        let flag = true;
        let seasonFlag = this.checkSeasonOther();
        this.checkToAmount(["month_media", "month_live"]);
        if (!seasonFlag || this.isShowError) flag = false;
        return flag;
      } else {
        let flag = true;
        this.checkToAmount(["month_in"]);
        if (this.isShowError) flag = false;
        return flag;
      }
    },
    // 校验各渠道预算比例区域每季度三个渠道比例之和是否等于100
    checkSeasonOther() {
      let flag = true;
      this.formData.season_other.forEach((element, index) => {
        this.quarterlyTarget.forEach(a => {
          if (this.currentQuarter <= a.season) {
            //  给待分配金额赋值
            if (
              this.formData.season_other[0][a.target + "_budget_rate"] +
                this.formData.season_other[1][a.target + "_budget_rate"] +
                this.formData.season_other[2][a.target + "_budget_rate"] !=
              100
            ) {
              this.$set(
                this.formData.season_other[0],
                a.target + "_isShowError",
                1
              );
              this.$set(
                this.formData.season_other[1],
                a.target + "_isShowError",
                1
              );
              this.$set(
                this.formData.season_other[2],
                a.target + "_isShowError",
                1
              );
              flag = false;
            } else {
              this.$set(
                this.formData.season_other[0],
                a.target + "_isShowError",
                0
              );
              this.$set(
                this.formData.season_other[1],
                a.target + "_isShowError",
                0
              );
              this.$set(
                this.formData.season_other[2],
                a.target + "_isShowError",
                0
              );
            }
          }
        });
      });
      return flag;
    },
    // 校验待分配数据是否为0
    checkToAmount(list) {
      this.isShowError = 0;
      list.forEach(c => {
        this.formData[c].forEach(element => {
          this.quarterlyTarget.forEach(a => {
            a.children.forEach(b => {
              if (this.currentMonth <= b.month) {
                //  给待分配金额赋值
                if (element[a.target + "_todoAmount"] != 0) {
                  this.isShowError = 1;
                }
              }
            });
          });
        });
      });
    },
    // 提交信息
    async submitData() {
      // 校验信息是否完整
      let flag = this.validate();
      //  如果完整那就去调用保存接口
      if (flag) {
        this.loading = true;
        let formData = this.saveRatio();
        formData.approval_type = this.adjustType == 1 ? 1 : 4;
        const res = await QueryeSubmitAdjustInfo(formData);
        this.$message.success("提交成功");
        this.dialogEditVisible = false;
        this.getAdjustmentList();
        this.$parent.getList();
        this.loading = false;
      }
    }
  },
  openMenu(row, column, event) {
    this.$refs.menu.openMenu(row, column, event);
    this.activeTableRow = row;
  }
};
</script>
<style lang="scss" scoped>
.promptText {
  color: red;
  font-size: 13px;
  width: 210px;
  height: 10px;
  position: absolute;
  bottom: 16px;
  right: 174px;
}
.tczf {
  margin-top: 10px;
}
/deep/.tab_active {
  color: #f56c6c;
}
/deep/.tab_default {
  color: #333333;
}
/deep/ input::-webkit-outer-spin-button,
/deep/ input::-webkit-inner-spin-button {
  -webkit-appearance: none !important;
}
/deep/ input[type="number"] {
  -moz-appearance: textfield !important;
}
/deep/.proportionalInput .el-input__inner {
  border: 1px solid red;
}
.liveBroadcastt .el-table_6_column_69 .cell {
  color: red !important;
}
/deep/ .el-input .el-input__inner {
  text-align: right;
}
.table_bugdet {
  width: 100%;
  margin-top: 10px;
  margin-bottom: 16px;
}
// 闪屏解决
/deep/ [v-cloak] {
  display: none !important;
}
/deep/ .cancel {
  margin-left: 88%;
}
</style>
