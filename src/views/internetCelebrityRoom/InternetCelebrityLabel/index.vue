<!-- 红人标签 -->
<template>
  <div class="app-container">
    <el-row class="interne-celebrity-label">
      <el-col :span="6">
        <el-card class="box-card" shadow="never">
          <div slot="header" class="clearfix">
            <span>标签分组</span>
            <el-button style="float: right; padding: 3px 0" type="text" @click="handleCreateTagGroup" v-if="labelConf">创建分组</el-button>
          </div>
          <div class="tag-group-wrapper" v-loading="tagGroupLoading">
            <div v-for="(o, index) in list" :key="o.id" :class="{'checked-tag-group-item': o.id == currentGroupID,'text': true, 'tag-group-item': true}" @click="handleTagGroupItemClick(o)">
              <div class="flex_between_center">
                <div>
                  <span class="group-color" :style="{'backgroundColor': o.colour}"></span>
                  {{o.group_name }}
                </div>
                <div v-if="labelConf">
                  <el-button type="text" @click.stop="handleEditTagGroup(o)">编辑</el-button>
                  <el-button type="text" @click.stop="handleDeleteTagGroup(o)">删除</el-button>
                </div>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="18">
        <el-card class="box-card" shadow="never">
          <div slot="header" class="clearfix">
            <span>{{currentGroupName}}</span>
            <el-button style="float: right; padding: 3px 0" type="text" @click="handleCreateTag" v-if="labelConf">添加标签</el-button>
          </div>
          <div class="text tag-item" v-loading="tagLoading">
            <el-dropdown v-for="(item, i) in tagList" :key="item.id">
              <span class="primary">
                <tag :styleOptions="{'border-color':item.colour,'color':item.colour,'background-color':'#fff'}" hit @click="handleTagClick(item)" @close="handleClose('close')">{{item.label_name}}</tag>
              </span>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item icon="el-icon-edit-outline" @click.native="handleEditTag(item)">重命名</el-dropdown-item>
                <el-dropdown-item icon="el-icon-delete" @click.native="handleDeleteTag(item)">删除</el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <!-- 创建/编辑标签分组 -->
    <el-dialog :title="groupType=='create'?'新增标签分组':'编辑标签分组'" :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" width="600px">
      <el-form ref="formSend" :model="formdata" :rules="formRules" label-position="right" label-width="100px">
        <el-form-item label="分组名称:" prop="group_name">
          <el-input placeholder=' 请输入组名称，最长10个字符' v-trim v-model='formdata.group_name' maxlength="10" show-word-limit clearable/>
        </el-form-item>
        <el-form-item label="分组类型:" prop="type">
          <el-radio-group v-trim v-model="formdata.type">
            <el-radio :label="1">单选</el-radio>
            <el-radio :label="2">多选</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="分组颜色:" prop="colour">
          <el-color-picker v-trim v-model="formdata.colour"></el-color-picker>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitTagGroup()" :loading="tagGroupBtnLoading">确认</el-button>
      </div>
    </el-dialog>
    <!-- 创建/编辑标签 -->
    <el-dialog :title="tagType=='create'?'新增标签':'编辑标签'" :visible.sync="dialogTagVisible" :append-to-body="true" :close-on-click-modal="false" width="600px">
      <el-form ref="tagformSend" :model="tagFormdata" :rules="tagFormRules" label-position="right" label-width="100px">
        <el-form-item label="标签名称:" prop="label_name">
          <el-input placeholder=' 请输入组名称，最长10个字符' v-trim v-model='tagFormdata.label_name' maxlength="10" show-word-limit clearable/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTagVisible = false">取消</el-button>
        <el-button type="primary" @click="submitTag()" :loading="tagBtnLoading">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { GetCelebrityLabelInfo, GetCelebrityLabelDetail, SaveCelebrityLabelGroup, DeleteCelebrityLabelGroup, SaveCelebrityLabel, DeleteCelebrityLabel } from '@/api/internetCelebrityRoom/internetCelebrityLabel';
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
  name: 'InternetCelebrityLabel',
  data () {
    return {
      tagGroupLoading: false,
      tagLoading: false,
      currentGroupID: null,
      currentGroupName: '',
      list: [],
      tagList: [],
      groupType: 'create',
      dialogVisible: false,
      tagGroupBtnLoading: false,
      formdata: {
        group_name: '',
        type: 2,
        colour: '#409EFF'
      },
      formRules: {
        group_name: [{required: true, message: '请输入分组名称', trigger: 'blur'}],
        type: [{required: true, message: '请选择分组类型', trigger: 'change'}],
        colour: [{required: true, message: '请选择分组颜色', trigger: 'change'}],
      },
      tagType: 'create',
      tagBtnLoading: false,
      dialogTagVisible: false,
      tagFormdata: {
        label_name: '',
      },
      tagFormRules: {
        label_name: [{required: true, message: '请输入标签名称', trigger: 'blur'}],
      }
    }
  },
  mounted () {
    this.getList();
    console.log(this.$route.meta.page_functions)
  },
  computed: {
    labelConf() {
      return this.checkPermissionByMeta('labelConf',this.$route.meta.page_functions)=='9';
    }
  },
  methods: {
    checkPermissionByMeta,
    getList() {
      this.tagGroupLoading = true;
      GetCelebrityLabelInfo().then(res => {
        this.tagGroupLoading = false;
        if(res.data.res_status_code == 0) {
          this.list = res.data.res_content;
          this.handleTagGroupItemClick(this.list[0]);
        }else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
    },
    getTagList(group_id) {
      this.tagLoading = true;
      GetCelebrityLabelDetail({group_id}).then(res => {
        this.tagLoading = false;
        if(res.data.res_status_code == 0) {
          this.tagList = res.data.res_content;
        }else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
    },
    // 创建分组
    async handleCreateTagGroup() {
      this.dialogVisible = true;
      this.groupType = 'create';
      await this.$nextTick();
      this.$refs['formSend'].resetFields();
    },
    // 编辑分组
    async handleEditTagGroup(item) {
      this.dialogVisible = true;
      this.groupType = 'edit';
      await this.$nextTick();
      this.formdata = Object.assign({},item);
    },
    // 创建标签分组
    submitTagGroup() {
      this.$refs['formSend'].validate(valid => {
        if(valid) {
          this.tagGroupBtnLoading = true;
          SaveCelebrityLabelGroup(this.formdata).then(res => {
            this.tagGroupBtnLoading = false;
            if(res.data.res_status_code == 0) {
              this.dialogVisible = false;
              this.getList();
            }else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          })
        }else {
          return false;
        }
      })
    },
    // 删除标签分组
    handleDeleteTagGroup(item) {
      this.$confirm('确定删除分组吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        DeleteCelebrityLabelGroup({id: item.id}).then(res => {
          if(res.data.res_status_code == 0) {
            this.getList();
            this.$message({
              type: 'success',
              message: '删除成功!'
            });
          }else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        })
      }).catch(() => {
                 
      });
    },
    // 创建标签
    async handleCreateTag() {
      this.dialogTagVisible = true;
      this.tagType = 'create';
      await this.$nextTick();
      this.tagFormdata = {
        label_name: '',
      }
      this.$refs['tagformSend'].resetFields();
    },
    async handleEditTag(item) {
      this.dialogTagVisible = true;
      this.tagType = 'edit';
      await this.$nextTick();
      this.tagFormdata = Object.assign({},item);
    },
    submitTag() {
      this.$refs['tagformSend'].validate(valid => {
        if(valid) {
          this.tagBtnLoading = true;
          SaveCelebrityLabel({group_id: this.currentGroupID, ...this.tagFormdata}).then(res => {
            this.tagBtnLoading = false;
            if(res.data.res_status_code == 0) {
              this.dialogTagVisible = false;
              this.getTagList(this.currentGroupID);
            }else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          })
        }else {
          return false;
        }
      })
    },
    // 删除标签
    handleDeleteTag(item) {
      this.$confirm('确定删除标签吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        DeleteCelebrityLabel({id: item.id, group_id: item.group_id}).then(res => {
          if(res.data.res_status_code == 0) {
            this.getTagList(this.currentGroupID);
            this.$message({
              type: 'success',
              message: '删除成功!'
            });
          }else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        })
      }).catch(() => {
                 
      });
    },
    // 点击分组
    async handleTagGroupItemClick(tagGroup) {
      this.currentGroupID = tagGroup.id;
      this.currentGroupName = tagGroup.group_name;
      this.getTagList(this.currentGroupID);
    },
    handleTagClick(v) {
      console.log(v)
    },
    handleClose(v) {
      console.log(v)
    },
  }
}
</script>  

<style lang="scss" scoped>
.interne-celebrity-label {
  /deep/.el-card__body {
    padding: 0;
  }
  .tag-item {
    padding: 30px;
  }
  .tag-group-item {
    padding: 15px 10px;
    &:hover{
      background-color: rgba(249, 249, 249, 1);
    }
  }
  .checked-tag-group-item {
    background-color: rgba(242, 242, 242, 1);
  }
  .group-color {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    vertical-align: bottom;
    display: inline-block;
  }
  .el-dropdown + .el-dropdown {
    margin-left: 10px;
  }
  .el-loading-mask + .el-dropdown {
    margin-left: 10px;
  }
  /deep/.el-card__body {
    height: calc(100vh - 200px);
    overflow-y: scroll;
  }
}
</style>
