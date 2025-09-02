<!--
 * @Author: yangtao yangtao123
 * @Date: 2024-08-18 14:37:37
 * @LastEditors: yangtao yangtao123
 * @LastEditTime: 2024-08-22 13:55:11
 * @FilePath: \oak\src\views\financeAccounting\NCVoucherTemplate\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->

<template>
  <div>
    <CommonList ref="commonList" :doc-model-prop="docModel" module-prop="nc" @rightMenuOperation="rightMenuOperation">
      <template slot="listTopRightOprSlots">
        <el-button
          :loading="exportFlag"
          round
          icon="el-icon-download"
          class="filter-item hasIcon-btn"
          type="default"
          @click="handleExport()"
        >导出</el-button>
      </template>
      <!-- eslint-disable --> <!-- 放在文件最顶部 -->
      <template slot="contextMenuItemSlots" slot-scope="slotProps">
        <el-dropdown-item
          v-if="[0].includes(Number(activeTableRow.status))"
          size="mini"
          icon="el-icon-close"
          @click.native="handleCommand('delete', activeTableRow)"
        >
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="[0,2].includes(Number(activeTableRow.status))"
          size="mini"
          icon="el-icon-check"
          @click.native="handleCommand('enable', activeTableRow)"
        >
          <span>启用</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="Number(activeTableRow.status) === 1"
          size="mini"
          icon="el-icon-close"
          @click.native="handleCommand('disable', activeTableRow)"
        >
          <span>停用</span>
        </el-dropdown-item>
      </template>
    </CommonList>
  </div>
</template>

<script>
import CommonList from '@/views/commonPage/commonList'
import { ToggleStatus, DeleteVoucherTemplate, Export } from '@/api/financeAccounting/NCVoucherTemplate'
import { exportBlob } from '@/utils/index'

export default {
  components: {
    CommonList
  },
  data() {
    return {
      docModel: 'NCVoucherTemplate',
      activeTableRow: {},
      exportFlag: false
    }
  },
  methods: {
    exportBlob,
    handleCommand(command, slotProps) {
      switch (command) {
      case 'enable':
        this.enableItem(slotProps)
        break
      case 'disable':
        this.disableItem(slotProps)
        break
      case 'delete':
        this.deleteItem(slotProps)
        break
      default:
        // Handle unknown command
        break
      }
    },

    /**
     * @description: 删除
     * @param {Object} slotProps 当前行数据
     */
    deleteItem(slotProps) {
      // 通用的删除逻辑
      this.$confirm('是否删除该条数据?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        DeleteVoucherTemplate({ id: slotProps.id }).then(res => {
          const { res_status_code, res_message } = res.data
          if (Number(res_status_code) === 0) {
            this.$message.success('删除成功')
            this.$refs.commonList.getList()
          } else {
            this.$message.error(res_message)
          }
        }).catch(() => {
          this.$message.error('删除失败')
        })
      }).catch(() => {
        this.$message.info('已取消删除')
      })
    },

    /**
     * @description: 启用/禁用
     * @param {Object} slotProps 当前行数据
     * @param {Number} status 状态
     */
    toggleItemStatus(slotProps, status) {
    // 通用的启用/禁用逻辑
      ToggleStatus({ id: slotProps.id, status }).then(res => {
        const { res_status_code, res_message } = res.data
        if (Number(res_status_code) === 0) {
          this.$message.success('操作成功')
          this.$refs.commonList.getList()
        } else {
          // 刷新列表
          this.$message.error(res_message)
        }
      }).catch(() => {
        this.$message.error('操作失败')
      })
    },

    /**
     * @description: 启用
     * @param {Object} slotProps 当前行数据
     */
    enableItem(slotProps) {
      this.toggleItemStatus(slotProps, 1) // 启用状态为 1
    },

    /**
     * @description: 禁用
     * @param {Object} slotProps 当前行数据
     */
    disableItem(slotProps) {
      this.toggleItemStatus(slotProps, 2) // 禁用状态为 2
    },

    /**
     * @description: 右键打开菜单
     * @param {Object} data 当前行数据
     */
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    // 导出excel事件
    handleExport() {
      this.exportFlag = true
      const listQuery = this.$refs.commonList.listQuery
      const params = {
        docModel: 'NCVoucherTemplate',
        queryName: 'GetVoucherTemplateList',
        Query: { ...listQuery },
        isInit: true
      }
      // 使用来自 commonMixin 混入的 onExportExcel 方法
      Export(params).then(res => {
        this.exportFlag = false
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        } else {
          this.exportBlob(res)
        }
      }).catch(() => {
        this.$message.error('导出失败')
        this.exportFlag = false
      })
    }
  }
}
</script>

<style scoped>
/* 样式 */
</style>

