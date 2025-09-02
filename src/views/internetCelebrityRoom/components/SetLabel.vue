<template>
  <!-- 设置标签 -->
  <div>
    <el-dialog title="设置标签" :visible.sync="dialogFormVisible" :close-on-click-modal="false" :append-to-body="true" top="5vh" width="45%" >
      <div>
        <div class="flex_between_start">
          <div>已选标签：</div>
          <div style="flex: 1">
            <tag v-for="(item, i) in label_list" :key="i" :closable="true" :styleOptions="{'border-color':item.label_colour,'color':item.label_colour,'background-color':'#fff'}" hit @close="handleClose(item,i)">{{item.label_name}}</tag>
          </div>
        </div>
        <el-row class="interne-celebrity-label-wrapper">
          <el-col class="interne-celebrity-label-group" :span="6">
            <el-card class="box-card" shadow="never">
              <div slot="header" class="clearfix">
                <span>标签分组</span>
              </div>
              <div class="tag-group-wrapper" v-loading="tagGroupLoading">
                <div v-for="(o, index) in groupList" :key="o.id" :class="{'checked-tag-group-item': o.id == currentGroupID,'text': true, 'tag-group-item': true}" @click="handleTagGroupItemClick(o)">
                  <div class="flex_between_center">
                    <div>
                      <span class="group-color" :style="{'backgroundColor': o.colour}"></span>
                      {{o.group_name }}
                    </div>
                  </div>
                </div>
              </div>
            </el-card>
          </el-col>
          <el-col class="interne-celebrity-label" :span="18">
            <el-card class="box-card" shadow="never">
              <div slot="header" class="clearfix">
                <span>{{currentGroupName}}</span>
              </div>
              <div class="text tag-item" v-loading="tagLoading">
                <tag v-for="(item, i) in tagList" :key="item.id" :styleOptions="{'border-color':item.colour,'color':item.colour,'background-color':'#fff'}" hit @click="handleTagClick(item)">{{item.label_name}}</tag>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </div>
      <div slot="footer" class="dialog-footer">
        <span>
          <el-button @click="handleManage">管理标签</el-button>
        </span>
        <span>
          <el-button @click="dialogFormVisible = false">取消</el-button>
          <el-button type="primary" @click="submitSave()" :loading="btnLoading">确定</el-button>
        </span>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { GetCelebrityLabelInfo, GetCelebrityLabelDetail, SaveCelebrityInfoLabel, GetCelebrityInfoLabel } from '@/api/internetCelebrityRoom/internetCelebrityLabel';
import _ from 'lodash';

export default {
  name: "SetLabel",
  components: {  },
  props: {
    type: {
      type: [Number, String] // 0 新增 1 编辑
    },
    objData: {
      type: Object
    }
  },
  data() {
    return {
      dialogFormVisible: false,
      tagGroupLoading: false,
      tagLoading: false,
      groupList: [],
      tagList: [],
      currentGroupName: '',
      label_list: [],
      btnLoading: false,
    };
  },
  methods: {
    handleDiaOpen() {
      this.dialogFormVisible = true;
      let data = _.cloneDeep(this.objData);
      this.label_list = data.label_list ? data.label_list : [];
      this.getList();
      this.$nextTick(()=>{
        if(this.type == 1){ // 编辑时，获取红人已有标签
          this.getDetail();
        }
      })
    },
    // 红人已有标签
    getDetail() {
      GetCelebrityInfoLabel({celebrity_id: this.objData.id}).then(res => {
        if(res.data.res_status_code == 0) {
          console.log(res.data.res_content)
          this.label_list = res.data.res_content;
        }else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
    },
    // 标签列表
    getList() {
      this.tagGroupLoading = true;
      GetCelebrityLabelInfo().then(res => {
        this.tagGroupLoading = false;
        if(res.data.res_status_code == 0) {
          this.groupList = res.data.res_content;
          this.handleTagGroupItemClick(this.groupList[0]);
        }else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
    },
    // 点击分组
    async handleTagGroupItemClick(tagGroup) {
      this.currentGroupID = tagGroup.id;
      this.currentGroupName = tagGroup.group_name;
      this.getTagList(this.currentGroupID);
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
    handleTagClick(item) {
      // 如果已经存在 就不添加
      let isInclude = this.label_list.some(record => {
        return record.label_id === item.id;
      })
      if(isInclude) return;

      // 如果是单选，删除此分组下的其他标签
      let isMultiple = item.type;
      if(isMultiple == '1') {
        this.label_list.forEach((tag,i) => {
          if(tag.group_id === item.group_id) {
            this.label_list.splice(i, 1);
          }
        })
      }
      let tag = {id: 0, label_id: item.id, label_name: item.label_name, label_colour: item.colour, group_id: item.group_id};
      this.label_list.push(tag);
    },
    handleClose(item, index) {
      this.label_list.splice(index, 1);
    },
    submitSave() {
      if(this.type==0) {
        this.$emit('setTag', this.label_list);
        this.dialogFormVisible = false;
        return 
      }
      this.btnLoading = true;
      SaveCelebrityInfoLabel({ celebrity_id: this.objData.id, label_list: this.label_list }).then(res => {
        this.btnLoading = false;
        if(res.data.res_status_code == 0) {
          this.$emit('setTag');
          this.dialogFormVisible = false;
          this.$message({
            type: "success",
            message: "保存成功"
          });
        }else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
    },
    handleManage() {
      this.dialogFormVisible = false;
      this.$parent.dialogFormVisible = false;
      this.$router.push({
        path: "internetCelebrityLabel",
        query: {
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: "internetCelebrityLibrary"
        }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.dialog-footer {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  justify-content: space-between;
}
.interne-celebrity-label-wrapper {
  margin-top: 10px;
  .interne-celebrity-label, .interne-celebrity-label-group {
    height: 500px;
    overflow: scroll;
  }
  overflow: scroll;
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
  .el-tag {
    cursor: pointer;
  }
}
</style>
