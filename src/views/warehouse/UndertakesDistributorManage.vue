<template>
  <div class="app-container padding-tabs">
    <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
      <el-tab-pane label="分销商管理" name="distributorManage">
        <DistributorManage v-if="activeName=='distributorManage'" :height="tableHeight" />
      </el-tab-pane>
      <el-tab-pane label="分销商销售统计" name="distributorSalesStatistics">
        <DistributorSalesStatistics v-if="activeName=='distributorSalesStatistics'" :height="tableHeight" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import DistributorManage from './components/DistributorManage'
import DistributorSalesStatistics from './components/DistributorSalesStatistics'
export default {
  name: 'InvoiceManagement',
  components: { DistributorManage, DistributorSalesStatistics },
  props: {
    // eslint-disable-next-line vue/require-default-prop
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: 'distributorManage',
      tableHeight: 0
    }
  },
  created() {
    if (this.$route.query.activeName) {
      this.activeName = this.$route.query.activeName
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.resizeTable()
    })
    // 监听窗口调整大小事件
    window.addEventListener('resize', this.resizeTable)
  },
  beforeDestroy() {
    // 移除窗口调整大小事件监听
    window.removeEventListener('resize', this.resizeTable)
  },

  methods: {
    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$el
      const offsetTop = table.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 180
    },
    handleClick(tab, event) {
      this.$nextTick(() => {
        this.resizeTable()
      })
    }
  }
}
</script>
