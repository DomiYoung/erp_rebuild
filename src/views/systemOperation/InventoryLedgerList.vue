<template>
    <div class="app-container">
        <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
            <el-tab-pane label="中台/NC/旺店通库存台账" name="first">
                <InventoryLedgerList :height="height-70"/>
            </el-tab-pane>
            <el-tab-pane label="旺店通/保宏库存台账" name="second">
                <WDTInventoryLedgerList :height="height-50"/>
            </el-tab-pane>
            <el-tab-pane label="中台库存台账" name="third">
                <MiddleInventoryLedgerList :height="height-70"/>
            </el-tab-pane>
            <el-tab-pane label="中台/旺店通库存对比" name="fourth">
                <WDTInventoryLedgerDifferent :height="height-50"/>
            </el-tab-pane>
        </el-tabs>
    </div>
</template>

<script>
import InventoryLedgerList from "./components/InventoryLedgerList";
import WDTInventoryLedgerList from "./components/WDTInventoryLedgerList";
import MiddleInventoryLedgerList from "./components/MiddleInventoryLedgerList";
import WDTInventoryLedgerDifferent from "./components/WDTInventoryLedgerDifferent";

export default {
    name: "inventoryLedgerList",
    components: { InventoryLedgerList,WDTInventoryLedgerList, MiddleInventoryLedgerList, WDTInventoryLedgerDifferent},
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