<template>
    <div class="app-container">
        <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
            <el-tab-pane label="分销线下收款列表" name="OfflineCollList">
                <OfflineCollList v-if="activeName === 'OfflineCollList'" :height="height-50"/>
            </el-tab-pane>
            <el-tab-pane label="旧版线下收款列表" name="PaymentSource">
                <PaymentSource v-if="activeName === 'PaymentSource'" :height="height-50"/>
            </el-tab-pane>
            <el-tab-pane label="资金发布列表" name="Fundrelease">
                <Fundrelease v-if="activeName === 'Fundrelease'" :height="height-50"/>
            </el-tab-pane>
        </el-tabs>
    </div>
</template>

<script>
import OfflineCollList from "./components/OfflineCollList";
import Fundrelease from "./components/Fundrelease";
import PaymentSource from "./components/PaymentSource";
export default {
    name: "paymentSource",
    components: { OfflineCollList, Fundrelease, PaymentSource },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
    },
    data() {
      return {
        activeName: 'OfflineCollList',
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