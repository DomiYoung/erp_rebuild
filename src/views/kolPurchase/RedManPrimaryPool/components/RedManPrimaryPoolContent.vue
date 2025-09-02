<template>
  <div class="flex_column_start alselfS">
    <!-- 头部信息 -->
    <div class="flex_between_center fS12 color7f wth500">
      <span>推荐时间:{{ parseTime(formData.create_time ) }}</span>
      <span v-if="formData.pick_order" class="wth120">{{ formData.pick_order }}</span>
      <span v-else class="wth120">推荐人:{{ formData.create_user_name }}</span>
      <span class="wth180">
        <span v-if="formData.pick_order_time">
          申请时间:{{ parseTime(formData.pick_order_time ) }}
        </span>
      </span>
    </div>
    <div class="flex_between_start">
      <div class="wth250 mgR20">
        <!-- 日期+金额 -->
        <div class="minh21 lh21 flex_between_center">
          <span class="fS12 fontW">{{ parseTime(formData.publish_time) }}</span>
          <span v-if="formData.celebrity_amount" class="fS12 colord9 bold">{{ currency }}{{
            formData.celebrity_amount
          }}</span>
        </div>
        <!-- 合作形式 -->
        <div v-if="formData.promote_type_name || formData.has_link_name" class="fS12 bubble_blue flex hgt24 mgR20 lh21 mgB5 mgT5 w100">
          <img v-if="formData.plateform_img" :src="BASE_CDN_API+formData.plateform_img" alt="" class="litterImg" />
          <span v-if="formData.promote_type_name" class="mgL5 mgR10">{{ formData.promote_type_name }}</span>
          <span v-if="formData.has_link_name">{{ formData.has_link_name }}</span>
        </div>
        <!-- 合作目的 -->
        <div class="mgB5">
          <div v-if="formData.purpose_type_name_str && formData.cooperation_type_name" class="bgc block line2 shop_title fS12 pdL2">
            {{ purpose_type_name_str }}&nbsp;&nbsp;/&nbsp;&nbsp;{{
              formData.cooperation_type_name
            }}
          </div>
        </div>
        <!-- 供应商 -->
        <div class="pa b8">{{ formData.testimonials_provider_name }}</div>
      </div>
      <div class="mg-10 wth330">
        <div class="flex_column_start alselfS col mgT10">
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
              {{ platformTypeCom }}</span>
            <span
              v-if="formData.cooperate_count"
              :class="
                formData.cooperate_count
                  ? 'mgR10 bubble_col_blue'
                  : 'mgR10 bubble_col_red'
              "
              class="bubble"
            >
              {{ cooperateCountCom }}</span>
            <span
              v-if="formData.level"
              class="bubble_col_grey bubble mgR10"
            >{{ formData.level }}</span>
            <span
              v-if="formData.video_auth_type_name"
              class="bubble_col_grey bubble"
            >{{ formData.video_auth_type_name }}</span>
          </div>
          <!-- 备注 -->
          <div v-if="isInput" class="mgT5">
            <el-input
              ref="inputRef"
              v-model="formData.remark"
              :rows="4"
              maxlength="600"
              type="textarea"
              show-word-limit
              @blur="blurHandle()"
            />
          </div>
          <div v-else class="mgT5 fS12 reasonsline5" @dblclick="remarkHandle">
            <el-tooltip
              :open-delay="500"
              :disabled="formData.remark.length < 77 ? true : false"
              :content="formData.remark"
              class="item"
              effect="dark"
              placement="right-start"
            >
              <div :class="{'mouseHover':!isInput && formData.status === 10}" class="hgt83" :style="{ 'white-space': 'pre-wrap' }" v-html="formData.remark"></div>
              </span>
            </el-tooltip>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Operate } from '@/api/kolPurchase/RedSelectionPool'
import { parseTime } from '@/utils/index'
export default {
  props: {
    detailObj: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      formData: {},
      BASE_CDN_API: process.env.BASE_CDN_API,
      isInput: false,
      oldRemark: ''
    }
  },
  computed: {
    // 合作次数
    cooperateCountCom() {
      // 判空后，将cooperate_template中的${this.cooperate_count}替换成cooperate_count
      if (this.formData.cooperate_template) {
        return this.formData.cooperate_template.replace(/\$\{this.cooperate_count\}/g, this.formData.cooperate_count)
      } else {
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

    // 将合作目的中的，更改为+
    purpose_type_name_str() {
      return this.formData.purpose_type_name_str.replace(/,/g, '+')
    },

    // 货币单位
    currency() {
      if (this.formData.standard_currency) {
        return this.formData.standard_currency === 'CNY' ? '¥' : '$'
      }
      return '¥'
    }
  },
  created() {
    this.$set(this, 'formData', this.detailObj)
  },
  methods: {
    parseTime,
    // 双击备注
    remarkHandle() {
      if (this.formData.status !== 10) {
        return false
      }
      this.oldRemark = this.formData.remark
      this.isInput = true
      this.$nextTick(() => {
        this.$refs.inputRef.focus() // 访问 input 并使其获得焦点
      })
    },

    // 失去焦点
    blurHandle() {
      const params = {
        id: this.formData.id,
        operationRemark: this.formData.remark,
        operationType: 40
      }
      Operate(params).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '操作成功'
          })
          this.isInput = false
        } else {
          this.formData.remark = this.oldRemark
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

<style lang="scss" scoped>
.mg-10 {
  margin-top: -8px;
}
// 鼠标悬浮，出现边框，提示用户该处可以编辑，延时500ms
.mouseHover{
  &:hover{
    border: 1px solid #4D939F;
    border-radius: 4px;
    padding: 2px;
  }
}
</style>
