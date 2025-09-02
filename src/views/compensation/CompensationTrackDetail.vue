<template>
  <div class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="9">
                  <tag v-if="com_status === -1" :scene="'start'">待计算</tag>
                  <tag v-if="com_status === 0" :scene="'start'">草稿</tag>
                  <tag v-if="com_status === 7" :scene="'info'">已确认</tag>
                  <tag v-if="com_status === 5" :scene="'info'">已确认待计算</tag>
                  <tag v-if="com_status === 10" :scene="'wait'">待核帐</tag>
                  <tag v-if="com_status === 20" :scene="'primary'">待结算</tag>
                  <tag v-if="com_status === 30" :scene="'success'">已结算</tag>
                  <tag v-if="com_status === 40" :scene="'danger'">已驳回</tag>
                  <tag v-if="com_status === 50" :scene="'cancel'">已取消</tag>
                  <!-- 草稿、待计算状态增加“确认”操作 -->
                  <el-button v-waves v-if="(com_status === 0 ||com_status === -1) && checkPermissionByMeta('detail_Confirm', this.$route.meta.page_functions) == '9' " class="primary-btn" round type="primary" @click="handleConfirm()">确认</el-button>
                  <el-button v-waves v-if="com_status === 0 || com_status === 50 || com_status === -1 ||com_status === 5 || com_status === 7" class="primary-btn" round type="primary" @click="toEdit()">编辑</el-button>
                  <el-button v-waves v-if="com_status === 0 || com_status === -1 || com_status === 5 || com_status === 7" class="color333" round @click="handleCompensationCancel()">取消赔付</el-button>
                  <el-button v-waves v-if="com_status === 50" class="color333" round @click="handleRepeatSubmit()">重新提交</el-button>
                </el-col>
                <el-col :span="7" class="el-dropdown-container">
                  <div class="flex_center_center" ></div>
                </el-col>
                <el-col :span="8">
                  <div class="flex_end_center pd0_5">
                    <DetailPreNextBtn :btn-prev="btnPrev" :btn-next="btnNext" @handleArrowDown="handleArrowDown" @handleArrowUp="handleArrowUp" />
                  </div>
                </el-col>
              </el-row>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="right-align-center" />
          </div>
        </el-row>
      </div>

      <div class="body">
        <el-card style="padding-left: 20px">
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-tabs v-trim v-model="detailFlag" @tab-click="handleClick">
                <el-tab-pane label="赔付详情" name="first">
                  <AddCompensationTrackDetail ref="AddCompensationTrackDetail" />
                </el-tab-pane>
                <el-tab-pane label="财务信息" name="second">
                  <el-form ref="form" :model="form" :inline="true" class="form" label-position="right">
                    <el-form-item label="财务入账月" prop="financial_entry_month" label-width="150px">
                      <el-input v-trim v-model="form.financial_entry_month" style="width: 300px" disabled />
                    </el-form-item>
                    <el-form-item label="财务凭证号" prop="financial_voucher_no" label-width="150px">
                      <el-input v-trim v-model="form.financial_voucher_no" style="width: 300px" disabled />
                    </el-form-item>
                  </el-form>
                </el-tab-pane>
              </el-tabs>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="border-left">
              <el-tabs v-trim v-model="logFlag" style="padding-left: 10px" @tab-click="handleClick2">
                <el-tab-pane label="审批记录" name="first">
                  <el-table :data="tableData" :row-style="rowStyle" style="width: 100%" max-height="500" class="table" border>
                    <el-table-column label="更新前" prop="before_update" align="center" />
                    <el-table-column label="更新后" prop="after_update" align="center" />
                    <el-table-column label="更新人" prop="update_user_name" align="center" width="130">
                      <template slot-scope="scope">
                        <div>{{ scope.row.update_user_name }}</div>
                        <div>{{ scope.row.update_date }}</div>
                      </template>
                    </el-table-column>
                  </el-table>
                </el-tab-pane>
                <el-tab-pane label="操作日志" name="second">
                  <Log :is-show-more="false" :in-dialog="false" :height="400" :id="detailId" show-type="text" type="compensation_tracking_tbl " detail-type="compensation_tracking_detail_tbl" />
                </el-tab-pane>
              </el-tabs>
            </el-col>
          </el-row>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script>
import waves from '@/directive/waves' // Waves directive
import { deepClone } from '@/utils/index'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import DetailPreNextBtn from '@/components/DetailPreNextBtn'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import Sticky from '@/components/Sticky'
import AddCompensationTrackDetail from './commponent/AddCompensationTrackDetail' // 创建订单
import {
  GetPromotionDetailPageTurning, // 赔付追踪列表详情
  CancelCompensationTracking, // 取消赔付追踪订单
  ResubmitCompensationTracking, // 赔付订单重新提交
  GetCompensationTrackingStatusChangeList, // 获取赔付单的状态变更记录
  AffirmCompensationTracking // 确认和批量确认
} from '@/api/compensation/CompensationTrack'
import Log from '@/components/Log'
export default {
  name: 'CompensationTrackDetail',
  components: {
    // 组件的引用
    ApproveBtnGroup,
    DetailPreNextBtn,
    AddCompensationTrackDetail,
    Log,
    Sticky
  },
  directives: {
    waves
  },
  props: {
    // 父辈向子辈传参
  },
  data() {
    return {
      btnPrev: false,
      btnNext: false,
      detailId: this.$route.query.id,
      detailFlag: 'first',
      logFlag: 'first',
      form: {},
      id: null,
      tableData: [],
      rowStyle: { height: '40px' },
      // com_status_name: '',
      com_status: null,
      detail_list_arr: []
    }
  },
  computed: {
    // 计算属性
  },
  watch: {
    // 监测变化
  },
  created() {
    // 实例被创建之后时干些事情
  },
  mounted() {
    // 页面进入时加载内容时干些事情
    this.getDetail(this.detailId, 0)
    this.GetStatus()
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  methods: {
    // 方法
    // 取消赔付追踪订单
    checkPermissionByMeta,
    handleCompensationCancel() {
      this.$refs['form'].validate(valid => {
        if (valid) {
          // 处理商品信息数据
          this.deal_table = []
          this.$refs.AddCompensationTrackDetail.tableData.forEach(item => {
            const keyVal = {}
            for (const key in item) {
              item[key].edit = false
              keyVal[key] = item[key].value
            }
            this.deal_table.push(keyVal)
          })
          CancelCompensationTracking([{ id: this.detailId }]).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message.success('取消赔付成功')
              this.getDetail(this.detailId, 0)
              this.GetStatus()
            } else {
              this.$message.error(res.data.res_message)
            }
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },

    // 重新提交
    handleRepeatSubmit() {
      this.$refs['form'].validate(valid => {
        if (valid) {
          // 处理商品信息数据
          this.deal_table = []
          this.$refs.AddCompensationTrackDetail.tableData.forEach(item => {
            const keyVal = {}
            for (const key in item) {
              item[key].edit = false
              keyVal[key] = item[key].value
            }
            this.deal_table.push(keyVal)
          })
          const params = this.$refs.AddCompensationTrackDetail.form
          if (params.actual_compensation_amount) {
            params.actual_compensation_amount = Number(params.actual_compensation_amount)
          } else {
            params.actual_compensation_amount = null
          }
          this.$set(params, 'detail_list', this.deal_table)
          this.$set(params, 'file_list', this.$refs.AddCompensationTrackDetail.file_list)
          ResubmitCompensationTracking(params).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message.success('重新提交成功')
              this.getDetail(this.detailId, 0)
              this.GetStatus()
            } else {
              this.$message.error(res.data.res_message)
            }
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },

    handleArrowDown() {
      if (!this.btnNext) {
        this.$message({
          type: 'error',
          message: '没有下一条了'
        })
        return
      }

      this.getDetail(this.detailId, 1)
      this.GetStatus()
    },
    // 赔付追踪列表详情查询
    handleArrowUp() {
      if (!this.btnPrev) {
        this.$message({
          type: 'error',
          message: '没有上一条了'
        })
        return
      }
      this.getDetail(this.detailId, -1)
      this.GetStatus()
    },

    getDetail(id, offset = 0) {
      GetPromotionDetailPageTurning({
        id: this.detailId,
        offset
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.editRoute(response.data.res_content.info.id)
          this.$refs.AddCompensationTrackDetail.show_src_no = false
          this.btnNext = response.data.res_content.enable_forward
          this.btnPrev = response.data.res_content.enable_backforward
          this.detailId = response.data.res_content.info.id
          this.$refs.AddCompensationTrackDetail.form = response.data.res_content.info
          this.$refs.AddCompensationTrackDetail.file_list = response.data.res_content.info.file_list
          this.detail_list_arr = []
          this.detail_list_arr = response.data.res_content.info.detail_list
          this.detail_list_arr.forEach(item => {
            item.ctual_quantity = item.after_sales_num
          })
          this.detail_list_arr.forEach(item => {
            for (const key in item) {
              item[key] = {
                value: item[key],
                edit: false
              }
            }
          })
          this.$refs.AddCompensationTrackDetail.tableData = deepClone(this.detail_list_arr)
          // 初始化数据
          // this.$refs.AddCompensationTrackDetail.initTableData = deepClone(this.detail_list_arr)

          // 把第一不参与计算的值设为false
          this.$refs.AddCompensationTrackDetail.firstNocalculation = false
          this.com_status = response.data.res_content.info.com_status
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    editRoute(Id) {
      // eslint-disable-next-line one-var
      const route = Object.assign({}, this.$route),
        linkStr = 'id=' + route.query.id,
        link = this.$route.fullPath.replace(linkStr, 'id=' + Id)

      route.query = {
        backUrl: this.$route.query.backUrl,
        type: this.$route.query.type,
        id: Id,
        parent_t: this.$route.query.parent_t,
        t: this.$route.query.t
      }
      window.history.pushState({}, '', '/#' + link)
      route.fullPath = link
      // this.$store.dispatch('editVisitedViews', route)
    },

    // 获取审批记录
    GetStatus() {
      const params = {
        id: this.detailId
      }
      GetCompensationTrackingStatusChangeList(params).then(res => {
        if (res.data.res_status_code === '0') {
          this.tableData = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    // 点击编辑按钮
    toEdit() {
      this.$router.push({
        path: 'AddCompensationTrack',
        query: {
          id: this.detailId,
          t: +new Date()
        }
      })
    },
    // 确认操作
    handleConfirm() {
      AffirmCompensationTracking([{ id: this.detailId }]).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message.success('确认成功')
          this.getDetail(this.detailId, 0)
          this.GetStatus()
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    handleClick(tab, event) {
      console.log(tab, event)
    },

    handleClick2(tab, event) {
      console.log(tab, event)
    }
  }
}
</script>
<style scoped lang="scss"></style>
