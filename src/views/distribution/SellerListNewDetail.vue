<template>
  <div class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="8">
                  <!-- {{ statusObject }} -->
                  <!-- 在1已审核；2待审核；3停用进入到默认展示的页面中 -->
                  <el-button v-waves class="color333" round @click="handleClose()">返回</el-button>
                  <!-- 待审核 -->
                  <span v-if="statusObject.audit_status === 2 && statusObject.is_audit === 1">
                    <el-button-group>
                      <el-button v-waves :loading="AgreeLoading" round class="filter-item approve" type="success" icon="el-icon-success" @click="handleAgree()">同意</el-button>
                      <el-button v-waves round class="filter-item approve" type="danger" icon="el-icon-error" @click="handleReject()">驳回</el-button>
                    </el-button-group>
                  </span>
                  <!-- 草稿状态显示编辑按钮 -->
                  <span v-if="statusObject.audit_status === 0">
                    <el-button type="danger" round @click="handleChangeInfo()">编辑</el-button>
                  </span>
                  <!-- 已审核 -->
                  <span v-if="statusObject.audit_status === 1">
                    <el-button :disabled="statusObject.brand_product_dimension === 1" type="warning" class="btn" round @click="handleChangeInfo()">更改信息</el-button>
                    <el-button type="danger" round @click="handleStop()">停用</el-button>
                  </span>
                </el-col>
                <el-col :span="8" class="el-dropdown-container"/>
                <el-col :span="8"/>
              </el-row>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="right-align-center" >
              <div class="flex_end_center pd0_5" >
                <DetailPreNextBtn :btn-prev="statusObject.btnPrev" :btn-next="statusObject.btnNext" @handleArrowDown="handleArrowDown" @handleArrowUp="handleArrowUp" />
              </div>
            </el-col>
          </div>
        </el-row>
      </div>

      <div class="body">
        <el-card style="padding-left: 20px">
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <SellerListDetail ref="SellerListDetail" :detail-status.sync="statusObject" />
            </el-col>
          </el-row>
        </el-card>
      </div>

    </div>
  </div>
</template>

<script>
import waves from '@/directive/waves' // Waves directive
import DetailPreNextBtn from '@/components/DetailPreNextBtn'
import SellerListDetail from './SellerListNewComponents/SellerListDetail' // 详情组件
import {
  ApprovalFXSeller, // 通过审核
  StopFXSeller // 停用
} from '@/api/sellerListNew'
export default {
  name: 'SellerListNewDetail',
  components: {
    // 组件的引用
    DetailPreNextBtn,
    SellerListDetail
  },
  directives: {
    waves
  },
  props: {
    // 父辈向子辈传参
  },
  data() {
    return {
      // 用来存储从子组件传回来的状态
      statusObject: {
        btnPrev: false,
        btnNext: false
      },
      AgreeLoading: false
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
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  methods: {
    // 方法
    handleArrowDown() {
      if (!this.statusObject.btnNext) {
        this.$message({
          type: 'error',
          message: '没有下一条了'
        })
        return
      }

      this.$refs.SellerListDetail.getDetail(this.statusObject.detailId, 1)
    },
    // 赔付追踪列表详情查询
    handleArrowUp() {
      if (!this.statusObject.btnPrev) {
        this.$message({
          type: 'error',
          message: '没有上一条了'
        })
        return
      }
      this.$refs.SellerListDetail.getDetail(this.statusObject.detailId, -1)
    },
    // 点击同意按钮
    handleAgree() {
      this.$confirm('确认后立即通过审核，则不能再进行驳回操作？是否进行确认操作', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const params = {
            // business_id: this.$route.query.id,
            business_id: this.statusObject.detailId,
            record_id: this.statusObject.record_id,
            modular_key: 'fx_platform_customers_apply',
            remark: ''
          }
          this.AgreeLoading = true
          ApprovalFXSeller(params).then(res => {
            this.AgreeLoading = false
            if (res.data.res_status_code === '0') {
              this.$refs.SellerListDetail.getDetail(this.statusObject.detailId, 0)
            } else {
              this.$message.error(res.data.res_message)
              // this.visible = false
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '取消审核'
          })
        })
    },
    handleReject() {
      this.$confirm('驳回后状态为草稿状态，可再次修改信息并提交！是否进行确认操作', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.$refs.SellerListDetail.visible = true
        })
        .catch(() => {})
    },
    // 停用
    handleStop() {
      this.$confirm('停用后，该店铺将不能进行任何业务往来！是否进行停用操作', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const params = {
            // business_id: this.$route.query.id,
            business_id: this.statusObject.detailId,
            modular_key: 'fx_platform_customers_apply',
            record_id: this.statusObject.record_id,
            remark: ''
          }
          StopFXSeller(params).then(res => {
            if (res.data.res_status_code === '0') {
              this.$refs.SellerListDetail.getDetail(this.statusObject.detailId, 0)
              this.$message.success('停用成功')
            } else {
              this.$message.error(res.data.res_message)
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '取消'
          })
        })
    },
    // 更改信息
    handleChangeInfo() {
      this.$router.push({
        path: 'AddSellerListNew',
        query: {
          id: this.$route.query.id,
          t: +new Date(),
          backUrl: 'sellerListNew'
        }
      })
    },
    handleClose() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: 'sellerListNew',
        query: {
          t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          // backUrl: 'sellerListNew'
        }
      })
    }

  }
}
</script>
<style scoped lang='scss'>
</style>

