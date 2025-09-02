<!--
 * @Descripttion: 红人广告发票
 * @Author: etong
 * @Date: 2022-04-27 15:38:25
 * @LastEditors: WangQi
 * @LastEditTime: 2022-08-24 13:07:53
-->
<template>
  <div >
    <CommonList ref="commonList" :module-prop="module" doc-model-prop="AdSettlementHrInvoiceModule" @rightMenuOperation="rightMenuOperation">
      <template slot="contextMenuItemSlots">
        <el-dropdown-item v-if="checkPermissionByMeta('DeApproval', this.$route.meta.page_functions) == '9'&&activeTableRow.zt_order_status===20&&activeTableRow.is_any_completed===0" size="mini" icon="el-icon-edit-outline" @click.native="handleDeApproval()">
          <span>反审核</span>
        </el-dropdown-item>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import Apis from '@/api/advertising/adProject'
import checkPermissionByMeta from '@/utils/permissionByMeta'
export default {
  name: 'AdSettlementHrInvoiceModule',
  components: {
    CommonList
  },
  props: {
  },
  data() {
    return {
      activeTableRow: {},
      module: 'hr'
    }
  },
  methods: {
    checkPermissionByMeta,
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    // 反审核
    handleDeApproval() {
      Apis.InvpiceDeApproval({
        id: this.activeTableRow.id
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.$refs.commonList && this.$refs.commonList.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }

  }
}
</script>
<style lang='scss' scoped>

</style>
