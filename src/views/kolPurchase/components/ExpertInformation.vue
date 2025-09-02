<!--
 * @Author: wangqi angelqiqiwang@shjinjia.com.cn
 * @Date: 2024-07-25 16:24:41
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-07-25 16:46:19
 * @FilePath: \oak\src\views\kolPurchase\components\ExpertInformation.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 达人信息 -->
<template>
  <div class="flex_start_center list_pdL10">
    <div v-if="formData.is_show_check" class="pa t0 l3">
      <el-checkbox v-model="formData.is_check" :disabled="disabledCom" class="mgR10" @change="selectHandle" />
    </div>
    <!-- 头像 -->
    <div class="pr" @click="nameClickHandle">
      <el-avatar size="large" class="bor_radius wth46 lh46 hgt46">
        <img v-if="formData.head_img && avatarText" :src="formData.head_img" alt="" />
        <span v-else class="fS12">{{ avatarText }}</span>
      </el-avatar>
      <img :src="BASE_CDN_API+formData.plateform_img" alt="" class="litterImg P" />
    </div>
    <!-- 内容处理 -->
    <div class="mgL10 col">
      <span v-if="formData.intention_no" class="fS12 color7f">{{ formData.intention_no }}</span>
      <div class="lh20">
        <el-tooltip
          :open-delay="500"
          :disabled="formData.celebrity_platform_name && formData.celebrity_platform_name.length < 25 ? true : false"
          :content="formData.celebrity_platform_name"
          class="item"
          effect="dark"
          placement="right-start"
        >
          <div class="fS12 pointer line2" @click="nameClickHandle">{{ formData.celebrity_platform_name }}</div>
        </el-tooltip>

        <div class="fS12 color7f"><span v-if="formData.platform_id">ID:</span>{{ formData.platform_id }}</div>
        <!-- 详情页面使用 -->
        <div v-if="isDyXhs" class="fS12 color7f">{{ isSex(formData.sex) }} <span v-if="formData.sex && (formData.region || formData.institution)">|</span> {{ formData.region }} <span v-if="formData.institution">|</span> {{ formData.institution }}</div>
        <div v-if="isDyXhs" class="fS12 color7f">{{ formData.user_information }}</div>

        <div>
          <span v-if="formData.fans_num_str" class="fS12">{{ formData.fans_num_str }}</span>
          <span v-if="formData.fans_num_rate_str && formData.fans_num_rate_str">/</span>
          <span class="simpleGreen fS12">{{ formData.fans_num_rate_str }}
          </span>
        </div>
      </div>

      <el-tooltip
        :open-delay="500"
        :disabled="formData.label_name_list && formData.label_name_list.length < 3 ? true : false"
        class="item"
        effect="dark"
        placement="right-start"
      >
        <div slot="content">
          <span v-for="(item,index) in formData.label_name_list" :key="index" class="mgR5 mgB5">{{ item }}</span>
        </div>
        <div v-if="isDyXhs" class="flex_start_center shopFlex mgT2 mgB2 maxh21 lh15 line1">
          <span v-for="(item,index) in formData.label_name_list" :key="index" class="mgR5 mgB5 bubble bubble_col_grey">{{ item }}</span>
        </div>
      </el-tooltip>
      <div v-if="type === 'list' || noClick" class="go_blue mg5 pa" :class="{'b5': !noClick}">
        <a v-if="formData.link_url" id="code" :href="formData.link_url" target="_blank" rel="noopener noreferrer" class="fS12">去主页</a>
        <a v-if="isShowLink" id="code" :href="formData.stay_platform_link" target="_blank" rel="noopener noreferrer" class="fS12">{{ LinkName }}</a>
      </div>
    </div>
    <!-- 红人详情 -->
    <RPCollaborationInformation v-if="formData.celebrity_id" ref="RPCollaborationInformation" :celebrity_platform_id="formData.celebrity_platform_id" />
  </div>
</template>

<script>
export default {
  name: 'ExpertInformation',
  components: {
    RPCollaborationInformation: () => import('@/views/kolPurchase/components/RPCollaborationInformation')
  },

  props: {
    // 详情数据
    detailObj: {
      type: Object,
      default: () => {}
    },
    // 类型：list-列表页，detail-详情页
    type: {
      type: String,
      default: 'detail'
    },
    // 是否禁止点击
    noClick: {
      type: Boolean,
      default: false
    }
  },

  data() {
    return {
      formData: {},
      BASE_CDN_API: process.env.BASE_CDN_API
    }
  },
  computed: {
    // 默认头像处理：取前两个字符
    avatarText() {
      const { celebrity_platform_name } = this.formData
      if (celebrity_platform_name && celebrity_platform_name.length >= 2) {
        return celebrity_platform_name.slice(0, 2)
      } else {
        return celebrity_platform_name
      }
    },

    // 是否显示星图链接
    isShowLink() {
      return this.formData.stay_platform_link && ['dy', 'xhs'].includes(this.formData.platform_code)
    },

    // 展示的链接名称
    LinkName() {
      return this.formData.platform_code === 'dy' ? '去星图' : '去蒲公英'
    },

    // 性别处理
    isSex() {
      return function(value) {
        const obj = {
          1: '男',
          2: '女',
          0: null
        }
        return obj[value]
      }
    },
    // 是否是抖音小红书
    isDyXhs() {
      // 红人合作信息的弹框  红人名称点击不再次弹出弹框
      if (this.noClick) {
        return ['dy', 'xhs'].includes(this.formData.platform_code)
      }
      return true
    },

    // 多选按钮是否显示
    disabledCom() {
      const name = this.$route.name
      if (name === 'RedManPrimaryPool') {
        return false
      } else {
        return !((this.formData.is_reject_btn && this.formData.is_agree_btn) || this.formData.is_settlement_btn)
      }
    }

  },
  watch: {
    detailObj: {
      handler(newValue) {
        if (newValue) {
          this.$set(this, 'formData', this.detailObj)
        }
      },
      deep: true
    }
  },
  created() {
    // 处理数据
    this.$set(this, 'formData', this.detailObj)
  },
  methods: {
    // 点击名称
    nameClickHandle() {
      // 红人合作信息的弹框  红人名称点击不再次弹出弹框
      if (this.noClick) {
        return false
      }
      this.$refs.RPCollaborationInformation.openHandle(this.formData.celebrity_id, this.formData.platform_code)
    },
    // 选择处理
    selectHandle() {
      this.$emit('selectHandle', this.formData.is_check)
    }
  }
}
</script>
<style lang='scss' scoped>
.pr {
    /deep/ .el-avatar{
        background: #688cf5;
    }
}
</style>
