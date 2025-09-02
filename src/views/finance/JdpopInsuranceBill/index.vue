<!--
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-07-07 15:55:00
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2023-05-12 14:50:34
 * @FilePath: \oak\src\views\finance\NCExpansiveGold\NcAlipayExpandSummaryModuleTableList.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="">
    <CommonList ref="commonList" module-prop="recon" doc-model-prop="jdpop_insurance_bill">
      <template slot="listTopRightOprSlots">
        <el-button v-waves :loading="creatLoading" class="filter-item primary-btn hasIcon-btn" round type="primary" icon="el-icon-plus" @click="handleConvert()">生成收支项目</el-button>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { exportBlob } from '@/utils/index'
import {
  JdpopInsuranceBillConvert
} from '@/api/finance/JdpopInsuranceBill'
export default {
  name: 'JdpopInsuranceBill',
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
      creatLoading: false,
      loading: false

    }
  },
  computed: {},
  watch: {

  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {

  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    checkPermissionByMeta,
    exportBlob,

    /**
       * @description: 生成单据
       * @param {*}  process_month
       * @param {*}
       * @return {*}
       */
    handleConvert() {
      const date_time = this.$refs['commonList'].listQuery.date_time
      const shop_name = this.$refs['commonList'].listQuery.shop_name
      // if (!date_time) {
      //   return this.$message.error('请选择月份')
      // }
      this.creatLoading = true
      JdpopInsuranceBillConvert({ date_time, shop_name }).then(response => {
        if (+response.data.res_status_code === 0) {
          // this.$refs['commonList'].handleFilter()
          this.$message({
            type: 'success',
            message: response.data.res_message
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      }).finally(() => {
        this.creatLoading = false
      })
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
  <style lang='scss' scoped>

  </style>
