<template>
  <div v-loading="loading" element-loading-text="数据正在加载中..." class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="8">
                  <span v-if="+orderFlag !==3" class="orangeColor">编辑中</span>
                  <tag v-if="activeTableRow && activeTableRow.hasOwnProperty('status') && +orderFlag===3" :scene="activeTableRow['status' + '_style']">{{ activeTableRow['status' + '_name'] }}</tag>
                  <!-- 使用来自 commonMixin 混入的 closeCurrentPage 方法 -->
                  <el-button v-waves class="filter-item ml_10 hasIcon-btn color333" size="mini" type="default" @click="closeCurrentPage">返回</el-button>
                  <el-button
                    v-if="canEdit && +orderFlag===3"
                    icon="el-icon-edit"
                    class="filter-item ml_10 hasIcon-btn color333"
                    size="mini"
                    @click="goToEditDetail"
                  >去编辑</el-button>
                  <!-- 草稿状态和审核中 去编辑都有保存按钮 -->
                  <el-button
                    v-if="+orderFlag !==3"
                    :loading="submitSaveLoading"
                    icon="el-icon-edit"
                    size="mini"
                    type="primary"
                    class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                    @click="submitForm(0)"
                  >保存</el-button>
                  <el-button
                    v-if="+orderFlag !==3"
                    :loading="submitSaveLoading"
                    icon="el-icon-edit"
                    size="mini"
                    type="primary"
                    class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                    @click="submitForm(1)"
                  >保存并提交审核</el-button>
                  <el-button
                    v-if="canSubmitReview && +orderFlag===3"
                    :loading="submitCheckLoading"
                    size="mini"
                    class="hasIcon-btn primary-btn"
                    type="primary"
                    @click="handleSubmitReview"
                  >提交审核</el-button>
                </el-col>
                <el-col :span="8" class="el-dropdown-container">
                  <div class="flex_center_center">
                    <el-dropdown v-if="+orderFlag===3 && isShowDropdown" trigger="click" placement="bottom-start">
                      <span class="el-dropdown-link">操作<i class="el-icon-arrow-down el-icon--right"></i></span>
                      <el-dropdown-menu>
                        <el-dropdown-item v-if="+orderFlag===3 && canDelete" @click.native="handleDelete()">删除</el-dropdown-item>
                        <el-dropdown-item v-if="+orderFlag===3 && canPushOrder" @click.native="handlePushOrder()">下推订单</el-dropdown-item>
                        <el-dropdown-item v-if="+orderFlag===3 && canCopyOrder" @click.native="handleCopyOpr()">复制</el-dropdown-item>
                      </el-dropdown-menu>
                    </el-dropdown>
                  </div>
                </el-col>
                <el-col :span="8">
                  <div class="flex_end_center pd0_5">
                    <DetailPreNextBtn
                      v-if="+orderFlag===3"
                      :btn-prev="btnPrev"
                      :btn-next="btnNext"
                      :cannot-tab-change="loading"
                      @handleArrowDown="handlePageTurn('down')"
                      @handleArrowUp="handlePageTurn('up')"
                    />
                  </div>
                </el-col>
              </el-row>
            </el-col>
            <el-col v-if="orderFlag>1" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="right-align-center" />
          </div>
        </el-row>
      </div>
      <div class="body">
        <el-card>
          <el-row class="fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19" class="app-container">
              <SampleApplicationInfo
                ref="SampleApplicationInfo"
                :order-flag="orderFlag"
                :obj-data="activeTableRow"
                @openSubmitSaveLoading="openSubmitSaveLoading"
                @closeSubmitSaveLoading="closeSubmitSaveLoading"
              />
            </el-col>
            <el-col v-if="+orderFlag === 3" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="border-left">
              <DetailMultiTabsContainer
                v-if="detailId"
                :id="detailId"
                :doc-model="pageDataParams.docModel"
                :is-low-code-type="true"
                :is-custom="true"
                :log-data="logData"
                :is-show-tabs="true"
                :active-name="activeName"
                :need-show-tab-name="needShowTabName"
                :back-btn-disable="false"
                parent-component-name="CommonDetailHeader"
              >
                <template slot="tab_body"></template>
              </DetailMultiTabsContainer>
            </el-col>
          </el-row>
        </el-card>
      </div>
    </div>
  </div>
</template>
<script>
import waves from '@/directive/waves' // Waves directive
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import SampleApplicationInfo from './components/SampleApplicationInfo' // 查看明细
import DetailPreNextBtn from '@/components/DetailPreNextBtn'
import commonMixin from '@/utils/mixins/commonMixin.js'
import {
  SubmitApprove,
  Delete,
  PushOrder
} from '@/api/ypOrder/sampleApplicationApi'
export default {
  name: 'Detail',
  directives: { waves },
  components: {
    SampleApplicationInfo,
    DetailMultiTabsContainer,
    DetailPreNextBtn
  },
  mixins: [commonMixin],
  props: {},
  data() {
    return {
      submitSaveLoading: false,
      activeTableRow: {},
      backPath: this.$route.query.backPath,
      orderFlag: +this.$route.query.type, // 区分新增编辑或者查看 1 新增 2 修改 3 查看
      loading: false,
      submitCheckLoading: false, // 提交审核按钮 loading
      activeName: 'operationLog', // 右侧选项卡 默认审批流
      detailId: this.$route.query.id, // 编辑时混入调用
      logData: {},
      btnPrev: false,
      btnNext: false,
      needShowTabName: ['operationLog']
    }
  },

  computed: {

    // 编辑权限
    canEdit() {
      // 【草稿】显示编辑按钮
      return +this.activeTableRow.status === 0
    },

    // 提交审核
    canSubmitReview() {
      // 草稿状态提交审核
      return +this.activeTableRow.status === 0
    },

    // 是否能够删除
    canDelete() {
      // 【草稿】状态可以删除
      return +this.activeTableRow.status === 0
    },

    // 是否能够下推订单 单据状态=已审批&转单状态=失败
    canPushOrder() {
      return +this.activeTableRow.tranfer_status === 2 && +this.activeTableRow.status === 20
    },

    // 是否能够复制订单
    canCopyOrder() {
      return +this.activeTableRow.status === 20 || +this.activeTableRow.status === 10
    },

    // 是否显示更多操作
    isShowDropdown() {
      return this.canDelete || this.canPushOrder || this.canCopyOrder
    }
  },
  watch: {},

  created() {
    // 公共方法需要的参数
    this.pageDataParams = {
      module: 'maple',
      fetchSingle: true, // 是否需要调用 getSingleById
      fetchList: true, // // 是否需要调用 getPageList
      docModel: 'MapGoodsSampleApplyList',
      queryName: 'MapleGoodsSampleApplyDetail', // 头表的 queryName
      queryDetailName: 'MapleGoodsSampleApplyAddEditDetailTrade' // 明细表的 queryName
    }

    if (+this.orderFlag !== 1) this.loadPageData()
    if (+this.orderFlag === 3 && this.$route.query.id) this.GetPageTurningId(this.detailId, 0)
  },
  mounted() {

  },
  methods: {
    /**
     * 该组件使用以下混入:
     * 混入方法:
     * commonMixin:
     * - closeCurrentPage() 返回方法
     * - onPageTurningId() 上下翻页
     * 混入数据:
     * - detailId -  详情 id
     * 请不要删除或覆盖这些方法和数据，它们是混入提供的核心功能。
     */

    /**
     * @description: 查询详情
     * @return {*}
     */
    /**
     * @description: 查询详情
     * @return {*}
     */
    async loadPageData() {
      const { fetchSingle, fetchList, module, docModel, queryName, queryDetailName } = this.pageDataParams
      const singleParams = {
        module: module,
        docModel: docModel,
        id: +this.detailId,
        queryName: queryName
      }
      const listParams = {
        module: module,
        docModel: docModel,
        Query: { id: +this.detailId },
        queryName: queryDetailName
      }
      this.loading = true // 详情的 loading
      const combinedData = await this.onPageData({ fetchSingle, fetchList, singleParams, listParams })
      this.loading = false // await 回调函数结束 详情的 loading 设为 false
      // 向父组件抛出数据
      this.$set(this, 'activeTableRow', combinedData)

      this.logData = {
        listQuery: {
          key: this.detailId,
          table: 'maple_goods_sample_apply_tbl',
          serviceCode: 'doc'
        }
      }
    },

    /**
     * @description: 上下翻
     * @param {*} direction
     * @return {*}
     */

    handlePageTurn(direction) {
      // 使用来自 commonMixin 混入的 onPageTurn 方法
      this.onPageTurn(direction, this.GetPageTurningId)
    },

    /**
     * @description: 上下翻页
     * @param {type}
     * @return {type}
     */

    GetPageTurningId(id, offset) {
      const { module, docModel, queryName } = this.pageDataParams
      // 使用来自 commonMixin 混入的 onPageTurningId 方法
      this.onPageTurningId({
        id: id,
        offset: offset,
        module: module,
        docModel: docModel,
        queryName: queryName,
        loadPageDataCallback: this.loadPageData
      })
    },

    /**
     * @description: 去编辑
     * @param {*}
     * @return {*}
     */
    goToEditDetail() {
      this.$router.push({
        name: 'createSampleApplication',
        query: {
          id: this.activeTableRow.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 2 // 1 新增 2 修改 3 查看
          // backPath:  // 不需要 backPath 默认返回上一层
        }
      })
    },

    /**
     * @description:提交表单
     * @param {*}
     * @return {*}
     */
    submitForm(type) {
      this.$refs.SampleApplicationInfo.handleSubmit(type)
    },

    /**
     * @description: 开启保存loading
     * @param {*}
     * @return {*}
     */
    openSubmitSaveLoading() {
      this.submitSaveLoading = true
    },

    /**
     * @description: 关闭保存loading
     * @param {*}
     * @return {*}
     */
    closeSubmitSaveLoading() {
      this.submitSaveLoading = false
    },

    /**
     * @description: 【草稿】提交审核按钮
     * @return {*}
     */
    async handleSubmitReview() {
      try {
        this.submitCheckLoading = true
        const response = await SubmitApprove({ id: this.detailId })
        if (response.data.res_status_code === '0') {
          this.loadPageData()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
          return null // 发生错误时返回 null 或抛出异常
        }
      } catch (error) {
        this.$message.error('请求失败: ' + error.message)
        return null // 捕捉请求过程中的错误并返回 null 或抛出异常
      } finally {
        this.submitCheckLoading = false
      }
    },

    /**
     * @description: 删除
     * @param {*}
     * @return {*}
     */
    async handleDelete() {
      try {
        // 显示确认对话框
        await this.$confirm('确定是否删除！！！', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })

        // 调用删除 API
        const res = await Delete({ id: +this.detailId })

        // 处理响应
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '删除成功！'
          })
          //  使用来自 commonMixin 混入的 closeCurrentPage 方法
          this.closeCurrentPage()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (error) {
        // 处理用户取消操作或 API 调用错误
        if (error !== 'cancel') {
          this.$message.error('删除操作失败')
        }
      }
    },

    /**
     * @description: 下推订单
     * @return {*}
     */
    async handlePushOrder() {
      try {
        // 显示确认对话框
        await this.$confirm('确定是否下推订单！！！', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })

        // 调用删除 API
        const res = await PushOrder({ id: +this.detailId })

        // 处理响应
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '下推成功！'
          })

          this.loadPageData()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (error) {
        // 处理用户取消操作或 API 调用错误
        if (error !== 'cancel') {
          this.$message.error('下推操作失败')
        }
      }
    },

    /**
     * @description: 复制操作
     * @return {*}
     */
    handleCopyOpr() {
      this.$router.push({
        name: 'createSampleApplication',
        query: {
          id: this.activeTableRow.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 4, // 1 新增 2 修改 3 查看 4 复制
          backPath: '/stock/sampleApplication' // 不需要 backPath 默认返回上一层
        }
      })
    }

  }
}
</script>

