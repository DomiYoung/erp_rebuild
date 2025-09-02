<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-07-12 15:48:45
 * @LastEditors: WangQi
 * @LastEditTime: 2022-12-28 13:23:36
-->
<template>
  <div>
    <div>
      <CommonList ref="commonList" :module-prop="module" doc-model-prop="NcExchange">
        <template slot="listTopRightOprSlots">
          <el-button :loading="btnLoading" type="primary" round class="filter-item primary-btn hasIcon-btn" @click="handleExchangeByOracle()">同步汇率</el-button>
        </template>
      </CommonList>
    </div>
  </div>
</template>
<script>
import { GetExchangeByOracle } from '@/api/finance'
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive

export default {
  name: 'NcExchangeList',
  components: {
    CommonList
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      module: 'nc',
      btnLoading: false
    }
  },
  computed: {},
  watch: {

  },
  methods: {
    handleExchangeByOracle() {
      this.btnLoading = true
      GetExchangeByOracle().then(res => {
        this.btnLoading = false
        if (res.data.res_status_code === '0') {
          this.$refs.CommonList && this.$refs.CommonList.getList()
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
