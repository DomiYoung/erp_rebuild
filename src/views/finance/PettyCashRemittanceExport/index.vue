<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-08-03 13:10:53
 * @LastEditors: your name
 * @LastEditTime: 2023-01-09 15:12:07
-->
<template>
  <div class="">
    <CommonList ref="commonList" :doc-model-prop="docModel" :module-prop="module">
      <template slot="contextMenuItemSlots" slot-scope="slotProps">
        <el-dropdown-item
          :disabled="(slotProps.scopeRow.is_paid===1)"
          size="mini"
          icon="el-icon-check"
          @click.native="handleConfirmRemittance(slotProps.scopeRow)">
          <span>历史流水</span>
        </el-dropdown-item>
        <el-dropdown-item
          :disabled="(slotProps.scopeRow.is_paid===1)"
          size="mini"
          icon="el-icon-delete"
          @click.native="handleDelOpr(slotProps.scopeRow)">
          <span>删除</span>
        </el-dropdown-item>
      </template>
    </CommonList>
    <HandleClaimAplay
      ref="handleClaimAplay"
      :source-type="'PettyCashRemittanceExport'"
      @checkedOrderData="getList" />
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves'
import Api from '@/api/pettyCashRemittance'
import HandleClaimAplay from '../components/PettyCashRemittanceDetail/HandleClaimAplay'

export default {
  name: 'PettyCashRemittanceExport',
  components: {
    CommonList,
    HandleClaimAplay
  },
  directives: {
    waves
  },
  data() {
    return {
      docModel: 'PettyCashRemittanceExport',
      module: 'nc'
    }
  },
  methods: {
    getList() {
      this.$refs.commonList && this.$refs.commonList.getList()
    },
    handleDelOpr(scopeRow) {
      Api.DeletePettyCashExportById({ id: scopeRow.id }).then(res => {
        if (res.data.res_status_code === '0') {
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleConfirmRemittance(data) {
      this.$refs.handleClaimAplay.handleOpen(data)
    }
  }
}
</script>
