<!-- 月度账务列表-查看 -->
<template>
  <div>
    <!-- 店铺账单 -->
    <el-dialog :title="checkFormdata.title" :visible.sync="dialogCheckVisible" top="2vh" :append-to-body="true" :close-on-click-modal="false" width="1300px">
      <el-form v-loading="checkLoading" ref="checkForm" :rules="checkrules" :model="checkFormdata" label-position="left">
        <el-row v-if="checkFormdata.shop_config_tbl">
          <template v-if="checkFormdata.shop_config_tbl.change_list.length>0" v-for="(item,index) in checkFormdata.shop_config_tbl.change_list">
            <el-col v-if="comparisonObj[item]" :span="8">
              <el-form-item :label="comparisonObj[item]+':'" :prop="item">
                <span class="through">{{checkFormdata.shop_config_tbl.old_account[item]}}</span>
                <span class="danger-color">{{checkFormdata.shop_config_tbl.new_account[item]}}</span>
              </el-form-item>
            </el-col>
          </template>
        </el-row>
        <el-row>
          <el-col :span="8">
            <div v-for="tree in checkFormdata.config_tbl" :key="tree.id">
              <div>
                <span v-if="tree.operate_type == 'insert'">
                  <span class="danger-color" style="display:inline-block;padding:2px 0;">【新增项】</span>{{tree.new_account.field_name}}</span>
                <span v-if="tree.operate_type == 'delete'">
                  <span class="success-color" style="display:inline-block;padding:2px 0;">【删除项】</span>{{tree.old_account.field_name}}</span>
              </div>
            </div>
          </el-col>
          <el-col :span="16" v-if="checkFormdata.shop_config_tbl">
            <el-table v-if="checkFormdata.shop_config_tbl.new_account.share_profit_mode!=='constant_ratio'&&checkFormdata.sharing_rate.length" :data="checkFormdata.sharing_rate" border fit highlight-current-row style="width: 100%;">
              <el-table-column property="repository_name" label="仓库名称">
                <template slot-scope="scope">
                  <span>{{scope.row.new_account.repository_name }}</span>
                </template>
              </el-table-column>
              <el-table-column label='低边界值' prop='low_margin' align="center">
                <template slot-scope="scope">
                  <span v-if="scope.row.change_list">
                    <span :class="scope.row.change_list.indexOf('low_margin')<0?'':'through'">{{scope.row.old_account.low_margin }}</span>
                    <span v-if="scope.row.change_list.indexOf('low_margin')>-1" class="danger-color">{{scope.row.new_account.low_margin }}</span>
                  </span>
                </template>
              </el-table-column>
              <el-table-column label='高边界值' prop='high_margin' align="center">
                <template slot-scope="scope">
                  <span v-if="scope.row.change_list">
                    <span :class="scope.row.change_list.indexOf('high_margin')<0?'':'through'">{{scope.row.old_account.high_margin }}</span>
                    <span v-if="scope.row.change_list.indexOf('high_margin')>-1" class="danger-color">{{scope.row.new_account.high_margin }}</span>
                  </span>
                </template>
              </el-table-column>
              <el-table-column property="share_rate" label="分润比分类" align="center">
                <template slot-scope="scope">
                  <span>{{scope.row.new_account.share_rate }}</span>
                </template>
              </el-table-column>
              <el-table-column label='实际分润比' prop='display_rate' align="center">
                <template slot-scope="scope">
                  <span v-if="scope.row.change_list">
                    <span :class="scope.row.change_list.indexOf('display_rate')<0?'':'through'">{{scope.row.old_account.display_rate }}</span>
                    <span v-if="scope.row.change_list.indexOf('display_rate')>-1" class="danger-color">{{scope.row.new_account.display_rate }}</span>
                  </span>
                </template>
              </el-table-column>
            </el-table>
          </el-col>
        </el-row>
        <el-divider v-if="checkFormdata.special_config_tbl" content-position="left" style="margin: 5px 0 20px 0;">
          特殊规则
        </el-divider>
        <el-row v-if="checkFormdata.special_config_tbl" style="margin-bottom:10px;">
          <el-col :span="8" v-for="(item,index) in checkFormdata.special_config_tbl" :key="'special_config_tbl'+index">
            <span v-if="item.operate_type== 'insert'">
              <span class="danger-color" style="display:inline-block;padding:2px 0;">【新增项】</span>{{item.new_account.field_name}}</span>
            <span v-if="item.operate_type == 'delete'">
              <span class="success-color" style="display:inline-block;padding:2px 0;">【删除项】</span>{{item.old_account.field_name}}</span>
          </el-col>
        </el-row>
        <el-divider v-if="checkFormdata.discount_config_tbl" content-position="left" style="margin: 5px 0 20px 0;">
          优惠机制
        </el-divider>
        <el-row>
          <el-col :span="8" v-for="item in checkFormdata.discount_config_tbl" :key="item.field_value">
            <span v-if="item.operate_type== 'insert'">
              <span class="danger-color" style="display:inline-block;padding:2px 0;">【新增项】</span>{{item.new_account.brand_name}}毛利率大于{{(item.new_account.profit_rate_limit*100).toFixed(2)}}%,按第{{item.new_account.share_profit_level}}档分成</span>
            <span v-if="item.operate_type == 'delete'">
              <span class="success-color" style="display:inline-block;padding:2px 0;">【删除项】</span>{{item.old_account.brand_name}}毛利率大于{{(item.old_account.profit_rate_limit*100).toFixed(2)}}%,按第{{item.old_account.share_profit_level}}档分成</span>
          </el-col>
        </el-row>
        <el-row>
          <el-divider content-position="left">特殊品牌结算规则 </el-divider>
          <el-table :data="checkFormdata.special_tbl" border fit highlight-current-row style="width: 100%;">
            <el-table-column property="brand_code" label="品牌编码">
              <template slot-scope="scope">
                <span>{{scope.row.operate_type=='insert'?scope.row.new_account.brand_code:scope.row.old_account.brand_code}}</span>
              </template>
            </el-table-column>
            <el-table-column property="brand_name" label="品牌名称">
              <template slot-scope="scope">
                <span>{{scope.row.operate_type=='insert'?scope.row.new_account.brand_name:scope.row.old_account.brand_name}}</span>
              </template>
            </el-table-column>
            <el-table-column prop="kol_share_rate" label="红人分成比例%">
              <template slot-scope="scope">
                <span v-if="scope.row.operate_type=='insert'">{{Math.floor(scope.row.new_account.kol_share_rate*100)}}</span>
                <span v-if="scope.row.operate_type=='delete'">{{Math.floor(scope.row.old_account.kol_share_rate*100)}}</span>
              </template>
            </el-table-column>
          </el-table>
        </el-row>
        <el-row>
          <el-divider content-position="left">
            品牌折扣配置
          </el-divider>
          <el-table :data="checkFormdata.brand_config_tbl" border fit highlight-current-row style="width: 100%;">
            <el-table-column property="shop_name" label="店铺名称"></el-table-column>
            <el-table-column property="brand_code" label="品牌编码"></el-table-column>
            <el-table-column property="brand_name" label="品牌名称"></el-table-column>
            <el-table-column property="effective_date" label="生效时间" :formatter="formatParseTime" width="100"></el-table-column>
            <el-table-column property="expire_date" label="失效时间" :formatter="formatParseTime" width="100"></el-table-column>
            <el-table-column property="date_clearing_type" label="时间类型" width="100"></el-table-column>
            <el-table-column prop="discount_rate" label="折扣" width="100">
              <template slot-scope="scope">
                <span>{{Math.floor(scope.row.discount_rate*100)}}</span>
              </template>
            </el-table-column>
            <el-table-column property="states" label="状态"></el-table-column>
            <el-table-column label='创建人' prop='create_user_name'>
              <template slot-scope="scope">
                <div>{{scope.row.create_user_name }}</div>
                <div>{{parseTime(scope.row.create_time)}}</div>
              </template>
            </el-table-column>
            <el-table-column label='修改人' prop='update_user_name'>
              <template slot-scope="scope">
                <div>{{scope.row.update_user_name }}</div>
                <div>{{parseTime(scope.row.update_time)}}</div>
              </template>
            </el-table-column>
          </el-table>
        </el-row>
        <el-row>
          <el-divider content-position="left">
            商品折扣配置
          </el-divider>
          <el-table :data="checkFormdata.cost_price_tbl" border fit highlight-current-row style="width: 100%;">
            <el-table-column property="shop_name" label="店铺名称" width="120"></el-table-column>
            <el-table-column property="warehouse_name" label="仓库名称" width="120"></el-table-column>
            <el-table-column property="goods_no" label="商品编码" width="80"></el-table-column>
            <el-table-column property="goods_name" label="商品名称" width="220"></el-table-column>
            <el-table-column property="start_time" label="生效时间" :formatter="formatParseTime" width="80"></el-table-column>
            <el-table-column property="end_time" label="失效时间" :formatter="formatParseTime" width="80"></el-table-column>
            <el-table-column label='时间类型' prop='time_type' align="center" min-width="70">
              <template slot-scope="scope">
                <div>{{ scope.row.time_type=='01'?'交易时间':'到账时间' }}</div>
              </template>
            </el-table-column>
            <el-table-column property="discount_rate" label="折扣" width="40" align="right"></el-table-column>
            <el-table-column property="settlement_cost_price" label="结算成本价" width="80" align="right"></el-table-column>
            <el-table-column property="cost_price" label="月度旺店通成本" width="100" align="right"></el-table-column>
            <el-table-column property="state" label="状态" align="center" width="60">
              <template slot-scope="scope">
                <el-tag v-if="scope.row.state=='0'" type="primary">未生效</el-tag>
                <el-tag v-if="scope.row.state=='1'" type="success">生效中</el-tag>
                <el-tag v-if="scope.row.state=='2'" type="danger">已失效</el-tag>
              </template>
            </el-table-column>
            <el-table-column label='创建人' prop='create_user' width="130">
              <template slot-scope="scope">
                <div>{{scope.row.create_user }}</div>
                <div>{{parseTime(scope.row.create_time)}}</div>
              </template>
            </el-table-column>
            <el-table-column label='修改人' prop='update_user' width="130">
              <template slot-scope="scope">
                <div>{{scope.row.update_user }}</div>
                <div>{{parseTime(scope.row.update_time)}}</div>
              </template>
            </el-table-column>
          </el-table>
        </el-row>
        <el-row>
          <el-divider content-position="left">
            直播配置折扣
          </el-divider>
          <el-table :data="checkFormdata.live_config_tbl" border fit highlight-current-row style="width: 100%;">
            <el-table-column property="live_broadcast" label="直播场次" :formatter="formatParseTime" width="90"></el-table-column>
            <el-table-column property="plat_item_code" label="平台货品ID" width="100"></el-table-column>
            <el-table-column property="product_code" label="产品编码" width="90"></el-table-column>
            <el-table-column property="warehouse_name" label="仓库" width="120"></el-table-column>
            <el-table-column property="taoke_nickname" label="淘客昵称" width="165"></el-table-column>
            <el-table-column prop="negotiation_ratio" label="洽谈比例" width="70" align="right">
              <template slot-scope="scope">
                <span>{{Math.floor(scope.row.negotiation_ratio*100)}}</span>
              </template>
            </el-table-column>
            <el-table-column prop="taoke_rate" label="淘客佣金" width="70" align="right">
              <template slot-scope="scope">
                <span>{{Math.floor(scope.row.taoke_rate*100)}}</span>
              </template>
            </el-table-column>
            <el-table-column prop="supplementary_rate" label="补佣金" width="70" align="right">
              <template slot-scope="scope">
                <span>{{Math.floor(scope.row.supplementary_rate*100)}}</span>
              </template>
            </el-table-column>
            <el-table-column property="mechanism" label="机制" width="120"></el-table-column>
            <el-table-column label='账单下载' prop='download_url' width="100">
              <template slot-scope="scope">
                <el-link v-if="scope.row.download_path" :href="scope.row.download_path" type="primary" target="_blank">点击下载</el-link>
              </template>
            </el-table-column>
            <el-table-column label='创建人' prop='create_user_name' width="130">
              <template slot-scope="scope">
                <div>{{scope.row.create_user_name }}</div>
                <div>{{parseTime(scope.row.create_time)}}</div>
              </template>
            </el-table-column>
            <el-table-column label='修改人' prop='update_user_name' width="130">
              <template slot-scope="scope">
                <div>{{scope.row.update_user_name }}</div>
                <div>{{parseTime(scope.row.update_time)}}</div>
              </template>
            </el-table-column>
          </el-table>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogCheckVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="checkBtnLoading">审核通过</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetAuditSettlementConfig,
  AuditSettlementConfiguration
} from "@/api/onlineCelebrity/monthlyAccountingList";
import {
  GetKolShopBillList,
  GetBrandConfigList,
  GetCostPriceRuleSettingPageList,
  GetLiveSettlementList
} from "@/api/onlineCelebrity/redManAccountConf";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import UploadFile from "@/components/UploadFile";
import MonthlyAccountApplyPayment from "./MonthlyAccountApplyPayment";
import _ from "lodash";
export default {
  name: "MonthlyAccountCheck",
  components: { UploadFile, MonthlyAccountApplyPayment },
  directives: { waves },
  props: {
    row: {
      type: Object
    }
  },
  data() {
    return {
      dialogCheckVisible: false, // 申请付款
      checkLoading: false,
      checkBtnLoading: false,
      checkFormdata: {},
      checkrules: {},
      comparisonObj: {
        cost_price_name: "结算价规则",
        cost_price_value: "结算价折扣比例",
        rule_name: "运费规则",
        labor_cost_name: "人工费用",
        rate: "汇率",
        currency_name: "币种",
        bill_template_name: "结算账单模板"
      }
    };
  },
  created() {
    // 获取信息
    this.getInfo();
  },
  methods: {
    getInfo() {},
    getList() {},
    // 查询详情
    async getDetail() {
      let data = {
        shop_no: this.row.shop_no,
        settlement_period: this.row.settlement_period
      };
      this.checkLoading = true;
      GetAuditSettlementConfig(data).then(res => {
        if (res.data.res_status_code == 0) {
          this.checkLoading = false;
          this.checkFormdata = res.data.res_content;
          this.checkFormdata.title = `${this.row.shop_name}——结算配置`;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },

    async handleVisible() {
      this.dialogCheckVisible = true;
      await this.getDetail();
    },
    handleSubmit() {
      this.$confirm(`确定审核通过吗?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          let data = {
            shop_no: this.row.shop_no,
            settlement_period: this.row.settlement_period
          };
          this.checkBtnLoading = true;
          AuditSettlementConfiguration(data).then(res => {
            if (res.data.res_status_code == 0) {
              this.dialogCheckVisible = false;
              this.checkBtnLoading = false;
              this.$emit("getDetail");
              this.$emit("getList");
              this.$message({
                type: "success",
                message: "保存成功"
              });
            } else {
              this.checkBtnLoading = false;
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        })
        .catch(() => {
          this.checkBtnLoading = false;
          this.$message({
            type: "info",
            message: "已取消操作"
          });
        });
    },
    parseTime,
    formatParseTime(row, column) {
      if (column.property == "effective_date")
        return row.effective_date
          ? parseTime(row.effective_date, "{y}-{m}-{d}")
          : "";
      if (column.property == "expire_date")
        return row.expire_date ? parseTime(row.expire_date, "{y}-{m}-{d}") : "";
      if (column.property == "start_time")
        return row.start_time ? parseTime(row.start_time, "{y}-{m}-{d}") : "";
      if (column.property == "end_time")
        return row.end_time ? parseTime(row.end_time, "{y}-{m}-{d}") : "";
      if (column.property == "live_broadcast")
        return row.live_broadcast
          ? parseTime(row.live_broadcast, "{y}-{m}-{d}")
          : "";
    }
  }
};
</script>

<style lang="scss" scoped>
.through {
  text-decoration: line-through;
}
.success-color {
  color: #67c23a;
}
.danger-color {
  color: #f56c6c;
}
</style>