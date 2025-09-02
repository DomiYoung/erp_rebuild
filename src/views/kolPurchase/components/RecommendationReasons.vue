<!-- 推荐理由 -->
<template>
  <div class="flex_column_start alselfS col list_pdL10 list_pdR10">
    <div class="flex lh15">
      <span
        v-if="isTypeValid"
        :class="
          formData.is_main
            ? 'mgR10 bubble_col_blue'
            : 'mgR10 bubble_col_red'
        "
        class="bubble"
      >
        {{ platformTypeCom }}</span
        >
      <span
        :class="
          formData.cooperate_count
            ? 'mgR10 bubble_col_blue'
            : 'mgR10 bubble_col_red'
        "
        class="bubble"
      >
        {{ cooperateCountCom }}</span
        >
      <span
        v-if="formData.level"
        class="bubble_col_grey bubble mgR10"
      >{{ formData.level }}</span
      >
      <span
        v-if="formData.video_auth_type_name"
        class="bubble_col_grey bubble"
      >{{ formData.video_auth_type_name }}</span>
    </div>
    <!-- 备注 -->
    <!-- 动态设置高度 -->
    <div v-if="formData.remark" id="remark" :style="clampStyle" class="mgT2 fS12 oHodden ellipsis">
      <span v-if="isAcceptance">
        <el-tooltip
          :content="formData.remark"
          :offset="500"
          effect="dark"
          placement="right-start"
        >
          <span ref="copyText">{{ formData.remark }}</span>
        </el-tooltip>
      </span>
      <span v-else ref="list-copy" :style="{ 'white-space': 'pre-wrap' }" v-html="formData.remark">
      </span>
    </div>
    <!-- 作评关注 -->
    <div class="mgT5">
      <span v-if="formData.main_brands" class="fS12 lh15">
        <span class="fontW"> 品牌偏好：</span>
        {{ formData.main_brands }}</span
        >
    </div>
    <!-- 八大人群 -->
    <div class="fS12 flex">
      <div v-if="formData.crowd_list && formData.crowd_list.length > 0 && formData.platform_code === 'dy'" class="mgR30">
        <div class="mgT5 mgB5 fontW flex_between_center">
          <div class="wth60 mgR5">八大人群</div>
          <div>占比:</div>
        </div>
        <el-tooltip
          :open-delay="500"
          :disabled="formData.crowd_list.length < 4"
          effect="dark"
          placement="right-start"

        >
          <div slot="content">
            <div
              v-for="(item,index) in formData.crowd_list"
              :key="index"
              class="flex_between_center lh20"
            >
              <div class="mgR10">{{ item.name }}</div>
              <div >{{ crowdValue(item.value) }}</div>
            </div>
          </div>
          <div>
            <div
              v-for="(item,index) in formData.crowd_list.slice(0, 4)"
              :key="index"
              class="flex_between_center lh16"
            >
              <div class="mgR10">{{ item.name }}</div>  <div >{{ crowdValue(item.value) }}</div>
            </div>
          </div>
        </el-tooltip>
      </div>
      <div v-if="formData.age_list && formData.age_list.length >0 && ['dy','xhs'].includes(formData.platform_code)" >
        <div class="mgT5 mgB5 fontW flex_between_center">
          <div class="wth50 mgR1">年龄分布</div>
          <div>占比:</div>
        </div>
        <el-tooltip
          :open-delay="500"
          :disabled="formData.age_list.length < 4 "
          effect="dark"
          placement="right-start"

        >
          <div slot="content">
            <div
              v-for="(item,index) in formData.age_list"
              :key="index"
              class="flex_between_center lh20"
            >
              <div class="mgR10">{{ item.name }}</div>
              <div>{{ crowdValue(item.value) }}</div>
            </div>
          </div>
          <div>
            <div
              v-for="(item,index) in formData.age_list.slice(0, 4)"
              :key="index"
              class="flex_between_center lh16"
            >
              <div class="mgR15">{{ item.name }}</div><span>{{ crowdValue(item.value) }}</span>
            </div>
          </div>
        </el-tooltip>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'RecommendationReasons',
  props: {
    detailObj: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      formData: {},
      lineClamp: 0
    }
  },
  computed: {
    // 合作次数
    cooperateCountCom() {
      // 判空后，将cooperate_template中的${this.cooperate_count}替换成cooperate_count
      if (this.formData.cooperate_template) {
        return this.formData.cooperate_template.replace(/\$\{this.cooperate_count\}/g, this.formData.cooperate_count)
      }else {
        return this.formData.cooperate_count
        ? `${this.formData.cooperate_count}次合作`
        : '首次合作'

      }
    },

    // 平台类型
    platformTypeCom() {
      return this.formData.is_main ? '主平台' : '非主平台'
    },

    // 是否主平台
    isTypeValid() {
      return [1, 0].includes(this.formData.is_main)
    },

    // 八大人群占比，年龄分布数据处理
    crowdValue() {
      return function(value) {
        const num = Number(value)
        return num ? `${(num * 100).toFixed(1)} %` : num
      }
    },

    formattedRemark() {
      const str = this.formData.remark && this.formData.remark.replace(/\s+/g, ' ').trim()
      return str
    },

    // 判断是否发布验收页面
    isAcceptance() {
      return ['promotionDetailsList', 'celebResultModuleDetail'].includes(this.$route.name)
    },

    clampStyle() {
      return {
        display: '-webkit-box',
        '-webkit-box-orient': 'vertical',
        '-webkit-line-clamp': this.lineClamp,
        overflow: 'hidden'
      }
    }
  },
  watch: {
    detailObj: {
      handler(newValue) {
        if (newValue) {
          if (Object.keys(newValue).length > 0) {
            // 设置行省略行数
            if (this.detailObj.rowSpan > 1) {
              this.lineClamp = this.detailObj.rowSpan * 6 + this.detailObj.rowSpan
            } else {
              this.lineClamp = 6
            }
            this.$set(this, 'formData', newValue)
          }
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {
    // 设置行省略行数
    if (this.detailObj.rowSpan && this.detailObj.rowSpan > 1) {
      this.lineClamp = this.detailObj.rowSpan * 6 + this.detailObj.rowSpan
    } else {
      this.lineClamp = 6
    }
    this.$set(this, 'formData', this.detailObj)
  }
}
</script>
