<!--
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2025-02-11 17:01:24
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2025-02-12 14:06:23
 * @FilePath: /oak/src/views/stock/components/AimManagement/components/purposeManagementDialog.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" :title="formdata.id? '编辑' : '新增'" width="500px">
    <el-form
      ref="formdata"
      :model="formdata"
      :rules="rules"
      label-position="right"
      label-width="120px"
    >
      <el-form-item label="目的名称" prop="purpose">
        <el-input
          v-model="formdata.purpose"
          clearable
          placeholder="请填写"
        />
      </el-form-item>
    </el-form>
    <span slot="footer">
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button :loading="loading" type="primary" @click="handleSubmit">确认</el-button>
    </span>
  </el-dialog>
</template>

<script>
import { deepClone } from '@/utils/index'
import Apis from '@/api/ypOrder/baseConfig'
export default {
  mixins: [],
  props: {
    objData: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      dialogVisible: false,
      formdata: {},
      loading: false,
      purposeList: [],
      rules: {
        purpose: [
          { required: true, message: '不能为空', trigger: 'change' }
        ]
      }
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
        this.$refs['formdata'].clearValidate()
        this.$refs['formdata'].resetFields()
        this.formdata = deepClone(this.objData)
      })
    },

    /**
     * @description: 点击保存
     * @return {*}
     */
    async handleSubmit() {
      this.$refs['formdata'].validate(async valid => {
        if (!valid) {
          return
        }
        this.loading = true // 开始加载
        try {
          const response = await Apis.SavePurpose(this.formdata)
          if (response.data.res_status_code === '0') {
            this.$message.success('操作成功')
            this.dialogVisible = false // 关闭对话框
            // 如果需要，这里可以添加一些成功后的逻辑，比如刷新列表
            this.$emit('update-list') // 发出更新列表的事件
          } else {
            this.$message.error(response.data.res_message)
          }
        } catch (error) {
          this.$message.error('请求发生错误')
        } finally {
          this.loading = false // 结束加载
        }
      })
    }
  }
}
</script>

