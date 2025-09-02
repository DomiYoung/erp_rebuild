<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-07-12 15:48:45
 * @LastEditors: WangQi
 * @LastEditTime: 2022-07-18 18:11:22
-->
<template>
  <div>
    <div>
      <CommonList
ref="commonList"
:module-prop="module"
:doc-model-prop="docModel"
@onManualQuery="handleManualQuery">
      </CommonList>
    </div>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
export default {
  name: 'InTransitBalanceDetails',
  components: {
    CommonList
  },
  props: {
  },
  data() {
    return {
      docModel: 'InTransitBalanceDetailsModule',
      module: 'nc',
      activeTableRow: {}
    }
  },
  computed: {},
  watch: {

  },
  methods: {
    handleExport() {
      const formInstance = this.$refs['commonList']
      formInstance.handleExport()
    },

    handleManualQuery(params, callback) {
      // 参数基础校验
      if (!params || !params.params) {
        this.$message.error('查询参数错误')
        return
      }

      const { Query } = params.params
      if (!Query) {
        this.$message.error('查询条件不完整')
        return
      }

      const { src_tid } = Query
      
      // 必填参数校验
      if (!src_tid) {
        this.$message.error('请选择原始单号')
        return
      }

      // 所有验证通过，返回处理后的参数
      if (typeof callback === 'function') {
        callback(params)
      }
    },
  }
}
</script>
