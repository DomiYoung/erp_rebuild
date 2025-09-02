<template>
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="8">
                  <el-button v-waves class="filter-item ml_10 hasIcon-btn color333" size="mini" type="default" @click="closeCurrentPage">返回</el-button>
                  <el-button
                    icon="el-icon-edit"
                    class="filter-item ml_10 hasIcon-btn color333"
                    size="mini"
                    @click="goToEditDetail">去编辑</el-button>
                </el-col>
                <el-col :span="8" class="el-dropdown-container">
                  <div class="flex_center_center"></div>
                </el-col>
                <el-col :span="8">
                  <div class="flex_end_center pd0_5">
                  </div>
                </el-col>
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
              <CreateCategoryBoxComponent ref="CreateCategoryBoxComponent" :order-flag="orderFlag" :obj-data="activeTableRow" />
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
import lowCodeApis from '@/api/commonPage/commonForm'
import CreateCategoryBoxComponent from './components/CreateCategoryBoxComponent' // 查看明细
import { deepClone } from '@/utils/index'
export default {
  name: 'ViewCategoryBoxDetail',
  directives: { waves },
  components: {
    CreateCategoryBoxComponent
  },
  props: {
    // height: {
    //   type: Number
    // }
  },
  data() {
    return {
      activeTableRow: {},
      detailId: this.$route.query.id,
      backPath: this.$route.query.backPath,
      orderFlag: 3, // 区分新增编辑或者查看 1 新增 2 修改 3 查看
      loading: false
    }
  },
  provide() {
    return {
    }
  },
  computed: {
    visitedViews() {
      return this.$store.state.tagsView.visitedViews
    }
  },
  watch: {},
  created() {
    if (this.orderFlag === 3 && this.$route.query.id) this.getDetail()
  },
  mounted() {

  },
  methods: {
    deepClone,

    /**
     * @description: 请求详情
     * @param {type}
     * @return {type}
     */
    getDetail() {
      this.loading = true
      const queryData = {
        DocModel: 'JDCategoryGoods',
        queryName: 'GetJDCategoryGoods',
        id: this.detailId
      }
      const params = {
        module: 'recon',
        params: { ...queryData }
      }
      lowCodeApis.GetDocumentById({ ...params }).then(response => {
        this.loading = false
        if (+response.data.res_status_code === 0) {
          this.editRoute(response.data.res_content.info.id)
          const info = deepClone(response.data.res_content.info)
          this.$set(this, 'activeTableRow', info)
          this.detailId = response.data.res_content.info.id
          this.$forceUpdate()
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
        backPath: this.$route.query.backPath,
        type: this.$route.query.type,
        id: Id,
        parent_t: this.$route.query.parent_t,
        t: this.$route.query.t
      }
      window.history.pushState({}, '', '/#' + link)
      route.fullPath = link
      // this.$store.dispatch('editVisitedViews', route)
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
    },

    /**
     * @description: 去编辑
     * @param {*}
     * @return {*}
     */
    goToEditDetail() {
      this.$router.push({
        path: 'createCategoryBox',
        query: {
          id: this.activeTableRow.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 2, // 1 新增 2 修改 3 查看
          backPath: 'categoryBoxTableList'
        }
      })
    }

  }
}
</script>
<style lang="scss" scoped>
.border-right-container{
  padding: 20px;
}
</style>
