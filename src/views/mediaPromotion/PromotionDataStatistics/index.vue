<template>
  <div class="app-container padding-tabs">
    <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
      <el-tab-pane v-for="item in tabList" :label="item.name" :name="item.value" :key="item.value">
        <span slot="label">
          {{ item.name }}
          <el-tooltip effect="light" placement="top">
            <div slot="content">{{ item.memo }}</div>
            <i v-if="item.memo" class="el-icon-warning-outline"></i>
          </el-tooltip>
        </span>
        <PromotionDataStatisticsItem
          v-show="activeName===item.value"
          ref="tab"
          :height="tableHeight"
          :count_side="item.value"
          :platform-code-list="platformCodeList"
          :work-type-list="workTypeList"
        />
      </el-tab-pane>
    </el-tabs>

  </div>
</template>
<script>
import { GetBaseDataByCodetype } from '@/api/common'
import PromotionDataStatisticsItem from './components/PromotionDataStatisticsItem'

export default {
  name: 'PromotionDataStatistics',
  components: {
    PromotionDataStatisticsItem
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: '',
      tabList: [],
      platformCodeList: [],
      workTypeList: [],
      brandList: [],
      productList: [],
      tableHeight: 0
    }
  },
  watch: {
    activeName(newVal, oldVal) {
      if (this.$refs.tab) {
        this.activeName === 'celeb' && this.$refs.tab[2].setScrollToTop()
        this.activeName === 'product' && this.$refs.tab[3].setScrollToTop()
        this.activeName === 'org' && this.$refs.tab[5].setScrollToTop()
        this.activeName === 'media' && this.$refs.tab[6].setScrollToTop()
      }
    }
    // this.$refs.tab&&this.$refs.tab.
  },
  mounted() {
    this.getInfo()
    this.getList()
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
      this.tableHeight = window.innerHeight - offsetTop - 170
    },
    handleClick(tab, event) {
      this.$nextTick(() => {
        this.resizeTable()
      })
    },
    getList() {

    },
    getInfo() {
      // tab list
      GetBaseDataByCodetype({ codetype: 'celeb_promote_count_side' }).then(res => {
        if (res.data.res_status_code == 0) {
          this.tabList = res.data.res_content
          this.activeName = this.tabList[0].value
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 平台
      GetBaseDataByCodetype({ codetype: 'cele_plateform_code' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.platformCodeList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 形式
      GetBaseDataByCodetype({ codetype: 'cele_work_type' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.workTypeList = response.data.res_content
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

