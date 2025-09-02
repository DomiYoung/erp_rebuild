<template>
  <div>
    <!-- 导入对账单 -->
    <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" :close-on-click-modal="false" width="1000px" top="15vh" >
      <el-tabs v-model="activeName" type="card" @tab-click="handleClick">
        <el-tab-pane label="导入" name="first">
          <Import ref="Import" :query-name="queryName" />
        </el-tab-pane>
        <el-tab-pane label="导入历史" name="second">
          <ImportHistory ref="ImportHistory" :query-name="queryName" @handleSubmit = "emitHandleSubmit" />
        </el-tab-pane>
      </el-tabs>

      <div slot="footer" class="dialog-footer">
        <el-button v-if="activeName === 'first'" @click="dialogUploadVisible = false">取消</el-button>
        <el-button v-if="activeName === 'second'" @click="dialogUploadVisible = false">关闭</el-button>
        <el-button
          v-if="activeName === 'first'"
          :loading="submitLoading"
          class="primary-btn"
          type="primary"
          @click="handleSubmit">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import waves from '@/directive/waves' // Waves directive
import Import from './components/Import'
import ImportHistory from './components/ImportHistory'
import {
  CreateDocRecon
} from '@/api/categoryBox/categoryBoxTableList'
import CommonTable from '@/components/CommonTable'
export default {
  name: 'SettlementDialog',
  components: { AdvancedSearch, CommonTable, Import, ImportHistory },
  directives: {
    waves
  },
  props: {
    queryName: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      activeName: 'first',
      dialogUploadVisible: false,
      submitLoading: false
    }
  },
  methods: {
    /**
     * @description: 打开弹框
     * @return {*}
     */
    handleOpen() {
      this.dialogUploadVisible = true
      this.$nextTick(() => {
        this.$refs['Import'].formdata.payment_date = ''
        this.$refs['Import'].$refs['formdata'].resetFields()
        this.$refs['Import'].handleFilter() // 添加这一行调用 handleFilter 方法
      })
    },

    /**
     * @description: 关闭弹框
     * @return {*}
     */
    handleClose() {
      this.dialogUploadVisible = false
    },

    handleClick() {
      this.activeName === 'first' && this.$refs['Import'].getList()
      this.activeName === 'second' && this.$refs['ImportHistory'].getList()
    },

    /**
     * @description: 点击弹框确定按钮
     * @return {*}
     */
    async handleSubmit() {
      try {
        // 调用子组件的校验方法
        await this.$refs['Import'].validateForm()
        // 校验通过，执行其他逻辑
        this.submitLoading = true
        const importComponent = this.$refs['Import'] // 获取子组件的引用
        const multipleSelection = importComponent.multipleSelection // 获取 multipleSelection
        const ids = multipleSelection.map(item => item.upload_file_id).join(',') // 获取 upload_file_id 的数组
        const paymentDate = importComponent.formdata.payment_date // 获取 payment_date
        // 创建 params 对象
        const params = {
          ids: ids,
          payment_date: paymentDate
        }

        await CreateDocRecon(params).then(response => {
          this.submitLoading = false
          if (response.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '导入成功'
            })
            this.$refs['Import'].getList()
            this.$emit('handleSubmit')
            this.dialogUploadVisible = false
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
        console.log('表单校验通过')
      } catch (error) {
        // 校验失败，处理错误
        this.$message.error(error)
      }
    },

    emitHandleSubmit() {
      this.$emit('handleSubmit')
    }

  }
}
</script>
