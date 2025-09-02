<template>
    <div class="app-container">
        <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
            <el-tab-pane label="复购产品" name="RepurchaseProducts">
                <RepurchaseProducts :height="height-50"/>
            </el-tab-pane>
            <el-tab-pane label="复购人" name="Repurchaser">
                <Repurchaser :height="height-50"/>
            </el-tab-pane>
        </el-tabs>
    </div>
</template>

<script>
import RepurchaseProducts from "./components/RepurchaseProducts";
import Repurchaser from "./components/Repurchaser";

export default {
    name: "statisticsRepurchaseRate",
    components: { RepurchaseProducts,Repurchaser},
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
    },
    data() {
      return {
        activeName: 'RepurchaseProducts',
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