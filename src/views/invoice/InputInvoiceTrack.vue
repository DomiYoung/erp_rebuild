<!--
 * @Descripttion: 进项发票交接单
 * @Author: wangqi angelqiqiwang@shjinjia.com.cn
 * @Date: 2024-08-22 17:18:13
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-09-09 17:24:29
-->
<template>
  <div>
    <CommonList
      ref="commonList"
      :module-prop="modules"
      :doc-model-prop="docModel"
    >
      <template slot="oprMultipleTopBtns">
        <el-button
          v-waves
          :loading="pushLoading"
          round
          type="primary"
          class="filter-item primary-btn hasIcon-btn"
          icon="el-icon-s-promotion"
          @click="PushExpected()"
        >推送预计账</el-button>
      </template>
      <template slot="listTopRightOprSlots">
        <el-button
          v-waves
          class="filter-item primary-btn hasIcon-btn"
          round
          type="primary"
          icon="el-icon-plus"
          @click="handleCreate()"
        >新增</el-button>
      </template>
      <template slot="contextMenuListSlots" slot-scope="slotProps">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleEdit(slotProps.scopeRow)"
        >
          <span>修改</span>
        </el-dropdown-item>
      </template>
    </CommonList>
    <!-- 弹框 -->
    <AddInputInvoiceTrack ref="addInputInvoiceTrack" @refresh="getList" />
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves'
import { PostTrackListToPreBill } from '@/api/invoice/inputInvoiceApprove'
import AddInputInvoiceTrack from './components/AddInputInvoiceTrack.vue'

export default {
  name: 'InputInvoiceApprove',
  components: {
    CommonList,
    AddInputInvoiceTrack
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      docModel: 'InputInvoiceTrack',
      modules: 'invoice',
      pushLoading: false
    }
  },
  methods: {
    getList() {
      this.$refs['commonList'].getList()
    },

    /**
     * @description: 推送预计账
     * @param {*}
     * @return {*}
     */
    PushExpected() {
      const multipleData = this.$refs['commonList'].multipleData
      const flag = multipleData.every(item => {
        return [0, 2].includes(item.push_status)
      })
      if (!flag) {
        return this.$message.warning(
          '未推送、推送失败的单据，才可以再次手工推送预计账'
        )
      }
      // 公司主体不一致 payer_id，不可以推送  提示 归属主体不唯一，请重新选择分批推送！
      const payerName = multipleData.map(item => item.payer_name)
      const uniquePayerName = [...new Set(payerName)]
      if (uniquePayerName.length > 1) {
        return this.$message.warning(
          '归属主体不唯一，请重新选择分批推送！'
        )
      }

      this.pushLoading = true
      const id = multipleData.map(item => item.id).join(',')
      PostTrackListToPreBill({ id })
        .then(res => {
          const { res_status_code, res_message } = res.data
          if (res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '推送成功'
            })
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: res_message
            })
          }
        })
        .finally(() => {
          this.pushLoading = false
        })
    },

    /**
     * @description: 新建
     * @return {*}
     */
    handleCreate() {
      this.$refs.addInputInvoiceTrack.openDialog()
    },

    /**
     * @description: 导出
     * @return {*}
     */
    handleExport() {
      this.$refs.commonList.handleExport()
    },

    /**
     * @description: 修改
     * @param {*} row
     * @return {*}
     */
    handleEdit(row) {
      this.$refs.addInputInvoiceTrack.openDialog(row)
    }
  }
}
</script>
