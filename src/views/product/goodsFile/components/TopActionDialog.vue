<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-05-19 14:50:09
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2023-09-22 17:33:39
-->
<template>
  <el-dialog
    :visible.sync="cnDialogVisible"
    title="提示"
    width="30%"
    append-to-body
  >
    <span>
      <i class="el-icon-warning warn-icon"></i>
      <span>{{ tipMessage }}</span>
    </span>
    <span slot="footer" class="dialog-footer">
      <el-button @click="cnDialogVisible = false">取 消</el-button>
      <el-button
        :loading="btnLoading"
        type="primary"
        @click="handleSubmit()"
      >确 定</el-button
      >
    </span>
  </el-dialog>
</template>
<script>
import lowCodeApisPage from '@/api/commonPage/common.js'
import { Enable, Disable, DelProductSku } from '@/api/goodsFile/detail.js'
export default {
  name: 'TopActionDialog',
  data() {
    return {
      btnLoading: false,
      cnDialogVisible: false,
      id: 0, // 业务id
      docModel: '',
      btnOperationType: '', // 业务类型
      operateTitle: '', // 业务标题
      topActonData: {}

    }
  },
  computed: {
    tipMessage() {
      const { operateTitle, btnOperationType } = this.topActonData
      const messages = {
        cancel: `确定是否删除此${operateTitle}！作废后将不再显示此草稿！`,
        disable: `确定是否禁用此${operateTitle}！确定后将发起审批`,
        recovery: `确定恢复此${operateTitle}？`
      }
      return messages[btnOperationType] || ''
    }

  },
  methods: {
    openDialog(params) {
      this.$set(this, 'topActonData', params)
      this.btnLoading = false
      this.cnDialogVisible = true
    },
    handleSubmit(FlowForm) {
      const { id: Id, docModel: DocModel, btnOperationType } = this.topActonData
      const businessParams = {
        Id,
        DocModel
      }
      // 若其他参数为空则不传递
      FlowForm ? this.$set(businessParams, 'FlowForm', FlowForm) : ''
      const params = {
        module: 'erp',
        params: businessParams
      }
      const useDelProductSkuFor = {
        SKU: true
      }
      const apiMap = {
        cancel: useDelProductSkuFor[DocModel] ? DelProductSku : lowCodeApisPage.DeleteDocumentById,
        recovery: Enable,
        disable: Disable
      }
      this.btnLoading = true
      apiMap[btnOperationType]({
        ...params
      })
        .then(response => {
          if (response.data.res_status_code === '0') {
            this.cnDialogVisible = false
            this.$emit('returnPage')
          } else if (+response.data.res_status_code === 99099) {
            // 找不到上级审批人，调用选择部门组件
            this.$emit('getDepartmentList')
          } else {
            this.$message.error(response.data.res_message)
          }
        })
        .finally(() => {
          this.btnLoading = false
        })
    }
  }
}
</script>
