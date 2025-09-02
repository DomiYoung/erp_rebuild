<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-08-03 13:10:53
 * @LastEditors: your name
 * @LastEditTime: 2022-11-07 19:47:49
-->
<template>
  <div class="">
    <CommonList ref="commonList" module-prop="nc" doc-model-prop="PettyCashRemittanceDetail" @handleGetListCb="handleGetListCb">
      <template slot="listContentSlot">
        <div class="mg_bom_10 fz-ll font-16">
          <span>{{ totalAmount }}</span>
        </div>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves'
import Api from '@/api/pettyCashRemittance'

export default {
  name: 'PettyCashRemittanceDetailList',
  components: {
    CommonList

  },
  directives: {
    waves
  },
  data() {
    return {
      totalAmount: ''
    }
  },
  methods: {
    handleGetListCb(data) {
      this.GetPettyCashRemittanceSummary(data)
    },
    GetPettyCashRemittanceSummary(data) {
      Api.GetPettyCashRemittanceSummary({ ...data.listQuery }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.totalAmount = response.data.res_content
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
