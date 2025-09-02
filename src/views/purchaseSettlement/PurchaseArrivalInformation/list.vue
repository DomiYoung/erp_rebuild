<template>
  <div class="">
    <div>
      <CommonList ref="commonList" module-prop="erp" doc-model-prop="PurchaseArrivalInformation" @listRowClick="listRowClick" @rightMenuOperation="rightMenuOperation">
        <template slot="contextMenuListSlots">
          <el-dropdown-item
            size="mini"
            icon="el-icon-document"
            @click.native="toDetail()"
          >
            <span>详情</span>
          </el-dropdown-item>
        </template>
      </CommonList>
    </div>
    <div slot="listCustomeSlot">
      <BottomPopover v-if="visible" ref="BottomPopover" :visible.sync="visible" :height.sync="bottomPopoverHeight" :client-height.sync="clientHeight">
        <div slot="header">详情</div>
        <div slot="body" class="table-wrapper ladder-table">
          <CommonTable
            ref="commonTable"
            :list="detailsList"
            :offset-y="clientHeight - 80"
            :height="bottomPopoverHeight - 30"
            :total="total"
            :table-key="2"
            :field-conf="detailsFieldConf"
            :list-loading="detailsListLoading"
            :selection="false"
        /></div>
      </BottomPopover>
    </div>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import CommonTable from '@/components/CommonTable'
import BottomPopover from '@/components/BottomPopover'
import commonApi from '@/api/commonPage/commonList'
import { number_format } from '@/utils/index'
export default {
  name: 'PurchaseArrivalInformationList',
  components: {
    CommonList,
    BottomPopover,
    CommonTable
  },
  props: {},
  data() {
    return {
      number_format,
      activeTableRow: {},
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      },
      module: 'erp',
      multipleSelection: [],
      visible: false,
      activeTabName: 'details',
      total: 0,
      detailsList: [],
      detailsListLoading: false,
      detailsFieldConf: {},
      bottomPopoverHeight: 200,
      clientHeight: 680
    }
  },
  methods: {
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    listRowClick({ row }) {
      this.getDetailList(row)
    },
    getDetailList(row) {
      this.visible = true
      const queryData = {
        module: 'erp',
        params: {
          docModel: 'PurchaseArrivalInformation',
          queryName: 'PurchaseArrivalInformationDetail',
          query: {
            'id': row.id

          }
        }
      }
      this.detailsListLoading = true
      commonApi.GetDocumentPageList(queryData).then(response => {
        this.detailsListLoading = false
        if (+response.data.res_status_code === 0) {
          this.detailsFieldConf = response.data.res_content.field_conf
          this.detailsList = response.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    toDetail() {
      this.$router.push({
        path: '/purchaseSettlement/purchaseArrivalInformationDetail',
        query: {
          type: 3,
          id: this.activeTableRow.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backPath: this.$route.path
        }
      })
    }

  }
}
</script>
<style lang='scss' scoped>

</style>
