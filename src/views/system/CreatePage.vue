<template>
  <!-- 生成页面 -->
  <div
    v-loading="loading"
    class="padding-10-container app-container hlDetail-card-class1 common-detail"
  >
    <div class="flex-box">
      <div class="header">
        <!-- <sticky :stickyTop="104" :zIndex="10" :position="'fixed'" style="height: 36px; width:100%"> -->
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :span="16">
              <el-row type="flex" align="middle">
                <el-col :span="14">
                  <el-button
                    v-waves
                    v-show="flag < 3"
                    :loading="saveLoading"
                    size="mini"
                    class="primary-btn"
                    type="primary"
                    @click="handleSave"
                    >保存</el-button
                  >
                  <el-button
                    v-waves
                    v-show="flag == 3"
                    class="hasIcon-btn primary-btn"
                    size="mini"
                    type="primary"
                    icon="el-icon-edit"
                    @click="toEdit"
                    >编辑</el-button
                  >
                  <el-button
                    v-waves
                    size="mini"
                    type="default"
                    class="hasIcon-btn color333"
                    icon="el-icon-close"
                    @click="closeCurrentPage"
                    >取消</el-button
                  >
                </el-col>
                <el-col
                  v-show="flag > 1"
                  :span="10"
                  class="el-dropdown-container"
                >
                  <!-- <el-dropdown
                    v-show="formdata.status === '10'"
                    trigger="click"
                    style=""
                    placement="bottom-start"
                  >
                    <span class="el-dropdown-link">
                      操作
                      <i class="el-icon-arrow-down el-icon--right"></i>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item
                        icon="el-icon-close"
                        @click.native="handleDelOpr"
                      >删除</el-dropdown-item
                      >
                    </el-dropdown-menu>
                  </el-dropdown> -->
                </el-col>
              </el-row>
            </el-col>
            <el-col v-if="flag > 1" :span="8" class="right-align-center" />
          </div>
        </el-row>
        <!-- </sticky> -->
      </div>
      <div class="body">
        <el-card class="">
          <el-form
            ref="ruleForm"
            :model="formdata"
            :rules="rules"
            :disabled="flag == 3"
            class="pd10"
            label-width="120px"
          >
            <el-row class="form-main-body-class">
              <el-row :gutter="20">
                <el-col :span="6">
                  <el-form-item label="页面名称" prop="function_name">
                    <el-input
                      v-trim
                      v-model="formdata.function_name"
                      clearable
                      placeholder="页面名称"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="系统" prop="supplier_flag">
                    <el-select
                      v-trim
                      v-model="formdata.supplier_flag"
                      filterable
                      placeholder="选择系统"
                      class="w100"
                      @change="handleSysteChange"
                    >
                      <el-option
                        v-for="item in systemList"
                        :key="item.id"
                        :label="item.name"
                        :value="item.id"
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="路由父级" prop="parent_id">
                    <el-cascader
                      v-trim
                      v-model="formdata.parent_id"
                      placeholder="路由父级"
                      :props="defaultProps"
                      class="filter-item w100"
                      :options="parentRouterList"
                      @change="handleChange"
                    ></el-cascader>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="路由地址" prop="router_url">
                    <el-input
                      v-trim
                      v-model="formdata.router_url"
                      clearable
                      disabled
                      style="width: 100%"
                      placeholder="路由地址"
                    />
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row :gutter="20">
                <el-col :span="6">
                  <el-form-item label="路由icon" prop="icon">
                    <el-select
                      v-trim
                      v-model="formdata.icon"
                      filterable
                      clearable
                      placeholder="路由icon"
                      class="w100"
                    >
                      <el-option
                        v-for="item in iconsMap"
                        :key="item"
                        :label="item"
                        :value="item"
                      >
                        <svg-icon
                          :class-name="item"
                          :icon-class="item"
                          class="fz-ll"
                        />
                        <span>{{ item }}</span>
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="排序" prop="order_by">
                    <el-input
                      v-trim
                      v-model="formdata.order_by"
                      clearable
                      type="number"
                      placeholder="排序"
                    />
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row v-if="flag < 3" class="import-opr-container">
                <!-- 查看状态 以及 完善状态时不可修改 -->
                <el-row>
                  <el-col :span="14">
                    <el-button
                      v-waves
                      class="filter-item"
                      round
                      type="default"
                      icon="el-icon-close"
                      @click="handleRemove"
                      >删除
                      <span v-if="multipleSelection.length"
                        >( {{ multipleSelection.length }} )</span
                      >
                    </el-button>
                  </el-col>
                  <el-col :span="10" class="right-opr-container">
                    <!-- <el-button v-waves class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="referenceDocuments(2)">入库单</el-button> -->
                    <el-button
                      v-waves
                      class="filter-item hasIcon-btn"
                      round
                      type="default"
                      icon="el-icon-plus"
                      @click="referenceDocuments"
                      >引用分组</el-button
                    >
                  </el-col>
                </el-row>
              </el-row>
            </el-row>
            <el-form ref="form" :model="formdata" style="width: 100%">
              <el-table
                v-loading="listLoading"
                ref="multipleTable"
                key="0"
                :data="formdata.combPagedetails"
                :row-class-name="tableRowClassName"
                :max-height="600"
                :min-height="200"
                border
                fit
                stripe
                highlight-current-row
                style="width: 100%"
                header-cell-class-name="headerstyle2"
                @select-all="handleSelectionChange"
                @selection-change="handleSelectionChange"
              >
                <el-table-column
                  :selectable="selectable"
                  type="selection"
                  width="35"
                />
                <el-table-column
                  label="报表名称"
                  prop="function_name"
                  min-width="180"
                />` `
                <el-table-column
                  label="tab名称"
                  prop="tab_name"
                  min-width="180"
                >
                  <template slot-scope="scope">
                    <el-form-item
                      :prop="`combPagedetails[${scope.$index}].tab_name`"
                      :rules="[
                        {
                          required: true,
                          message: '',
                          trigger: 'change',
                        },
                      ]"
                    >
                      <el-input
                        v-trim
                        v-model="scope.row.tab_name"
                        clearable
                        size="mini"
                        placeholder="tab名称"
                        @input="handleTabNameChange(scope.row, $event)"
                      />
                    </el-form-item>
                  </template>
                </el-table-column>
                <el-table-column label="排序号" prop="order_by" width="120">
                  <template slot-scope="scope">
                    <el-form-item
                      :prop="`combPagedetails[${scope.$index}].order_by`"
                      :rules="[
                        {
                          required: true,
                          message: '',
                          trigger: 'change',
                        },
                      ]"
                    >
                      <el-input-number
                        v-trim
                        :controls="false"
                        v-model="scope.row.order_by"
                        :min="0"
                        clearable
                        size="small"
                        placeholder="排序号"
                      />
                    </el-form-item>
                  </template>
                </el-table-column>
                <el-table-column
                  label="查询code"
                  prop="function_code"
                  min-width="80"
                />
                <el-table-column label="icon" prop="icon" min-width="100">
                  <template slot-scope="scope">
                    <div class="fx">
                      <span>{{ scope.row.icon }}</span>
                      <svg-icon
                        v-if="scope.row.icon"
                        :class-name="scope.row.icon"
                        :icon-class="scope.row.icon"
                        class="fz-ll color444"
                      />
                    </div>
                  </template>
                </el-table-column>
                <el-table-column
                  label="tips"
                  show-overflow-tooltip
                  prop="tips"
                  width="500"
                >
                  <template slot-scope="scope">
                    <el-form-item
                      :prop="`combPagedetails[${scope.$index}].tips`"
                    >
                      <el-input
                        v-trim
                        v-model="scope.row.tips"
                        :disabled="scope.row.disabled"
                        autosize
                        type="textarea"
                        clearable
                        size="mini"
                        placeholder="tips"
                        @input="handleTipsChange(scope.row, $event)"
                      />
                    </el-form-item>
                  </template>
                </el-table-column>
              </el-table>
            </el-form>
          </el-form>
        </el-card>
      </div>
    </div>
    <!-- 引用分组 -->
    <GroupList
      ref="GroupList"
      :comb-id="formdata.id"
      :reference-type="2"
      @handleSuccess="getGroupData"
    />
  </div>
</template>

<script>
import icons from "./requireIcons";
import {
  GetCombPageFunctionByID,
  UpdateCombPageFunction,
  AddCombPageFunction,
  GetParentRouterList,
} from "@/api/system";
import waves from "@/directive/waves"; // Waves directive
import {
  parseTime,
  amountFormat,
  deepClone,
  addClac,
  number_format,
} from "@/utils/index";
import Recombination from "@/components/Recombination";
import Sticky from "@/components/Sticky";
import "@/styles/bhStockControl/index.scss";
import GroupList from "./components/GroupList";
export default {
  name: "CreatePage",
  components: {
    Recombination,
    Sticky,
    GroupList,
  },
  directives: {
    waves,
  },
  props: {},
  data() {
    return {
      iconsMap: icons,
      formdata: {
        function_name: "", // 页面名称
        router_url: "", // 路由地址
        icon: "", // icon
        parent_id: [280, 2801, 28011], // 路由父级
        order_by: "", // 排序
        function_code: "businessCoreData", // 组件名称
      },
      rules: {
        function_name: [
          { required: true, message: "请输入页面名称", trigger: "change" },
        ],
        router_url: [
          { required: true, message: "请输入路由地址", trigger: "change" },
        ],
        icon: [
          { required: true, message: "请选择路由icon", trigger: "change" },
        ],
        parent_id: [
          { required: true, message: "请选择路由父级", trigger: "change" },
        ],
        order_by: [
          { required: true, message: "请输入排序", trigger: "change" },
        ],
        supplier_flag: [
          { required: true, message: "请选择系统", trigger: "change" },
        ],
      },
      defaultProps: {
        value: "id",
        label: "function_name",
        children: "children",
        checkStrictly: false,
      },
      systemList: [
        {
          id: "2",
          name: "oak",
        },
        {
          id: "4",
          name: "maple",
        },
      ],
      loading: false,
      listLoading: false, //
      flag: +this.$route.query.type, // 1 新增 2 修改 3 查看
      multipleSelection: [], //
      saveLoading: false, // 保存
      detailId: this.$route.query.id || 0,
      delArr: [], // 删除明细id
      parentRouterList: [], // 父级路由
      detail_ids: this.$route.query.ids || "", // 从分组查询创建页面 分组的id
      code: Math.random().toString(36).substr(2),
    };
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.flag > 1 && this.getDetail(this.detailId);
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  methods: {
    deepClone,
    amountFormat,
    parseTime,
    addClac,
    number_format,
    /**
     * @description: 获取下拉框数据
     * @param {*}
     * @return {*}
     */
    async getInfo() {
      await GetParentRouterList({
        function_name: "",
        supplier_flag: this.formdata.supplier_flag,
      }).then(async (response) => {
        if (+response.data.res_status_code === 0) {
          this.parentRouterList = await this.handleTreeList(
            response.data.res_content
          );
          this.detail_ids && this.getDetail(this.detailId);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },

    handleTreeList(list) {
      if (!list) return;
      // 删除第三级children
      for (var i = 0; i < list.length; i++) {
        if (list[i].children && list[i].children.length < 1) {
          // 判断children的数组长度
          list[i].children = undefined;
        } else {
          this.handleTreeList(list[i].children);
        }
      }
      return list;
    },

    handleSysteChange(val) {
      this.formdata.parent_id = "";
      this.getInfo();
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    getDetail(id) {
      this.loading = true;
      GetCombPageFunctionByID({
        id: this.detailId,
        detail_ids: this.detail_ids,
      }).then(async (response) => {
        this.loading = false;
        if (+response.data.res_status_code === 0) {
          this.formdata = response.data.res_content;
          this.code = this.formdata.router_url
            ? this.formdata.router_url.substr(
                this.formdata.router_url.lastIndexOf("/") + 1
              )
            : Math.random().toString(36).substr(2);
          if (this.formdata.parent_id === 0) this.formdata.parent_id = null;
          // 处理路由父级回显
          await this.getInfo();
          if (this.formdata.supplier_flag === '4') {
            this.formdata.parent_id = await this.findParentById(this.parentRouterList, this.formdata.parent_id) || [];
          }else {
            this.formdata.parent_id = [this.formdata.parent_id]
          }
        
          // this.detailId = response.data.res_content.id
          this.$nextTick(() => {
            this.$refs.multipleTable && this.$refs.multipleTable.doLayout();
            this.$refs.ruleForm.clearValidate();
          });
          this.$forceUpdate();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },

    findParentById(nodes, childId, parentId = null) {
      for (const node of nodes) {
        if (node.id === childId) {
          // 当找到子节点时，返回一个包含父节点ID和子节点ID的数组
          return [parentId, node.id];
        }
        if (node.children) {
          // 如果当前节点有子节点，递归搜索这些子节点
          const result = this.findParentById(node.children, childId, node.id);
          if (result) {
            // 如果在子节点中找到了匹配的节点，返回结果
            return result;
          }
        }
      }
      // 如果在当前分支中没有找到匹配的节点，返回null
      return null;
    },
    editRoute(Id) {
      let route = Object.assign({}, this.$route),
        linkStr = "id=" + route.query.id,
        link = this.$route.fullPath.replace(linkStr, "id=" + Id);

      route.query = {
        backUrl: this.$route.query.backUrl,
        type: this.$route.query.type,
        id: Id,
        parent_t: this.$route.query.parent_t,
        t: this.$route.query.t,
      };
      window.history.pushState({}, "", "/#" + link);
      route.fullPath = link;
      this.$store.dispatch("editVisitedViews", route);
    },
    /**
     * @description: 删除操作
     * @param {*}
     * @return {*}
     */
    handleDelOpr() {},
    checkForm(formName) {
      return new Promise((resolve, reject) => {
        this.$refs[formName].validate((valid) => {
          if (valid) {
            resolve();
          } else reject();
        });
      });
    },
    /**
     * @description: 保存操作
     * @param {*} formdata
     * @return {*}
     */
    handleSave() {
      const formdata = deepClone(this.formdata);
      const list = [];
      list.push(this.checkForm("ruleForm"), this.checkForm("form"));
      Promise.all(list)
        .then(async () => {
          this.$set(formdata, "path", formdata.router_url);
          this.$set(formdata, "function_code", "businessCoreData");
          if (
            !formdata.combPagedetails ||
            formdata.combPagedetails.length < 1
          ) {
            this.$message.warning("请至少引用一个分组");
            return;
          }
          // 通过
          this.saveLoading = true;
          this.loading = true;
          let response;
           // 处理路由父级
           const id = this.formdata.parent_id.length === 1 ? this.formdata.parent_id[0] : this.formdata.parent_id[1];
            this.$set(formdata, "parent_id", id);
          if (this.flag === 1) {
            response = await AddCombPageFunction(formdata);
          }
          if (this.flag === 2) {
            response = await UpdateCombPageFunction(formdata);
          }
          this.saveLoading = false;
          this.loading = false;
          if (+response.data.res_status_code === 0) {
            this.$message({
              type: "success",
              message: "保存成功！",
            });
            this.$router.push({
              path: "pageList",
              query: {
                backUrl: "pageList",
                t: +new Date(),
              },
            });
            // this.closeCurrentPage()
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message,
            });
          }
        })
        .catch((e) => {
          return e;
        });
    },
    /**
     * @description: 页面假删除
     * @param {*}
     * @return {*}
     */
    handleRemove() {
      const _multipleSelection = this.multipleSelection.slice(0);
      const indexArr = _multipleSelection.map((item, index) => item.index);
      this.listRowDel(indexArr);
    },
    /**
     * @description: 引用分组
     * @param {*}
     * @return {*}
     */
    referenceDocuments() {
      this.$nextTick(() => {
        this.$refs.GroupList.handleDiaShow();
      });
    },
    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    closeCurrentPage() {
      this.$store.dispatch("delView", this.$route);
      this.$router.push({
        name: this.$route.query.backUrl,
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
        },
      });
    },
    /**
     * @description: 获取子组件确定后的值
     * @param {*} data
     * @return {*}
     */
    getGroupData(data) {
      let cpData = [];
      let list = [];
      if (!this.formdata.combPagedetails)
        this.$set(this.formdata, "combPagedetails", []);
      list = [...deepClone(this.formdata.combPagedetails), ...deepClone(data)];
      cpData = [...list];

      this.$set(this.formdata, "combPagedetails", []); // 先清空
      this.$set(this.formdata, "combPagedetails", cpData); // 再赋值
      this.$nextTick(() => {
        this.$refs["multipleTable"].doLayout();
      });
    },
    tableRowClassName(row, index) {
      // 给每条数据添加一个索引
      row.row.index = row.rowIndex;
      row.row.onlyId = row.rowIndex;
    },
    /**
     * @description: delete the row due to the goods_no
     * @param {type}
     * @return:
     */
    listRowDel(indexList) {
      const _list = deepClone(this.formdata.combPagedetails);
      if (this.multipleSelection.length <= 0) {
        this.$message.warning("请至少选中一个分组");
        return;
      }
      this.$confirm("确认删除?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          const newArr = [];
          _list.forEach((item, index) => {
            if (indexList.indexOf(index) < 0) {
              newArr.push(item);
            } else {
              if (item.id) {
                this.delArr.push(item.id);
              }
            }
          });
          this.$set(this.formdata, "combPagedetails", []);
          this.$set(this.formdata, "combPagedetails", newArr);
          // this.$set(this.formdata, 'deleted_id', [])
          // this.$set(this.formdata, 'deleted_id', this.delArr)
          this.$refs.multipleTable.clearSelection();
        })
        .catch((err) => {
          console.log(err);
          this.$message({
            type: "info",
            message: "已取消",
          });
        });
    },
    selectable(row, index) {
      return true;
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    toEdit() {
      this.$router.push({
        path: "createPage",
        query: {
          id: this.formdata.id,
          type: "2",
          backUrl: "pageList",
          t: +new Date(),
        },
      });
    },
    async handleChange(val) {
      // 路由配置规则  /父级路由code/businessCoreData/自定义code
      if (val.length === 0) return;
      const id = val.length === 1 ? val[0] : val[1];
      const parent = await this.findNodeById(this.parentRouterList, id);
      const router_url = `/${parent.function_code}/businessCoreData/${this.code}`;
      this.$set(this.formdata, "router_url", router_url);
    },

    // 根据路由id查找对应数组
    findNodeById(nodes, id) {
      for (const node of nodes) {
        if (node.id === id) {
          return node;
        }
        const found = node.children ? this.findNodeById(node.children, id) : null;
        if (found) return found;
      }
      return null;
    },
    handleTabNameChange(item, val) {
      this.formdata.combPagedetails.forEach((e) => {
        if (
          !this.formdata.combPagedetails.find(
            (c) => c.tab_name == e.tab_name && c.onlyId != e.onlyId
          )
        ) {
          this.$set(e, "disabled", false);
        }
      });
      const obj1 = this.formdata.combPagedetails.find(
        (c) => c.tab_name == item.tab_name && c.onlyId != item.onlyId
      );
      obj1 ? this.$set(item, "tips", obj1.tips) : "";
      obj1
        ? this.$set(item, "disabled", true)
        : this.$set(item, "disabled", false);
    },
    handleTipsChange(item, val) {
      this.formdata.combPagedetails.forEach((c) => {
        if (c.tab_name == item.tab_name && c.onlyId != item.onlyId) {
          this.$set(c, "tips", item.tips);
        }
      });
    },
  },
};
</script>

<style lang="scss" scoped>
/deep/ .el-table__body-wrapper {
  /deep/ .el-form-item--mini.el-form-item {
    margin-bottom: 0;
  }
  /deep/ .el-form-item__error {
    display: none;
  }
}

.padding-10-container.app-container {
  overflow: hidden;
  & /deep/.tableStyle3 {
    max-height: 100% !important;
  }
}
/deep/ .text-align-left .el-input__inner {
  text-align: left;
}
.fx {
  display: flex;
  justify-content: space-between;
}
/deep/ .el-table__body tr.current-row > td {
  background-color: #b8cfce !important;
}
/deep/ .el-table td.el-table__cell .cell .el-form-item--mini.el-form-item {
  margin-bottom: 0px;
}
/deep/ .el-input-number .el-input__inner {
  text-align: left;
}
/deep/ .el-input-number--small {
  width: 100%;
}
</style>
