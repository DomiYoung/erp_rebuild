<template>
  <div class="container">
    <div class="table-wrapper">
      <CommonList
        ref="commonList"
        :is-show-contextmenu="false"
        :table-height="
          visible
            ? 'calc(100vh - ' + (bottomPopoverHeight + 200) + 'px)'
            : '72vh'
        "
        module-prop="nc"
        doc-model-prop="QuotaApplication"
        @rightMenuOperation="rightMenuOperation"
      >
        <template slot="contextMenuListSlots">
          <el-dropdown-item
            size="mini"
            icon="el-icon-document"
            @click.native="toApplyCustomer()"
          >
            <span>查看客户</span>
          </el-dropdown-item>
          <el-dropdown-item
            v-if="arrStatus.includes(activeTableRow.status)&&activeTableRow.quota_status===1"
            size="mini"
            icon="el-icon-document"
            @click.native="toDetail()"
          >
            <span>授信续签</span>
          </el-dropdown-item>
        </template>
      </CommonList>
    </div>

  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import AdvancedSearch from '@/components/AdvancedSearch'
import BottomPopover from '@/components/BottomPopover'
import CommonTable from '@/components/CommonTable'
export default {
  name: 'CreditApplyList',
  components: { AdvancedSearch, CommonList, BottomPopover, CommonTable },
  data() {
    return {
      visible: false,
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      LabelList: [],
      brandList: [],
      activeNames: ['1'],
      properties: {},
      baseInfo: {
        provider_credit_change_status: []
      },
      bottomPopoverHeight: 200,
      clientHeight: 680,
      detailsList: Object.freeze([]),
      detailsFieldConf: {},
      detailsListLoading: false,
      activeTableRow: {},
      arrStatus: [4]
    }
  },
  methods: {
    toApplyCustomer() {
      const { archive_name, shop_no } = this.activeTableRow
      this.$router.push({
        path: '/finance/creditCustomerList',
        query: {
          t: +new Date(),
          archive_name,
          shop_no
        }
      })
    },
    // 详情
    toDetail() {
      const { quota_start_time, quota_end_time } = this.activeTableRow
      if (new Date().getTime() > new Date(quota_start_time).getTime() && new Date().getTime() < new Date(quota_end_time).getTime()) {
        this.$confirm(`该客户尚在正常合作，确认续签则终止之前合同?`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.$router.push({
            path: '/finance/creditApplyDetail',
            query: {
              t: +new Date(),
              backUrl: this.$route.path,
              master_id: this.activeTableRow.master_id,
              renewal: true,
              type: '2'
            }
          })
        }).catch(() => {
          this.$message({
            type: 'info',
            message: `已取消续签`
          })
          this.customerAuditLoading = false
        })
      } else {
        this.$router.push({
          path: '/finance/creditApplyDetail',
          query: {
            t: +new Date(),
            backUrl: this.$route.path,
            master_id: this.activeTableRow.master_id,
            renewal: true,
            type: '2'
          }
        })
      }
    },

    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    }
  }
}
</script>
