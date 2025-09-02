<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane label="月份统计" name="Monthly">
        <Monthly></Monthly>
      </el-tab-pane>
      <el-tab-pane label="季度统计" name="Quarter">
        <Statistical :activeName="activeName" v-if="activeName=='Quarter'"></Statistical>
      </el-tab-pane>
      <el-tab-pane label="半年度统计" name="HalfYear">
        <Statistical :activeName="activeName" v-if="activeName=='HalfYear'"></Statistical>
      </el-tab-pane>
      <el-tab-pane label="年度统计" name="Year">
        <Statistical :activeName="activeName" v-if="activeName=='Year'"></Statistical>
      </el-tab-pane>
      <el-tab-pane label="汇总图表" name="SummaryChart">
        <keep-alive>
          <SummaryChart v-if="activeName=='SummaryChart'"/>
        </keep-alive>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script>
import Monthly from './components/Monthly'
import Statistical from './components/Statistical'
import SummaryChart from './components/SummaryChart';
export default {
name:'RedManSettlementStatisticsReport',
components: { Monthly, Statistical, SummaryChart },
data(){
    return {
      activeName: "Monthly",
    }
}
}
</script>