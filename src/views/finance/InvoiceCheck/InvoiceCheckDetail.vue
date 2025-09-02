<template>
  <!-- 核对明细   -->
  <div class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="8">
                  <el-button v-waves class="filter-item ml_10 hasIcon-btn color333" size="mini" type="default" @click="closeCurrentPage">返回</el-button>
                  <el-button
                    :loading="handelRefreshLoading"
                    size="mini"
                    type="primary"
                    @click="handelRefreshData()">刷新数据</el-button>
                  <el-button
                    v-waves
                    :loading="exportFlag"
                    type="primary"
                    size="mini"
                    @click="handleExport()"
                  >导出</el-button>
                </el-col>
                <el-col :span="8" class="el-dropdown-container"/>
                <el-col :span="8">
                  <div class="flex_end_center pd0_5">
                  </div>
                </el-col>
              </el-row>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="right-align-center"/>
          </div>
        </el-row>
      </div>
      <div class="body">
        <el-card>
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <InvoiceCheckDetailinfo
                ref="InvoiceCheckDetailinfo"
                @OpenHandelRefreshLoading="OpenHandelRefreshLoading"
                @CloseHandelRefreshLoading="CloseHandelRefreshLoading"

              />
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="border-left">
              <DetailMultiTabsContainer
                v-if="detailId"
                :id="detailId"
                :log-detail-type="'nc_invoice_check_detail_tbl'"
                :is-show-tabs="true"
                :is-custom="true"
                :is-low-code-type="true"
                :log-data="logData"
                :active-name="activeName"
                :is-show-sp-btn="false"
                :need-show-tab-name="needShowTabName"
                parent-component-name="ViewFreightApproval"
                log-type="nc_invoice_check_tbl"
              >
                <template slot="tab_body"></template>
              </DetailMultiTabsContainer>
            </el-col>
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
import InvoiceCheckDetailinfo from './components/InvoiceCheckDetailinfo' // 查看明细
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import Apis from '@/api/commonPage/commonList.js'
import { exportBlob } from '@/utils/index'
export default {
  name: 'InvoiceCheckDetail',
  directives: { waves },
  components: {
    DetailMultiTabsContainer,
    InvoiceCheckDetailinfo
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeTableRow: {},
      detailId: this.$route.query.id,
      handelRefreshLoading: false,
      loading: true,
      exportFlag: false,
      needShowTabName: ['operationLog'],
      activeName: 'approveAndComment',
      logData: {
        listQuery: {
          page_size: 20,
          page_no: 1,
          key: this.$route.query.id,
          table: 'nc_invoice_check_tbl',
          serviceCode: 'nc'
        }
      }
    }
  },

  watch: {},
  created() {
  },
  mounted() {

  },
  methods: {
    exportBlob,
    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'invoiceCheckTableList',
        query: {
          t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
        }
      })
    },

    /**
     * @description: 刷新数据  对当前jy级别进行核对数据
     * @param {*}
     * @return {*}
     */

    handelRefreshData() {
      this.$refs.InvoiceCheckDetailinfo.handelRefreshData()
    },

    /**
     * @description: 刷新数据loading
     * @param {*}
     * @return {*}
     */

    OpenHandelRefreshLoading() {
      this.handelRefreshLoading = true
    },

    CloseHandelRefreshLoading() {
      this.handelRefreshLoading = false
    },

    /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    handleExport() {
      this.exportFlag = true
      const params = {
        docModel: 'NcInvoiceCheck',
        queryName: 'NcInvoiceCheckTrades',
        Query: {
          master_id: this.detailId
        }
      }
      const paramsObj = {
        module: 'nc',
        params: { ...params }
      }

      Apis.ExportDocumentList(paramsObj).then((res) => {
        this.exportFlag = false
        this.exportBlob(res)
      })
    }

  }
}
</script>
<style lang="scss" scoped>
.hlDetail-card-class.padding-10-container.app-container {
  overflow: auto;
  & /deep/.tableStyle3 {
    max-height: 100% !important;
  }
  /deep/.el-tabs {
    /deep/.el-form-item--mini .el-form-item__content {
      line-height: 28px;
    }
  }
}
</style>
