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
        doc-model-prop="Brand"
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

  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import AdvancedSearch from '@/components/AdvancedSearch'
import BottomPopover from '@/components/BottomPopover'
import CommonTable from '@/components/CommonTable'
export default {
  name: 'ProductBrandList',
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
      activeTableRow: {}
    }
  },
  methods: {
    // 详情
    toDetail() {
      this.$router.push({
        path: '/product/brandDetail',
        query: {
          t: +new Date(),
          backUrl: 'brandList',
          id: this.activeTableRow.id,
          type: '2'
        }
      })
    },
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    }
  }
}
</script>
