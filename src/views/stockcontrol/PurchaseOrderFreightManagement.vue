<template>
  <div class="app-container">
    <el-tabs
      v-trim v-model="activeName"
      type="card"
      @tab-click="handleClick"
    >
    <el-tab-pane name="LargeFreightList">
      <span slot="label">
          国际费用列表<el-tooltip
          content="从供应商仓库到国内港口（香港，深圳）产生的运费"
          placement="top" effect="light"
        >
          <i class="el-icon-info"></i>
        </el-tooltip>
      </span>
      <LargeFreightList :height="height-50" />
    </el-tab-pane>
      <el-tab-pane
        label="国内报关费列表"
        name="SmallFreightList"
      ><span slot="label">
           国内报关费列表<el-tooltip
            content="港口到仓库（优联仓，保宏仓，菜鸟仓，无锡仓等等），可能有多条小运费"
            placement="top" effect="light"
          >
            <i class="el-icon-info"></i>
          </el-tooltip>
        </span>
        <SmallFreightList :height="height-50" />
      </el-tab-pane>
      <el-tab-pane
        label="货代公司"
        name="ForwardingCompany"
      >
      <ForwardingCompany :height="height-50"></ForwardingCompany>
      </el-tab-pane>
    </el-tabs>
    
  </div>
</template>

<script>
import LargeFreightList from "./components/LargeFreightList";
import SmallFreightList from "./components/SmallFreightList";
import ForwardingCompany from "./components/ForwardingCompany";
import CreatePurchaseExpense from './components/CreatePurchaseExpense';
export default {
  name: "PurchaseOrderFreightManagement",
  components: { LargeFreightList, SmallFreightList,ForwardingCompany,CreatePurchaseExpense },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: "LargeFreightList"
    };
  },
  created() {
    if (this.$route.query.activeName) {
      this.activeName = this.$route.query.activeName;
    }
  },
  methods: {
    handleClick(tab, event) {}
  }
};
</script>