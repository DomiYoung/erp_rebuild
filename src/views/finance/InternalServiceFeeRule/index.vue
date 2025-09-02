<!--
 * @Descripttion: 账单模板配置
 * @Author: etong
 * @Date: 2022-03-17 17:26:57
 * @LastEditors: WangQi
 * @LastEditTime: 2022-03-31 17:57:01
-->
<template>
  <div class="">
    <CommonList ref="commonList" module-prop="nc" doc-model-prop="InternalServiceFeeRule" @rightMenuOperation="rightMenuOperation">
      <template slot="contextMenuListSlots">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenDetail(activeTableRow)">
          <span>查看</span>
        </el-dropdown-item>
        <el-dropdown-item icon="el-icon-edit" size="mini" @click.native="handleEditOpr(activeTableRow)">
          <span>{{ activeTableRow.inuse == 0 ? "启用" : "禁用" }}</span>
        </el-dropdown-item>
      </template>
    </CommonList>
  </div>
</template>

<script>
import CommonList from '@/views/commonPage/commonList'
import { disableInternalServiceFeeRule } from '@/api/finance/InternalService'

export default {
  name: 'InternalServiceFeeRule',
  components: {
    CommonList
  },
  props: {
  },
  data() {
    return {
      activeTableRow: {},
      module: 'erp',
      docModel: 'InternalServiceFeeRule'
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
    // 启用/禁用
    handleEditOpr(row) {
      const params = {
        docModel: this.docModel,
        formData: {
          id: row.id
        }
      }
      disableInternalServiceFeeRule({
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
