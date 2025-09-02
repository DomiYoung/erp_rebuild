<!--
 * @Descripttion: 视频授权申请
 * @Author: sr
 * @Date: 2023-06-12 15:38:25
 * @LastEditors: sr
 * @LastEditTime: 2023-06-12 15:38:25
-->
<template>
  <div >
    <CommonList ref="commonList" :module-prop="module" doc-model-prop="ExpenseApplicationModule" @rightMenuOperation="rightMenuOperation">
      <template slot="contextMenuItemSlots">
        <!-- 审批状态：通过    推送状态:推送失败 -->
        <el-dropdown-item :disabled="activeTableRow.status !== 20 || activeTableRow.push_status !== 9" size="mini" icon="el-icon-s-promotion" @click.native="handlePushNC(activeTableRow)">
          <span>重新推送</span>
        </el-dropdown-item>
      </template>
    </CommonList>
    <!-- 弹框 -->
    <CloseModule ref="CloseModule" :type="type"/>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import CloseModule from './components/CloseModule'
import Api from '@/api/platformRecharge/index'
export default {
  name: 'ExpenseApplicationModuleList',
  components: {
    CommonList,
    CloseModule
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
    /**
  * @description: 右键
  * @param {type}
  * @return {type}
  */
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },

    /**
    * @description: 推送NC
    * @param {OBJECT}行数据
    * @return {type}
    */
    handlePushNC(row){
      const params = {
        expenseNo:row.expense_no
      }
      Api.PushOrderToSrm(params).then((response) => {
        if (response.data.res_status_code === "0") {
          this.$message({
            type: "success",
            message: '推送成功！',
          });
          // 刷新当前列表
          this.$refs.commonList && this.$refs.commonList.getList(row)
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    }

  }
}
</script>
<style lang='scss' scoped>

</style>
