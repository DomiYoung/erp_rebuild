<template>
    <div class="app-container">
        <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
            <el-tab-pane label="粉丝数曲线" name="FansCurve">
                <FansCurve :height="height-50"/>
            </el-tab-pane>
            <el-tab-pane label="粉丝增长量比较" name="FansGrowthComParie">
                <FansGrowthComParie :height="height-50"/>
            </el-tab-pane>
            <el-tab-pane label="粉丝增长量排名" name="FansGrowthRank">
                <FansGrowthRank :height="height-50"/>
            </el-tab-pane>
        </el-tabs>
    </div>
</template>

<script>
import FansCurve from "./components/FansCurve";
import FansGrowthComParie from "./components/FansGrowthComParie";
import FansGrowthRank from "./components/FansGrowthRank";
export default {
    name: "micoblogFansAnalysis",
    components: { FansCurve,FansGrowthComParie,FansGrowthRank },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
    },
    data() {
      return {
        activeName: 'FansCurve',
      };
    },
    created() {
        if (this.$route.query.activeName) {
            this.activeName = this.$route.query.activeName;
        }
    },
    methods: {
      handleClick(tab, event) {
        
      }
    }
  };
</script>