<!-- 审批按钮 -->
<template>
  <div class="approval-container">
    <div class="col">
      <div :class="[classCom,'fS12','mgB5','text-center','mgR15']">
        <!-- 是已取消：轻提示取消原因cancel_remark -->
        <el-tooltip effect="dark" :content="`取消原因：${formData.cancel_remark }`" :disabled="tooltipCom" placement="top">
          <span :class="{'pointer' :[67,70].includes(formData.status) }">{{ current_approver_str }}</span>
        </el-tooltip>
      </div>
      <div v-if="filteredList && filteredList.length" class="flex_between_center" :style="{width: $route.name === 'promotionDetailsList' ? '250px' : '200px'}">
        <div :class="['list_style',isNeedCenter]">
          <!-- 修改循环逻辑，只渲染显示的按钮 -->
          <template v-for="item in filteredList">
            <!-- 存在下拉选项操作。比如同意，驳回 -->
            <template v-if="['reject','agree'].includes(item.fnName)">
              <el-dropdown v-if="item.isShow" :key="item.fnName" trigger="click">
                <el-button
                  :loading="item.loading"
                  :class="item.className"
                  :type="typeCom(item.className)"
                  size="mini"
                  round
                  class="filter-item mgB10 mgR10 approvalButton approve"
                  @click="() => handleButtonClick(item.fnName)"
                >{{ item.name }}</el-button>
                <el-dropdown-menu slot="dropdown">
                  <el-dropdown-item
                    v-for="t in rejectAndAgree[item.fnName]"
                    :key="t.vlaue"
                    @click.native="handleBatchAudit(t.name,item.fnName)"
                  >{{ t.name }}</el-dropdown-item>
                  <el-dropdown-item @click.native="handleBatchOtherAudit(item.fnName)">其他备注</el-dropdown-item>
                </el-dropdown-menu>
              </el-dropdown>
            </template>

            <!-- 正常展示的按钮列表 -->
            <template v-else-if="!item.isDropdownMenu">
              <el-button
                v-if="item.isShow"
                :key="item.fnName"
                :loading="item.loading"
                :class="item.className"
                :type="typeCom(item.className)"
                size="mini"
                round
                class="filter-item hasIcon-btn mgB10 mgR10 approvalButton"
                @click="() => handleButtonClick(item.fnName)"
              >{{ item.name }}</el-button>
            </template>
          </template>
        </div>
        <!-- 存在下拉选项操作。比如取消发布、补充发布、反向验收 -->
        <div v-if="isShowMore">
          <el-dropdown trigger="click">
            <el-button class="info_btn rotate" icon="el-icon-more" round />
            <el-dropdown-menu slot="dropdown">
              <div v-for="item in dropdownMenuList" :key="item.fnName">
                <el-dropdown-item v-if="item.isShow && item.isDropdownMenu" @click.native="() => handleButtonClick(item.fnName)">{{ item.name }}</el-dropdown-item>
              </div>
            </el-dropdown-menu>
          </el-dropdown>
        </div>

      </div>
    </div>
    <!-- 变更详情图标 -->
    <div v-if="formData.is_change_detail_btn" class="changeDetails" @click="changeRecord">
      <div class="content">变更详情</div>
    </div>

    <!-- 弹框 -->
    <CloseModule ref="CloseModule" @submit="submitHandle" />
  </div>

</template>

<script>
import { processingButton } from '@/utils/kolModular/button'
import FormApis from '@/api/commonPage/commonForm.js'
import CloseModule from '@/views/kolPurchase/components/CloseModule'
export default {
  name: 'ApprovalButton',
  components: { CloseModule },
  props: {
    // 行数据
    detailObj: {
      type: Object,
      default: () => {}
    },
    docModel: {
      type: String,
      default: ''
    },
    module: {
      type: String,
      default: ''
    },
    // 同意驳回下拉选项
    rejectAndAgree: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      checkLoading: false,
      formData: {},
      list: [],
      btnListObj: {
        reject: [],
        agree: []
      },
      type: '',
      dropdownMenuList: []
    }
  },
  computed: {
    // 按钮类型判断
    typeCom() {
      return function(val) {
        let type = ''
        if (val === 'primary-btn') {
          type = 'primary'
        } else if (val === 'info_btn') {
          type = 'default'
        } else {
          type = val
        }
        return type
      }
    },

    // 审批文本显示颜色判断
    classCom() {
      const { name } = this.$route
      const { status } = this.formData
      // 20: 已驳回 10: 待审批
      const obj = {
        20: 'colord9',
        10: 'orangeColor',
        2: 'orangeColor'
      }
      // PromotionDetailsApproval：明细审批 PromotionPlanApplicantDetails：推广方案详情
      const nameArr = ['PromotionDetailsApproval', 'PromotionPlanApplicantDetails']
      return (nameArr.includes(name) && status === 31) ? 'back_url_color' : obj[this.formData.status]
    },

    // 是否展示三个点下拉菜单
    isShowMore() {
      return this.dropdownMenuList && this.dropdownMenuList.length > 0 && this.$route.name === 'promotionDetailsList'
    },

    // 是否需要居中
    isNeedCenter() {
      const showBtnlist = this.list.filter(el => el.isShow && !el.isDropdownMenu) || []
      if (showBtnlist.length === 1) {
        return 'flex_center_center'
      }
      return showBtnlist.length % 2 === 0 ? 'flex_center_center' : 'mgL20'
    },

    // 返回字段内容不等于草稿的
    current_approver_str() {
      const { userinfo } = this.$store.getters
      const { current_approver_str, exec_user_id } = this.formData

      if (userinfo) {
        const isDraft = current_approver_str === '草稿'
        const isExecUser = exec_user_id === userinfo.user_id

        if (isDraft) {
          return isExecUser ? '' : '草稿'
        }
      }

      return current_approver_str !== '草稿' ? current_approver_str : ''
    },

    // 取消中:status!=70,67  && cancel_remark存在
    tooltipCom() {
      const { status, cancel_remark } = this.formData
      return ![67, 70].includes(status) || !cancel_remark
    },

    // 添加一个计算属性，过滤出需要显示的按钮
    filteredList() {
      return this.list.filter(item => item.isShow)
    }
  },
  created() {
    this.$set(this, 'formData', this.detailObj)
    // 按钮列表
    this.list = processingButton(this.formData)
    // 下拉菜单列表
    this.dropdownMenuList = this.list.filter(el => el.isDropdownMenu)
  },

  methods: {
    processingButton,
    // 中介转换方法
    handleButtonClick(fnName) {
      this.$emit(fnName)
      typeof this[fnName] === 'function' && this[fnName]()
    },

    // 处理loading---暂未完成
    loadingFn(fnName, loading) {
      this.list.forEach((v) => {
        if (v.fnName === fnName) {
          this.$set(v, 'loading', loading)
        }
      })
    },

    // 提交审批
    submit() {
      this.loadingFn('submit', true)
      const params = {
        module: this.module,
        params: {
          docModel: this.docModel,
          id: this.formData.package_id
        }
      }
      FormApis.CreateJJFlow({
        ...params
      }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '提交审批成功！'
          })
          this.$emit('ok')
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            customClass: 'custom-message'
          })
        }
      }).finally(() => {
        this.loadingFn('submit', false)
      })
    },

    // 撤销审批
    unsubmit() {
      this.$confirm('确认撤销审批?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            this.flowOperationData = {}
            instance.confirmButtonLoading = true
            const params = {
              module: this.module,
              params: {
                docModel: this.docModel,
                id: this.formData.package_id
              }
            }
            FormApis.commonReCall({
              ...params
            }).then((res) => {
              if (res.data.res_status_code === '0') {
                this.$message({
                  type: 'success',
                  message: '撤回成功！'
                })
                this.$emit('ok')
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              done()
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      })
        .then(() => {})
        .catch(() => {})
    },

    // 同意/驳回
    handleBatchAudit(remark, type) {
      this.flowOperationData = { remark, docModel: this.docModel, id: this.formData.package_id }
      type === 'agree' ? this.successCheck() : this.rejectCheck()
    },

    /**
     * @description: 审核通过
     * @param {*}
     * @return {*}
     */
    successCheck() {
      this.loadingFn('agree', true)
      const params = {
        module: this.module,
        params: { ...this.flowOperationData }
      }
      FormApis.commonApprove({
        ...params
      }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '审核成功！'
          })
          this.$emit('ok')
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).finally(() => {
        this.loadingFn('agree', false)
      })
    },

    /**
     * @description: 审核驳回
     * @param {*}
     * @return {*}
     */
    rejectCheck() {
      this.loadingFn('reject', true)
      const params = {
        module: this.module,
        params: { ...this.flowOperationData }
      }
      FormApis.commonReject({ ...params }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '驳回成功！'
          })
          this.$emit('ok')
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).finally(() => {
        this.loadingFn('reject', false)
      })
    },

    // 记录变更
    changeRecord() {
      this.$emit('change')
    },

    // 同意
    handleBatchOtherAudit(type) {
      this.type = type
      const name = type === 'reject' ? '驳回' : '通过'
      this.$refs.CloseModule.openHandle(name)
    },

    // 提交同意驳回的其他备注
    submitHandle(data) {
      const remark = data
      this.flowOperationData = { remark, docModel: this.docModel, id: this.formData.package_id }
      this.type === 'agree' ? this.successCheck() : this.rejectCheck()
    }
  }
}
</script>
<style lang='scss' scoped>
.changeDetails {
  width: 60px;
  height: 60px;
  position: absolute;
  top: 0;
  right: 0;
  background-color: #FFA500;
  clip-path: polygon(0 0, 100% 100%, 100% 0);
  .content{
    width: 70px;
    font-size: 10px;
    transform: rotate(48deg);
    color: #fff;
    padding: 12px;
  }
}

.list_style {
  display: flex;
  flex-wrap: wrap;
  width: 200px;
  gap: 8px;
  align-items: center;

  .el-button {
    margin: 0;
  }
}

.approval-container {
  .approvalButton {
    min-width: 80px;
  }
}

.flex_between_center {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 0;
}

.flex_center_center {
  justify-content: center !important;
}

.mgL20 {
  margin-left: 20px;
}

.rotate {
  transform: rotate(90deg);
  padding: 2px 5px;
  font-size: 16px;
  margin-left: auto;
}

/deep/.el-dropdown [disabled] {
  color: #fff;
}

.mgB5 {
  margin-bottom: 5px;
}

.text-center {
  text-align: center;
}

.mgR15 {
  margin-right: 15px;
}
</style>
<style lang="scss">
.custom-message
  {.el-message__content {
    max-width: 500px;
    overflow: hidden;
    word-break: break-word;
    white-space: normal;
  }}
</style>
