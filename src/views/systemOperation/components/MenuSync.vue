<template>
  <div>
    <div class="menu-container">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-card>
            <div slot="header" class="clearfix">
              <span>开发库</span>
            </div>
            <div class="filter-container" style="margin-top:10px">
              <AdvancedSearch
                class="filter-item"
                ref="advancedSearch"
                @clearQuery="clearQuery"
                :isShowMore="false"
              >
                <div slot="searchHeader">
                  <el-select
                    v-trim v-model="listQuery.supplier_flag"
                    style="width:200px;"
                    class="filter-item"
                    @change="handleFilter"
                    clearable
                    filterable
                    placeholder="请选择系统"
                  >
                    <el-option
                      v-for="item in baseInfo.supplier_flag"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    >
                    </el-option>
                  </el-select>
                  <el-input
                    placeholder="请输入菜单名"
                    v-trim v-model="listQuery.function_name"
                    clearable
                    filterable
                    style="width: 200px;"
                    class="filter-item"
                    @keyup.enter.native="handleFilter"
                  />
                </div>
                <div slot="searchButton" style="margin-left:10px">
                  <el-button
                    type="primary"
                    icon="el-icon-search"
                    class="filter-item"
                    @click="handleFilter"
                  ></el-button>
                </div>
                <div slot="searchList" class="searchList">
                  <el-form
                    ref="searchForm"
                    :model="listQuery"
                    label-position="right"
                    label-width="100px"
                  >
                    <el-row> </el-row>
                  </el-form>
                </div>
              </AdvancedSearch>
            </div>
            <el-tree
              v-loading="devLoading"
              :data="devList"
              default-expand-all
              node-key="id"
              ref="tree1"
              highlight-current
              :props="defaultProps"
              draggable
              :allow-drop="returnFalse"
              @node-drag-start="handleDragstart"
              @node-drag-end="handleDragend"
            >
            </el-tree>
          </el-card>
        </el-col>
        <el-col :span="12">
          <el-card>
            <div slot="header" class="clearfix">
              <span>生产库</span>
            </div>
            <div class="filter-container" style="margin-top:10px">
              <AdvancedSearch
                class="filter-item"
                ref="advancedSearch"
                @clearQuery="clearQuery"
                :isShowMore="false"
              >
                <div slot="searchHeader">
                  <el-select
                    v-trim v-model="listQuery1.supplier_flag"
                    style="width:200px;"
                    class="filter-item"
                    @change="handleFilter1"
                    clearable
                    filterable
                    placeholder="请选择系统"
                  >
                    <el-option
                      v-for="item in baseInfo.supplier_flag"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    >
                    </el-option>
                  </el-select>
                  <el-input
                    placeholder="请输入菜单名"
                    v-trim v-model="listQuery1.function_name"
                    clearable
                    filterable
                    style="width: 200px;"
                    class="filter-item"
                    @keyup.enter.native="handleFilter1"
                  />
                </div>
                <div slot="searchButton" style="margin-left:10px">
                  <el-button
                    type="primary"
                    icon="el-icon-search"
                    class="filter-item"
                    @click="handleFilter1"
                  ></el-button>
                </div>
                <div slot="searchList" class="searchList">
                  <el-form
                    ref="searchForm1"
                    :model="listQuery1"
                    label-position="right"
                    label-width="100px"
                  >
                    <el-row> </el-row>
                  </el-form>
                </div>
              </AdvancedSearch>
            </div>
            <el-tree
              v-loading="proLoading"
              :data="proList"
              default-expand-all
              ref="tree2"
              :props="defaultProps"
              draggable
              :allow-drop="returnTrue"
              @node-drop="handleNodeDrop"
            ></el-tree>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script>
import AdvancedSearch from "@/components/AdvancedSearch";
import { GetDevMenu, GetProductMenu } from "@/api/systemOperation";
import { GetBaseData  } from "@/api/common";

export default {
  name: "MenuSync",
  components: { AdvancedSearch },
  data() {
    return {
      listQuery: {
        function_name: "",
        supplier_flag: "2"
      }, //搜索条件
      listQuery1: {
        function_name: "",
        supplier_flag: "2"
      }, //搜索条件
      devList: [],
      proList: [],
      devLoading: false,
      proLoading: false,
      defaultProps: {
        children: "sub_functions",
        label: "function_name"
      },
      baseInfo: {},
      menuList:[]
    };
  },
  watch:{
    listQuery1:{
      handler(val){
        if(val && val.supplier_flag != this.listQuery.supplier_flag){
          this.menuList = []
        }
      },
      deep:true,
      immediate:true
    }
  },
  created() {
    this.getDevList();
    this.getProList();
    this.getInfo()
  },
  methods: {
    getInfo(){
      GetBaseData({
        codetypes:"supplier_flag"
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleFilter() {
      this.getDevList();
    },
    handleFilter1() {
      this.getProList();
    },
    clearQuery() {
      this.$refs["searchForm"].resetFields();
      this.handleFilter();
    },
    getDevList() {
      this.devLoading = true;
      GetDevMenu(this.listQuery).then(response => {
        this.devLoading = false;
        if (response.data.res_status_code == 0) {
          this.devList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getProList() {
      this.proLoading = true;
      GetProductMenu(this.listQuery1).then(response => {
        this.proLoading = false;
        if (response.data.res_status_code == 0) {
          this.proList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleDragstart(node, event) {
      node.treeName = "tree1";
      this.$refs.tree2.$emit("tree-node-drag-start", event, { node: node });
    },
    handleDragend(draggingNode, endNode, position, event) {
      // 插入一个空节点用于占位
      let emptyData = { id: +new Date(), children: [] };
      this.$refs.tree1.insertBefore(emptyData, draggingNode);

      this.$refs.tree2.$emit("tree-node-drag-end", event);
      this.$nextTick(() => {
        // 如果是移动到了当前树上，需要清掉空节点
        if (this.$refs.tree1.getNode(draggingNode.data)) {
          this.$refs.tree1.remove(emptyData);
        } else {
          // 如果移动到了别的树上，需要恢复该节点，并清掉空节点
          let data = JSON.parse(JSON.stringify(draggingNode.data));
          this.$refs.tree1.insertAfter(
            data,
            this.$refs.tree1.getNode(emptyData)
          );
          this.$refs.tree1.remove(emptyData);
        }
      });
    },
    returnTrue() {
      if(this.listQuery.supplier_flag == this.listQuery1.supplier_flag){
        return true;
      }else{
        this.$message.warning('请选择同一系统')
        this.menuList = []
        return false
      }
    },
    returnFalse() {
      return false;
    },
    handleNodeDrop(draggingNode, endNode, position, event){
      this.menuList = [...this.proList]
      this.$emit('getList',this.menuList)
    }
  }
};
</script>

<style lang="scss" scoped>
/deep/ .menu-container .el-card__body {
  height: 69vh;
  overflow: hidden;
  // overflow-y: auto;
}
.el-tree{
  height: 95%;
  overflow: hidden;
  overflow-y: auto;
}
</style>
