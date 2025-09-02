<!--
 * @Author: etong
 * @Date: 2022-07-06 10:28:55
 * @LastEditTime: 2022-07-08 13:34:43
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\UploadTemplate\link.vue
 * Think first, Program later
-->
<template>
  <el-link
    :href="templateCode?BASE_CDN_API+uploadTemplate_code.template_file_url:exampleFileUrl"
    type="primary"
    target="_blank">{{ templateCode?'点击下载《'+uploadTemplate_code.template_name+' '+uploadTemplate_code.template_version_no+'》': '点击下载《'+exampleFileName+'》' }}</el-link>
</template>

<script>
import {
  GetTaskBaseDataListId // 根据模板id获取模板信息
} from '@/api/systemOperation'
export default {
  name: 'UploadTemplateLink',
  props: {
    exampleFileUrl: {
      type: String
    },
    exampleFileName: {
      type: String
    },
    templateCode: {
      type: [Number, String]
    }
  },
  data() {
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      uploadTemplate_code: {} // 导入模板名称
    }
  },
  created() {
    if (this.templateCode) this.GetTaskBaseDataListID()
  },
  methods: {
    GetTaskBaseDataListID() {
      GetTaskBaseDataListId({ template_code: this.templateCode }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.uploadTemplate_code = response.data.res_content.data_list[0]
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    }
  }
}
</script>
