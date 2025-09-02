<template>
  <div>
    <ul v-show="menuVisible" :style="{left:left+'px',top:top+'px'}" class="contextmenu">
      <slot name="menuList"></slot>
      <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleTableHeaderMenu()">
        <span>选择列…</span>
      </el-dropdown-item>
    </ul>
    <el-dialog title="选择列" :visible.sync="dialogFormVisible" :append-to-body="true" width="30%">
      <el-button type="primary" size="mini" @click="handleReset">重置</el-button>
      <el-button type="primary" size="mini" @click="handleAllCheck">全选</el-button>
      <el-button type="primary" size="mini" @click="handleInverse">反选</el-button>
      <el-divider content-position="left">拖拽鼠标可以调整字段顺序</el-divider>
      <div style="height:400px;overflow-y:auto">
          <el-tree ref="tree" :data="list" node-key="base_detail_id" default-expand-all @node-drag-end="nodeDragEnd" :allow-drop="allowDrop" show-checkbox draggable :props="defaultProps">
      </el-tree>
      </div>

      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSubmit">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetUserListField,
  SaveUserListFieldConf,
  RecoveryDefaultListFieldConf,
  EditUserListFieldWidthConf
} from "@/api/erpCommon";
export default {
  props: {
    method: {
      type: String
    },
    append: {
      type: String,
      default: "body"
    },
    offsetX: {
      type: Number,
      default: 0
    },
    offsetY: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      menuVisible: false,
      top: 0,
      left: 0,
      dialogFormVisible: false,
      listLoading: false,
      list: [],
      defaultProps: {
        children: "children",
        label: "field_name"
      }
    };
  },
  watch: {
    menuVisible(value) {
      if (value) {
        document.body.addEventListener("click", this.closeMenu);
      } else {
        document.body.removeEventListener("click", this.closeMenu);
      }
    },
    method(value) {
      if (value) {
        this.getHeaderMenu();
      }
    }
  },
  created() {},
  mounted() {},
  destroyed() {},
  methods: {
    getHeaderMenu() {
      this.listLoading = true;
      GetUserListField({ function_method: this.method }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.field_list;
          if (this.dialogFormVisible) this.treeCheck();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    openMenu(column, event) {
      const menuMinWidth = 105;
      const offsetLeft = this.$el.getBoundingClientRect().left; // container margin left
      const offsetWidth = this.$el.offsetWidth; // container width
      const maxLeft = offsetWidth - menuMinWidth; // left boundary
      const left = event.x - offsetLeft + 20; // 20: margin right
      event.returnValue = false;
      if (left > maxLeft) {
        this.left = maxLeft;
      } else {
        this.left = left;
      }
      this.left = this.left - this.offsetX;
      if (this.append == "dialog") {
        this.top = event.clientY - 140 - this.offsetY;
      }
      if (this.append == "body") {
        this.top = event.clientY - 80 - this.offsetY;
      }
      this.menuVisible = true;
    },
    closeMenu() {
      this.menuVisible = false;
    },
    handleTableHeaderMenu() {
      this.dialogFormVisible = true;
      this.treeCheck();
    },
    allowDrop(draggingNode, dropNode, type) {
      if (draggingNode.level === dropNode.level) {
        return type === "prev" || type === "next";
      } else {
        return type === "prev" || type === "next" || type === "inner";
      }
    },
    nodeDragEnd() {
      this.treeCheck();
    },
    treeCheck() {
      var checkList = [];
      this.list.forEach(element => {
        if (element.is_show == "1") {
          checkList.push(element);
        }
      });
      this.$nextTick(() => {
        this.$refs.tree.setCheckedNodes(checkList);
      });
    },
    handleSubmit() {
      let list = Object.assign([], this.list);
      let checkList = this.$refs.tree.getCheckedNodes();
      if (checkList.length < 1) {
        this.$message({
          type: "error",
          message: "至少选择一个列"
        });
        return false;
      }
      list.forEach(element => {
        element.is_show = "0";
        checkList.forEach(a => {
          if (element.field_code == a.field_code) {
            element.is_show = "1";
          }
        });
      });
      SaveUserListFieldConf({
        function_method: this.method,
        field_list: list
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "修改成功"
          });
          this.dialogFormVisible = false;
          this.$emit("refresh");
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleDragent(newWidth, oldWidth, column, event) {
      let newObj = {};
      this.list.forEach(element => {
        if (element.field_code == column.property) {
          element.field_width = newWidth;
          newObj = Object.assign({}, element);
        }
      });
      EditUserListFieldWidthConf(newObj).then(response => {
        if (response.data.res_status_code == 0) {
          // this.$emit("refresh");
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleAllCheck() {
      this.$refs.tree.setCheckedNodes(this.list);
    },
    handleInverse() {
      let list = Object.assign([], this.list);
      let checkList = this.$refs.tree.getCheckedNodes();
      let arr = [];
      let uncheckList = [];
      let listLen = list.length;
      list.forEach((element, i) => {
        checkList.forEach(a => {
          if (a.id == element.id) {
            arr.push(i);
          }
        });
      });
      let arrStr = arr.join(",");
      for (let i = 0; i < listLen; i++) {
        if (arrStr.indexOf(i) < 0) {
          uncheckList.push(list[i]);
        }
      }
      this.$refs.tree.setCheckedNodes(uncheckList);
    },
    handleReset() {
      RecoveryDefaultListFieldConf({
        function_method: this.method
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$emit("refresh");
          this.dialogFormVisible = false;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    }
  }
};
</script>

<style scoped>
.contextmenu li {
  padding: 5px 15px;
  font-size: 12px;
  line-height: 20px;
}
</style>
