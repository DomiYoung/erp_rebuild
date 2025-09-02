<!-- 推广预算审批-详情 -->
<template>
  <div class="container">
    <el-drawer
      style="height: calc(100vh)"
      :visible.sync="drawer"
      direction="rtl"
      :size="drawerSize"
      :close-on-press-escape="false"
      :wrapper-closable="false"
      append-to-body
    >
      <div slot="title" class="header-title">
        <h2>{{title}}</h2>
        <span
          :class="
          rowData.status===10 ? 'warning-color' :
          rowData.status===20 ? 'success-color' :
          rowData.status===30 ? 'danger-color' : 'info-color'"
          v-if="rowData.approval_type == 1||rowData.approval_type==4"
        >
          {{rowData.status && rowData.status_name}}
        </span>
      </div>
      <div class="app-container">
        <el-row v-if="rowData.approval_type == 1||rowData.approval_type==4">
          <el-col :span="24">
            <div>
              <div style="margin: 10px 0;">
                <span>调整前预算</span>
              </div>
              <el-table class="tableStyle2" v-loading="beforeListLoading" :key="1" ref="table1" :data="beforeList" :span-method="arraySpanMethod" :summary-method="getSummaries1" :show-summary="adjust_type == 1" fit border stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle2">
                <el-table-column :label="rowData.year + '年'" align="left" min-width="100" prop="channel">
                  <template slot-scope="scope">
                    <span >{{ scope.row.channel }}</span>
                  </template>
                </el-table-column>
                <template v-for="(item, index) in months">
                  <el-table-column
                    :label="item.lable"
                    :key="index"
                    :prop="item.Salestarget"
                    :min-width="100"
                    align="right"
                  >
                  <template slot-scope="scope">
                    <span>{{ number_format(scope.row[item.name+"_budget"],0) }}</span>
                  </template>
                  </el-table-column>
                </template>
                <el-table-column label="全年" align="right" min-width="100" prop="allYear_budget">
                  <template slot-scope="scope">
                      <span>{{ number_format(scope.row.allYear_budget,0) }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="占比销售目标" align="right" min-width="100" prop="allSales_rate">
                  <template slot-scope="scope">
                      <span v-if="scope.row.channel_type != 0">{{ number_format(scope.row.allSales_rate * 100,0) }}%</span>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </el-col>

          <el-col :span="24">
            <div>
              <div style="margin: 10px 0">
                <span>本次预算调整</span>
              </div>
              <el-table class="tableStyle2" v-loading="adjustListLoading" :key="1" ref="table1" :data="adjustList" :span-method="arraySpanMethod" :summary-method="getSummaries2" :show-summary="adjust_type == 1" fit border stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle2">
                <el-table-column :label="rowData.year + '年'" align="left" min-width="100" prop="channel">
                  <template slot-scope="scope">
                    <span >{{ scope.row.channel }}</span>
                  </template>
                </el-table-column>
                <template v-for="(item, index) in months">
                  <el-table-column
                    :label="item.lable"
                    :key="index"
                    :prop="item.Salestarget"
                    :min-width="100"
                    align="right"
                  >
                  <template slot-scope="scope">
                      <span :class="beforeList[scope.$index][item.name+'_budget']!==scope.row[item.name+'_budget']?'bold':''">{{ number_format(scope.row[item.name+"_budget"],0) }}</span>
                  </template>
                  </el-table-column>
                </template>
                <el-table-column label="全年" align="right" min-width="100" prop="allYear_budget">
                  <template slot-scope="scope">
                      <span :class="beforeList[scope.$index]['allYear_budget']!==scope.row['allYear_budget']?'bold':''">{{ number_format(scope.row.allYear_budget,0) }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="占比销售目标" align="right" min-width="100" prop="allSales_rate">
                  <template slot-scope="scope">
                      <span v-if="scope.row.channel_type != 0">{{ number_format(scope.row.allSales_rate * 100,0) }}%</span>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </el-col>

          <el-col :span="24">
            <div>
              <div style="margin: 10px 0">
                <span>历史销售额及预算使用情况</span>
                <el-select v-trim v-model="historyYear" filterable multiple placeholder="选择年" @change="onYearChange">
                  <el-option v-for="(item,index) in yearList" :key="index" :label="item" :value="item"/>
                </el-select>
              </div>
              <div v-for="(item, index) in historyList" :key="index">
                <el-table class="tableStyle2" v-loading="historyListLoading" :key="1" ref="table1" :data="item" :span-method="arraySpanMethod" :summary-method="getSummaries3" :show-summary="adjust_type == 1" fit border stripe highlight-current-row style="width: 100%;margin-bottom: 10px;" header-cell-class-name="headerstyle2">
                  <el-table-column :label="yearList[index] + '年'" align="left" min-width="100" prop="channel">
                    <template slot-scope="scope">
                      <span >{{ scope.row.channel }}</span>
                    </template>
                  </el-table-column>
                  <template v-for="(item, index) in months">
                    <el-table-column
                      :label="item.lable"
                      :key="index"
                      :prop="item.Salestarget"
                      :min-width="100"
                      align="right"
                    >
                    <template slot-scope="scope">
                      <span>{{ number_format(scope.row[item.name+"_budget",0]) }}</span>
                    </template>
                    </el-table-column>
                  </template>
                  <el-table-column label="全年" align="right" min-width="100" prop="allYear_budget">
                    <template slot-scope="scope">
                        <span>{{ number_format(scope.row.allYear_budget,0) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="占比销售目标" align="right" min-width="100" prop="allSales_rate">
                    <template slot-scope="scope">
                        <span v-if="scope.row.channel_type != 0">{{ number_format(scope.row.allSales_rate * 100,0) }}%</span>
                    </template>
                  </el-table-column>
                </el-table>
              </div>
            </div>
          </el-col>
        </el-row>

        <el-row v-else-if="rowData.approval_type == 3">
          <el-col :span="24">
            <el-table class="tableStyle2" v-loading="amassListLoading" :key="1" ref="table1" :data="amassList" :summary-method="getSummaries4" show-summary fit border stripe highlight-current-row style="width: 100%;margin-bottom: 10px;" header-cell-class-name="headerstyle2">
              <el-table-column
                label=" "
                type="index"
                width="50">
              </el-table-column>
              <el-table-column label="品牌" align="left" min-width="150" prop="brand_name">
                <template slot-scope="scope">
                  <span>{{ scope.row.brand_name }}</span>
                </template>
              </el-table-column>
              <el-table-column :label="currentMonth+'月剩余预算'" align="center" key="1" v-if="adjust_type == 1">
                <el-table-column label="媒介推广" align="right" min-width="100" prop="media_surplus_budget">
                  <template slot-scope="scope">
                    <span>{{ number_format(scope.row.media_surplus_budget,0) }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="直播" align="right" min-width="100" prop="live_surplus_budget">
                  <template slot-scope="scope">
                    <span>{{ number_format(scope.row.live_surplus_budget,0) }}</span>
                  </template>
                </el-table-column>
              </el-table-column>
              <el-table-column :label="'调整到'+nextMonth+'月预算'" align="center" key="2" v-if="adjust_type == 1">
                <el-table-column label="作废额度" align="right" min-width="100" prop="cancel_quota">
                  <template slot-scope="scope">
                    <span>{{ number_format(scope.row.cancel_quota,0) }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="媒介推广" align="right" min-width="100" prop="next_month_media_quota">
                  <template slot-scope="scope">
                    <span>{{ number_format(scope.row.next_month_media_quota,0) }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="直播" align="right" min-width="100" prop="next_month_live_quota">
                  <template slot-scope="scope">
                    <span>{{ number_format(scope.row.next_month_live_quota,0) }}</span>
                  </template>
                </el-table-column>
              </el-table-column>
              <el-table-column :label="currentMonth+'月剩余预算'" align="right" min-width="100" prop="media_surplus_budget" key="3" v-if="adjust_type == 4">
                <template slot-scope="scope">
                  <span>{{ number_format(scope.row.media_surplus_budget,0) }}</span>
                </template>
              </el-table-column>
              <el-table-column :label="'调整到'+nextMonth+'月预算'" align="right" min-width="100" prop="next_month_media_quota" key="4" v-if="adjust_type == 4">
                <template slot-scope="scope">
                  <span>{{ number_format(scope.row.next_month_media_quota,0) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="作废额度" align="right" min-width="100" prop="cancel_quota" key="5" v-if="adjust_type == 4">
                <template slot-scope="scope">
                  <span>{{ number_format(scope.row.cancel_quota,0) }}</span>
                </template>
              </el-table-column>
            </el-table>
          </el-col>
        </el-row>

        <!-- <el-row>
          <el-col :span="24">
            <div>
              <div style="margin: 10px 0">
                <span>审批</span>
              </div>
            </div>
          </el-col>
        </el-row> -->
      </div>
      <div class="footer">
        <div>
          <!-- <el-button v-if="can_approval" @click="handleComment">评论</el-button> -->
          <el-button v-if="can_cancle" @click="handleRollback">撤销</el-button>
        </div>
        <div>
          <el-button v-if="can_approval" @click="handleReject">拒绝</el-button>
          <el-button v-if="can_approval" @click="handleAgree">同意</el-button>
          <el-button v-if="can_cancle" @click="handleEdit">编辑</el-button>
        </div>
      </div>
    </el-drawer>
    <!-- 累计预算调整编辑 -->
    <AdjustCumulativeBudget ref="AdjustCumulativeBudget" :approvalId="rowData.approval_id" :adjustType="adjust_type"/>
    <!-- 品牌推广预算编辑 -->
    <AdjustPromotionBudgets ref="AdjustPromotionBudgets" :editType="'brandBudgetCheck'" :rowData="rowData" :adjustType="adjust_type==1?1:2"/>
    <!-- 评论 -->
    <el-dialog title="评论" :visible.sync="dialogCommentVisible" :append-to-body="true">
      <el-form ref="commentSend" :model="commentFormdata" :rules="commentFormRules" label-position="left" label-width="180px">
        <el-form-item label="请输入评论" prop="">
          <el-input type="textarea" v-trim v-model="commentFormdata.a" rows="3"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogCommentVisible = false">取消</el-button>
        <el-button type="primary" @click="submitComment()" :loading="commentBtnLoading">确认</el-button>
      </div>
    </el-dialog>
    <!-- 审批-拒绝 -->
    <el-dialog title="拒绝理由" :visible.sync="dialogRejectVisible" :append-to-body="true">
      <el-form ref="rejectSend" :model="rejectFormdata" :rules="rejectFormRules" label-position="left" label-width="180px">
        <el-form-item label="请输入拒绝理由" prop="">
          <el-input type="textarea" v-trim v-model="rejectFormdata.a" rows="3"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogRejectVisible = false">取消</el-button>
        <el-button type="primary" @click="submitReject()" :loading="rejectBtnLoading">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetBrandAdjustApprovalData, GetBrandHistoryBudgetSales, GetYearList, GetAddBudgetAdjustApprovalData, ApproveOperation } from '@/api/brandTarget/brandBudgetCheck';
import waves from "@/directive/waves"; // Waves directive
import { parseTime, number_format } from "@/utils/index";
import AdjustCumulativeBudget from "@/views/brandTarget/components/AdjustCumulativeBudget";
import AdjustPromotionBudgets from "@/views/brandTarget/components/AdjustBrandBudget";
export default {
  name: "BrandBudgetCheckDetail",
  components: { AdjustCumulativeBudget, AdjustPromotionBudgets },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    rowData: {
      type: Object,
      default: () => {
        return {};
      }
    }
  },
  watch:{
    rowData:{
      handler(val){
        if(val){
          this.adjust_type = Number(val.approval_type)
        }
      },
      deep:true,
      immediate:true
    }
  },
  data() {
    return {
      drawer: false,
      drawerSize: '85%',
      type: 'create',
      commentFormdata: {},
      commentFormRules: {},
      rejectFormdata: {},
      rejectFormRules: {},
      dialogCommentVisible: false,
      dialogRejectVisible: false,
      commentBtnLoading: false,
      rejectBtnLoading: false,
      title: '我是标题',
      beforeListLoading: false, // 调整前预算
      adjustListLoading: false, // 本次预算调整
      historyListLoading: false, // 历史销售额及预算使用情况
      amassListLoading: false, // 调整累积预算
      beforeList: [], // 调整前预算
      adjustList: [], // 本次预算调整
      historyList: [], // 历史销售额及预算使用情况
      amassList: [], // 调整累积预算
      yearList: [], // 年下拉
      historyYear: [], // 年下拉选中
      currentMonth: '',
      nextMonth: '',
      can_cancle: false, // 撤销/编辑 flag
      can_approval: false, // 审核
      adjust_type: undefined, // 4站内 1站外
      months: [
        {
          id: 1,
          lable: "一月",
          name: "january"
        },
        {
          id: 2,
          lable: "二月",
          name: "february"
        },
        {
          id: 3,
          lable: "三月",
          name: "march"
        },
        {
          id: 4,
          lable: "四月",
          name: "april"
        },
        {
          id: 5,
          lable: "五月",
          name: "may"
        },
        {
          id: 6,
          lable: "六月",
          name: "june"
        },
        {
          id: 7,
          lable: "七月",
          name: "july"
        },
        {
          id: 8,
          lable: "八月",
          name: "august"
        },
        {
          id: 9,
          lable: "九月",
          name: "september"
        },
        {
          id: 10,
          lable: "十月",
          name: "october"
        },
        {
          id: 11,
          lable: "十一月",
          name: "november"
        },
        {
          id: 12,
          lable: "十二月",
          name: "december"
        }
      ],
    };
  },
  mounted() {
    
  },
  methods: {
    // 获取列表
    async getHistoryList() {
      // 历史销售额
      await GetBrandHistoryBudgetSales({brand_code: this.rowData.brand_code, years: this.historyYear ? this.historyYear.join(',') : ''}).then(response => {
        this.historyListLoading = false;
        if (response.data.res_status_code == 0) {
          this.historyList = response.data.res_content;
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    async getList() {
      if(this.rowData && (this.rowData.approval_type == 1||this.rowData.approval_type == 4)) {
        
        // 调整前预算 本次预算
        await GetBrandAdjustApprovalData({approval_id: this.rowData.approval_id}).then(response => {
          this.beforeListLoading = false;
          this.adjustListLoading = false;
          if (response.data.res_status_code == 0) {
            this.beforeList = response.data.res_content.adjust_before_list;
            this.adjustList = response.data.res_content.this_adjust_list;
            this.can_cancle = response.data.res_content.can_cancle;
            this.can_approval = response.data.res_content.can_approval;
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
        await this.getHistoryList();
      }else if (this.rowData && this.rowData.approval_type == 3) {
        
        GetAddBudgetAdjustApprovalData({approval_id: this.rowData.approval_id}).then(response => {
          this.amassListLoading = false;
            if (response.data.res_status_code == 0) {
              this.amassList = response.data.res_content.addBudget_list;
              this.currentMonth = this.amassList[0].adjust_month;
              this.adjust_type = this.amassList[0].adjust_type;
              this.nextMonth = this.currentMonth + 1;
              this.can_cancle = response.data.res_content.can_cancle;
              this.can_approval = response.data.res_content.can_approval;
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
        })
      }
    },
    async getInfo() {
      await GetYearList({brand_code: this.rowData.brand_code}).then(response => {
        if (response.data.res_status_code == 0) {
          this.yearList = response.data.res_content;
          this.historyYear = [];
          if(this.yearList.length>0) {
            this.historyYear.push(this.yearList[0]);
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    async handleVisible() {
      this.drawer = true;
      // table loading
      this.beforeListLoading = true;
      this.adjustListLoading = true;
      this.historyListLoading = true;
      this.amassListLoading = true;
      
      if(this.rowData.approval_type == 1||this.rowData.approval_type == 4) {
        this.drawerSize = '85%';
      }else if(this.rowData.approval_type == 3) {
        this.drawerSize = '50%';
      }
      this.title = `${this.rowData.approval_title}`;
      await this.getInfo();
      await this.getList();
    },
    onYearChange(year) {
      if(year.length === 0) {
        this.historyYear = this.yearList ? [this.yearList[0]] : [];
      }else {
        this.historyYear = year;
      }
      this.getHistoryList();
    },
    // 评论
    handleComment() {

    },
    // 撤销
    handleRollback() {
      this.$confirm('确认撤销吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true;
            ApproveOperation({id: this.rowData.approval_id, action: 'cancel'}).then(response => {
              if (response.data.res_status_code == 0) {
                instance.confirmButtonLoading = false;
                this.drawer = false;
                done();
                this.getList();
                this.$emit('getList');
                this.$message({
                  type: 'success',
                  message: '撤销成功!'
                });
              } else {
                instance.confirmButtonLoading = false;
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            })
          }else {
            done();
          }
        }
      }).then(() => {
        
      }).catch(() => {
                 
      });
    },
    // 拒绝
    handleReject() {
      this.$confirm('确认拒绝吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true;
            ApproveOperation({id: this.rowData.approval_id, action: 'refuse'}).then(response => {
              if (response.data.res_status_code == 0) {
                this.drawer = false;
                instance.confirmButtonLoading = false;
                done();
                this.getList();
                this.$emit('getList');
                this.$message({
                  type: 'success',
                  message: '拒绝成功!'
                });
              } else {
                instance.confirmButtonLoading = false;
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            })
          }else {
            done();
          }
        }
      }).then(() => {
        
      }).catch(() => {
                 
      });
    },
    // 同意
    handleAgree() {
      this.$confirm('确认同意吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true;
            ApproveOperation({id: this.rowData.approval_id, action: 'agree'}).then(response => {
              if (response.data.res_status_code == 0) {
                instance.confirmButtonLoading = false;
                this.drawer = false;
                done();
                this.getList();
                this.$emit('getList');
                this.$message({
                  type: 'success',
                  message: '保存成功!'
                });
              } else {
                instance.confirmButtonLoading = false;
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            })
          }else {
            done();
          }
        }
      }).then(() => {
        
      }).catch(() => {
                 
      });
    },
    submitComment() {
      this.$refs['commentSend'].validate(valid => {
        if(valid) {
          
        }else {
          return false;
        }
      })
    },
    submitReject() {
      this.$refs['rejectSend'].validate(valid => {
        if(valid) {

        }else {
          return false;
        }
      })
    },
    // 编辑
    async handleEdit() {
      await this.$nextTick();
      if(this.rowData.approval_type == 1||this.rowData.approval_type==4) {
        this.$refs['AdjustPromotionBudgets'].handleVisible();
      }else if(this.rowData.approval_type == 3) {
        this.$refs['AdjustCumulativeBudget'].handleOpenDialog();
      }
    },
    arraySpanMethod({ row, column, rowIndex, columnIndex }) {
      if(row.channel_type === 4) { // dou+
        if(columnIndex > 0 && columnIndex <= 12) {
          if(columnIndex % 3 !==0) {
            return [0, 0]
          }else if(columnIndex % 3 ===0) {
            return [1, 3]
          }
        }
      }
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr);
        if (!isNaN(value)) {
          return prev + curr;
        } else {
          return prev;
        }
      }, 0);
    },
    getSummaries1(param) {
      let { columns, data } = param;
      let sums = [];
      let values = {};
      values["allYear_budget"] = data.map(item => {
        if(item["channel_type"]== 0){
          values["allSales_rate"] = Number(item["allYear_budget"])
        }
        if(item["channel_type"]!= 0){
          return Number(item["allYear_budget"])
        }
      });
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = this.adjust_type==1?"站外预算总计：":"站内预算总计：";
          return;
        }
        switch (column.property) {
          case "allYear_budget":
            sums[index] = this.sum(values["allYear_budget"]);
            sums[index] = this.number_format(sums[index],0);
            break;
          case "allSales_rate":
            sums[index] = `${number_format(this.sum(values["allYear_budget"]) / values["allSales_rate"] * 100,0)}%`;
            break;
          default:
            sums[index] = "";
            break;
        }
      });
      return sums;
    },
    getSummaries2(param) {
      let { columns, data } = param;
      let sums = [];
      let values = {};
      values["allYear_budget"] = data.map(item => {
        if(item["channel_type"]== 0){
          values["allSales_rate"] = Number(item["allYear_budget"])
        }
        if(item["channel_type"]!= 0){
          return Number(item["allYear_budget"])
        }
      });
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] =this.adjust_type==1?"站外预算总计：":"站内预算总计：";
          return;
        }
        switch (column.property) {
          case "allYear_budget":
            sums[index] = this.sum(values["allYear_budget"]);
            sums[index] = this.number_format(sums[index],0);
            break;
          case "allSales_rate":
            sums[index] = `${number_format(this.sum(values["allYear_budget"]) / values["allSales_rate"] * 100,0)}%`;
            break;
          default:
            sums[index] = "";
            break;
        }
      });
      return sums;
    },
    getSummaries3(param) {
      let { columns, data } = param;
      let sums = [];
      let values = {};
      values["allYear_budget"] = data.map(item => {
        if(item["channel_type"]== 0){
          values["allSales_rate"] = Number(item["allYear_budget"])
        }
        if(item["channel_type"]!= 0){
          return Number(item["allYear_budget"])
        }
      });
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = this.adjust_type==1?"站外预算总计：":"站内预算总计：";
          return;
        }
        switch (column.property) {
          case "allYear_budget":
            sums[index] = this.sum(values["allYear_budget"]);
            sums[index] = this.number_format(sums[index],0);
            break;
          case "allSales_rate":
            sums[index] = `${number_format(this.sum(values["allYear_budget"]) / values["allSales_rate"] * 100,0)}%`;
            break;
          default:
            sums[index] = "";
            break;
        }
      });
      return sums;
    },
    getSummaries4(param) {
      let { columns, data } = param;
      let sums = [];
      let values = {};
      values["media_surplus_budget"] = data.map(item => Number(item["media_surplus_budget"]));
      values["live_surplus_budget"] = data.map(item => Number(item["live_surplus_budget"]));
      values["cancel_quota"] = data.map(item => Number(item["cancel_quota"]));
      values["next_month_live_quota"] = data.map(item => Number(item["next_month_live_quota"]));
      values["next_month_media_quota"] = data.map(item => Number(item["next_month_media_quota"]));
      columns.forEach((column, index) => {
        if (index === 1) {
          sums[index] = "总计：";
          return;
        }
        switch (column.property) {
          case "media_surplus_budget":
            sums[index] = this.sum(values["media_surplus_budget"]);
            sums[index] = this.number_format(sums[index],0);
            break;
          case "live_surplus_budget":
            sums[index] = this.sum(values["live_surplus_budget"]);
            sums[index] = this.number_format(sums[index],0);
            break;
          case "cancel_quota":
            sums[index] = this.sum(values["cancel_quota"]);
            sums[index] = this.number_format(sums[index],0);
            break;
          case "next_month_media_quota":
            sums[index] = this.sum(values["next_month_media_quota"]);
            sums[index] = this.number_format(sums[index],0);
            break;
          case "next_month_live_quota":
            sums[index] = this.sum(values["next_month_live_quota"]);
            sums[index] = this.number_format(sums[index],0);
            break;

          default:
            sums[index] = "";
            break;
        }
      });
      return sums;
    },
    parseTime,
    number_format
  }
};
</script>

<style lang="scss" scoped>
/deep/ .el-drawer__header{
  margin-bottom: 0;
}
.header-title {
  h2{
    font-size: 18px;
    display: inline-block;
    color: #000;
    margin-right: 30px;
  }
}
.app-container {
  width: 100%;
  max-height: calc(100vh - 150px);
  position: relative;
  overflow-y: scroll;
}
.footer {
  display: flex;
  justify-content: space-between;
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 20px;
}
.success-color {
  color: #67C23A;
}
.warning-color {
  color: #E6A23C;
}
.danger-color {
  color: #F56C6C;
}
.info-color {
  color:#909399;
}

</style>
