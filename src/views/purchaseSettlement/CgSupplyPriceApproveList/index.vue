<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-12-01 09:56:09
 * @LastEditors: WangQi
 * @LastEditTime: 2021-12-08 15:24:49
-->
<template>
  <div class="">
    <CommonList ref="commonList" module-prop="erp" doc-model-prop="CgSupplyPriceApprove" @rightMenuOperation="rightMenuOperation">
      <template slot="contextMenuListSlots">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenDetail(activeTableRow)">
          <span>查看</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.status==0" size="mini" icon="el-icon-delete" @click.native="handleDelOpr(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
export default {
  name: 'CgSupplyPriceApproveList',
  components: {
    CommonList
  },
  props: {
  },
  data() {
    return {
      activeTableRow: {}
    }
  },
  methods: {
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    // 查看详情
    handleOpenDetail(row) {
      this.$refs.commonList && this.$refs.commonList.handleOpenDetail(row)
    },
    // 明细删除
    handleDelOpr(row) {
      this.$refs.commonList && this.$refs.commonList.handleDelOpr(row)
    }

  }
}
</script>
<style lang='scss' scoped>

</style>
