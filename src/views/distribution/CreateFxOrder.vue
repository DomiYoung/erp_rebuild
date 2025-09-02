<!--
 * @Author: your name
 * @Date: 2021-01-22 13:15:32
 * @LastEditTime: 2022-05-13 15:22:25
 * @LastEditors: your name
 * @Description: In User Settings Edit
 * @FilePath: \oak\src\views\distribution\CreateFxOrder.vue
-->
<template>
  <!-- 分销订单详情 -->
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class">
    <sticky :sticky-top="104" :z-index="10" :position="'fixed'" style="height: 36px; width:100%">
      <el-row :gutter="30" class="headInfo-container">
        <div class="w1440 opr-header-container">
          <el-col :span="16">
            <el-row type="flex" align="middle">
              <el-col :span="14">
                <span class="statusColor">编辑中</span>
                <el-button v-waves class="filter-item ml_10 hasIcon-btn color333" size="mini" type="default" @click="returnPage">返回</el-button>
                <el-button
                  :loading="submitLoading"
                  icon="el-icon-edit"
                  size="mini"
                  type="primary"
                  class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                  @click="submitForm()"
                >保存</el-button>
                <!-- && checkPermissionByMeta('createOrderCheck',this.$route.meta.page_functions)=='9' -->
                <el-button
                  v-waves
                  v-if="activeTableRow.shop_no!='131' "
                  :loading="submitReviewLoading"
                  class="filter-item saveBtn hasIcon-btn primary-btn"
                  type="primary"
                  size="mini"
                  icon="el-icon-position"
                  @click="submitForm(1)">保存并提交审核</el-button>
              </el-col>
              <el-col :span="10" class="el-dropdown-container">
                <el-dropdown trigger="click" style="" placement="bottom-start">
                  <span class="el-dropdown-link">
                    操作
                    <i class="el-icon-arrow-down el-icon--right"></i>
                  </span>
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item
                      v-if="orderFlag!=='1' && (+activeTableRow.trade_status !== '10')"
                      size="mini"
                      icon="el-icon-copy-document"
                      @click.native="handleCopyDetail()"
                    >
                      <span>复制</span>
                    </el-dropdown-item>
                    <el-dropdown-item v-if="activeTableRow.trade_status < 30 && activeTableRow.trade_status!=='5'" size="mini" icon="el-icon-circle-close" @click.native="handleCancelOrder(activeTableRow)">
                      <span>取消订单</span>
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </el-dropdown>
              </el-col>
            </el-row>
          </el-col>
        </div>
      </el-row>
    </sticky>
    <el-card class="w1440">
      <template>
        <!-- :objData="activeTableRow" -->
        <!-- @handleCloseOrderDetail="handleCloseOrderDetail" -->
        <DistributionOrderDetail
          ref="DistributionOrderDetail"
          :flag="orderFlag"
          @openSubmitReviewLoading="openSubmitReviewLoading"
          @closeSubmitReviewLoading="closeSubmitReviewLoading"
          @openSubmitLoading="openSubmitLoading"
          @closeSubmitLoading="closeSubmitLoading"
          @successCallback="successCallback"
          @closeLoading="closeLoading"
          @childByValue="childByValue" />
      </template>
    </el-card>
  </div>
</template>
<script>
import {
  CancelOrder
} from '@/api/order'

import '@/styles/brandTarget/index.scss'
import waves from '@/directive/waves' // Waves directive
import DistributionOrderDetail from './components/DistributionOrderDetail' // 创建订单
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import Contextmenu from '@/components/Contextmenu'
import Sticky from '@/components/Sticky'

import {
  number_format,
  parseTime
} from '@/utils/index'

export default {
  name: 'CreateFxOrder',
  directives: { waves },
  components: { DistributionOrderDetail, Contextmenu, Sticky },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeTableRow: {}, //
      detailId: this.$route.query.id,
      orderFlag: this.$route.query.type, // 区分新增编辑或者查看 1 新增 2 修改 3 查看
      btnPrev: false,
      btnNext: false,
      dialogRejectToCustomerAuditVisible: false,
      rejectToCustomerAuditFormdata: { op_type: 1 },
      customerAuditLoading: false,
      submitCustomeLoading: false,
      loading: !!this.$route.query.id, // 获取详情loading
      orderDetailData: {}, // 订单详情传递组件的数据
      cancelOrderVisible: false, // 订单取消窗口
      cancelOrderFormData: {
        reason: ''
      }, // 订单取消原因
      cancelAuditLoading: false,
      submitReviewLoading: false,
      submitLoading: false // 保存loading
    }
  },
  watch: {

  },
  created() {
    // this.$route.query.id && this.getDetail(this.detailId, 0);
  },
  mounted() {

  },
  methods: {
    number_format,
    parseTime,
    checkPermissionByMeta,
    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'distributionOrderList',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          backUrl: 'distributionOrderList'
        }
      })
    },

    returnPage() {
      this.$confirm('编辑中数据返回时，新增数据将被清空?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.closeCurrentPage()
      }).catch(() => {

      })
    },
    /**
     * @description: 子组件传递给父组件的值
     * @param {type}
     * @return {type}
     */
    childByValue(data) {
      console.log(data)
      this.$set(this, 'activeTableRow', data)
    },
    /**
     * @description: 成功回调
     * @param {*}
     * @return {*}
     */
    successCallback() {
      console.log('成功')
      this.closeCurrentPage()
    },
    /**
     * @description: 开启保存并提交loading
     * @param {*}
     * @return {*}
     */
    openSubmitReviewLoading() {
      this.submitReviewLoading = true
    },
    /**
     * @description: 关闭保存并提交loading
     * @param {*}
     * @return {*}
     */
    closeSubmitReviewLoading() {
      this.submitReviewLoading = false
    },
    /**
     * @description: 开启保存loading
     * @param {*}
     * @return {*}
     */
    openSubmitLoading() {
      this.submitLoading = true
    },
    /**
     * @description: 关闭保存loading
     * @param {*}
     * @return {*}
     */
    closeSubmitLoading() {
      this.submitLoading = false
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    submitForm(type) {
      this.$refs.DistributionOrderDetail.submitForm(type)
    },
    closeLoading() {
      this.loading = false
    },
    /**
     * @description: 取消订单
     * @param {type}
     * @return {type}
     */
    handleCancelOrder() {
      const h = this.$createElement
      const row = this.activeTableRow
      this.$msgbox({
        title: '提示',
        message: h('p', null, [h('span', null, '是否取消订单? ')]),
        type: 'warning',
        showCancelButton: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            this.cancelAuditLoading = true
            CancelOrder({
              id: row.id,
              trade_no: row.trade_no,
              op_type: 2,
              reason: this.cancelOrderFormData.reason
            }).then(res => {
              done()
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '取消成功！'
                })
                this.successCallback()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              instance.confirmButtonLoading = false
              this.cancelAuditLoading = false
            })
          } else {
            done()
          }
        }
      }).catch(action => {

      })
    },
    /**
     * @description: 复制详情
     * @param {type}
     * @return {type}
     */
    handleCopyDetail(row) {
      this.orderFlag = 4
      // this.$router.push({
      //     path: "createFxOrder",
      //     query: {
      //     id: row.id,
      //     t: +new Date(),
      //     parent_t: this.$route.query.t,
      //     type: 4, // 1 新增 2 修改 3 查看 4复制
      //     backUrl: "distributionOrderList"
      //     }
      // });
    }
  }
}
</script>
<style lang="scss" scoped>
    .padding-10-container.app-container {
        overflow: auto;
        & /deep/.tableStyle3 {
            max-height: 100% !important;
        }
    }
</style>
