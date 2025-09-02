<template>
  <div>
    <span
      class="pointer"
      @click="refreshHandle"
    ><i class="el-icon-refresh"></i
    ></span>
    <span v-if="dataTime" class="fS12 color7f">
      <span>更新时间</span><br/>
      <span>{{ parseTime(dataTime) }}</span>
    </span>

  </div>
</template>

<script>
import { parseTime } from '@/utils/index'
import {
  GetCelebrityPlatformBaseInfo
} from '@/api/kolPurchase/PromotionplanDetail'
export default {
  name: 'RPCollaborationInformation',
  props: {
    dataTime: {
      type: String,
      default: ''
    },
    // 标签信息
    tabsItem: {
      type: Object,
      default: () => {}
    },
    celebrity_platform_id: {
      type: [Number, String],
      default: 0
    },
    work_id: {
      type: [Number, String],
      default: 0
    }
  },
  data() {
    return {
      refreshRedData: {}
    }
  },
  methods: {
    parseTime,
    refreshHandle() {
      this.$emit('loading')
      // 获取红人平台数据
      if (!this.celebrity_platform_id) { return }
      const params = {
        masterId: this.celebrity_platform_id,
        workId: this.work_id || '0'
      }
      GetCelebrityPlatformBaseInfo(params).then((res) => {
        if (res.data.res_status_code === '0') {
          // 处理头部数据
          const obj = res.data.res_content
          obj.head_img = obj.head_img || ''
          obj.celebrity_platform_name = obj.nick_name || ''
          // 将字段industry_labels和content_labels拼接成一个字段，然后转化为数组label_name_list
          const labels = []
          if (obj.industry_labels) {
            labels.push(obj.industry_labels)
          }
          if (obj.content_labels) {
            labels.push(obj.content_labels)
          }

          // 将 labels 数组中的所有项合并，并使用逗号分隔，然后直接转换为数组
          if (labels.length === 0) {
            obj.label_name_list = null
          } else {
            obj.label_name_list = [...new Set(labels.join(',').split(','))]
          }
          this.$emit('refreshRedData', obj)
        }
      })
    }
  }
}
</script>

<style>

</style>
