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
        module-prop="erp"
        doc-model-prop="ProductSeries"
        @listRowClick="listRowClick"
        @rightMenuOperation="rightMenuOperation"
      >
        <template slot="contextMenuListSlots">
          <el-dropdown-item
            size="mini"
            icon="el-icon-document"
            @click.native="toDetail()"
          >
            <span>查看</span>
          </el-dropdown-item>
        </template>
      </CommonList>
    </div>
    <div slot="listCustomeSlot">
      <BottomPopover
        v-if="visible"
        ref="BottomPopover"
        :visible.sync="visible"
        :height.sync="bottomPopoverHeight"
        :client-height.sync="clientHeight"
      >
        <div slot="header">
          详情
        </div>
        <div slot="body">
          <div class="detail-wrapper">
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
            >
              <!-- sku编号 -->
              <template slot="goods_no" slot-scope="scope">
                <div class="flex_between_center">
                  <span>{{ scope.row.goods_no }}</span>
                  <i v-if="scope.row.approval_result==1" class="el-icon-success minuscolor" title="已审核并推送nc"></i>
                </div>
              </template>

            </CommonTable>
          </div>
        </div>
      </BottomPopover>
    </div>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import AdvancedSearch from '@/components/AdvancedSearch'
import BottomPopover from '@/components/BottomPopover'
import CommonTable from '@/components/CommonTable'
import commonApi from '@/api/commonPage/commonList'
export default {
  name: 'ProductSeriesList',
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
      module: 'erp'
    }
  },
  methods: {
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    // 详情
    toDetail() {
      this.$router.push({
        path: '/product/productSeriesDetail',
        query: {
          t: +new Date(),
          backUrl: 'spuList',
          id: this.activeTableRow.id,
          type: '2'
        }
      })
    },
    listRowClick(data) {
      this.activeTabRow = data.row
      this.getDetailList(this.activeTabRow.id)
      this.visible = true
    },
    getDetailList(id) {
      const data = {
        module: this.module,
        params: { DocModel: 'SKU', queryname: 'GetSKUDetail', Query: { series_id: id }}
      }
      commonApi.GetDocumentPageList(data).then(res => {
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
    }
  }
}
</script>
