<!--
 * @Descripttion: 采购申请单明细列表
 * @Author: etong
 * @Date: 2022-02-25 14:04:01
 * @LastEditors: your name
 * @LastEditTime: 2022-11-07 19:50:07
-->
<template>
  <div class="container">
    <div class="table-wrapper">
      <CommonList
        ref="commonList"
        :is-show-contextmenu="false"
        doc-model-prop="ExpenseApplicationDetailModule"
        @getMulitleData="getMulitleData">
        <template slot="oprMultipleTopBtns">
          <el-button
            v-waves
            round
            icon="el-icon-delete"
            @click.native="handleCancel('shutDown')">作废</el-button>

          <el-button
            v-waves
            round
            icon="el-icon-circle-close"
            @click.native="handleCancel('close')"
          >关闭</el-button>
        </template>
      </CommonList>
    </div>
    <!-- 弹框 -->
    <CloseModule ref="CloseModule" :type="type" @submit="submitHandle"/>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
import CloseModule from '@/views/platformRecharge/ExpenseApplication/components/CloseModule'
import Api from '@/api/platformRecharge/index'

export default {
  name: 'ExpenseApplicationDetail',
  components: {
    CommonList,
    CloseModule
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      type: '',
      multipleData: []
    }
  },
  mounted() {},
  methods: {
    /**
     * @description: 获取多选的值
     * @param {*} data
     * @return {*}
     */
    getMulitleData(data) {
      this.multipleData = data
    },

    /**
     * @description: 作废/关闭
     * @param {*} data
     * @return {*}
     */
    handleCancel(val) {
      const status = this.multipleData.every(v => v.status_detail === 20)
      if (!status) {
        this.$message({
          type: 'error',
          message: '请选择申请单状态为已通过的数据！'
        })
        return false
      }
      this.type = val
      this.$refs.CloseModule.openHandle()
    },

    /**
     * @description: 作废/关闭 保存
     * @param {*} data
     * @return {*}
     */
    submitHandle(data) {
      const ids = this.multipleData.length > 0 ? this.multipleData.map(item => item.id).join(',') : ''
      const params = {
        detail_ids: ids,
        table_type: 'detail',
        reason: data,
        action_type: this.type
      }
      Api.EditExpenseApplication(params).then(response => {
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.$refs['commonList'].getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      }).finally(() => {
        this.$refs.CloseModule.closeHandle()
      })
    }
  }
}
</script>
