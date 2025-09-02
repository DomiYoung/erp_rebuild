<template>
  <div class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="8">
                  <el-button v-waves :loading="bar" class="primary-btn" type="primary" round @click="submitApply()">保存</el-button>
                  <el-button v-waves class="color333" round @click="handleClose()">取消</el-button>
                </el-col>
                <el-col :span="8" class="el-dropdown-container">
                  <div class="flex_center_center" ></div>
                </el-col>
                <el-col :span="8">
                  <div class="flex_end_center pd0_5" ></div>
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
              <AddCompensationTrackDetail ref="AddCompensationTrackDetail" :save-loading.sync="bar" />
            </el-col>
          </el-row>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script>
import waves from '@/directive/waves' // Waves directive
import numberPrecision from 'number-precision'
import AddCompensationTrackDetail from './commponent/AddCompensationTrackDetail' // 创建订单
// import { deepClone } from '@/utils/index'
import {
  GetPromotionDetailPageTurning // 赔付追踪列表详情
} from '@/api/compensation/CompensationTrack'
export default {
  name: 'AddCompensationTrack',
  components: {
    // 组件的引用
    AddCompensationTrackDetail
  },
  directives: {
    waves
  },
  props: {
    // 父辈向子辈传参
  },
  data() {
    return {
      bar: false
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
    if (this.$route.query.id) {
      this.getDetail(this.$route.query.id, 0)
    }
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  methods: {
    // 方法

    getDetail(id, offset = 0) {
      GetPromotionDetailPageTurning({
        id: this.$route.query.id,
        offset
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.$refs.AddCompensationTrackDetail.form = response.data.res_content.info
          // this.$refs.AddCompensationTrackDetail.id = response.data.res_content.info.id
          this.$refs.AddCompensationTrackDetail.src_no_disabled = true
          this.$refs.AddCompensationTrackDetail.file_list = response.data.res_content.info.file_list
          this.$refs.AddCompensationTrackDetail.tableData = response.data.res_content.info.detail_list
          this.$refs.AddCompensationTrackDetail.tableData.forEach(item => {
            item.ctual_quantity = item.after_sales_num
          })
          this.$refs.AddCompensationTrackDetail.tableData.forEach(item => {
            for (const key in item) {
              item[key] = {
                value: item[key],
                edit: false
              }
            }
          })
          // this.$refs.AddCompensationTrackDetail.initTableData = deepClone(this.$refs.AddCompensationTrackDetail.tableData)
          // 把第一不参与计算的值设为false
          this.$refs.AddCompensationTrackDetail.firstNocalculation = false
          // 计算一下运费总额
          this.$refs.AddCompensationTrackDetail.freightTotle = 0
          this.$refs.AddCompensationTrackDetail.tableData.forEach(item => {
            if (item.actual_freight.value !== null) {
              this.$refs.AddCompensationTrackDetail.freightTotle = numberPrecision.strip(this.$refs.AddCompensationTrackDetail.freightTotle + item.actual_freight.value)
            }
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    handleClose() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: 'compensationTrack',
        query: {
          t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          // backUrl: 'compensationTrack'
        }
      })
      this.$refs.AddCompensationTrackDetail.form = {}
      this.$refs.AddCompensationTrackDetail.tableData = []
      this.$refs.AddCompensationTrackDetail.file_list = []
    },

    submitApply() {
      this.$refs.AddCompensationTrackDetail.submitApply()
    }
  }
}
</script>
<style scoped>
.form {
  width: 90%;
  margin-left: 30px;
}
.row_3 {
  display: flex;
  flex-direction: row;
  /* justify-content: flex-start; */
  justify-content: space-between;
}
.row_3 div {
  flex: 1;
}
</style>
