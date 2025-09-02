<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
      <el-tab-pane v-if="checkPermissionByMeta('RedskinsManage',this.$route.meta.page_functions)=='9'" label="红人进项发票管理" name="RedskinsManage">
        <RedskinsManage v-show="activeName=='RedskinsManage'" v-if="checkPermissionByMeta('RedskinsManage',this.$route.meta.page_functions)=='9'" :height="height - 80" />
      </el-tab-pane>
      <el-tab-pane label="媒介进项发票管理" name="MediaInputInvoice">
        <MediaInputInvoice v-show="activeName=='MediaInputInvoice'" :height="height - 80" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import RedskinsManage from './components/RedskinsManage'
import MediaInputInvoice from './components/MediaInputInvoice'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'IncomeInvoiceManagement',
  components: { RedskinsManage, MediaInputInvoice },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: 'RedskinsManage'
    }
  },
  created() {
    if (this.$route.query.activeName) {
      this.activeName = this.$route.query.activeName
    }
  },
  methods: {
    handleClick(tab, event) {},
    checkPermissionByMeta
  }
}
</script>
