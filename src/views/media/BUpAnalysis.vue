<template>
    <div class="app-container">
        <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
            <el-tab-pane label="粉丝数曲线" name="BzCurve">
                <BzCurve :height="height-50"/>
            </el-tab-pane>
            <el-tab-pane label="粉丝增长量比较" name="BzGrowthComParie">
                <BzGrowthComParie :height="height-50"/>
            </el-tab-pane>
            <el-tab-pane label="粉丝增长量排名" name="BzGrowthRank">
                <BzGrowthRank :height="height-50"/>
            </el-tab-pane>
        </el-tabs>
    </div>
</template>

<script>
import BzCurve from "./components/BzCurve";
import BzGrowthComParie from "./components/BzGrowthComParie";
import BzGrowthRank from "./components/BzGrowthRank";
export default {
    name: "bUpAnalysis",
    components: { BzCurve,BzGrowthComParie,BzGrowthRank },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
    },
    data() {
      return {
        activeName: 'BzCurve',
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