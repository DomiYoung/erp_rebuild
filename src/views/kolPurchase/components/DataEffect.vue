<template>
  <div>
    <div v-if="asynchronousStatus" class="flex_center_center hgt120 color7f mgL20">数据显示中...</div>
    <div v-else class="flex">
      <!-- 价格展示 -->
      <div class="wth280">
        <div v-if="formData.quote_list" class="flex_start_center mgB5 shopFlex hgt28 mgR5 oHodden">
          <!-- 价格展示组件 -->
          <div v-for="(item,index) in formData.quote_list" :key="index">
            <PriceCom ref="PriceCom" :value="item.value" :label="item.name" />
          </div>
        </div>
        <!-- 红人基础数据信息 -->
        <div v-if="formData.fans">
          <UpandDownDataShow
            :detail-obj="formData"
            :platform-code="formData.platform_code"
            type="rmt"
          />
        </div>
      </div>
      <!-- 3列 -->
      <div v-if="formData.stage_effect_list && formData.stage_effect_list.length > 0 && ['dy', 'xhs'].includes(formData.platform_code)">
        <el-select
          v-model="formData.selectValue"
          class="filter-item wth_200 kol_select"
          clearable
          filterable
          @change="selectValueHandle"
        >
          <el-option
            v-for="item in formData.stage_effect_list"
            :key="item.stage"
            :label="item.stage"
            :value="item.stage"
          />
        </el-select>
        <div class="wth270 alself mgT5">
          <UpandDownDataShow
            v-if="selectObj"
            ref="UpandDownDataShow"
            :key="selectObj.id"
            :detail-obj="selectObj"
            :platform-code="formData.platform_code"
            type="vt"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import UpandDownDataShow from '@/views/kolPurchase/components/UpandDownDataShow'
import PriceCom from '@/views/kolPurchase/components/PriceCom'
import {
  GetCelebrityPlatformBaseInfo
} from '@/api/kolPurchase/PromotionplanDetail'
import { deepClone } from '@/utils'
export default {
  components: {
    UpandDownDataShow,
    PriceCom
  },
  props: {
    detailObj: {
      type: Object,
      default: () => {}
    },
    asynchronous: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      selectObj: {},
      formData: {
        selectValue: ''
      },
      asynchronousStatus: false
    }
  },
  watch: {
    detailObj: {
      handler(newValue) {
        if (newValue) {
          if (Object.keys(newValue).length > 0 && !this.asynchronous) {
            this.redDataHandle(newValue)
          }
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {
    // 异步加载数据
    this.asynchronousStatus = this.asynchronous
    // 红人初选池---异步获取红人数据
    if (this.asynchronous && [0, 1].includes(Object.keys(this.formData).length)) {
      this.GetCelebrityPlatformBaseInfoFn()
    }
  },
  methods: {
    // 处理数据
    redDataHandle(newValue) {
      const obj = deepClone(newValue)
      if (!obj.quote_list) {
        obj.quote_list = []
      }
      this.$set(this, 'formData', obj)
      if (obj.stage_effect_list && newValue.stage_effect_list.length > 0 && ['dy', 'xhs'].includes(obj.platform_code)) {
        this.selectObj = obj.stage_effect_list[0]
        this.$set(this.formData, 'selectValue', obj.stage_effect_list[0].stage)
      }
    },
    // 选择下拉
    selectValueHandle(val) {
      const list = deepClone(this.formData.stage_effect_list)
      const obj = list.find((v) => v.stage === val)
      this.selectObj = obj
      this.$nextTick(() => {
        this.$set(this.formData, 'selectValue', this.selectObj.stage)
        this.$refs.UpandDownDataShow.processingData(this.selectObj)
      })
    },

    // 获取红人平台数据
    GetCelebrityPlatformBaseInfoFn() {
      const params = {
        masterId: this.detailObj.celebrity_platform_id
      }
      GetCelebrityPlatformBaseInfo(params).then((res) => {
        if (res.data.res_status_code === '0') {
          this.redDataHandle(res.data.res_content)
          this.asynchronousStatus = false
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.kol_select {
  /deep/.el-input__inner  {
    font-size: 12px!important;
  }
}
</style>