<!--
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2025-02-18 11:15:49
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2025-02-21 15:11:49
 * @FilePath: /oak/src/views/stock/SampleApplication/components/attachmentDialog.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: 配置
-->
<template>
  <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="行附件" width="700px">
    <el-form ref="formdata" :model="formdata" label-position="right" label-width="0">
      <el-form-item>
        <UploadFile
          :files="formdata.file_list"
          :accepted-files="'.jpg,.gif,.png,.pdf,.xls,.doc,.docx,.xlsx'"
          :max-files="5"
          :version="2"
          :is-allow="+orderFlag !== 3"
          :disabled="true"
          @changeFileList="changeFileList"
        />
      </el-form-item>
    </el-form>
    <span slot="footer">
      <el-button @click="dialogVisible = false">关闭</el-button>
    </span>
  </el-dialog>
</template>

<script>
import { deepClone } from '@/utils/index'
import UploadFile from '@/components/UploadFile'
export default {
  components: {
    UploadFile
  },
  props: {
    objData: {
      type: Object,
      default: () => {}
    },
    orderFlag: {
      type: [Number, String],
      default: 1 // 区分新增修改查看 3 查看
    }
  },
  data() {
    return {
      dialogVisible: false,
      formdata: {}

    }
  },
  created() {
  },
  methods: {

    /**
     * @description: 打开新增弹框
     * @return {*}
     */
    handleOpenDialog() {
      this.dialogVisible = true
      this.$nextTick(() => {
        this.formdata = deepClone(this.objData)
      })
    },

    /**
     * @description:上传附件
     * @param {*} i
     * @return {*}
     */
    changeFileList(fileList) {
      this.formdata.file_list = fileList
      this.$emit('update-row', this.formdata)
    }
  }
}
</script>
