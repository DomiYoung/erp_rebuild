<template>
  <div>
    <CommonList ref="commonList" module-prop="erp" doc-model-prop="JdReplenish" @rightMenuOperation="rightMenuOperation">
      <template slot="listTopRightOprSlots">
        <el-button
          v-waves
          class="filter-item primary-btn hasIcon-btn"
          type="primary"
          icon="el-icon-upload2"
          round
          @click="handleBatchImport"
        >导入</el-button>
        <el-button
          v-waves
          class="filter-item primary-btn hasIcon-btn"
          type="primary"
          round
          @click="handleOpenCalculateDialog"
        >计算补货量</el-button>
      </template>
    </CommonList>
    <!-- 导入模态框 -->
    <UploadTemplate
      ref="uploadTemplate"
      :template-code="templateCode"
      @submitFile="submitFile"
    />
    <!-- 计算补货量弹框 -->
    <JdReplenishDialog
      ref="jdReplenishDialog"
      @confirm="handleCalculate"
    />
  </div>
</template>

<script>
import CommonList from '@/views/commonPage/commonList'
import UploadTemplate from '@/components/UploadTemplate'
import JdReplenishDialog from './components/jdReplenishDialog'
import waves from '@/directive/waves'
import { exportBlob } from '@/utils/index'
import { CreateReplenishOrder, ImportTemplateData } from '@/api/predictRreplenishment'

export default {
  name: 'JdReplenishList',
  components: {
    CommonList,
    UploadTemplate,
    JdReplenishDialog
  },
  directives: {
    waves
  },
  data() {
    return {
      templateCode: 'JdReplenish',
      multipleData: [],
      activeTableRow: {}
    }
  },
  methods: {
    exportBlob,
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },

    handleBatchImport() {
      this.$refs.uploadTemplate.handleOpen()
    },

    // 打开计算补货量弹框
    handleOpenCalculateDialog() {
      this.$refs.jdReplenishDialog.handleOpen()
    },

    // 批量导入
    submitFile(file_url) {
      ImportTemplateData({ file_url }).then((res) => {
        if (res.data.res_status_code === '0') {
          //  导入成功
          this.$message.success('批量导入成功')
          this.$refs.commonList.getList()
          this.$refs.uploadTemplate.handleClose()
        } else {
          res.data.res_content ? this.handleImportError(res.data.res_content) : this.$message.error(res.data.res_message)
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        }
      })
    },

    handleImportError(errorData) {
      const errorMessage = '<span>' + errorData.map(item => {
        const rows = item.row_list.map(row => `第${row}行`).join('、')
        return `${rows}，${item.type_name}`
      }).join('<br/>') + '</span>'
      this.$message.error({
        dangerouslyUseHTMLString: true,
        message: errorMessage
      })
    },

    /**
     * 处理计算补货量
     */
    async handleCalculate(formData) {
      try {
        const response = await CreateReplenishOrder({
          StatisticsDay: formData.statisticsDay,
          BrandName: formData.brandName,
          FirstProperty: formData.firstProperty
        })
        if (response.data.res_status_code === '0') {
          this.$message.success('计算补货量成功')
          this.$refs.jdReplenishDialog.handleClose()
          this.$refs.commonList && this.$refs.commonList.getList()
        } else {
          this.$message.error(response.data.res_message)
        }
      } catch (error) {
        this.$message.error('计算补货量失败: ' + error.message)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
</style>
