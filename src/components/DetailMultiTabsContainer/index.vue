<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-12-31 18:02:16
 * @LastEditors: yangtao yangtao@shjinjia.com.cn
 * @LastEditTime: 2024-04-09 16:21:10
-->
<template>
  <el-row class="mg_0_10">
    <el-col :span="isGrid?elcolSpan:24">
      <el-tabs v-if="isShowTabs" v-model="tabActiveName" class="zoomed-page">
        <el-tab-pane v-if="needShowTabName.includes('approveAndComment')" label="审批及评论" name="approveAndComment">
          <ApproveComment
            v-if="tabActiveName === 'approveAndComment'"
            :id="id"
            :modular_key="modular_key"
            :is-show-sp-btn="isShowSpBtn"
            :back-btn-disable="backBtnDisable"
            :is-approve-show-top-slot="isApproveShowTopSlot"
            :is-reject-show-top-slot="isRejectShowTopSlot"
            @spBtnOprFunc="spBtnOprFunc"
          />
        </el-tab-pane>
        <el-tab-pane v-if="!needShowTabName ||needShowTabName.length===0 || needShowTabName.includes('reviewProcess')" label="审核流程" name="reviewProcess">
          <!-- 此处由于目前后端审批流尚未统一业务状态 草稿有的是0 有的是00 这种情况 -->
          <StandardApproveTemplate
            v-if="tabActiveName === 'reviewProcess'"
            v-bind="$attrs"
            :id="id"
            :modular_key="modular_key"
            :is-get-jjflow-track="isGetJJflowTrack"
            :is-show-btn-continue-approve="isShowBtnContinueApprove"
            :parent-component-name="parentComponentName"
            :is-show-sp-btn="isShowSpBtn"
            :back-btn-disable="backBtnDisable"
            :is-approve-show-top-slot="isApproveShowTopSlot"
            :is-reject-show-top-slot="isRejectShowTopSlot"
            @nextApproval="nextApproval"
            @spBtnOprFunc="spBtnOprFunc"
          >
            <template v-if="$slots.approve_header_content" slot="approve_header_content">
              <slot name="approve_header_content"></slot>
            </template>
          </StandardApproveTemplate>
        </el-tab-pane>
        <el-tab-pane v-if="needShowTabName.includes('checkLog')" label="查阅日志" name="checkLog">
          <CheckLog
            v-if="tabActiveName==='checkLog'"
            :id="id"
            :doc-model="docModel"
          />
        </el-tab-pane>
        <el-tab-pane v-if="!needShowTabName ||needShowTabName.length===0 || needShowTabName.includes('operationLog')" label="操作日志" name="operationLog">
          <Log
            v-if="tabActiveName === 'operationLog'"
            v-bind="$attrs"
            :id="id"
            :is-custom="isCustom"
            :custom-data="logData"
            :in-dialog="false"
            :type="logType"
            :height="logHeight"
            :detail-type="logDetailType"
            :is-show-more="width>1200?false:true"
            title="操作记录"
          />
        </el-tab-pane>
        <slot name="tab_body"></slot>
      </el-tabs>
    </el-col>
  </el-row>
</template>

<script>
import StandardApproveTemplate from '@/components/StandardApproveTemplate'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import Log from '@/components/Log'
import ApproveComment from '@/components/ApproveComment'
import CheckLog from '@/components/CheckLog'
import { ReadLog } from '@/api/common'

export default {
  name: 'DetailMultiTabsContainer',
  components: {
    StandardApproveTemplate,
    ApproveBtnGroup,
    Log,
    ApproveComment,
    CheckLog
  },
  directives: {},
  props: {
    // 显示tab名
    needShowTabName: {
      type: Array,
      default: () => ['reviewProcess', 'operationLog']
    },
    // 是否显示该tabs
    isShowTabs: {
      type: Boolean,
      default: true
    },
    // 是否显示继续审核按钮
    isShowBtnContinueApprove: {
      type: Boolean,
      default: false
    },
    // 是否显示审批按钮
    isShowSpBtn: {
      type: Boolean,
      default: false
    },
    activeName: {
      type: String,
      default: 'approveAndComment'
    },
    // 是否栅格化
    isGrid: {
      type: Boolean,
      default: false
    },
    // 栅格化占据列数
    elcolSpan: {
      type: [String, Number],
      default: 6
    },
    // id
    id: {
      type: [String, Number],
      default: ''
    },
    // 父组件名称
    parentComponentName: {
      type: [String],
      default: ''
    },
    // 日志类型
    logType: {
      type: [String, Number],
      default: 6
    },
    // 日志明细列表类型
    logDetailType: {
      type: [String, Number],
      default: 6
    },
    isCustom: {
      type: Boolean,
      default: false
    },
    logHeight: {
      type: [String, Number],
      default: '70vh'
    },
    // 自定义日志 传递数据
    logData: {
      type: Object,
      default: () => {}
    },
    // 审批流模块化key
    modular_key: {
      type: [String, Number],
      default: ''
    },
    // 是否调用获取审批流程接口
    isGetJJflowTrack: {
      type: Boolean,
      default: true
    },
    // 同意是否显示顶部插槽
    isApproveShowTopSlot: {
      type: Boolean,
      default: false
    },
    // 驳回是否显示顶部插槽
    isRejectShowTopSlot: {
      type: Boolean,
      default: false
    },
    // 业务类型key
    docModel: {
      type: [String],
      default: ''
    },
    // 是否展示退回按钮
    backBtnDisable: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      tabActiveName: '',
      // curActiveName: this.activeName,
      width: window.innerWidth
    }
  },
  computed: {
    curActiveName: function(ctx) {
      const { activeName, needShowTabName } = ctx
      // 如果传入的需要展示的tab为空或者没有 证明展示全部 默认指向审批流
      if (!needShowTabName || needShowTabName.length === 0 || !needShowTabName[0]) {
        return activeName
      }
      return needShowTabName.includes(activeName) ? activeName : needShowTabName[0]
    }
  },
  watch: {
    curActiveName: {
      handler: function(newVal, oldVal) {
        if (newVal) {
          this.tabActiveName = newVal
        }
      },
      immediate: true,
      deep: true
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    window.addEventListener('resize', () => {
      this.width = window.innerWidth
    })
    this.getjjFlowReadLog()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.$on('refresh_flow_notice', (data) => {
      console.log('子组件接收到广播信息', data)
    })
  },
  destroyed() {},
  methods: {
    /**
     * @description: 审批回调事件
     * @param {*}
     * @return {*}
     */
    spBtnOprFunc(data) {
      const { type, spBtnFormData } = data
      this.$emit('spBtnOprFunc', data)
    },
    nextApproval(data) {
      this.$emit('nextApproval', data)
    },

    // 或签是否已读
    getjjFlowReadLog() {
      if (!this.modular_key) return false
      ReadLog({
        biz_order_id: this.id,
        modular_key: this.modular_key
      }).then(async(response) => {
        if (+response.data.res_status_code === 0) {
          console.log('已读', response.data.res_content)
        }
      })
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang="scss" scoped>
/deep/.el-tabs__item{
  padding: 0 10px;
}
.border-bottom-d7{
  border-bottom: 1px dashed #d7d7d7;
}
</style>
