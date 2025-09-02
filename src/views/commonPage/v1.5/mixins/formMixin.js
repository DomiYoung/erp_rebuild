/**
 * CommonForm 通用混入
 * 提供表单页面的通用功能和数据
 */

import { slotHelpers, eventHelpers } from '../utils/formHelpers'

export default {
  data() {
    return {
      // 加载状态
      detailLoading: false,
      submitLoading: false,
      checkLoading: false,
      submitAndSaveLoading: false,
      revokeLoading: false,

      // 分页按钮状态
      btnNext: false,
      btnPrev: false,

      // 错误处理
      errorInfo: null,

      // 表单验证状态
      isValidating: false,
      validationErrors: []
    }
  },

  computed: {
    // 是否为移动端
    isMobile() {
      return window.innerWidth < 768
    },

    // 是否显示加载状态
    isLoading() {
      return this.detailLoading || this.submitLoading || this.checkLoading ||
             this.submitAndSaveLoading || this.revokeLoading
    },

    // 是否可以编辑
    canEdit() {
      if (!this.formValue || !this.commonModelData) return false
      const statusCode = this.formValue[this.commonModelData['orderStatusCode']]
      return statusCode === 0 || statusCode === '0'
    },

    // 是否显示提交审核按钮
    showSubmitCheckBtn() {
      return this.canEdit &&
             this.checkPermissionByMeta('submitReviePower', this.$route.meta.page_functions) === '9'
    },

    // 是否显示保存按钮
    showSaveBtn() {
      return ![3, 5].includes(this.flagType) && this.canEdit
    }
  },

  methods: {
    // 插槽相关方法
    hasSlot(slotName) {
      return slotHelpers.hasSlot(this, slotName)
    },

    hasJsonSlot(slotName) {
      return slotHelpers.hasJsonSlot(this.configData, slotName)
    },

    getJsonSlotConfig(slotName) {
      return slotHelpers.getJsonSlotConfig(this.configData, slotName)
    },

    shouldRenderSlot(slotName) {
      return slotHelpers.shouldRenderSlot(this, this.configData, slotName)
    },

    handleSlotEvent(eventData) {
      eventHelpers.handleSlotEvent(this, eventData)
    },

    // 通用的错误处理
    handleError(error, defaultMessage = '操作失败') {
      console.error('Form Error:', error)
      this.errorInfo = error
      const message = (error.response && error.response.data && error.response.data.res_message) || error.message || defaultMessage
      this.$message.error(message)
    },

    // 通用的成功提示
    showSuccess(message = '操作成功') {
      this.$message.success(message)
    },

    // 重置加载状态
    resetLoadingStates() {
      this.detailLoading = false
      this.submitLoading = false
      this.checkLoading = false
      this.submitAndSaveLoading = false
      this.revokeLoading = false
    },

    // 关闭当前页面
    closeCurrentPage() {
      if (window.history.length > 1) {
        this.$router.go(-1)
      } else {
        this.$router.push('/')
      }
    },

    // 权限检查
    checkPermissionByMeta(permission, permissions) {
      if (!permissions || !permission) return '0'
      return permissions[permission] || '0'
    },

    // 表单验证前的准备
    beforeValidate() {
      this.isValidating = true
      this.validationErrors = []
    },

    // 表单验证后的处理
    afterValidate(isValid) {
      this.isValidating = false
      if (!isValid) {
        this.$message.error('请检查表单填写是否完整')
      }
      return isValid
    },

    // 防止重复提交的包装函数
    wrapWithLoading(loadingKey, asyncFn) {
      return async(...args) => {
        if (this[loadingKey]) return

        this[loadingKey] = true
        try {
          const result = await asyncFn.apply(this, args)
          return result
        } catch (error) {
          this.handleError(error)
          throw error
        } finally {
          this[loadingKey] = false
        }
      }
    },

    // 确认对话框
    async confirmAction(message, title = '提示', options = {}) {
      try {
        await this.$confirm(message, title, {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
          ...options
        })
        return true
      } catch (e) {
        return false
      }
    },

    // 获取路由参数
    getRouteParams() {
      const { id, flagType, type, ...otherParams } = this.$route.query
      return {
        detailId: id || this.detailId,
        flagType: parseInt(flagType) || this.flagType || 1,
        pageType: type || this.pageType,
        ...otherParams
      }
    },

    // 更新路由
    updateRoute(params) {
      const currentParams = this.$route.query
      const newParams = { ...currentParams, ...params }

      // 只有参数真正改变时才更新路由
      const hasChanged = Object.keys(newParams).some(key =>
        String(newParams[key]) !== String(currentParams[key])
      )

      if (hasChanged) {
        this.$router.replace({
          query: newParams
        }).catch(() => {
          // 忽略导航重复错误
        })
      }
    }
  }
}
