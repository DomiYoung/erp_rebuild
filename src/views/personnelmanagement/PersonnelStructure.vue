<template>
  <div v-loading="listLoading" class="app-container">
    <div class="filter-container">
      <el-button v-waves class="filter-item" type="primary" @click="handleChange">展开/缩略员工信息</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-refresh" @click="handleReload">同步钉钉/飞书</el-button>
    </div>
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane label="公司人员架构树状结构" name="1">
        <div class="filter-container">
          <el-input placeholder='输入关键字进行过滤' v-trim v-model='filterText' clearable style="width: 200px;" class="filter-item" />
        </div>
        <el-col :span="14">
          <el-tree v-if="list.length>0" :data="list" :highlight-current="true" name="公司架构" :default-expand-all="true" :props="defaultProps" :filter-node-method="filterNode" ref="tree"></el-tree>
        </el-col>
      </el-tab-pane>
      <el-tab-pane label="公司人员架构树状图" name="2">
        <treeChart v-loading="list.length==0" id='chart' name="公司架构" :height="height+200+'px'" :width="width+'px'" :list="list" />
      </el-tab-pane>
      <el-tab-pane label="公司人员架构树状图" name="3">
        <treemapChart v-loading="list.length==0" id='chart1' name="公司架构" :height="height+'px'" :width="width-200+'px'" :list="list" />
      </el-tab-pane>
      <el-tab-pane label="公司人员架构树状结构(人事花名册)" name="4"> 
        <Roster :userInfo="user_info" :height="height-50"></Roster>  
      </el-tab-pane>
    </el-tabs>

  </div>
</template>
<script>
import { GetOrgChartTreeData } from "@/api/personnelmanagement";
import treeChart from "@/components/Charts/treeChart";
import treemapChart from "@/components/Charts/treemapChart";
import Roster from "./components/Roster";
import waves from "@/directive/waves"; // Waves directive
import permission from "@/directive/permission/index.js"; // 权限判断指令
import checkPermission from "@/utils/permission"; // 权限判断函数
export default {
  name: "personnelStructure",
  directives: { permission, waves },
  components: { treeChart, treemapChart, Roster},
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      listLoading: false,
      list: [],
      listQuery: {
        user_info_required: 1
      }, //搜索条件
      defaultProps: {
        children: "children",
        label: "name"
      },
      width: window.outerWidth,
      activeName: "1",
      filterText: "",
      user_info:1
    };
  },

  created() {
    this.getList();
  },
  methods: {
    getList() {
      GetOrgChartTreeData(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = JSON.parse(response.data.res_content);
          console.log(this.list)
          this.settledata();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    settledata() {
      var List = Object.assign(this.list, {});
      this.forEachList(List);
    },
    forEachList(data) {
      data.forEach(element => {
        if (element.children.length > 0) {
          this.forEachList(element.children);
          element.value = element.children.length;
        } else {
          element.value = 1;
        }
      });
    },
    filterNode(value, data) {
      if (!value) return true;
      return data.name.indexOf(value) !== -1;
    },
    handleChange() {
      if (this.listQuery.user_info_required) {
        this.listQuery.user_info_required = 0;
        this.user_info = 0;
      } else {
        this.listQuery.user_info_required = 1;
        this.user_info = 1;
      }
      this.getList();
    },
    handleReload() {
      this.listLoading = true;
      GetOrgChartTreeData({ data_sync: 1 }).then(response => {
        if (response.data.res_status_code == 0) {
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    checkPermission
  },
  watch: {
    filterText(val) {
      this.$refs.tree.filter(val);
    }
  }
};
</script>

<style scoped>
</style>
