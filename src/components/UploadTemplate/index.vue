<template>
  <div>
    <!-- 导入模态框 -->
    <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" title="导入" width="800px" top="10vh">
      <el-form ref="sendUpload" :rules="uploadrules" :model="uploadformdata" label-position="top" label-width="180px">
        <el-form-item>
          <label slot="label">
            <span>一、请按照数据模板的格式准备要导入的数据。</span>
            <TemplateLink v-if="dialogUploadVisible" :template-code="templateCode" :example-file-url="exampleFileUrl" :example-file-name="exampleFileName" />
          </label>
          <div class="notice-wrapper">
            <div>注意事项：</div>
            <div>1、模板中的表头名称不能更改，表头行不能删除</div>
            <div>2、其中标*为必填项，必须填写</div>
            <div>3、导入文件请勿超过20MB</div>
          </div>
        </el-form-item>
        <el-form-item>
          <label slot="label">
            <span>二、请选择需要导入的文件</span>
          </label>
          <el-form-item prop="file_path">
            <UploadFile v-if="dialogUploadVisible" id="logo" :files="uploadformdata.file_path" :accepted-files="acceptedFiles" :max-files="maxFiles" :disabled="true" @changeFile="changeFile"/>
          </el-form-item>
        </el-form-item>
        <slot name="errorTable"></slot>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button :loading="uploadTemplateSubmitLoading" class="primary-btn" type="primary" @click="submitFile">确认</el-button>
      </div>
    </el-dialog>
    <!-- 导入报错提示框 -->
    <el-dialog
      :visible.sync="dialogImportErrorVisible"
      :append-to-body="true"
      title="导入失败"
      width="40%"
      class="errorMessageList"
    >
      <div v-for="(item, index) in failList" :key="index">
        <p>
          <span>{{ item["type_name"] }}</span>
        </p>
        <p>
          <span
            v-for="(temp, tempIndex) in item.row_list"
            :key="tempIndex"
            class="detail"
          >【第{{ temp }}行】</span
          >
        </p>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button
          type="primary"
          @click="handleErrorClose"
        >我知道了</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>
<script>
import UploadFile from '@/components/UploadFile'
import TemplateLink from './link'
export default {
  name: 'UploadTemplate',
  components: { UploadFile, TemplateLink },
  props: {
    exampleFileUrl: {
      type: String
    },
    exampleFileName: {
      type: String
    },
    maxFiles: {
      type: Number,
      default: 1
    },
    templateCode: {
      type: [Number, String]
    },
    acceptedFiles: {
      type: String, // 可接受文件类型
      default: '.xlsx,.xls'
    },
  },
  data() {
    return {
      dialogUploadVisible: false,
      uploadTemplateSubmitLoading: false,
      uploadformdata: {},
      uploadrules: {
        file_path: [
          { required: true, message: '请选择导入文件', trigger: 'change' }
        ]
      },
      dialogImportErrorVisible: false,
      failList: []
    }
  },
  created() {
  },
  methods: {
    changeFile(i) {
      this.$emit('changeFile')
      this.uploadformdata.file_path = i
    },
    handleOpen() {
      this.handleChangeSubmitLoading()
      this.$set(this.uploadformdata, 'file_path', '')
      this.dialogUploadVisible = true
    },
    handleClose() {
      this.handleChangeSubmitLoading()
      this.dialogUploadVisible = false
    },
    handleErrorClose() {
      this.handleChangeSubmitLoading()
      this.dialogImportErrorVisible = false
    },
    handleChangeSubmitLoading() {
      this.uploadTemplateSubmitLoading = false
    },
    submitFile() {
      this.$refs['sendUpload'].validate(valid => {
        if (valid) {
          this.uploadTemplateSubmitLoading = true
          this.$emit('submitFile', this.uploadformdata.file_path)
        } else {
          return false
        }
      })
    },

    /**
     * @description: 导入失败回调事件
     * @param {type} res_content - 错误信息
     * @return {type}
     */
    submitErrorCb(res_content) {
      if (res_content) {
        if (Object.prototype.toString.call(res_content) === '[object Array]') {
          this.failList = res_content
          if (this.failList.length > 0) {
            this.dialogImportErrorVisible = true
          }
        } else {
          this.$message({
            type: 'error',
            message: res_content,
            duration: 0,
            showClose: true
          })
        }
      }
    }
  }
}
</script>
<style lang="scss" scoped>
.notice-wrapper{
  color:#959595;
}
</style>
