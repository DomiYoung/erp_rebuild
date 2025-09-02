<!--
 * @Descripttion: 红人广告验收
 * @Author: etong
 * @Date: 2022-04-27 15:38:25
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2025-04-14 18:12:56
-->
<template>
  <div>
    <CommonList
      ref="commonList"
      :module-prop="module"
      doc-model-prop="JDSalesRefund"
      @rightMenuOperation="rightMenuOperation"
    >
      <template slot="listTopRightOprSlots">
        <el-button
          v-if="checkPermissionByMeta('detailExportPower',$route.meta.page_functions)=='9'"
          class="filter-item hasIcon-btn"
          round
          type="default"
          icon="el-icon-download"
          @click="handleOpenDialog"
        >明细导出</el-button>
        <el-button
          v-if="checkPermissionByMeta('exportPower',$route.meta.page_functions)=='9'"
          v-waves
          class="filter-item hasIcon-btn"
          round
          type="default"
          icon="el-icon-download"
          @click="handleExport"
        >导出</el-button>
      </template>
      <template slot="contextMenuItemSlots">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenDetail(activeTableRow)">
          <span>查看</span>
        </el-dropdown-item>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import { exportBlob } from '@/utils/index'
import Apis from '@/api/commonPage/commonList.js'
import checkPermissionByMeta from '@/utils/permissionByMeta'
import waves from '@/directive/waves'

export default {
  name: 'TobSalesOrder',
  components: {
    CommonList
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      module: 'nc',
      activeTableRow: {},
      csvFlag: false
    }
  },
  methods: {
    exportBlob,
    checkPermissionByMeta,

    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },

    /**
     * @description: 查看详情 _path 跳转路径
     * @param {*} row
     * @return {*}
     */
    handleOpenDetail(row) {
      this.$router.push({
        path: '/finance/TobSalesOrder/Detail',
        query: {
          id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 3, // 1 新增 2 修改 3 查看 4 复制
          backPath: this.$route.path
        }
      })
    },

    // 导出
    handleExport() {
      this.$refs.commonList.handleExport()
    },

    // 明细导出
    handleOpenDialog() {
      this.csvFlag = true
      const listQuery = this.$refs.commonList.listQuery
      const params = {
        module: this.module,
        params: {
          DocModel: 'JDSalesRefund',
          Query: {
            ...listQuery
          },
          queryName: 'ExportJdSalesRefundDetailList',
          direction: '',
          order_by: '',
          page_no: 1,
          page_size: 50
        }
      }

      Apis.ExportDocumentList({
        ...params
      }).then(res => {
        this.csvFlag = false
        this.exportBlob(res)
      }).catch((err) => {
        this.csvFlag = false
        console.error('导出失败:', err)
        this.$message.error('导出失败，请重试')
      })
    }
  }
}
</script>

