<template>
  <div class="">
    <CommonList ref="commonList" module-prop="nc" doc-model-prop="NcInvoiceCheckProgress">
      <template slot="contextMenuListSlots" slot-scope="slotProps">
        <!--  无需处理或处理完成2个状态，右键屏蔽；其他状态可正常操作 -->
        <el-dropdown-item v-if="!(slotProps.scopeRow.process_status === -4||slotProps.scopeRow.process_status === 1)" size="mini" icon="el-icon-check" loading @click.native="handelReceivable(slotProps,0)">
          <span>生成未开票</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="!(slotProps.scopeRow.process_status === -4||slotProps.scopeRow.process_status === 1)" size="mini" icon="el-icon-check" loading @click.native="handelReceivable(slotProps,1)">
          <span>生成已开票</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="!(slotProps.scopeRow.process_status === -4||slotProps.scopeRow.process_status === 1)" size="mini" icon="el-icon-check" loading @click.native="handelReceivable(slotProps,2)">
          <span>全部生成</span>
        </el-dropdown-item>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import {
  CreateHandReceivable
} from '@/api/InvoiceCheck'
export default {
  name: 'NcInvoiceCheckProgressTableList',
  components: {
    CommonList
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      BatchLoading: false,
      statusNumber: {}
    }
  },
  methods: {
    checkPermissionByMeta,

    /**
     * @description: 手动生成应收单
     * @param {*}
     * @return {*}
     */

    handelReceivable(row, type) {
      console.log(row)
      const params = {
        id: row.scopeRow.id,
        type: type // 0:生成未开票   1:生成已开票  2:全部生成
      }
      CreateHandReceivable(params).then(response => {
        if (+response.data.res_status_code === 0) {
          this.$refs['commonList'].handleFilter()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }

  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>

</style>
