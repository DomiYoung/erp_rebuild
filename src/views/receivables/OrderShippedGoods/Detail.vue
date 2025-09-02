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
      @onManualQuery="handleManualQuery"
      >
      </CommonList>
    </div>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
export default {
  name: 'warehouseStockConfig',
  components: {
    CommonList
  },
  props: {
  },
  data() {
    return {
      docModel: 'OrderShippedGoodsDetailModule',
      module: 'nc',
      activeTableRow: {}
    }
  },
  computed: {},
  watch: {

  },
  mounted() {
    this.$nextTick(() => {
      const route = this.$route.query
      if (route.period && this.$refs.commonList) {
        // 只更新搜索表单的值，不触发查询
        this.$refs.commonList.updateSearchForm('period', route.period)
        this.$refs.commonList.updateSearchForm('goods_no', route.goods_no)
        this.$refs.commonList.updateSearchForm('orgcode', route.orgcode)
        setTimeout(() => {
          this.$refs.commonList.getList()
        }, 10)
      }
    })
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

      // 必填参数校验
      const requiredFields = {
        period: '期间',
        orgcode: '主体',
        nc_shop_no: '店铺'
      }
      
      const missingFields = []
      Object.entries(requiredFields).forEach(([field, label]) => {
        if (!Query[field]) {
          missingFields.push(label)
        }
      })

      if (missingFields.length > 0) {
        this.$message.error(`请选择${missingFields.join('、')}`)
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
