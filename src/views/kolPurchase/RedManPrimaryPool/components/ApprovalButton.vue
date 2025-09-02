<template>
  <div class="flex_center_center flex_column wth250 fS12">
    <!-- 顶部文案显示 -->
    <!-- 选号阶段下拉框 -->
    <div v-if="isSelect && formData.status === 10" class="mgB15  pa t10">
      <el-select
        ref="inputRef"
        v-model="formData.belonging_stage"
        filterable
        placeholder="请选择"
        @change="changeHandle"
        @blur="delayedBlurHandle"
      >
        <el-option
          v-for="item in PickpoolBelongingStage"
          :key="item.value"
          :label="item.name"
          :value="item.value"
        />
      </el-select>
    </div>
    <div v-if="!isSelect && formData.status === 10" class="mouseHover mgB15 bluepre pa t10 " @dblclick="dblclickHandle">{{ formData.belonging_stage_name }}</div>
    <div :class="classCom" class="fS12 mgB5">
      {{ status_name }}
    </div>
    <!-- 菜单tg单号  work_nos-->
    <div v-for="(item,index) in workNosCom(formData.work_nos)" :key="index" class="back_url_color">
      {{ item }}
    </div>
    <!-- 按钮显示 -->
    <div :class="[formData.status === 10 ? 'list_style' : 'flex_center_center']">
      <el-button
        v-if="formData.status === 10 && checkPermissionByMetaCom('adopt')"
        type="primary"
        class="filter-item mgB10 mgR10 approvalButton approve primary-btn"
        size="mini"
        round
        @click="adoptHandle"
      >采纳</el-button
      >
      <el-button
        v-if="formData.status === 10&& checkPermissionByMetaCom('reject')"
        type="danger"
        class="filter-item mgB10 mgR10 approvalButton approve danger"
        size="mini"
        round
        @click="rejectHandle"
      >驳回</el-button
      >
      <el-button
        v-if="formData.status === 30 && checkPermissionByMetaCom('unsubmit')"
        :loading="unsubmitLoading"
        type="info_btn"
        class="filter-item mgB10 mgR10 approvalButton approve info_btn"
        size="mini"
        round
        @click="unsubmitHandle"
      >撤销</el-button
      >
      <el-button
        v-if="formData.status === 10 && formData.source_way === 10 && checkPermissionByMetaCom('delete')"
        type="info_btn"
        class="filter-item mgB10 mgR10 approvalButton approve info_btn"
        style="margin-left: 0;"
        size="mini"
        round
        @click="deleteHandle"
      >删除</el-button>
      <!-- 底部文案显示 -->
      <div v-if="formData.status === 30" class="colord9 fS12 pa b8">{{ formData.reject_reason }}</div>
      <!-- 弹框 -->
      <CloseModule ref="CloseModule" @submit="submitHandle" />
    </div>
</div></template>

<script>
import { Operate } from '@/api/kolPurchase/RedSelectionPool'
import CloseModule from '@/views/kolPurchase/components/CloseModule'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { getNameByValue } from '@/utils/index'

export default {
  name: 'ApprovalButton',
  components: { CloseModule },
  props: {
    // 行数据
    detailObj: {
      type: Object,
      default: () => {}
    },
    PickpoolBelongingStage: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      formData: {
        belonging_stage: null
      },
      isSelect: false,
      oldBelongingStage: '',
      unsubmitLoading: false
    }
  },
  computed: {
    // 审批文本显示颜色判断
    classCom() {
      const obj = {
        20: 'back_url_color',
        30: 'colord9',
        10: 'span_col'
      }
      return obj[this.formData.status]
    },

    workNosCom() {
      return function(val) {
        if (val) {
          return val.split(',')
        }
      }
    },

    // 判断按钮权限
    checkPermissionByMetaCom() {
      return function(val) {
        return checkPermissionByMeta(val, this.$route.meta.page_functions) === '9'
      }
    },

    // 返回字段内容不等于草稿的
    status_name() {
      return this.formData.status_name !== '已提交' ? this.formData.status_name : ''
    }
  },
  created() {
    this.$set(this, 'formData', { ...this.detailObj })
    this.getBelongingName()
  },
  methods: {
    checkPermissionByMeta,
    getNameByValue,

    dblclickHandle() {
      if (this.formData.status !== 10) {
        return false
      }
      this.oldBelongingStage = this.formData.belonging_stage
      this.isSelect = true
      this.$nextTick(() => {
        this.$refs.inputRef.focus() // 访问 input 并使其获得焦点
      })
    },

    // 对比阶段name
    getBelongingName() {
      if (this.PickpoolBelongingStage.length > 0 && this.formData.belonging_stage) {
        this.formData.belonging_stage_name = getNameByValue(this.PickpoolBelongingStage, this.formData.belonging_stage, 'value', 'name')
      }
    },

    // 延迟blur事件: 防止点击下拉框时触发blur事件，导致change事件无法触发
    delayedBlurHandle() {
      setTimeout(() => {
        // 比较是否有改变
        if (this.formData.belonging_stage === this.oldBelongingStage) {
          this.isSelect = false
        }
      }, 100) // 延迟100ms处理blur事件
    },

    // 选号阶段下拉框change事件
    changeHandle(newValue) {
      this.formData.belonging_stage = newValue
      this.operationHandle(50, this.formData.belonging_stage)
    },

    // 驳回
    rejectHandle() {
      this.$refs.CloseModule.openHandle('驳回')
    },

    // 撤销
    unsubmitHandle() {
      this.unsubmitLoading = true
      this.operationHandle(30)
    },

    // 采纳
    adoptHandle() {
      this.$emit('adopt', this.formData)
    },

    // 删除
    deleteHandle() {
      this.$confirm('确认删除吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            this.operationHandle(10, '', instance, done)
          } else {
            done()
          }
        }
      })
    },

    // 驳回弹框确认
    submitHandle(data) {
      this.operationHandle(20, data)
    },

    // 操作公用方法
    operationHandle(operationType, operationRemark, instance, done) {
      const params = {
        id: this.formData.id,
        operationRemark,
        operationType
      }
      Operate(params).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '操作成功'
          })
          if (operationType === 50) {
            this.getBelongingName()
            this.isSelect = false
          } else {
            this.$emit('ok')
          }
          return true
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
          if (operationType === 50) {
            this.formData.belonging_stage = this.oldBelongingStage
          }
        }
      }).finally(() => {
        this.$refs.CloseModule && this.$refs.CloseModule.closeHandle()
        if (instance) {
          instance.confirmButtonLoading = false
          done()
        }
        if (this.unsubmitLoading) {
          this.unsubmitLoading = false
        }
      })
    }
  }
}
</script>
<style lang='scss' scoped>
.list_style {
  display: flex;
  flex-wrap: wrap;
  width: 200px;
}
// 鼠标悬浮，出现边框，提示用户该处可以编辑，延时500ms
.mouseHover{
  &:hover{
    border: 1px solid #4D939F;
    padding: 2px 20px;
    border-radius: 4px;
  }
}
.approval-container{
  .approvalButton{
    min-width: 80px;
  }
}
</style>
