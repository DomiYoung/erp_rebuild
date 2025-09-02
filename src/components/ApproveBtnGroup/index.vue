<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-12-31 13:55:32
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2024-05-24 18:22:23
-->
<template>
  <div class="approve_content zoomed-page">
    <div v-if="isShowBtn" :class="[backBtnDisable&&nodeList.length>0?'flex_between_center':'']">
      <el-button
        v-waves
        v-if="backBtnDisable&&nodeList.length>0"
        round
        class="filter-item color333 mr_20"
        @click="sendDataToParent('100')">退回</el-button>
      <el-button-group >
        <el-button
          v-waves
          :disabled="approveBtnDisable"
          round
          class="filter-item approve"
          type="success"
          icon="el-icon-success"
          @click="sendDataToParent('99')">同意</el-button>
        <el-button v-waves :disabled="rejectBtnDisable" round class="filter-item approve" type="danger" icon="el-icon-error" @click="sendDataToParent('10')">驳回</el-button>
      </el-button-group>
    </div>
    <el-dialog v-if="dialogAuditVisible" :title="titleName" :visible.sync="dialogAuditVisible" :close-on-click-modal="false" :append-to-body="true" :width="isMobile?'360px':'400px'" custom-class="container" @close="closeModal">
      <slot v-if="isShowTopSlot" name="approve_header_content" ></slot>
      <el-form ref="auditForm" :model="formData" :rules="rules" label-position="right" >
        <el-form-item v-if="status==='100'" label="退回节点" prop="node_id">
          <el-select v-trim v-model="formData.node_id" placeholder="请选择" style="width: 75%">
            <el-option v-for="item in nodeList" :key="item.node_id" :label="item.node_name+ '（'+item.user_name+'）'" :value="item.node_id"/>
          </el-select>
        </el-form-item>
        <el-form-item prop="reason">
          <el-input v-trim :rows="4" :placeholder="status !== '99'?'请输入(必填)':'请输入'" v-model="formData.reason" type="textarea"/>
        </el-form-item>
      </el-form>
      <el-row class="dialog-footer" type="flex" justify="end" align="middle">
        <el-col v-if="isShowBtnContinueApprove" :span="14" class="text-left">
          <el-checkbox v-model="continueChecked">审核后自动进入下一条</el-checkbox>
        </el-col>
        <el-col :span="10" class="text-right">
          <el-button @click="closeModal()">取消</el-button>
          <el-button :loading="submitLoading" type="primary" @click="submitAudit( status )">确认</el-button>
        </el-col>
      </el-row>
    </el-dialog>
  </div>
</template>

<script>
import { mapMutations } from 'vuex'
import waves from '@/directive/waves' // Waves directive
import { GetCompletedNodeList } from '@/api/common'
import { debounce, isMobilePlatform } from '@/utils/index'
import {
  emit_dispatch
} from '@/utils/index'

export default {
  name: 'ApproveBtnGroup',
  components: {
  },
  directives: {
    waves
  },
  inject: {
    // 是否打开驳回 同意弹框
    returnIsShowSpModal: {
      default: () => () => false
    },
    // 提交是否二次确认
    returnIsSubmitAgainConfirm: {
      default: () => () => false
    },
    // 是否关闭提交按钮loading
    returnIsCloseSubmitLoading: {
      default: () => () => false
    },
	 // 是否刷新退回列表
    returnIsRefreshBackNode: {
      default: () => () => false
    }
  },
  props: {
    // todo 是否区分审核按钮保留 是否操作继续下一条状态
    // tips 目前为内部保留属性 有需要请及时修改
    // 驳回由于需要审核人确认驳回原因 所以目前默认值定位为区分
    // 如果区分 同意和驳回的操作 继续操作下一条状态互相不影响
    // 如果不区分 同意驳回操作 继续操作下一条状态统一
    isDistinguishStatus: {
      type: Boolean,
      default: true
    },
    // 是否显示继续审核按钮
    isShowBtnContinueApprove: {
      type: Boolean,
      default: false
    },
    // 是否显示按钮
    isShowBtn: {
      type: Boolean,
      default: false
    },
    // 退回是否展示
    backBtnDisable: {
      type: Boolean,
      default: false
    },
    // 是否刷新审批流节点列表
    isRefreshCompletedNode: {
      type: Boolean,
      default: false
    },
    // 同意是否禁用
    approveBtnDisable: {
      type: Boolean,
      default: false
    },
    // 驳回是否禁用
    rejectBtnDisable: {
      type: Boolean,
      default: false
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
    // 退回是否显示顶部插槽
    isBackShowTopSlot: {
      type: Boolean,
      default: false
    },
    // 父组件名称
    parentComponentName: {
      type: [String],
      default: ''
    },
    // 审批流模块化key
    modular_key: {
      type: [String, Number],
      default: ''
    },
    // id
    id: {
      type: [String, Number],
      default: ''
    }
  },
  data() {
    return {
      formData: {}, // 返回数据 备注
      dialogAuditVisible: false, // 弹框显示
      status: '', // 按钮状态
      submitLoading: false, //
      rules: {

      },
      continueChecked: false, // 默认不勾选
      nodeList: [], // 审批流节点列表
      idToString: '',
      isMobile: false
    }
  },
  computed: {
    isShowSpModal() {
      return this.returnIsShowSpModal()
    },
    isSubmitAgainConfirm() {
      return this.returnIsSubmitAgainConfirm()
    },
    isRefreshBackNode() {
      return this.returnIsRefreshBackNode()
    },
    // 是否显示顶部插槽
    isShowTopSlot(data) {
      const { isApproveShowTopSlot, isRejectShowTopSlot, isBackShowTopSlot, status } = data
      const isApprove = status === '99'
      return (isApproveShowTopSlot && isApprove) || (isRejectShowTopSlot && !isApprove) || (isBackShowTopSlot && !isApprove)
    },
    isCloseSubmitLoading() {
      return this.returnIsCloseSubmitLoading()
    }
  },
  watch: {
    // 是否继续审批
    // continueChecked: {
    //   handler: function(newVal, oldVal) {
    //     const pathKey = this.$route && this.$route.path || ''
    //     const status = this.status
    //     sessionStorage.setItem(pathKey + status, newVal)
    //   },
    //   deep: true,
    //   immediate: true
    // },
    // 是否显示审批弹框
    isShowSpModal: {
      handler: function(newVal, oldVal) {
        if (newVal) {
          this.closeModal()
        }
      },
      deep: true,
      immediate: true
    },
    isCloseSubmitLoading: {
      handler: function(newVal, oldVal) {
        if (newVal) {
          this.closeSubmitLoading()
        }
      },
      deep: true,
      immediate: true
    },
    id: {
      handler: function(newVal, oldVal) {
        if (newVal && +newVal !== +oldVal) {
          this.idToString = newVal.toString()
          this.backBtnDisable && this.getCompletedNodeList()
        }
      },
      deep: true,
      immediate: true
    },
    isRefreshBackNode: {
      handler: function(newVal, oldVal) {
        if (newVal) {
          this.backBtnDisable && this.getCompletedNodeList()
        }
      },
      deep: true,
      immediate: true
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    // 判断浏览器
    this.isMobile = isMobilePlatform()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  destroyed() {
  }, // 生命周期 - 销毁完成
  methods: {
    emit_dispatch,
    debounce,
    ...mapMutations({
      setJJflowModalShow: 'SET_JJFLOW_MODAL_SHOW'
    }),
    /**
     * @description: 传递给父组件
     * @param {type} 10 驳回 99 同意
     * @return {*}
     */
    sendDataToParent(type) {
      const reasonArr = [
        { required: type !== '99', message: '请输入', trigger: 'blur' },
        { required: type !== '99', message: '请输入', trigger: 'change' }
      ]
      const node_id = [
        { required: true, message: '请选择退回节点', trigger: 'change' }
      ]
      this.status = type
      this.titleName = type > 99 ? '退回' : (type === '99' ? '同意' : '驳回')
      this.dialogAuditVisible = true
      this.setJJflowModalShow(true) // 当前审批备注弹框显示在视图中
      this.$set(this.formData, 'reason', '') // 点击前清空
      this.$set(this.formData, 'node_id', '') // 点击前清空
      this.rules = {}
      this.rules['node_id'] = node_id
      this.rules['reason'] = reasonArr // 插入新的规则
      const pathKey = (this.$route && this.$route.path) || ''
      // 点击确定之后 根据当前状态 保存当前状态下之后是否继续
      const statusChecked = sessionStorage.getItem(pathKey + type) === 'true'
      this.continueChecked = statusChecked
      this.$nextTick(() => {
        this.resetForm() // 重置表单
      })
    },
    /**
     *
     * @description: 确定事件
     * @param {*} status
     * @return {*}
     */
    submitAudit(status) {
      const tempObj = {
        spType: status,
        spBtnFormData: this.formData
      }
      this.$refs['auditForm'].validate((valid) => {
        if (valid) {
          if (!this.isSubmitAgainConfirm) {
            this.submitLoading = true
          }
          const pathKey = this.$route && this.$route.path || ''
          // 点击确定之后 根据当前状态 保存当前状态下之后是否继续
          const statusChecked = sessionStorage.getItem(pathKey + status) === 'true'
          if (statusChecked !== this.continueChecked) {
            // 可清除在 关闭标签页时正则匹配 99 10 当前未处理
            // 如需这么处理 需要将路由加下划线加状态 否则 99 10 还有前字母匹配规则 容易有误探
            sessionStorage.setItem(pathKey + status, this.continueChecked)
          }
          this.$emit('spBtnOprFunc', tempObj)
        } else {
          return false
        }
      })
    },
    /**
     * @description: 关闭弹窗
     * @param {*}
     * @return {*}
     */
    closeModal() {
      this.submitLoading = false
      this.dialogAuditVisible = false
      this.continueChecked = false
      this.setJJflowModalShow(false) // 当前审批备注弹框隐藏在视图中
    },
    /**
     * @description: 关闭确定按钮loading
     * @param {*}
     * @return {*}
     */
    closeSubmitLoading() {
      this.submitLoading = false
    },
    /**
     * @description: 重置表单
     * @param {*} formName
     * @return {*}
     */
    resetForm() {
      this.$refs['auditForm'].clearValidate() // 清除验证
      this.$refs['auditForm'].resetFields() // 重置表单
    },
    // 获取审批流节点列表
    getCompletedNodeList() {
      this.$set(this, 'nodeList', [])
      GetCompletedNodeList({
        biz_order_id: this.idToString,
        modular_key: this.modular_key
      }).then(async(response) => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.nodeList = response.data.res_content || []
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
<style lang='scss' scoped>
@media (max-width: 980px) {
  .zoomed-page {
    .el-button-group > .el-button{
      font-size: 18px;
      margin-bottom: -1px;
    }
  }
  .container{
    .el-input--mini {
      font-size: 15px;
    }
  }
}
</style>
