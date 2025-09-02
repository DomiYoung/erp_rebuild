<!-- 月度账务列表-查看 -->
<template>
  <div>
    <!-- 店铺账单 -->
    <el-dialog :title="detailFormdata.title" :visible.sync="dialogDetailVisible" top="2vh" :append-to-body="true" :close-on-click-modal="false" width="1200px">
      <el-form v-loading="detailLoading" ref="applyPaymentForm" :rules="detailrules" :model="detailFormdata" label-position="right">
        <el-row>
          <el-col :span="8">
            <el-form-item label="店铺名称：" prop="shop_name">
              <span>{{detailFormdata.shop_name}}</span>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="账单状态：" prop="status">
              <el-tag v-if="detailFormdata.status=='60'" type="primary">待付款</el-tag>
              <el-tag v-if="detailFormdata.status=='10'" type="primary">生成中</el-tag>
              <el-tag v-if="detailFormdata.status=='30'" type="primary">规则待审核</el-tag>
              <el-tag v-if="detailFormdata.status=='50'" type="primary">账单待确认</el-tag>
              <el-tag v-if="detailFormdata.status=='70'" type="primary">付款审核中</el-tag>
              <el-tag v-if="detailFormdata.status=='99'" type="success ">已结清</el-tag>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="结算期间（按交易到账）：" prop="settlement_period">
              <span>{{detailFormdata.settlement_period}}</span>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="生成时间：" prop="completed_time">
              <span>{{parseTime(detailFormdata.completed_time)}}</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-table class="tableStyle2" :key="1" ref="table" :data="detailFormdata.Data.list" fit stripe highlight-current-row style="width: 100%;" :height="400" header-cell-class-name="headerstyle2">
            <template v-for="(item,index) in detailFormdata.Data.title">
              <el-table-column :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                  <span v-if="scope.row[item.field_code]">{{ scope.row[item.field_code] }}</span>
                </template>
              </el-table-column>
            </template>
          </el-table>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-dropdown>
          <el-button type="primary">
            查看历史版本<i class="el-icon-arrow-down el-icon--right"></i>
          </el-button>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item v-for="item in detailFormdata.history" :key="item.id" @click.native="handleGetDetail(item.id)">{{item.shop_name}} {{item.year_month}}月 ￥{{item.kol_service_amount}} 【{{parseTime(item.completed_time)}}】</el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
        <el-button v-if="detailFormdata.status=='10'" type="primary" @click="handleSubmitRuleApply">提交规则申请</el-button>
        <el-button v-if="detailFormdata.status=='30'" type="primary" @click="handleCheck">审核结算配置</el-button>
        <el-button v-if="detailFormdata.status=='60'" type="primary"  @click="handleApplyPayment">申请付款</el-button>
        <el-button v-if="detailFormdata.status=='50'" type="primary" @click="handleConfirmLastV">确定为最终版本</el-button>
      </div>
    </el-dialog>
    <MonthlyAccountApplyPayment ref="MonthlyAccountApplyPayment" :row="row" @getList="getList" @getDetail="getDetail"/>
    <MonthlyAccountCheck ref="MonthlyAccountCheck" :row="row" @getList="getList" @getDetail="getDetail"/>
    <MonthlyAccountSubmitRuleApply ref="MonthlyAccountSubmitRuleApply" :row="row" @getList="getList" @getDetail="getDetail" />
  </div>
</template>

<script>
import { EnsureFinalVersion, GetReportView } from '@/api/onlineCelebrity/monthlyAccountingList';
import { GetShopByUser, GetBaseDataByCodetype, GetCurrencyRateByCode } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import UploadFile from "@/components/UploadFile";
import MonthlyAccountApplyPayment from './MonthlyAccountApplyPayment';
import MonthlyAccountCheck from './MonthlyAccountCheck';
import MonthlyAccountSubmitRuleApply from './MonthlyAccountSubmitRuleApply';
import _ from 'lodash';
export default {
  name: "MonthlyAccountDetail",
  components: { UploadFile, MonthlyAccountApplyPayment, MonthlyAccountCheck, MonthlyAccountSubmitRuleApply },
  directives: { waves },
  props: {
    row: {
      type: Object
    }
  },
  data() {
    return {
      detailId: "",
      dialogDetailVisible: false, // 申请付款
      detailLoading: false,
      detailBtnLoading: false,
      detailFormdata: {
        Data: {
          list: [],
          title: []
        },
        history: [],
      },
      detailrules: {},
    }
  },
  created() {
    // 获取信息
    this.getInfo();
  },
  methods: {
    getInfo() {
      // 结算类型
      GetBaseDataByCodetype({codetype: "shop_clearing_type"}).then(response => {
        if (response.data.res_status_code == 0) {
          this.settlement_type = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getList() {
      this.$emit('getList');
    },
    handleGetDetail(id) {
      this.detailId = id;
      this.getDetail();
    },
    getDetail() {
      if(this.detailId!=0){
          this.detailLoading = true;
          GetReportView({id: this.detailId}).then(response => {
          if (response.data.res_status_code == 0) {
            this.detailLoading = false;
            this.detailFormdata = response.data.res_content;
            const title = `${this.detailFormdata.shop_name}——${this.detailFormdata.settlement_period.split('-')[0]}年${this.detailFormdata.settlement_period.split('-')[1]}月结算账单`;
            this.$set(this.detailFormdata, 'title', title);
            this.$forceUpdate();
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message,
            });
          }
        });
      }else{
        this.dialogDetailVisible=false
         this.$message({
              type: "error",
              message: "当前店铺暂无历史账单"
         });
      }
     
    },
    handleVisible() {
      this.dialogDetailVisible = true;
      this.detailId = this.row.co_order_id;
      this.getDetail();
    },
    // 提交申请规则
    handleSubmitRuleApply() {
      this.$refs.MonthlyAccountSubmitRuleApply.handleVisible();
    },
    // 审核结算配置
    handleCheck() {
      this.$refs.MonthlyAccountCheck.handleVisible();
    },
    handleApplyPayment() {
      this.$refs.MonthlyAccountApplyPayment.handleVisible();
    },
    // 确定为最终版本
    handleConfirmLastV(row) {
      this.$confirm('确定当前账单为最终版本吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true;
            EnsureFinalVersion({id: row.id}).then(res => {
              if(res.data.res_status_code == 0) {
                instance.confirmButtonLoading = false;
                done();
                this.getList();
                this.$message({
                  type: 'success',
                  message: '确定成功'
                }); 
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                }); 
              }
            })
          }else {
            done();
          }
        }
      }).then(() => {
        
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消操作'
        });          
      });
    },
    parseTime,
  }
}
</script>
<style lang="scss" scoped>
  
</style>