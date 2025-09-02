<!--
 * @Descripttion: 红人广告验收
 * @Author: etong
 * @Date: 2022-04-27 15:38:25
 * @LastEditors: WangQi
 * @LastEditTime: 2022-05-10 09:38:19
-->
<template>
  <div >
    <CommonList ref="commonList" :module-prop="module" doc-model-prop="AdAcceptanceModule" @rightMenuOperation="rightMenuOperation">
      <template slot="contextMenuItemSlots">
        <el-dropdown-item :disabled="activeTableRow.zt_order_status!=20" size="mini" icon="el-icon-edit-outline" @click.native="handleDeApproval()">
          <span>反审核</span>
        </el-dropdown-item>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import Apis from '@/api/advertising/adProject'
export default {
  name: 'AdAcceptanceList',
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
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    // 反审核(已完成状态可操作)
    handleDeApproval() {
      Apis.DeApproval({
        acceptance_id: this.activeTableRow.id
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
