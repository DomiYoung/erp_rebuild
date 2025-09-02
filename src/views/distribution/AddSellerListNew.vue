<template>
  <div class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="8">
                  <el-button v-waves v-if="$route.query.id" :loading="bar" class="primary-btn" type="primary" round @click="handleSubmitApply()">提交</el-button>
                  <el-button v-waves v-else :loading="bar" class="primary-btn" type="primary" round @click="handleSubmit()">保存</el-button>
                  <!-- 在新增的时候才有保存并提交审批 -->
                  <el-button v-waves v-if="!$route.query.id" :loading="saveAndSubmitbar" class="primary-btn" type="primary" round @click="handleSaveAndSubmit()" >保存并提交审批</el-button>
                  <el-button v-waves class="color333" round @click="handleClose()">取消</el-button>
                </el-col>
                <el-col :span="8" class="el-dropdown-container">
                  <!-- <div class="flex_center_center">
                    <el-dropdown v-if="statusObject.cooperation_status === 0&&statusObject.audit_status === 0" trigger="click" style="" placement="bottom-start">
                      <span class="el-dropdown-link">
                        操作
                        <i class="el-icon-arrow-down el-icon--right"></i>
                      </span>
                      <el-dropdown-menu slot="dropdown" @click.native="handleDelete()">
                        <el-dropdown-item icon="el-icon-close" >删除</el-dropdown-item>
                      </el-dropdown-menu>
                    </el-dropdown>
                  </div> -->
                </el-col>
                <el-col :span="8">
                  <div class="flex_end_center pd0_5">
                    <div class="flex_center_center" ></div>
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
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <AddSellerListNewDetail ref="AddSellerListNewDetail" :detail-status.sync="statusObject" :save-loading.sync="bar" :save-and-submit-loading.sync="saveAndSubmitbar" />
            </el-col>
          </el-row>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script>
import waves from '@/directive/waves' // Waves directive
import AddSellerListNewDetail from './SellerListNewComponents/AddSellerListNewDetail' // 新增分销客户平台一栏组件
import {
  DeleteSeller // 删除分销客户
} from '@/api/sellerListNew'
export default {
  name: 'AddSellerListNew',
  components: {
    // 组件的引用
    AddSellerListNewDetail
  },
  directives: {
    waves
  },
  props: {
    // 父辈向子辈传参
  },
  data() {
    return {
      bar: false,
      saveAndSubmitbar: false,
      statusObject: {
        btnPrev: false,
        btnNext: false
      }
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

    handleClose() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: 'sellerListNew',
        query: {
          t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          // backUrl: 'compensationTrack'
        }
      })
    },

    handleDelete() {
      this.$confirm('请确定是否删除当前信息?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DeleteSeller({ fx_seller_id: this.statusObject.detailId }).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '删除成功'
              })
              this.handleClose()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {})
    },
    // 0 是保存
    handleSubmit() {
      this.$refs.AddSellerListNewDetail.submitApply(0)
    },
    // 在已审核数据点提交，是保存并提交
    handleSubmitApply() {
      this.$refs.AddSellerListNewDetail.submitApply(1)
    },

    // 1是保存并提交 保存并提交审批
    handleSaveAndSubmit() {
      this.$refs.AddSellerListNewDetail.submitApply(1)
    }

  }
}
</script>
<style scoped>
</style>
