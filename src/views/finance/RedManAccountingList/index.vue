<!--
 * @Author: wangqi angelqiqiwang@shjinjia.com.cn
 * @Date: 2024-05-23 14:21:26
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-08-21 10:22:18
 * @FilePath: \oak\src\views\finance\RedManAccountingList\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane label="账单配置" name="RedManAccountBillConf">
        <RedManAccountBillConf v-show="activeName=='RedManAccountBillConf'" :height="height-50" />
      </el-tab-pane>
      <el-tab-pane label="直播配置" name="RedManAccountLiveConf">
        <RedManAccountLiveConfCopy v-show="activeName=='RedManAccountLiveConf'" :height="height-50" />
      </el-tab-pane>
      <el-tab-pane label="运费规则" name="RedManAccountFreightRules">
        <RedManAccountFreightRules v-show="activeName=='RedManAccountFreightRules'" :height="height-50" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script>
import RedManAccountBillConf from './RedManAccountBillConf'
import RedManAccountBrandConf from './RedManAccountBrandConf'
import RedManAccountGoodsConf from './RedManAccountGoodsConf'
import RedManAccountLiveConf from './RedManAccountLiveConf'
import RedManAccountFreightRules from './RedManAccountFreightRules'
import RedManAccountLiveConfCopy from './RedManAccountLiveConfCopy'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'RedManAccountingList',
  components: {
    RedManAccountLiveConfCopy,
    RedManAccountFreightRules,
    RedManAccountBillConf,
    RedManAccountBrandConf,
    RedManAccountGoodsConf,
    RedManAccountLiveConf
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: 'RedManAccountBillConf'
    }
  },
  created() {

  },
  methods: {
    checkPermissionByMeta
  }
}
</script>
