<template>
    <div class="app-container">
        <el-row :gutter="32">
            <el-col v-for="(item,index) in list" :key="index" :xs="24" :sm="24" :lg="6">
                <el-card class="box-card">
                    <div class="flex_between_center">
                        <div class="flex_between_center flex_column" style="flex-grow: .2;">
                            <svg-icon class-name="search-icon" style="font-size:100px" :icon-class="item.img" />
                            <p class="bold">{{item.name}}</p>
                        </div>
                        <div  style="flex-grow:1;">
                            <div v-for="(a,b) in item.router" :key="b">
                                <div class="flex_between_center fz-s">
                                    <router-link class="flex_between_center w100" :to="{ path: a.value}">
                                        <p class="pd10_0 mg_0">{{a.name}}</p>
                                        <i class="el-icon-arrow-right"></i>
                                    </router-link>
                                </div>
                                <el-divider class="mg_0"></el-divider>
                            </div>

                        </div>
                    </div>
                </el-card>
            </el-col>
            <el-col v-if="checkPermission(['salary_assistant'])" :xs="24" :sm="24" :lg="8">
              <PurchaseCard/>
            </el-col>
        </el-row>
    </div>
</template>

<script>
import { parseTime } from "@/utils/index";
import PurchaseCard from "./components/PurchaseCard";
import checkPermission from "@/utils/permission"; // 权限判断函数
export default {
  name: "performanceDashboard",
  components: { PurchaseCard },
  data() {
    return {
      listQuery: {}, //搜索条件
      listLoading: true,
      list: [
        {
          name: "采购绩效",
          img: "purchase_icon",
          router: [
            {
              name: "考核配置",
              value: "/personnelmanagement/inspectionConfiguration"
            },
            {
              name: "考核数据",
              value: "/personnelmanagement/inspectionScore"
            },
            {
              name: "考核历史数据",
              value: "/personnelmanagement/inspectionHistoryScore"
            },
            {
              name: "当月考核数据",
              value: "/personnelmanagement/inspectionCurrentMonth"
            },
          ]
        }
      ]
    };
  },
  created() {},
  methods: {
    checkPermission,
    parseTime
  }
};
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
.el-divider--horizontal {
  margin: 0;
}
</style>
