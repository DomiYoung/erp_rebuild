<template>
    <div class="app-container">
        <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
            <el-tab-pane label="推广计划申请" name="first">
                <PromotionPlan :height="height-70"/>
            </el-tab-pane>
            <el-tab-pane label="红人评论" name="second">
                <RedComments :height="height-50"/>
            </el-tab-pane>
            <el-tab-pane label="红人审核一览" name="third">
                <RedmanAuditList :height="height-50"/>
            </el-tab-pane>
            <el-tab-pane label="直播审核一览" name="four">
                <LiveRedAuditList :height="height-50"/>
            </el-tab-pane>
            <el-tab-pane label="直播效果" name="five">
                <LiveEffList :height="height-50"/>
            </el-tab-pane>
             <el-tab-pane label="直播效果" name="five">
                <Advertisingbrandsetting :height="height-50"/>
            </el-tab-pane>
        </el-tabs>
    </div>
</template>

<script>
import PromotionPlan from "./components/PromotionPlan";
import RedComments from "./components/RedComments";
import RedmanAuditList from "./components/RedmanAuditList";
import LiveRedAuditList from "./components/LiveRedAuditList";
import LiveEffList from "./components/LiveEffList";
export default {
    name: "ProAuditAndEffect",
    components: { PromotionPlan, RedComments, RedmanAuditList,LiveRedAuditList,LiveEffList,Advertisingbrandsetting},
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
    },
    data() {
      return {
        activeName: 'first'
      };
    },
    methods: {
      handleClick(tab, event) {
        
      }
    }
  };
</script>