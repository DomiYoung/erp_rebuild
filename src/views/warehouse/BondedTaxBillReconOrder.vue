<template>
  <div>
    <CommonList ref="commonList" module-prop="recon" doc-model-prop="BondedTaxBillReconOrder">
      <template slot="contextMenuListSlots" slot-scope="slotProps">
        <el-dropdown-item size="mini" icon="el-icon-edit" loading @click.native="handleDetail(slotProps.scopeRow)">
          <span>查看明细</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="exportDisable" size="mini" icon="el-icon-upload2" @click.native="handleExport(slotProps.scopeRow)">
          <span>导出明细</span>
        </el-dropdown-item>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import { ExportList } from '@/api/bondedTaxBill/bondedTaxBill'
import { exportBlob } from '@/utils/index'
export default {
  name: 'BondedTaxBillReconOrderList',
  components: {
    CommonList
  },
  data() {
    return {
      logData: {},
      isCustom: true,
      exportDisable: false
    }
  },
  created() {

  },
  methods: {
    exportBlob,
    // 查看明细
    handleDetail(row) {
      this.$router.push({
        path: '/recon/commonForm/warehouse/BondedTaxBillReconOrder',
        query: {
          id: row.id,
          type: 3, // 1 新增, 2 编辑 3查看 4复制
          t: +new Date(),
          parent_t: +new Date()
        }
      })
    },
    // 导出明细
    handleExport(row) {
      console.log('我是id', row)
      this.exportDisable = true
      const params = {
        docModel: 'BondedTaxBillReconOrder',
        queryName: 'GetTaxReconOrderDetailList',
        query: {
          id: row.id
        }
      }
      ExportList(params).then(res => {
        this.exportDisable = false
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        } else {
          this.exportBlob(res)
        }
      })
    }
  }
}
</script>
    <style lang='scss' scoped>

    </style>

