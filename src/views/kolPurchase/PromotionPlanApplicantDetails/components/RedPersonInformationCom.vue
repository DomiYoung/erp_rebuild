<template>
  <div v-loading="loading">
    <!-- 头部tab -->
    <div v-if="headerObj" class="mgB15 bor3 flex jc_sb">
      <div class="flex">
        <div class="wth250 flex_start_center">
          <ExpertInformation :detail-obj="headerObj" />
        </div>
        <DataEffect :detail-obj="headerObj" />
        <div class="minW220 flex_start_start mgL15">
          <RecommendationReasons
            :detail-obj="headerObj"
          />
        </div>

      </div>

      <!-- 按钮选择 -->
      <div class="flex_center_end flexCol mgR15">
        <div v-if="headerObj.get_date" class="text-right">
          <refreshRedData :data-time="headerObj.get_date" :celebrity_platform_id="tabsItem.celebrity_platform_id" :work_id="tabsItem.work_id" @loading="loadingHandle" @refreshRedData="refreshRedDataHandle"/>
        </div>

        <el-button
          v-if="status === 1 && drawerType !== 'detail'"
          size="mini"
          round
          class="filter-item hasIcon-btn info_btn wth90 mgT15"
          type="default"
          @click="changePlatform(headerObj)"
        >变更平台</el-button
        >
      </div>
    </div>
  </div>
</template>

<script>
import ExpertInformation from '@/views/kolPurchase/components/ExpertInformation'
import RecommendationReasons from '@/views/kolPurchase/components/RecommendationReasons'
import DataEffect from '@/views/kolPurchase/components/DataEffect'
import refreshRedData from '@/views/kolPurchase/components/refreshRedData'

import { deepClone, parseTime } from '@/utils'
export default {
  name: 'RedPersonInformationCom',
  components: {
    ExpertInformation,
    RecommendationReasons,
    DataEffect,
    refreshRedData
  },
  props: {
    headerDetailObj: {
      type: Object,
      default: () => {}
    },
    formLoading: {
      type: Boolean,
      default: false
    },
    // 单据状态
    status: {
      type: Number,
      default: null
    },
    // 标签信息
    tabsItem: {
      type: Object,
      default: () => {}
    },
    // 判断是否是新增
    drawerType: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      selectObj: {},
      headerObj: {},
      loading: true
    }
  },
  watch: {
    // 监听头部数据
    headerDetailObj: {
      handler(newValue) {
        if (newValue) {
          const obj = deepClone(newValue)
          this.$set(this, 'headerObj', obj)
          this.loading = false
        }
      }
    }
  },
  methods: {
    deepClone,
    parseTime,

    loadingHandle() {
      this.loading = true
    },

    // 变更平台
    changePlatform() {
      this.$emit('changePlatform')
    },

    //  打开loading
    openLoading() {
      this.showLoading = true
    },

    // 刷新按钮
    refreshRedDataHandle(data) {
      this.$set(this, 'headerObj', data)
      this.loading = false
    }
  }
}
</script>

<style lang="scss" scoped>
.bor3 {
  border: 1px solid #f2f2f3;
  padding: 5px;
}
.flexCol {
  flex-direction: column;
  justify-content: space-between;
  padding: 10px 0px;
}

.loading-div {
  width: 97.5%;
  position: absolute;
}
</style>
