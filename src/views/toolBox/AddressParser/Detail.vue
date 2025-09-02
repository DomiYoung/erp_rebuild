<template>
  <div class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="8">
                  <el-button v-waves class="filter-item ml_10 hasIcon-btn color333" size="mini" type="default" @click="closeCurrentPage">返回</el-button>
                </el-col>
                <el-col :span="8" class="el-dropdown-container">
                  <div class="flex_center_center"></div>
                </el-col>
                <el-col :span="8">
                  <div class="flex_end_center pd0_5">
                </div></el-col>
              </el-row>
            </el-col>
            <el-col v-if="orderFlag>1" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="right-align-center"/>
          </div>
        </el-row>
      </div>
      <div class="body">
        <el-card>
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19" class="border-right-container">
              <CommonTable
                :list="list"
                :list-query="listQuery"
                :field-conf="field_conf"
                :total="total"
                :list-loading="listLoading"
                :height="'70vh'"
                style="padding-top: 10px"
                @refresh="getList"
              />
            </el-col>
            <el-col v-if=" +orderFlag === 3" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="border-left"/>
          </el-row>
        </el-card>
      </div>
      <div class="footer"></div>
    </div>
  </div>
</template>
<script>
import '@/styles/brandTarget/index.scss'
import waves from '@/directive/waves' // Waves directive
import Apis from '@/api/commonPage/commonList.js'
import CommonTable from '@/components/CommonTable'
export default {
  name: 'Detail',
  directives: { waves },
  components: {
    CommonTable
  },
  props: {

  },
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1,
        MasterId: +this.$route.query.id
      },
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      backPath: this.$route.query.backPath,
      orderFlag: 3 // 区分新增编辑或者查看 1 新增 2 修改 3 查看

    }
  },

  computed: {
    visitedViews() {
      return this.$store.state.tagsView.visitedViews
    }

  },
  watch: {},
  created() {
    this.getList()
  },
  mounted() {
  },
  methods: {

    /**
     * @description: 查询方法
     * @param {type}
     * @return {type}
     */

    getList() {
      this.listLoading = true
      const { page_size, page_no, ...Query } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const paramsObj = {
        module: 'erp',
        params: {
          DocModel: 'SmartAddress',
          queryName: 'GetSmartAddressDetailList',
          Query,
          ...PageInfo
        }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.list = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
        .finally(() => {
          this.listLoading = false
        })
    },

    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      const latestView = this.visitedViews.slice(-1)[0]
      if (this.backPath) {
        this.$router.push({
          path: this.backPath,
          query: {
            t: +new Date()
          }
        })
      } else {
        if (latestView) {
          this.$router.push(latestView)
        } else {
          this.$router.push('/')
        }
      }
    }

  }
}
</script>
<style lang="scss" scoped>
.border-right-container{
  padding: 20px;
}
</style>
