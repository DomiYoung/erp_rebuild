<template>
  <div>
    <CommonList ref="commonList" module-prop="erp" doc-model-prop="ErpAssemblyTemplate" @rightMenuOperation="rightMenuOperation">
      <template slot="listTopRightOprSlots">
        <el-button
          v-waves
          class="filter-item primary-btn hasIcon-btn"
          type="primary"
          icon="el-icon-upload2"
          round
          @click="handleBatchImport"
        >批量导入</el-button>
        <!-- 导出：汇总导出  明细导出 -->
        <el-dropdown trigger="click" @command="handleExportCommand">
          <el-button round class="filter-item ">
            导出<i class="el-icon-arrow-down el-icon--right"></i>
          </el-button>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item
              command="summary"
              :disabled="exportExcelFlag1"
              :icon="
                exportExcelFlag1 ? 'el-icon-loading' : 'el-icon-download'
              "
            >汇总导出</el-dropdown-item>
            <el-dropdown-item
              command="detail"
              :disabled="exportExcelFlag2"
              :icon="
                exportExcelFlag2 ? 'el-icon-loading' : 'el-icon-download'
              "
            >明细导出</el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </template>
      <template slot="contextMenuItemSlots" slot-scope="slotProps">
        <el-dropdown-item
          v-if="slotProps.scopeRow.status !== -1"
          size="mini"
          icon="el-icon-delete"
          @click.native="handleDelete(slotProps.scopeRow)"
        >
          <span>作废</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="slotProps.scopeRow.status !== -1"
          size="mini"
          icon="el-icon-check"
          @click.native="handleAssembly(slotProps.scopeRow)"
        >
          <span>商品组装</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="slotProps.scopeRow.status !== -1"
          size="mini"
          icon="el-icon-check"
          @click.native="handleDisassembly(slotProps.scopeRow)"
        >
          <span>商品拆卸</span>
        </el-dropdown-item>
      </template>
    </CommonList>
    <!-- 导入模态框 -->
    <UploadTemplate
      ref="uploadTemplate"
      :template-code="templateCode"
      @submitFile="submitFile"
    />
  </div>
</template>

<script>
import CommonList from '@/views/commonPage/commonList'
import UploadTemplate from '@/components/UploadTemplate'
import waves from '@/directive/waves'
import { exportBlob } from '@/utils/index'
import { ImportTemplateData, NullifyAssemblyTemplate } from '@/api/supplyChain'
import Apis from '@/api/commonPage/commonList.js'

export default {
  name: 'ErpAssemblyTemplate',
  components: {
    CommonList,
    UploadTemplate
  },
  directives: {
    waves
  },
  data() {
    return {
      formData: {

      },
      rules: {
      },
      templateCode: 'ErpAssemblyTemplateDetail',
      // 物料列表
      warehouseList: [],
      multipleData: [],
      activeTableRow: {},
      // 添加导出状态控制
      exportExcelFlag1: false, // 汇总导出状态
      exportExcelFlag2: false // 明细导出状态
    }
  },
  created() {
  },
  methods: {
    exportBlob,
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    // 作废
    handleDelete() {
      // 点击时需判断该模板是否被引用，若已存在关联的组装单或拆卸单，则不可作废，需报错提示：该模板已使用，不可作废 is_associated  0：未关联 1：已关联
      if (this.activeTableRow.is_associated === 1) {
        return this.$message.error('该模板已使用，不可作废')
      }

      this.$confirm('是否确认作废该商品组装模板？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        NullifyAssemblyTemplate({ id: this.activeTableRow.id }).then((res) => {
          if (res.data.res_status_code === '0') {
            this.$message.success(res.data.res_message)
            this.$refs.commonList && this.$refs.commonList.getList()
          } else {
            this.$message.error(res.data.res_message)
          }
        })
      }).catch(() => {
        this.$message.info('已取消操作')
      })
    },
    // 商品组装
    handleAssembly(row) {
      const obj = {
        goods_name: row.goods_name,
        goods_no: row.goods_no,
        wdt_spec_no: row.wdt_spec_no,
        template_no: row.template_no
      }
      this.$router.push({
        path: '/erp/commonForm/supplyChain/ErpAssemblyOrder',
        query: {
          goodsObj: JSON.stringify(obj),
          type: 1,
          t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
        }
      })
    },
    // 商品拆卸
    handleDisassembly(row) {
      const obj = {
        goods_name: row.goods_name,
        goods_no: row.goods_no,
        wdt_spec_no: row.wdt_spec_no,
        template_no: row.template_no
      }
      this.$router.push({
        path: '/erp/commonForm/supplyChain/ErpDisassemblyOrder',
        query: {
          goodsObj: JSON.stringify(obj),
          type: 1,
          t: +new Date()// 保证每次点击路由的query项都是不一样的，确保会重新刷新view
        }
      })
    },

    handleBatchImport() {
      this.$refs.uploadTemplate.handleOpen()
    },
    // 批量导入
    /* @description: 导入确定按钮
     * @param {*} file_path
     * @return {*}
     */
    submitFile(file_url) {
      ImportTemplateData({ file_url }).then((res) => {
        if (res.data.res_status_code === '0') {
        //  导入成功
          this.$message.success('批量导入成功')
          this.$refs.commonList.getList()
          this.$refs.uploadTemplate.handleClose()
        } else {
          const { res_content } = res.data
          if (!res_content) return this.$message.error(res.data.res_message)
          const html = '<sapn>' + res_content.map((item) => item.type_name).join('<br/>') + '</span>'
          this.$message.error({
            dangerouslyUseHTMLString: true,
            message: html
          })
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        }
      })
    },
    /**
     * 处理导出命令
     * @param {string} command - 导出类型：summary-汇总导出，detail-明细导出
     */
    async handleExportCommand(command) {
      try {
        if (command === 'summary') {
          // 汇总导出
          this.exportExcelFlag1 = true
          this.$refs.commonList && this.$refs.commonList.handleExport()
        } else if (command === 'detail') {
          // 明细导出
          this.exportExcelFlag2 = true
          await this.handleDetailExport()
        }
      } catch (error) {
        console.error('Export failed:', error)
        this.$message.error('导出失败，请重试')
      } finally {
        // 重置导出状态
        if (command === 'summary') {
          this.exportExcelFlag1 = false
        } else if (command === 'detail') {
          this.exportExcelFlag2 = false
        }
      }
    },

    /**
     * 处理明细导出
     */
    async handleDetailExport() {
      // 从commonList组件获取查询条件
      const listQuery = this.$refs.commonList && this.$refs.commonList.listQuery || {}
      const { page_size, page_no, ...Query } = listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'ErpAssemblyTemplate',
        queryName: 'ExportErpAssemblyTemplateDetail',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'erp',
        params: { ...params }
      }
      Apis.ExportDocumentList(paramsObj).then((res) => {
        this.exportExcelFlag2 = false // 修正状态变量名
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        } else {
          this.exportBlob(res)
        }
      }).catch(error => {
        console.error('Detail export failed:', error)
        this.$message.error('明细导出失败，请重试')
        this.exportExcelFlag2 = false
      })
    }
  }
}
</script>

<style lang="scss" scoped>
</style>
