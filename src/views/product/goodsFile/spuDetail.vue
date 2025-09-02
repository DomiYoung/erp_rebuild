<template>
  <!-- =产品系列详情 -->
  <div
    v-loading="detailLoading"
    class="padding-10-container app-container hlDetail-card-class common-detail"
  >
    <sticky
      :sticky-top="104"
      :z-index="10"
      :position="'fixed'"
      style="height: 36px; width: 100%"
    >
      <el-row :gutter="30" class="headInfo-container">
        <div class="w1440 opr-header-container">
          <el-col :span="16">
            <el-row type="flex" align="middle">
              <el-col :span="14">
                <tag
                  v-if="operation_type === 'view' && type === '2'"
                  :scene="changeType()[1]"
                >{{ changeType()[0] }}</tag
                >
                <span
                  v-if="operation_type != 'view' || type !== '2'"
                  class="statusColor"
                >编辑中</span
                >
                <el-button
                  v-if="
                    type === '2' &&
                      operation_type === 'view' &&
                      (+spuFormData.status === 20 || +spuFormData.status === 40)
                  "
                  class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                  type="primary"
                  @click="editForm"
                >编辑</el-button
                >
                <el-button
                  v-if="
                    type === '2' &&
                      operation_type === 'view' &&
                      +spuFormData.status === 20
                  "
                  :loading="checkLoading"
                  class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                  type="primary"
                  @click="submitForm(2)"
                >提交审批</el-button
                >
                <el-button
                  v-if="operation_type != 'view' || type !== '2'"
                  :loading="submitLoading"
                  size="mini"
                  type="primary"
                  class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                  @click="submitForm()"
                >保存</el-button
                >
                <el-button
                  v-if="operation_type != 'view' || type !== '2'"
                  :loading="submitReviewLoading"
                  class="filter-item saveBtn hasIcon-btn primary-btn"
                  type="primary"
                  size="mini"
                  @click="submitForm(1)"
                >保存并提交审批</el-button
                >
                <el-button
                  class="filter-item ml_10 hasIcon-btn color333"
                  size="mini"
                  type="default"
                  @click="returnPage"
                >返回</el-button
                >
              </el-col>
              <el-col
                v-if="
                  operation_type === 'view' &&
                    type === '2' &&
                    +spuFormData.status !== 30
                "
                :span="10"
                class="el-dropdown-container"
              >
                <el-dropdown trigger="click" style="" placement="bottom-start">
                  <span class="el-dropdown-link">
                    操作
                    <i class="el-icon-arrow-down el-icon--right"></i>
                  </span>
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item
                      v-if="
                        operation_type === 'view' &&
                          type === '2' &&
                          +spuFormData.status === 20
                      "
                      @click.native="openCnDialog('cancel')"
                    >
                      <span>删除</span>
                    </el-dropdown-item>
                    <el-dropdown-item
                      v-if="+spuFormData.status === 40"
                      @click.native="openCnDialog('disable')"
                    >
                      <span>禁用</span>
                    </el-dropdown-item>
                    <el-dropdown-item
                      v-if="+spuFormData.status === 10"
                      @click.native="openCnDialog('recovery')"
                    >
                      <span>恢复</span>
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </el-dropdown>
              </el-col>
            </el-row>
          </el-col>
        </div>
      </el-row>
    </sticky>
    <el-card
      v-if="
        spuFormData.status &&
          (String(spuFormData.status) === '40' ||
          String(spuFormData.status) === '10') &&
          operation_type === 'view'
      "
      class="btn-card"
    >
      <el-button-group>
        <el-button
          :class="activeName === 'detail' ? 'grey' : ''"
          class="coloraaa special-button"
          @click="activeName = 'detail'"
        >
          详情
        </el-button>
        <el-button
          :class="activeName === 'content' ? 'grey' : ''"
          class=" coloraaa special-button"
          @click="activeName = 'changeContent'"
        >
          变更记录
        </el-button>
      </el-button-group>
    </el-card>
    <el-card>
      <el-row class="flex_between_stretch fw">
        <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
          <CmtChangeLog
            v-show="activeName === 'changeContent'"
            :id="spuFormData.id"
            business_type_text="SPU"
            business_type="1"
          />
          <div v-show="activeName === 'detail'" class="detail-area">
            <CmtSpuDetail
              v-show="activeName === 'detail'"
              ref="CmtSpuDetail"
              :operation_type="operation_type"
              :type="type"
              :total="total"
              @saveCmtSpu="isSaveAndapproval"
            />
            <el-tabs v-if="+spuFormData.status===40&&detailsList.length>0" v-model="activeTabName" >
              <el-tab-pane label="sku" name="sku">
                <CommonTable
                  ref="commonTable"
                  :list="detailsList"
                  :total="total"
                  :table-key="2"
                  :field-conf="detailsFieldConf"
                  :list-loading="detailsListLoading"
                  :selection="false"
                >
                  <!-- sku编号 -->
                  <template slot="goods_no" slot-scope="scope">
                    <div class="flex_between_center">
                      <span>{{ scope.row.goods_no }}</span>
                      <i v-if="scope.row.approval_result==1" class="el-icon-success minuscolor" title="已审核并推送nc"></i>
                    </div>
                  </template>

                </CommonTable>
              </el-tab-pane>
            </el-tabs>
          </div>
        </el-col>
        <el-col
          v-if="operation_type === 'view'"
          :xs="24"
          :sm="24"
          :md="24"
          :lg="5"
          :xl="5"
          class="border-left"
        >
          <DetailMultiTabsContainer
            v-if="id"
            :id="id"
            :log-detail-type="'bcst_yearly_draft_plan_detail_tbl'"
            :is-low-code-type="true"
            :is-custom="true"
            :log-data="logData"
            :is-show-sp-btn="false"
            :need-show-tab-name="needShowTabName"
            parent-component-name="ViewFreightApproval"
          >
            <template slot="tab_body"></template>
          </DetailMultiTabsContainer>
      </el-col> </el-row
    ></el-card>
    <el-dialog
      :visible.sync="cnDialogVisible"
      title="提示"
      width="30%"
      append-to-body
    >
      <span>
        <i class="el-icon-warning  warn-icon"></i>
        <span
          v-if="btnOperationType === 'cancel'"
        >确定是否删除此SPU！作废后将不再显示此草稿！</span
        >
        <span
          v-if="btnOperationType === 'disable'"
        >确定是否禁用此系列！确定后将发起审批</span
        >
        <span v-if="btnOperationType === 'recovery'">确定恢复此SPU？</span>
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="cnDialogVisible = false">取 消</el-button>
        <el-button
          :loading="btnLoading"
          type="primary"
          @click="delDoc"
        >确 定</el-button
        >
      </span>
    </el-dialog>
    <ChooseOrderDialog ref="chooseOrderDialog" :id="id" :type="1" :status="spuFormData.status"/>
    <TopActionDialog ref="topActionDialog" @getDepartmentList="getDepartmentList" @returnPage="returnPage" />
    <!-- 提交审批选择部门 -->
    <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc" />
  </div>
</template>
<script>
import Sticky from '@/components/Sticky'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import { DelProductSPU, GetCurrentUserDraftChangeApplyCount, IsExistNotFinalDisableChangeApply } from '@/api/product'
import FormApis from '@/api/commonPage/commonForm.js'
import commonApi from '@/api/commonPage/commonList'
import { Enable, Disable } from '@/api/goodsFile/detail.js'
import CmtSpuDetail from './components/CmtSpuDetail'
import CmtChangeLog from './components/CmtChangeLog'
import CommonTable from '@/components/CommonTable'
import ChooseOrderDialog from './components/chooseOrderDialog'
import TopActionDialog from './components/TopActionDialog'
import Approvedepartment from '@/components/Approvedepartment'
export default {
  name: 'SpuDetail',
  components: {
    Sticky,
    CmtSpuDetail,
    CmtChangeLog,
    DetailMultiTabsContainer,
    ChooseOrderDialog,
    TopActionDialog,
    CommonTable,
    Approvedepartment
  },
  data() {
    return {
      key: 0,
      brandList: [],
      detailLoading: false,
      submitLoading: false,
      submitReviewLoading: false,
      checkLoading: false,
      spuFormData: { status_name: '', status: '' },
      logData: {},
      needShowTabName: ['operationLog'],
      activeName: 'detail',
      cnDialogVisible: false,
      type: '',
      docModel: 'ProductSPU',
      queryName: 'GetProductSPUBill',
      detailId: '',
      id: '',
      applyId: '', // 变更单id
      btnOperationType: '', // 操作按钮
      operation_type: 'view',
      submitType: '',
      module: 'erp',
      modular_key: 'product_spu_jjflow',
      btnLoading: false,
      draftChangeApplyCount: 0,
      canEdit: false,
      detailsList: Object.freeze([]),
      detailsFieldConf: {},
      detailsListLoading: false,
      total: 0,
      activeTabName: 'sku',
      businessType: 1,
      FlowForm: {}, // 审批相关参数
      saveFormData: {} // 保存参数
    }
  },
  created() {
    this.logData = {
      listQuery: {
        key: this.id,
        table: 'product_spu_tbl',
        serviceCode: this.module
      }
    }
    const { type, id } = this.$route.query
    this.id = id
    this.type = type
    if (+type !== 1) {
      this.getDetail()
    }
  },
  mounted() {
    this.$refs.CmtSpuDetail.initInfo()
    if (+this.type === 2) {
      this.getCurrentUserDraftChangeApplyCount()
    }
  },
  methods: {
    async editForm() {
      // 有禁用变更单不可编辑
      const params = { businessId: this.id, businessType: this.businessType }
      await IsExistNotFinalDisableChangeApply(params).then(res => {
        if (res.data.res_status_code === '0') {
          this.canEdit = !res.data.res_content
          if (!this.canEdit) {
            this.$message.error('此主数据存在禁用申请，不能执行变更申请')
            return
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      if (!this.canEdit) {
        return
      }
      this.getCurrentUserDraftChangeApplyCount('edit')
    },
    // 获取对应sku
    getDetailList(id) {
      const data = {
        module: this.module,
        params: { DocModel: 'SKU', queryname: 'GetSKUDetail', Query: { spu_id: id }}
      }
      commonApi.GetDocumentPageList(data).then(res => {
        this.detailsListLoading = false
        if (res.data.res_status_code === '0') {
          this.detailsFieldConf = res.data.res_content.field_conf
          this.detailsList = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    changeType() {
      const returnVal = []
      const status_name = this.spuFormData.status_name || '草稿'
      const status_style = this.spuFormData.status_style || 'start'
      returnVal.push(status_name)
      returnVal.push(status_style)
      return returnVal
    },
    // 获取对应草稿变更单
    getCurrentUserDraftChangeApplyCount(type) {
      const params = {
        businessId: this.id,
        businessType: 1
      }
      GetCurrentUserDraftChangeApplyCount(params).then(res => {
        this.draftChangeApplyCount = res.data.res_content
        if (this.draftChangeApplyCount > 0) {
          this.$refs.chooseOrderDialog.initDialog()
        } else {
          if (type === 'edit') {
            this.operation_type = 'edit'
            this.activeName = 'detail'
          }
        }
      })
    },

    getDetail() {
      this.getDetailList(this.id)
      const queryData = {
        docModel: this.docModel,
        id: this.id,
        queryName: this.queryName
      }
      const params = {
        module: 'erp',
        params: { ...queryData }
      }
      this.detailLoading = true
      FormApis.GetDocumentById({
        ...params
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.spuFormData = res.data.res_content.info
          this.$refs.CmtSpuDetail.initFormData(this.spuFormData, this.type)
          this.logData = {
            listQuery: {
              key: this.id,
              table: 'product_spu_tbl',
              serviceCode: this.module
            }
          }
          this.detailLoading = false
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 提交审批
    submitCheck() {
      this.checkLoading = true
      const params = {
        docModel: this.docModel,
        Id: this.spuFormData.ChangeApplyId
      }
      // 若其他参数为空则不传递
      Object.keys(this.FlowForm).length > 0 && this.$set(params, 'FlowForm', this.FlowForm)
      const paramsData = {
        module: this.module,
        params: { ...params }
      }

      FormApis.CreateJJFlow({
        ...paramsData
      }).then(res => {
        this.checkLoading = false
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.getDetail(this.detailId, 0)
          this.isRefreshJJflow = true // 是否刷新审批流程
        } else if (+res.data.res_status_code === 99099) {
          // 找不到上级审批人，调用选择部门组件
          this.getDepartmentList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    DepIdFunc(data) {
      this.$set(this.FlowForm, 'department_id', data)
      this.submitType === 'action' ? this.$refs.topActionDialog.handleSubmit(this.FlowForm)
        : this.submitType === 1 ? this.saveCmtSpu(this.saveFormData) : this.submitCheck()
    },

    submitForm(submitType) {
      this.submitType = submitType
      if (this.submitType === 2) {
        this.submitCheck()
        return
      } else {
        this.$refs.CmtSpuDetail.submitForm()
      }
    },

    // 校验通过后判断是否是保存并提交审批，保存并提交审批前先获取部门id，避免调保存并提交审批报错（用户存在多部门）
    isSaveAndapproval(formData) {
      this.$set(this, 'saveFormData', formData)
      this.submitType === 1 ? this.getDepartmentList() : this.saveCmtSpu(formData)
    },

    // 获取部门id
    getDepartmentList() {
      this.$refs.approvedepartment.getDepartmentList()
    },

    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'productRangeDetail',
        query: {
          t: +new Date()
        }
      })
    },
    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    returnPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'spuList',
        query: {
          t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
        }
      })
    },
    // 删除
    delDoc() {
      this.DelProductSPU()
    },
    openCnDialog(btnOperationType) {
      this.submitType = 'action'
      const params = {
        id: this.id,
        docModel: this.docModel,
        btnOperationType,
        operateTitle: 'spu'
      }
      this.$refs.topActionDialog.openDialog(params)
    },

    saveCmtSpu(formData) {
      let api = 'SaveDocument'
      if (this.submitType === 1) {
        api = 'SaveDocumentAndSubmitApproval'
        this.submitReviewLoading = true
      } else {
        this.submitLoading = true
      }
      const {
        id,
        spu_no,
        before_spu_no,
        spu_name,
        spu_short_name,
        brand_code,
        brand_name,
        data_source,
        source_no,
        remark,
        spu_type,
        spu_class,
        spu_generations,
        relation_spu_no,
        property_id,
        status
      } = formData
      const formDataFinal = {
        id,
        spu_no,
        before_spu_no,
        spu_name,
        spu_short_name,
        brand_code,
        brand_name,
        data_source,
        source_no,
        remark,
        spu_type,
        spu_class,
        spu_generations,
        relation_spu_no,
        property_id,
        status
      }
      if (id) {
        formDataFinal.id = id
      }

      formData = {
        DocModel: this.docModel,
        FormData: JSON.stringify({ ...formDataFinal })
      }
      Object.keys(this.FlowForm).length > 0 && this.$set(formData, 'FlowForm', this.FlowForm)
      const params = {
        module: 'erp',
        params: { ...formData }
      }
      FormApis[api]({ ...params }).then(res => {
        if (this.submitType === 1) {
          this.submitReviewLoading = false
        } else {
          this.submitLoading = false
        }
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.returnPage()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    DelProductSPU() {
      const params = { id: this.id }
      const paramsSpu = {
        id: this.id,
        docModel: this.docModel
      }
      const apiParams = this.btnOperationType !== 'cancel' ? paramsSpu : params
      const apiMap = {
        cancel: DelProductSPU,
        recovery: Enable,
        disable: Disable
      }
      this.btnLoading = true
      apiMap[this.btnOperationType](apiParams)
        .then(res => {
          this.btnLoading = false
          if (res.data.res_status_code === '0') {
            this.cnDialogVisible = false
            this.$message({
              type: 'success',
              message: '操作成功'
            })
            this.returnPage()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
        .catch(err => {
          this.btnLoading = false
        })
    }
  }
}
</script>
<style lang="scss" scoped>
.btn-card {
  ::v-deep .el-card__body {
    padding: 10px;
  }
  .btn-area {
    ::v-deep .el-button {
      width: 100px;
      height: 30px;
    }

    .active {
      background: grey;
      color: black;
    }

    :nth-child(2) {
      margin-left: -10px;
    }
  }
}
::v-deep .el-dropdown-menu--mini {
  width: 60px;
  text-align: center;
}
.warn-icon {
  color: #e6a23c;
  font-size: 18px;
}
.common-detail {
  overflow-y: auto;
}
.special-button {
  width: 80px;
}
.grey {
  background: #f5f7fa;
}
</style>
