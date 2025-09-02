<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input placeholder='角色代码' v-trim v-model='listQuery.role_code' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='角色名称' v-trim v-model='listQuery.role_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="linkTo">新增</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" @row-contextmenu="openMenu" @row-click="openMenu" header-cell-class-name="headerstyle">
      <el-table-column label='角色名称' sortable="custom" prop='role_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.role_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='角色代码' sortable="custom" prop='role_code' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.role_code}}</span>
        </template>
      </el-table-column>
      <el-table-column label='创建时间' sortable="custom" prop='create_time' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='更新时间' sortable="custom" prop='update_time' align="center" :formatter="parseTime">
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)" v-if="checkPermissionByMeta('edit',this.$route.meta.page_functions)==='9'">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log showType="text" type="erpa_role_tbl" :id="activeTableRow.role_code" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>
</template>
<script>
import { GetRoleList, DeleteRole } from "@/api/system";

import waves from "@/directive/waves"; // Waves directive

import { parseTime } from "@/utils/index";

import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Log from "@/components/Log";
import Contextmenu from "@/components/Contextmenu";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数

export default {
  name: "roleList",
  components: {
    Pagination,
    Log,
    Contextmenu
  },
  directives: {
    waves
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: []
    };
  },

  created() {
    // 获取信息
    this.getInfo();
    if (JSON.parse(sessionStorage.getItem(this.$route.name))) {
      this.listQuery = JSON.parse(sessionStorage.getItem(this.$route.name));
    }
    this.getList();
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  methods: {
    checkPermissionByMeta,
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    // 获取列表
    getList() {
      this.listLoading = true;
      sessionStorage.setItem(this.$route.name, JSON.stringify(this.listQuery));
      GetRoleList(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getInfo() {},
    sortChange(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQuery.direction = "desc";
      } else if (order == "ascending") {
        this.listQuery.direction = "asc";
      } else {
        this.listQuery.direction = "";
      }
      this.listQuery.order_by = prop;
      this.getList();
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    // 跳转
    linkTo() {
      this.$store.dispatch("delView", this.$route);
      this.$router.push({
        name: "roleDetail",
        query: {
          t: +new Date() //保证每次点击路由的query项都是不一样的，确保会重新刷新view
        }
      });
    },
    handleEdit(row) {
      this.$store.dispatch("delView", this.$route);
      this.$router.push({
        name: "roleDetail",
        query: {
          t: +new Date(), //保证每次点击路由的query项都是不一样的，确保会重新刷新view
          id: row.role_code,
          parent_t: this.$route.query.t
        }
      });
    },
    handleDelete(row) {
      this.$confirm("确认删除?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          DeleteRole(row).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "删除成功"
              });
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消"
          });
        });
    },

    parseTime(row, column) {
      if (column.property == "create_time") return parseTime(row.create_time);
      if (column.property == "update_time") return parseTime(row.update_time);
    }
  }
};

//{"search":[{"type":"input","placeholder":"角色代码","model":"role_code","dataname":"","func":"","label":"","value":"","format":""},{"placeholder":"角色名称","model":"role_name","type":"input"}],"add":{"show":true,"link":"roleDetail"},"table":[{"prop":"role_name","content":"role_name","type":"text","label":"角色名称"},{"label":"角色代码","type":"text","prop":"role_code","content":"role_code"},{"prop":"create_time","content":"create_time","type":"time","label":"创建时间"},{"prop":"update_time","content":"update_time","type":"time","label":"更新时间"}],"name":"roleList","file":"system","pagesize":"50","port":"GetRoleList"}
</script>

