<template>
  <div v-loading="listLoading" class="attribute-list-wrapper">
    <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">添加一级属性</el-button>
    <div>
      <el-col :span="24" class="tree-wrapper">
        <el-tree v-if="list.length>0" :data="list" :highlight-current="true" name="公司架构" :default-expand-all="true" :expand-on-click-node="false" :props="defaultProps" :filter-node-method="filterNode" ref="tree"
        @node-click="nodeClick"
        @node-contextmenu="openMenu">
          <!-- <span class="custom-tree-node" slot-scope="{ node, data }">
            <span class="fz-s">{{ node.label }}</span>
            <span>
              <el-button type="text" icon="el-icon-plus" size="mini" @click="() => append(data)">
                新增
              </el-button>
              <el-button type="text" icon="el-icon-edit" size="mini" @click="() => update(data)">
                编辑
              </el-button>
              <el-button type="text" icon="el-icon-delete"  size="mini" @click="() => remove(data)">
                删除
              </el-button>
            </span>
          </span> -->
        </el-tree>
      </el-col>
    </div>
    <div v-show="menuVisible" ref="menu">
      <ul id="attr-menu" class="menu contextmenu _attr-menu">
        <el-dropdown-item size="mini" icon="el-icon-plus" v-if="level != 3" @click.native="handleAppend('sibling')">
          <span>添加同级</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-plus" @click.native="handleAppend('subordinate')">
          <span>添加下级</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit()">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleRemove()">
          <span>删除</span>
        </el-dropdown-item>
      </ul>
    </div>
    <el-dialog :title="type==1?'新增':'修改'" :visible.sync="dialogFormVisible" :append-to-body="true" width="500px">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="120px">
        <el-form-item label="属性名称" prop="nature_name">
          <el-input placeholder="属性名称" v-trim v-model="formdata.nature_name">
          </el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('send')">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetAllMaterialNature, AddNature, UpdateNature, DelNatureById } from "@/api/ownbrand";
import waves from "@/directive/waves"; // Waves directive
import permission from "@/directive/permission/index.js"; // 权限判断指令
import checkPermission from "@/utils/permission"; // 权限判断函数
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "pageComponent",
  directives: { permission, waves },
  components: { Contextmenu },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      listLoading: false,
      level: null,
      list: [],
      listQuery: {}, //搜索条件
      defaultProps: {
        children: "children",
        label: "nature_name"
      },
      type: 1,
      dialogFormVisible: false,
      menuVisible: false,
      formdata: {nature_name: ""},
      currentData: {},
      rules: {
        nature_name: [
          { required: true, message: "请填写属性名", trigger: "blur" }
        ]
      }
    };
  },
  created() {
    this.getList();
  },
  mounted() {
    document.addEventListener("scroll", () => {
      this.foo()
    });
  },
  methods: {
    getList() {
      GetAllMaterialNature().then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    filterNode(value, data) {
      if (!value) return true;
      return data.name.indexOf(value) !== -1;
    },
    handleAppend(data) {
      this.dialogFormVisible = true;
      this.type = 1;
      this.$nextTick(() => {
        this.$refs["send"].resetFields();
        if(data === "sibling") { // 添加同级
          this.formdata.parent_id = this.currentData.parent_id;
        }else if(data === "subordinate") { // 添加下级
          this.formdata.parent_id = this.currentData.id;
        }
      })
    },
    handleEdit(data) {
      this.formdata = Object.assign({}, this.currentData);
      this.dialogFormVisible = true;
      this.type = 2;
    },
    handleRemove(data) {
      this.$confirm('此操作将删除该属性, 如果有下级属性, 会将下级属性一并删除, 是否继续? ', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        DelNatureById({ id: this.currentData.id }).then(response => {
          if (response.data.res_status_code == 0) {
            this.dialogFormVisible = false;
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
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        });          
      });
    },
    handleAdd() {
      this.dialogFormVisible = true;
      this.type = 1;
      this.$nextTick(() => {
        this.$refs["send"].resetFields();
        this.formdata.parent_id = 0;
      })
    },
    submitApply() {
      this.$refs["send"].validate(valid => {
        if (valid) {
          if (this.type == 1) { // 新增
            AddNature(this.formdata).then(response => {
              if (response.data.res_status_code == 0) {
                this.dialogFormVisible = false;
                this.$message({
                  type: "success",
                  message: "保存成功"
                });
                this.getList();
              } else {
                this.$message({
                  type: "error",
                  message: response.data.res_message
                });
              }
            });
          } else { // 编辑
            UpdateNature(this.formdata).then(response => {
              if (response.data.res_status_code == 0) {
                this.dialogFormVisible = false;
                this.$message({
                  type: "success",
                  message: "保存成功"
                });
                this.getList();
              } else {
                this.$message({
                  type: "error",
                  message: response.data.res_message
                });
              }
            });
          }
        }
      });
    },
    nodeClick(data, node) {
      console.log(data)
    },
    openMenu(MouseEvent, object, Node, VueComponent) { // 鼠标右击触发事件
      this.currentData = object;
      this.level = Node.level;
      this.menuVisible = true
      let menus = document.getElementsByClassName('_attr-menu');
      for (let i = 0; i < menus.length; i++) {
        const menu = menus[i];
        menu.style.left = MouseEvent.clientX + 'px';
        document.addEventListener('click', this.foo);
        menu.style.top = MouseEvent.clientY + 'px';
      }
    },
    foo() { // 取消鼠标监听事件 菜单栏
      this.menuVisible = false
      document.removeEventListener('click', this.foo)
    }
  }
};
</script>

<style lang="scss" scoped>
.tree-wrapper{
  height: calc(100vh - 300px); 
  overflow-y: scroll;
}
.contextmenu{
  position: fixed;
  li {
    padding: 5px 15px;
    font-size: 12px;
    line-height: 20px;
  }
}
</style>
