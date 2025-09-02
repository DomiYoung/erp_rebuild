<!-- 供应商货品 -->
<template>
  <div class="container">
    <div class="table-wrapper">
      <CommonList ref="commonList" :is-show-contextmenu="false" :table-height="visible?'calc(100vh - '+(bottomPopoverHeight+200)+'px)':'72vh'" module-prop="erp" doc-model-prop="PurchaseSupplierGoods" @listRowClick="listRowClick" >
        <template slot="listTopRightOprSlots">
          <el-button class="filter-item" icon="el-icon-download" @click="handleDownLoad">导出</el-button>
        </template>
      </CommonList>
    </div>
    <div slot="listCustomeSlot">
      <BottomPopover v-if="visible" ref="BottomPopover" :visible.sync="visible" :height.sync="bottomPopoverHeight" :client-height.sync="clientHeight">
        <div slot="header">
          详情
        </div>
        <div slot="body">
          <div class="detail-wrapper">
            <CommonTable
              ref="commonTable"
              :list="detailsList"
              :offset-y="clientHeight-80"
              :height="bottomPopoverHeight-30"
              :total="total"
              :table-key="2"
              :field-conf="detailsFieldConf"
              :list-loading="detailsListLoading"
              :selection="false">
              <!-- <template slot-scope="scope" slot="remark">
                <span>{{ scope.row.remark }}</span>
              </template> -->
            </CommonTable>
          </div>
        </div>
      </BottomPopover>
    </div>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import BottomPopover from '@/components/BottomPopover'
import CommonTable from '@/components/CommonTable'
import Api from '@/api/commonPage/commonList.js'
import waves from '@/directive/waves' // Waves directive
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { number_format, addClac, deepClone, amountFormat } from '@/utils/index'

export default {
  name: 'PurchaseSupplierGoodsList',
  components: {
    CommonList,
    BottomPopover,
    CommonTable
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      docModel: 'PurchaseSupplierGoods',
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        delete_ids: '',
        'company_no': '',
        'dept_id': '',
        'brand_code': '',
        'goods_no': '',
        'goods_name': ''
      },
      module: 'erp',
      visible: false,
      total: 0,
      detailsList: Object.freeze([]),
      bottomPopoverHeight: 200,
      clientHeight: 680,
      detailsFieldConf: {},
      detailsListLoading: false
    }
  },
  mounted() {

  },
  methods: {
    checkPermissionByMeta,
    addClac,
    deepClone,
    number_format,
    amountFormat,
    listRowClick(data) {
      this.visible = true
      this.activeTabRow = deepClone(data.row)
      this.getDetailList(this.activeTabRow.id)
    },
    getDetailList(id) {
      const data = {
        module: this.module,
        params: { DocModel: this.docModel, queryname: 'erp_purchase_supplier_goods_detail_tbl', Query: { id }}
      }
      this.detailsListLoading = true
      Api.GetDocumentPageList(data).then(res => {
        this.detailsListLoading = false
        if (res.data.res_status_code === '0') {
          this.detailsFieldConf = res.data.res_content.field_conf
          this.detailsList = res.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleResetListQuery() {
      this.$refs['commonList'].$refs['JJSearch'].clearQuery()
    },
    handleDownLoad() {
      this.$refs['commonList'].handleExport()
    }
  }
}
</script>
<style lang='scss' scoped>

</style>
