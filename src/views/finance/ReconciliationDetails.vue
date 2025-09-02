<template>
<!-- 对账明细(商品) -->
<div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
        <el-tab-pane label="已对账商品" name="ReconciledGoods">
            <ReconciledGoods v-if="activeName === 'ReconciledGoods'" :height="height-50"/>
        </el-tab-pane>
        <el-tab-pane label="未对账商品" name="UnreconciledGoods">
            <UnreconciledGoods v-if="activeName === 'UnreconciledGoods'" :height="height-50"/>
        </el-tab-pane>
    </el-tabs>
</div>
</template>

<script>
import ReconciledGoods from "./components/ReconciledGoods";
import UnreconciledGoods from "./components/UnreconciledGoods";
export default {
    name: 'reconciliationDetails',
    components: { ReconciledGoods, UnreconciledGoods },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
    },
    data() {
        return {
        activeName: 'ReconciledGoods',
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
}
</script>