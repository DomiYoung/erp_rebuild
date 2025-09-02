<!--
 * @Descripttion: 推广验收详情组件
 * @Author: wangqi
 * @Date: 2024-07-10 15:42:18
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-08-31 13:20:23
-->
<template>
  <div v-loading="loading" class="kol_home">
    <div v-if="isShowHearderInfo" class="border pr flex_start_start hgt140">
      <div class="pd10 flex_start_start">
        <!-- 达人信息 -->
        <div class="wth230">
          <ExpertInformation :detail-obj="hearderInformationObj" />
        </div>

        <!-- 推广合作内容  -->
        <div class="mg_0_20 wth260">
          <PromoteCooperationContent :detail-obj="hearderInformationObj" />
        </div>
        <!-- 推广金额  -->
        <PromotionAmount :detail-obj="hearderInformationObj" />
      </div>
      <div :style="{width:infoWidth}" class="border-left hgt140 pd10 flex1">
        <!-- 推荐理由 -->
        <RecommendationReasons :detail-obj="hearderInformationObj" />
      </div>
    </div>
    <div class="kol-container">
      <el-form
        ref="PromotionAcceptance"
        :model="acceptanceFormdata"
        :rules="rules"
        :disabled="!isCanEdit"
        label-position="top"
      >
        <div class="mgT10">
          <el-divider content-position="left"><h4>关联发布内容</h4></el-divider>
          <PromotionCommonList
            ref="launch_list"
            :key="`launch_list`"
            list-unique-key="launch_list"
            field-conf-method="Jinjia.CELEB.API.KolPurchase.GetWorkResult.CelebLaunchContent" />
        </div>

        <div class="mgT27">
          <el-divider content-position="left"><h4>验收内容</h4></el-divider>
          <PromotionCommonList
            ref="result_detail_list"
            :key="`result_detail_list`"
            list-unique-key="result_detail_list"
            field-conf-method="Jinjia.CELEB.API.KolPurchase.GetWorkResult.CelebResultOrderVM" />
        </div>
        <div v-if="acceptanceFormdata.doc_type!=='2'">
          <div v-if="isPromotionLaunch">
            <div class="flex_start_center mt_20">
              <div class="mgB18 flex_start_start">
                <div class="fS14 bold mgL5">媒介专员评价</div>
                <el-rate v-model="acceptanceFormdata.media_person_score" class="mg_0_10"/>
              </div>
              <el-form-item
                prop="media_person_comment"
                label=""
              >
                <div v-if="flagType === 3|| !isCanEdit" class="wth640  span_input">
                  {{ acceptanceFormdata.media_person_comment }}
                </div>
                <el-input
                  v-else
                  v-trim
                  :rows="2"
                  v-model="acceptanceFormdata.media_person_comment"
                  class="wth640"
                  maxlength="200"
                  type="textarea"
                  show-word-limit
                  placeholder="媒介专员评价"/>
              </el-form-item>
            </div>

            <div class="mg_5">
              <div class="flex_between_center mg_bom_05">
                <span class="fS14 bold">验收时推广效果</span>
                <span class="fS12" v-if="acceptanceFormdata.last_update_time">更新时间:{{ acceptanceFormdata.last_update_time }}</span>
              </div>
              <el-row :gutter="10" class="promotionBorder">
                <el-col :span="4">
                  <el-form-item
                    prop="read_count"
                    label="播放量/阅读量"
                  >
                    <div class="span_input"  v-if="flagType === 3 || !isCanEdit">
                        {{ number_format(acceptanceFormdata.read_count,0) }}
                    </div>
                    <el-input-number
                      v-else
                      v-trim
                      :controls="false"
                      :disabled="is_edit_effect"
                      :min="0"
                      :precision="0"
                      v-model="acceptanceFormdata.read_count"
                      class="w100 inputNum"
                      placeholder="播放量/阅读量"
                      @focus="focusInputSelected($event)" />
                  </el-form-item>
                </el-col>
                <el-col :span="4">
                  <el-form-item
                    prop="comment_count"
                    label="评论"
                  >
                    <div class="span_input" v-if="flagType === 3 || !isCanEdit">
                      {{ number_format(acceptanceFormdata.comment_count,0) }}
                    </div>
                    <el-input-number
                      v-else
                      v-trim
                      :controls="false"
                      :min="0"
                      :precision="0"
                      :disabled="is_edit_effect"
                      v-model="acceptanceFormdata.comment_count"
                      class="w100 inputNum"
                      placeholder="评论"
                      @focus="focusInputSelected($event)" />
                  </el-form-item>
                </el-col>
                <el-col :span="4">
                  <el-form-item
                    prop="agree_count"
                    label="点赞"
                  >
                  <div class="span_input" v-if="flagType === 3 || !isCanEdit">
                      {{ number_format(acceptanceFormdata.agree_count,0) }}
                  </div>
                    <el-input-number
                      v-else
                      v-trim
                      :controls="false"
                      :precision="0"
                      :disabled="is_edit_effect"
                      :min="0"
                      v-model="acceptanceFormdata.agree_count"
                      class="w100 inputNum"
                      placeholder="点赞"
                      @focus="focusInputSelected($event)" />
                  </el-form-item>
                </el-col>
                <el-col :span="4">
                  <el-form-item
                    prop="forward_count"
                    label="转发"
                  >
                  <div class="span_input" v-if="flagType === 3 || !isCanEdit">
                      {{ number_format(acceptanceFormdata.forward_count,0) }}
                    </div>
                    <el-input-number
                    v-else
                      v-trim
                      :controls="false"
                      :precision="0"
                      :disabled="is_edit_effect"
                      :min="0"
                      v-model="acceptanceFormdata.forward_count"
                      class="w100 inputNum"
                      placeholder="转发"
                      @focus="focusInputSelected($event)" />
                  </el-form-item>
                </el-col>
                <template v-if="hearderInformationObj.platform_code === 'dy'">
                  <el-col :span="4">
                    <el-form-item
                      prop="after_see_search"
                      label="看后搜人数"
                    >

                    <div class="span_input"v-if="flagType === 3 || !isCanEdit">
                        {{ number_format(acceptanceFormdata.after_see_search,0) }}
                    </div>
                      <el-input-number
                        v-else
                        v-trim
                        :precision="0"
                        :controls="false"
                        :disabled="is_edit_effect"
                        :min="0"
                        v-model="acceptanceFormdata.after_see_search"
                        class="w100 inputNum"
                        placeholder="看后搜人数"
                        @focus="focusInputSelected($event)" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="4">
                    <el-form-item
                      prop="after_see_amount"
                      label="看后搜成交金额"
                    >
                    <div class="span_input" v-if="flagType === 3 || !isCanEdit">
                        {{ number_format(acceptanceFormdata.after_see_amount) }}
                    </div>
                      <el-input-number
                        v-else
                        v-trim
                        :controls="false"
                        :precision="2"
                        :min="0"
                        :disabled="is_edit_effect"
                        v-model="acceptanceFormdata.after_see_amount"
                        class="w100 inputNum"
                        placeholder="看后搜成交金额"
                        @focus="focusInputSelected($event)" />
                    </el-form-item>
                  </el-col>
                </template>
              </el-row>
            </div>

            <div class="mgT30">
              <el-divider content-position="left"><h4>推广效果跟进</h4></el-divider>
              <PromotionCommonList
                ref="launch_effect_list"
                :key="`launch_effect_list`"
                list-unique-key="launch_effect_list"
                field-conf-method="Jinjia.CELEB.API.KolPurchase.GetWorkResult.CelebLaunchHistory" />
            </div>

            <div v-if="isShowDaihuoAmount" class="mgT30 supplement">
              <el-divider content-position="left"><h4>推广带货金额补录</h4></el-divider>
              <el-row>
                <el-col :span="24">
                  <el-form-item
                    prop="daihuo_add_amount"
                    label="带货金额"
                    label-position="right"
                  >
                    <el-input-number
                      v-trim
                      :controls="false"
                      :min="0"
                      v-model="acceptanceFormdata.daihuo_add_amount"
                      :precision="2"
                      class="inputNum wth_200"
                      placeholder="带货金额"
                      @focus="focusInputSelected($event)" />
                  </el-form-item>
                </el-col>
                <el-col :span="24">
                  <el-form-item
                    prop="attach"
                    label="带货截图"
                  >
                    <UploadFile
                      :is-allow="isCanEdit"
                      :version="1"
                      :files="acceptanceFormdata.attach"
                      :max-files="9999"
                      :disabled="true"
                      @changeFile="changeFileList($event)"
                    />
                  </el-form-item>
                </el-col>
              </el-row>
            </div>

            <div v-if="hasLinkIsGroup" class="mgT30">
              <el-divider content-position="left"><h3>优惠券</h3></el-divider>
              <PromotionCommonList
                ref="coupon_list"
                :key="`coupon_list`"
                list-unique-key="coupon_list"
                field-conf-method="Jinjia.CELEB.API.KolPurchase.GetWorkResult.CelebCouponVM" />
            </div>
          </div>

          <!-- 直播验收 -->
          <el-row v-if="isLiveLaunch" class="mgT30 supplement">
            <el-col :span="8">
              <el-form-item
                prop="all_sale_amount"
                label="总销售金额"
                label-position="right"
              >
                <el-input-number
                  v-trim
                  :controls="false"
                  :min="0"
                  :precision="2"
                  v-model="acceptanceFormdata.all_sale_amount"
                  class="inputNum wth_200"
                  placeholder="请输入总销售金额"
                  @focus="focusInputSelected($event)" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                prop="celeb_commission_amount"
                label="红人总佣金"
                label-position="right"
              >
                <el-input-number
                  v-trim
                  :controls="false"
                  :min="0"
                  :precision="2"
                  v-model="acceptanceFormdata.celeb_commission_amount"
                  class="inputNum wth_200"
                  placeholder="请输入红人总佣金"
                  @focus="focusInputSelected($event)" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                prop="roi"
                label="ROI"
                label-position="right"
              >
                <el-input-number
                  v-trim
                  :controls="false"
                  :min="0"
                  :precision="0"
                  v-model="acceptanceFormdata.roi"
                  class="inputNum wth_200"
                  placeholder="请输入ROI"
                  @focus="focusInputSelected($event)" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
      </el-form>
    </div>
  </div>

</template>

<script>
import PromotionCommonList from './PromotionCommonList'
import ExpertInformation from '@/views/kolPurchase/components/ExpertInformation'
import PromoteCooperationContent from '@/views/kolPurchase/components/PromoteCooperationContent'
import PromotionAmount from '@/views/kolPurchase/components/PromotionAmount'
import RecommendationReasons from '@/views/kolPurchase/components/RecommendationReasons'
import '@/styles/launchAccept/Accept.scss'
import UploadFile from '@/components/UploadFile'
import { mapGetters } from 'vuex'
import commonMixin from '@/utils/mixins/commonMixin.js'
import { GetWorkResult } from '@/api/kolPurchase/PromotionDetails'
import {number_format } from '@/utils/index'

export default {
  name: 'PromotionAcceptance',
  components: {
    PromotionCommonList,
    ExpertInformation,
    PromoteCooperationContent,
    PromotionAmount,
    RecommendationReasons,
    UploadFile
  },
  mixins: [commonMixin],
  props: {
    parentComponentType: {
      type: String,
      default: 'drawer'
    }
  },
  data() {
    const { type } = this.$route.query
    return {
      acceptanceFormdata: {},
      rules: {
        media_person_comment: [{ required: true, message: '请输入媒介专员评价', trigger: ['change', 'blur'] }],
        read_count: [{ required: true, message: '请输入播放量/阅读量', trigger: ['change', 'blur'] }],
        comment_count: [{ required: true, message: '请输入评论', trigger: ['change', 'blur'] }],
        agree_count: [{ required: true, message: '请输入点赞', trigger: ['change', 'blur'] }],
        forward_count: [{ required: true, message: '请输入转发', trigger: ['change', 'blur'] }],
        after_see_search: [{ required: true, message: '请输入抖音看后搜', trigger: ['change', 'blur'] }],
        after_see_amount: [{ required: true, message: '请输入抖音看后搜成交金额', trigger: ['change', 'blur'] }],
        daihuo_add_amount: [{ required: true, message: '请输入带货金额', trigger: ['change', 'blur'] }],
        attach: [{ required: true, message: '请上传带货截图', trigger: ['change', 'blur'] }]
      },
      baseInfo: {},
      hearderInformationObj: {},
      flagType: +type,
      loading: false
    }
  },
  computed: {
    ...mapGetters(['userinfo']),
    // 是否是创建人
    isCreateUserId() {
      const { create_user_id } = this.acceptanceFormdata
      return this.userinfo.id === create_user_id
    },

    // 是否可编辑
    isCanEdit() {
      const { status } = this.acceptanceFormdata
      return (status === 0 || ([9].includes(status) && this.isCreateUserId)) && this.flagType !== 3// 1.新建（草稿）或者已驳回并且是创建本人）并且 非验收详情页面
    },

    // 是否编辑效果
    is_edit_effect() {
      const { is_edit_effect } = this.acceptanceFormdata
      return !true
    },

    // 是否一般验收
    isPromotionLaunch() {
      const { work_type } = this.acceptanceFormdata
      return [0, 1].includes(work_type)
    },

    // 是否展示总销售金额、红人总佣金、ROI
    isLiveLaunch() {
      const { work_type, doc_type } = this.acceptanceFormdata
      return [2].includes(work_type) && doc_type !== '2'
    },

    // 是否展示推广带货金额补录
    isShowDaihuoAmount() {
      const { has_link } = this.hearderInformationObj
      return [1, 3].includes(has_link) // 1.挂链形式为”软广橱窗”、”挂车”
    },

    // 挂链形式为团购
    hasLinkIsGroup() {
      const { has_link } = this.hearderInformationObj
      return has_link === 4
    },

    isShowHearderInfo() {
      return Object.keys(this.hearderInformationObj).length > 0
    },

    infoWidth() {
      return this.parentComponentType === 'drawer' ? '30%' : '40%'
    }
  },
  provide() {
    return {
      acceptancebaseInfo: () => this.baseInfo
    }
  },
  created() {
    this.getInfo()
    
  },
  /**
     * 该组件使用以下混入:
     *
     * 混入方法:
     * commonMixin:
     * - GetPageTurnList() 获取title数据
     * - fetchBaseInfo() 查询base数据源
     * - focusInputSelected() 选中input中的文字
     *
     * 请不要删除或覆盖这些方法和数据，它们是混入提供的核心功能。
     */
  methods: {
    number_format,

    async getInfo() {
      this.baseInfo = await this.fetchBaseInfo('celeb_promote_commission_status') || {} // 使用混入方法并处理返回结果

    },
    handleGetDetail(promotionData) {
      const { resultId, workId, resultType } = promotionData
      this.loading = true
      GetWorkResult({
        resultId, // 验收id
        workId, // 推广id
        resultType // 去验收传0，反向验收传2
      }).then(res => {
        const { res_status_code, res_content, res_message } = res.data
        if (res_status_code === '0') {
          res_content.daihuo_add_amount = res_content.daihuo_add_amount === null ? undefined : res_content.daihuo_add_amount
          this.$set(this, 'acceptanceFormdata', res_content)
          this.handleHearderInfo(res_content.work_id)
          this.isCanEdit && this.initCouponList() // 编辑时增加一行数据，可用来添加优惠券
        } else {
          this.$message.error(res_message)
        }
      })
    },

    async handleHearderInfo(workId) {
      const params = {
        module: 'celeb',
        docModel: 'CelebPromoteRecordModule',
        queryName: 'CelebPromoteRecordPageList',
        Query: {
          id: workId
        }
      }
      const res_content = await this.GetPageTurnList(params)
      this.$set(this, 'hearderInformationObj', res_content.data_list[0])
      this.$set(this.hearderInformationObj, 'isCanEdit', this.isCanEdit)
      this.$emit('successCb', this._data)
      const refList = ['launch_list', 'result_detail_list', 'launch_effect_list', 'coupon_list']
      this.$nextTick(() => {
        refList.forEach(ref => {
          this.$refs[ref] && this.$refs[ref].initFormData(this.acceptanceFormdata, this.hearderInformationObj)
        })
        this.loading = false
      })
    },

    changeFileList(attach) {
      this.$set(this.acceptanceFormdata, 'attach', attach)
    },

    initCouponList() {
      const { coupon_list = [] } = this.acceptanceFormdata
      coupon_list && coupon_list.push({ coupon_name: '' })
    },

    validateForm() {
      Promise.all([this.validateAcceptanceForm(), this.validateDetailList()]).then(() => {
        this.$emit('submitApply', this.acceptanceFormdata)
      })
    },

    // 校验验收表单
    validateAcceptanceForm() {
      return new Promise((resolve, reject) => {
        this.$refs.PromotionAcceptance.validate((valid) => {
          if (valid) {
            resolve()
          } else {
            reject(new Error('表单必填项校验不通过'))
            this.$message.warning('表单必填项校验不通过')
          }
        })
      })
    },

    // 校验明细列表
    validateDetailList() {
      return new Promise((resolve, reject) => {
        const { result_detail_list } = this.$refs
        result_detail_list.$refs.result_detail_list.validate((valid) => {
          if (valid) {
            resolve()
          } else {
            reject(new Error('表单必填项校验不通过'))
            this.$message.warning('表单必填项校验不通过')
          }
        })
      })
    }

  }
}
</script>

<style lang='scss' scoped>
/deep/.supplement{
   .el-form-item__label{
    float:left;
    margin-right: 20px;
  }
  .el-form-item--mini .el-form-item__content{
    margin-left: 80px;
  }
}

.kol_Accept_drawer{
  .kol-container{
    max-height: calc(100vh - 250px);
  }
} 
.kol_Accept_page{
  .kol-container{
    max-height: calc(100vh - 320px);
  }
} 
.kol-container{
  overflow-y: auto;
  padding-right: 3px;
}
.span_input {
  color: #000;
    background-color: #F5F7FA;
    line-height: 25px;
    padding: 0 15px;
    font-size: 12px;
    border-radius: 4px;
    border: 1px solid #dcdfe6;
}
</style>
