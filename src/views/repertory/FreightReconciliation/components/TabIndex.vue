<template>
  <div>
    <el-tabs v-trim v-model="activeName" ref="tabs" type="card">
      <el-tab-pane v-for="(item) in freightTabs" :key="item.name" :label="item.title" :name="item.name"/>
    </el-tabs>
    <!-- 重量差异调整金额 -->
    <DiffAmount :freight-data="freightData" v-show="activeName=='DiffAmount'" :height="220" />
    <!-- 不结算金额 -->
    <UnsettledAmount v-show="activeName=='UnsettledAmount'" :freight-data="freightData" :height="220" />
    <!-- 物流公司账单金额 -->
    <BillAmount v-show="activeName=='BillAmount'" :freight-data="freightData" :detail-type="2" :height="220" />
    <!-- 商品重量更新记录 -->
    <WeightChange v-show="(freightData.warehouse_no!=='009'||freightData.warehouse_no!=='G009')&&activeName=='WeightChange'" @redTip="redTip" :freightData="freightData" @refreshList="refreshList" :detail-type="3" :height="220" />
    <!-- 手工帐金额 -->
    <ManuaAccount v-show="activeName=='ManuaAccount'" :freight-data="freightData" :detail-type="4" :height="220" />
    <!-- 物流赔付金额 -->
    <CompensationAmount v-show="activeName=='CompensationAmount'" :freight-data="freightData" :detail-type="5" :height="220"/>
    <!-- 重量异常 -->
    <WeightUnusual v-show="activeName=='WeightUnusual'" :freight-data="freightData" :detail-type="6" :height="220" />
    <!-- 费率异常 -->
    <RateUnusual v-show="activeName=='RateUnusual'" :freight-data="freightData" :detail-type="7" :height="220" />
    <div v-show="activeName=='Log'">
      <Log :id="queryData.id" type="freight_statement_tbl" :in-dialog="false" height="200"/>
    </div>
  </div>

</template>

<script>
import DiffAmount from './DiffAmount';
import UnsettledAmount from './UnsettledAmount';
import BillAmount from './BillAmount';
import WeightChange from './WeightChange';
import WeightUnusual from './WeightUnusual';
import RateUnusual from './RateUnusual';
import ManuaAccount from './ManuaAccount';
import CompensationAmount from './CompensationAmount';
import Log from '@/components/Log';
import { parseTime } from '@/utils/index';
import { logList } from '@/api/log';
import Pagination from '@/components/Pagination';
export default {
  name: 'settlementParameter',
  components: {
    DiffAmount,
    UnsettledAmount,
    BillAmount,
    WeightChange,
    WeightUnusual,
    RateUnusual,
    ManuaAccount,
    CompensationAmount,
    Log,
    Pagination
  },
  props: {
    queryData: {
      type: Object,
    },
  },
  data() {
    return {
      activeName: 'DiffAmount',
      listLoading: false,
      historyLoading: true,
      freightData: {
        page_size: 50,
        page_no: 1
      },
      freightTabs: [],
      historyTotal: 0,
      historyQuery: {
        page_size: 20,
        page_no: 1
      },
      logList: [],
      tabList1: [
        { name: 'DiffAmount', title: '重量差异调整金额' },
        { name: 'UnsettledAmount', title: '不结算金额' },
        { name: 'BillAmount', title: '物流公司账单金额' },
        { name: 'WeightChange', title: '商品重量更新记录' },
        { name: 'Log', title: '操作日志' }
      ],
      tabList2: [
        { name: 'DiffAmount', title: '重量差异调整金额' },
        { name: 'UnsettledAmount', title: '不结算金额' },
        { name: 'BillAmount', title: '物流公司账单金额' },
        { name: 'Log', title: '操作日志' }
      ],
      tabList3: [
        { name: 'ManuaAccount', title: '手工帐金额' },
        { name: 'Log', title: '操作日志' }
      ],
      tabList4: [
        { name: 'CompensationAmount', title: '物流赔付金额' },
        { name: 'Log', title: '操作日志' }
      ],
      tabList5: [
        { name: 'WeightUnusual', title: '重量异常' },
        { name: 'RateUnusual', title: '费率异常' },
        { name: 'Log', title: '操作日志' }
      ]
    }
  },
  watch: {
    queryData: {
      handler(newValue, oldValue) {
        if (newValue) {
          this.freightData = newValue;
        }
        if (
          this.freightData.type == 0 &&
          (this.freightData.status == 0 || this.freightData.status == 1)
        ) {
          this.$set(this, "freightTabs", this.tabList1); // 系统运费
          this.activeName = this.freightTabs[0].name;
        } else if (this.freightData.type == 0 && this.freightData.status == 4) {
          this.$set(this, "freightTabs", this.tabList2); // 已结算
          this.activeName = this.freightTabs[0].name;
        } else if (this.freightData.type == 1) {
          this.$set(this, "freightTabs", this.tabList3); //手工帐
          this.activeName = this.freightTabs[0].name;
        } else if (this.freightData.type == 2) {
          this.$set(this, "freightTabs", this.tabList4); //物流赔付
          this.activeName = this.freightTabs[0].name;
        } else if (this.freightData.status == 3) {
          this.$set(this, "freightTabs", this.tabList5); //系统结算异常
          this.activeName = this.freightTabs[0].name;
        }
      },
      deep: true,
      immediate: true,
    },
  },
  methods: {
    parseTime,
    getList(historyQuery) {
      historyQuery.key = this.queryData.id;
      historyQuery.operation_name = "freight_statement_tbl";
      this.getLogList(historyQuery);
    },
    getLogList(historyQuery) {
      this.historyLoading = true;
      logList(historyQuery).then((response) => {
        this.historyLoading = false;
        if (response.data.res_status_code == 0) {
          this.logList = response.data.res_content.data_list;
          this.historyTotal = response.data.res_content.total_count;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },
    redTip(list) {
      if (list && list.length > 0) {
        document.getElementById("tab-WeightChange").style = "color:red";
      } else {
        document.getElementById("tab-WeightChange").style = "";
      }
    },
    refreshList(){
      this.$emit("getList")
    },
  },
}
</script>

