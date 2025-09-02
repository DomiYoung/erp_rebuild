<!--
 * @Descripttion: 视频授权申请
 * @Author: sr
 * @Date: 2023-06-12 15:38:25
 * @LastEditors: sr
 * @LastEditTime: 2023-06-12 15:38:25
-->
<template>
  <div>
    <CommonList ref="commonList" :module-prop="module" doc-model-prop="CelebTempInvoiceSettlementModule" @rightMenuOperation="rightMenuOperation">
      <template slot="contextMenuItemSlots">
        <!-- 审批状态：通过    推送状态:推送失败 -->
        <el-dropdown-item v-if="activeTableRow.status === 20 && checkPermissionByMeta('reject',$route.meta.page_functions)=='9'" size="mini" icon="el-icon-s-promotion" @click.native="handleReject(activeTableRow)">
          <span>驳回</span>
        </el-dropdown-item>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import Api from '@/api/platformRecharge/index'
import checkPermissionByMeta from '@/utils/permissionByMeta'
export default {
  name: 'ExpenseApplicationModuleList',
  components: {
    CommonList
  },
  props: {
  },
  data() {
    return {
      activeTableRow: {},
      module: 'celeb',
      type: null
    }
  },
  methods: {
    checkPermissionByMeta,
    /**
  * @description: 右键
  * @param {type}
  * @return {type}
  */
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },

    /**
    * @description: 驳回
    * @param {OBJECT}行数据
    * @return {type}
    */
    handleReject(row) {
      const params = {
        type: 0,
        id: row.id
      }
      Api.RejectSettlement(params).then((response) => {
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '驳回成功！'
          })
          // 刷新当前列表
          this.$refs.commonList && this.$refs.commonList.getList(row)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }

  }
}
</script>
