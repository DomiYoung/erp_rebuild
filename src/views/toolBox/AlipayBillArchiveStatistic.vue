<!--
 * @Descripttion: 账单模板配置
 * @Author: etong
 * @Date: 2022-03-17 17:26:57
 * @LastEditors: WangQi
 * @LastEditTime: 2022-03-31 17:57:01
-->
<template>
  <div class="">
    <CommonList ref="commonList" module-prop="nc" doc-model-prop="AlipayBillArchiveStatistic" @rightMenuOperation="rightMenuOperation">
      <template slot="contextMenuListSlots">
        <el-dropdown-item icon="el-icon-edit" size="mini" @click.native="handleReStatistic(activeTableRow)">
          <span>重新统计</span>
        </el-dropdown-item>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import { ReCalculate } from '@/api/toolBox'
export default {
  name: 'AlipayBillArchiveStatistic',
  components: {
    CommonList
  },
  props: {
  },
  data() {
    return {
      activeTableRow: {},
      module: 'nc'
    }
  },
  methods: {
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    // 启用/禁用
    handleReStatistic(row) {
      const params = {
        id: row.id
      }
      ReCalculate({
        ...params
      }).then(response => {
        if (Number(response.data.res_status_code) === 0) {
          this.$refs.commonList && this.$refs.commonList.getList(row)
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    }

  }
}
</script>
<style lang='scss' scoped>

</style>
