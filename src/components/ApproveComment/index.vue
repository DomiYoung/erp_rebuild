<!--
 * @Descripttion: 审批及评论
 * @Author: etong
 * @Date: 2022-02-28 13:19:07
 * @LastEditors: WangQi
 * @LastEditTime: 2022-06-13 17:44:06
-->
<template>
  <div class="comments-detail">
    <el-container>
      <el-main class="no-padding">
        <div class="submit-comments">
          <div class="flex_between_center">
            <p class="mr_10"><span class="user-name">{{ userinfo.login_id }}</span></p>
            <el-input v-trim v-model="commentsData.info" :rows="2" type="textarea" />
          </div>
          <div class="submit-info">
            <UploadFile
              id="logo2"
              :version="2"
              :files="commentsData.files"
              :max-files="30"
              class="uploadClas"
              @changeFileList="uploadFile"
            />
            <el-button v-waves class="primary-btn mt_05" type="primary" @click="submitInfo">发表</el-button>
          </div>
        </div>
        <ul v-loading="listLoading" v-if="jjflowCommentsList && jjflowCommentsList.length > 0" class="comments-list">
          <li v-for="( item, index ) in jjflowCommentsList" :key="index" class="flex_between_start comments-item pd5_0">
            <p ><span class="user-name">{{ item.user_name }}</span></p>
            <div class="comment-node-info">
              <div class="mg_bom_05"><span class="fz-m">{{ item.user_name }}</span><span class="color7f">{{ item.node_action }}</span></div>
              <p class="color7f mg_bom_05">{{ item.comment }}</p>
              <UploadFile
                id="logo2"
                :version="2"
                :files="item.files"
                :max-files="30"
                :is-allow="false"
                class="uploadClas"
              />
              <p class="color7f fz-s">{{ parseTime(item.update_time) }}</p>
            </div>
          </li>
        </ul>
      </el-main>
      <el-footer class="footer">
        <ApproveBtnGroup
          v-if="isShowSpBtn"
          ref="approveBtnGroup"
          v-bind="$attrs"
          :is-approve-show-top-slot="isApproveShowTopSlot"
          :is-reject-show-top-slot="isRejectShowTopSlot"
          :id="id"
          :modular_key="modular_key"
          :back-btn-disable="backBtnDisable"
          :is-show-btn="isShowSpBtn"
          @spBtnOprFunc="spBtnOprFunc" >
          <template v-if="$slots.approve_header_content" slot="approve_header_content">
            <slot name="approve_header_content"></slot>
          </template>
        </ApproveBtnGroup>
      </el-footer>
    </el-container>
  </div>

</template>

<script>
import {
  SaveComment, GetComments
} from '@/api/common'
import { mapGetters } from 'vuex'
import UploadFile from '@/components/UploadFile'
import waves from '@/directive/waves' // Waves directive
import { deepClone, parseTime } from '@/utils/index'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'

export default {
  name: 'ApproveComment',
  directives: { waves },
  components: {
    UploadFile,
    ApproveBtnGroup
  },
  props: {
    modular_key: {
      type: [String, Number],
      default: ''
    },
    id: {
      type: [String, Number],
      default: ''
    },
    // 是否显示审批按钮
    isShowSpBtn: {
      type: Boolean,
      default: true
    },
    // 同意是否显示顶部插槽
    isApproveShowTopSlot: {
      type: Boolean,
      default: false
    },
    // 驳回是否显示顶部插槽
    isRejectShowTopSlot: {
      type: Boolean,
      default: false
    },
    // 是否展示退回按钮
    backBtnDisable: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      commentsData: {},
      jjflowCommentsList: [],
      files: [],
      listLoading: false,
      idToString: ''
    }
  },
  computed: {
    ...mapGetters(['userinfo'])
  },
  watch: {
    id: {
      handler: function(newVal, oldVal) {
        if (newVal && +newVal !== +oldVal) {
          this.$set(this, 'idToString', newVal.toString())
          this.getComments()
        }
      },
      deep: true,
      immediate: true
    },
  },
  methods: {
    parseTime,
    getComments() {
      // 判空处理
      this.listLoading = true
      GetComments({
        biz_order_id: this.idToString,
        modular_key: this.modular_key
      }).then(async(response) => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          const res_content = response.data.res_content
          this.jjflowCommentsList = res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 上传附件
    uploadFile(val) {
      this.$set(this.commentsData, 'files', val)
    },
    // 提交评论
    submitInfo() {
      const commentsData = deepClone(this.commentsData)
      if ((!this.commentsData.files && !this.commentsData.info) || !this.modular_key) return false
      this.commentsData = {}
      SaveComment({
        biz_order_id: this.idToString,
        modular_key: this.modular_key,
        comment: commentsData.info,
        files: commentsData.files
      }).then(async(response) => {
        if (response.data.res_status_code === '0') {
          this.getComments()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 审批回调事件
     * @param {*}
     * @return {*}
     */
    spBtnOprFunc(data) {
      this.$emit('spBtnOprFunc', data)
    }
  }
}
</script>

<style lang="scss" scoped>
/deep/.uploadbox,/deep/.uploadbox .filename,/deep/.upload{
  width: 48px;
}
/deep/.upload{
  height: 48px !important;
  margin: 6px !important;
  img {
    width: 40px !important;
  }
}
/deep/.uploadbox{
  margin: 0 6px 0 0 !important;
}
.comments-detail{
  font-size: 13px;
  /deep/.el-footer{
    position: relative;
  }
  /deep/.approve_content{
    position: absolute;
    bottom: 10px;
    right: 0;
  }
  p {
    margin: 0;
  }
  .submit-info {
    position: relative;
    margin-left: 50px;
  }
  .user-name{
    width: 40px;
    height: 40px;
    color: #fff;
    background: #02a7f0;
    border-color: #02a7f0;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 100%;
    margin-right: 10px
  };
  .uploadClas{
    display: block;
    position: relative;
  }
  .primary-btn{
    position: absolute !important;
    top: 0;
    right: 0;
  }
}
.submit-comments,.comments-item:not(:last-child) {
  list-style: none;
  border-bottom: 1px dashed #d7d7d7;
}
.comments-list{
  padding: 0;
  margin: 0;

}
.comment-node-info{
  width: calc(100% - 50px);
  .fz-m{
    color: #555;
  }

}
@media (min-width: 980px) {
  .comments-detail{
    /deep/.el-main{
    height: calc(100vh - 260px);
    overflow-y: auto;
    overflow-x: hidden;
  }
  }
}

@media (max-width: 980px) {
  .comments-detail {
    /deep/.el-footer{
      position: fixed;
      left: 0;
      right: 30;
      bottom: 0;
      width: 96%;
    }
    .comments-detail{
    /deep/.el-main{
    overflow-y: auto;
    overflow-x: hidden;
  }
  }
  }

}
</style>
