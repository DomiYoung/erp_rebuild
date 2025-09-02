<template>
  <div>
    <CommonList
      ref="commonList"
      :module-prop="module"
      :select-init="selectInit"
      doc-model-prop="EstimateExpressFee"
      @rightMenuOperation="rightMenuOperation"
      @getMulitleData="getMulitleData"
    >
      <template slot="oprMultipleTopBtns">
        <el-button
          v-waves
          round
          icon="el-icon-tickets"
          @click.native="handleExpressFeeError(1)">生产汇总</el-button>

        <el-button
          v-waves
          round
          icon="el-icon-s-promotion"
          @click.native="handleExpressFeeError(2)"
        >推送NC凭证</el-button>
      </template>
      <template slot="contextMenuItemSlots">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit-outline"
          @click.native="handleRefresh(activeTableRow )"
        >
          <span>更新明细</span>
        </el-dropdown-item>
      </template>
    </CommonList>
    <!-- 弹框 -->
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
import Api from '@/api/repertory/warehouse'
export default {
  name: 'ExpressFeeError',
  components: {
    CommonList
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      activeTableRow: {},
      module: 'nc',
      type: null,
      multipleData: []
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
     * @description: 获取多选的值
     * @param {*} data
     * @return {*}
     */
    getMulitleData(data) {
      this.multipleData = data
    },
    checkStatus(expectedStatus, message) {
      const status = this.multipleData.every(v => v.bill_status === expectedStatus)
      if (!status) {
        this.$message({
          type: 'info',
          message: message
        })
        return false
      }
      return true
    },

    /**
     * @description: 生成中不能勾选
     * @param {*} 'status = 1'
     * @return {*}
     */

    selectInit(row, index) {
      if (row.bill_status === 0 || row.bill_status === 2 || row.bill_status === 4) {
        return false
      } else {
        return true
      }
    },

    handleExpressFeeError(type) {
      // 使用函数
      if (type === 1 && !this.checkStatus(1, '请选择状态为已生成的数据！')) {
        return
      }
      if (type === 2 && !this.checkStatus(3, '请选择状态为已汇总的数据！')) {
        return
      }
      // if (type === 1) {
      //   const status = this.multipleData.every(v => v.bill_status === 1)
      //   if (!status) {
      //     this.$message({
      //       type: 'info',
      //       message: '请选择状态为已生成的数据！'
      //     })
      //     return
      //   }
      // }
      // if (type === 2) {
      //   const status = this.multipleData.every(v => v.bill_status === 3)
      //   if (!status) {
      //     this.$message({
      //       type: 'info',
      //       message: '请选择状态为已汇总的数据！'
      //     })
      //     return
      //   }
      // }
      const ids = this.multipleData.length > 0 ? this.multipleData.map(item => item.id).join(',') : ''
      const params = {
        ids
      }
      Api[type === 1 ? 'GenerateEstimateSummary' : 'PushExpressFeeToNC'](params).then((response) => {
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: response.data.res_content
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 刷新当前列表
    getList() {
      this.$refs.commonList && this.$refs.commonList.getList()
    },

    /**
     * @description: 更新明细
     * @param {type}
     * @return {type}
     */
    handleRefresh(val) {
      const params = {
        ids: val.id
      }
      Api.UpdateEstimateHeaderById(params).then((response) => {
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '更新明细成功！'
          })
          this.getList()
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
<style lang='scss' scoped>
</style>
