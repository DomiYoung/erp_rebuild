<!--
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-08-03 13:45:08
 * @LastEditors: etong
 * @LastEditTime: 2020-08-31 17:29:51
-->
<template>
  <div class="app-container">
    <div class="headerContainer">
      <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick" >
        <el-tab-pane label="按客户或订单计算" name="BilledByCustomer" style="width:200px">
        </el-tab-pane>
        <el-tab-pane label="按重量计算" name="BilledByWeight" style="width:200px">
        </el-tab-pane>
      </el-tabs>
      <div class="tipsContainer">
        <!-- （含打标<b>{{orderDeliveryStatusList.today_flag_number}}</b>件） -->
        <!-- （含打标<b>{{orderDeliveryStatusList.today_flag_number}}</b>件） -->
        <div style="margin-right:10px;"><i class="el-icon-warning" style="margin-right:6px;"></i>顺丰日均目标3000件,本月已发顺丰<b>{{orderDeliveryStatusList.month_number || 0}}</b>件,待发顺丰<b>{{orderDeliveryStatusList.month_pend_number || 0}}</b>件,今日已发顺丰<b>{{orderDeliveryStatusList.today_number || 0}}</b>件,待发顺丰<b>{{orderDeliveryStatusList.today_pend_number || 0}}</b>件</div>
        <div class="processContainer"><span>本月完成率 <b>{{orderDeliveryStatusList.month_percentage_complete}}%</b></span><el-progress :text-inside="false" :stroke-width="12" color="#67c23a" :percentage="orderDeliveryStatusList.month_percentage_complete" :show-text="false"	></el-progress></div>
        <div class="processContainer"><span>今日完成率 <b>{{orderDeliveryStatusList.today_percentage_complete}}%</b></span><el-progress :text-inside="false" :stroke-width="12" color="#67c23a" :percentage="orderDeliveryStatusList.today_percentage_complete" :show-text="false"></el-progress></div>
      </div>
    </div>
    <BilledByWeight v-if="activeName=='BilledByWeight'" :height='height-50'></BilledByWeight>
    <BilledByCustomer v-if="activeName=='BilledByCustomer'" :height='height-50'></BilledByCustomer>
  </div>
</template>
<script>
import {
  GetOrderDeliveryStatus // 获取本日和本月的订单发送情况
} from "@/api/toolBox";
import BilledByWeight from './components/BilledByWeight';
import BilledByCustomer from './components/BilledByCustomer';
export default {
  name: 'LogisticsCharges',
  data () {
    return {
      activeName: "BilledByCustomer",
      orderDeliveryStatusList: {} // 本日本月订单发送情况
    }
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  components: {
    BilledByWeight,
    BilledByCustomer
  },
  created() {
    this.getOrderDeliveryStatus();
  },
  methods: {
    /**
     * @description: 获取本日和本月的订单发送情况
     * @param {type} 
     * @return {type} 
     */
    getOrderDeliveryStatus() {
        GetOrderDeliveryStatus().then(response => {
            if (response.data.res_status_code == 0) {
              this.orderDeliveryStatusList = Object.freeze(response.data.res_content);
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          })
    },
    handleClick(tab, event) {
    }
  }
}
</script>
<style lang="scss" scoped>
.headerContainer, .tipsContainer{
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.headerContainer{
  .tipsContainer{
    background: #fdf6ec;
    color: #e6a23c;
    font-size: 14px;
    padding: 10px;
    padding-right: 80px;
    /deep/ .el-progress {
      width: 100px;
      margin-left: 6px;
    }
    /deep/ .el-progress-bar__outer{
      border: none;
    }
  }
}
.processContainer{
  display: flex;
  align-items: center
} 
</style>

