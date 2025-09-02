<template>
  <div class="flex_start_start shopFlex">
    <div v-for="(item,index) in list" :key="index">
      <div
        v-if="item.value && item.label"
        :class="[['月连接用户数', '月深度用户数'].includes(item.label) ? 'wth80' : 'wth70']"
        class="flex_column_start mgR10 mgB5 lh20"
      >
        <div
          :class="
            item.label === '粉丝数' ? 'colorBlue2A fS14': 'fS14 col0'
          "
        >
          {{ valueShow(item.label,item.value) }}
        </div>
        <div class="color7f fS12">{{ item.label }}</div>
      </div>
    </div>
  </div>
</template>

<script>
import { getAmountProcessing} from '@/utils/index'
export default {
  props: {
    // 详情数据
    detailObj: {
      type: Object,
      default: () => {}
    },
    // 平台code
    platformCode: {
      type: String,
      default: ''
    },
    // 父组件类型
    type: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      list: []
    }
  },
  computed: {
    // 处理展示数据  什么时候展示W，什么时候展示% 当需要展示w的时候，需要做出来，大于10000的时候展示w
    valueShow() {
      return function(label, value) {
        const wNum = ['粉丝数', '30天增长', '月连接用户数', '月深度用户数', '播放中位数', '平均点赞', '平均转发', '平均评论', '赞藏数', '阅读中位数', '互动中位数', '阅读均价']
        const percentNum = ['铁粉占比', '女粉占比', '水粉占比', '完播率', '互动率', '活粉占比', '阅读量来源发现页', '阅读量来源搜索页', '3s阅读率']
        if (wNum.includes(label)) {
          return getAmountProcessing(value)
        } else if (percentNum.includes(label)) {
          // 需要判断不等于'-'',并且两位小数
          return value !== '-' ? `${(value * 100).toFixed(1)}%` : value
        } else {
          return value
        }
      }
    }
  },
  watch: {
    detailObj: {
      handler(newValue) {
        if (newValue) {
          this.processingData(newValue)
        }
      },
      deep: true
    }
  },
  created() {
    this.processingData(this.detailObj)
  },
  methods: {
    getAmountProcessing,

    // 处理数据
    processingData(data) {
      if (data && Object.keys(data).length > 0) {
        this.contrastHandle(data)
      }
    },
    // 对比数据处理
    contrastHandle(obj) {
      if (!obj) return

      const topList = [
        { label: '粉丝数', value: obj.fans || obj.fans_num || '-', type: 'rmt' },
        { label: '30天增长', value: obj.day_30_growth || '-', type: 'rmt' }
      ]

      const platformSpecificList = this.getPlatformSpecificList(obj, this.platformCode) || []
      const arr = [...topList, ...platformSpecificList]
      // 根据type: 'rmt'，'vt'将同类型的数据处理在一起
      const resultList = arr.filter((item) => item.type === this.type)
      this.list = [...resultList]
    },

    // 获取平台特有的数据
    getPlatformSpecificList(obj, platformCode) {
      const platformLists = {
        // rmt:Red Man Test  vt:Video testing
        dy: [
          { label: '月连接用户数', value: obj.month_connect_user_num || '-', type: 'rmt' },
          { label: '铁粉占比', value: obj.iron_fans_rate || '-', type: 'rmt' },
          { label: '女粉占比', value: obj.woman_fans_rate || '-', type: 'rmt' },
          { label: '月深度用户数', value: obj.month_deep_user_num || '-', type: 'rmt' },
          { label: '完播率', value: obj.finished_rate || '-', type: 'vt' },
          { label: '互动率', value: obj.interaction_rate || '-', type: 'vt' },
          { label: '播放中位数', value: obj.play_median || '-', type: 'vt' },
          { label: '平均点赞', value: obj.agree_num || '-', type: 'vt' },
          { label: '平均评论', value: obj.comment_num || '-', type: 'vt' },
          { label: '平均转发', value: obj.forward_num || '-', type: 'vt' }
        ],
        xhs: [
          { label: '赞藏数', value: obj.agree_collection_num || '-', type: 'rmt' },
          { label: '活粉占比', value: obj.active_fans_rate || '-', type: 'rmt' },
          { label: '女粉占比', value: obj.woman_fans_rate || '-', type: 'rmt' },
          { label: '水粉占比', value: obj.water_fans_rate || '-', type: 'rmt' },
          { label: '互动率', value: obj.interaction_rate || '-', type: 'vt' },
          { label: '阅读中位数', value: obj.play_median || '-', type: 'vt' },
          { label: '互动中位数', value: obj.median_interaction || '-', type: 'vt' },
          { label: '阅读量来源发现页', value: obj.read_homefeed_percent || '-', type: 'vt' },
          { label: '阅读量来源搜索页', value: obj.read_search_percent || '-', type: 'vt' },
          { label: '3s阅读率', value: obj.picture_view_rate || '-', type: 'vt' }
        ],
        wb: [
          { label: '可投粉丝数', value: obj.vote_fans || '-', type: 'rmt' }
        ],
        qt: []
      }
      return platformLists[platformCode]
    }
  }
}
</script>

<style lang="scss" scoped>
.col0{
  color: #000;
}
</style>
