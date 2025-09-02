<template>
  <div class="container">
    <div class="table-wrapper">
      <CommonList
        ref="commonList"
        :is-show-contextmenu="true"
        :table-height="
          visible
            ? 'calc(100vh - ' + (bottomPopoverHeight + 200) + 'px)'
            : '72vh'
        "
        module-prop="erp"
        doc-model-prop="ChangeApply"
        @handleGetListCb="handleGetListCb"
        @openListLoading="openListLoading"
      >
        <template slot="tableListSlots">
          <CommonTable
            ref="commonTable1"
            :list="list"
            :total="total"
            :list-loading="listLoading"
            :height="
              visible
                ? 'calc(100vh - ' + (bottomPopoverHeight + 200) + 'px)'
                : '72vh'
            "
            :field-conf="field_conf"
            @refresh="getList"
            @rowClick="rowClick"
            @rightMenuOperation="rightMenuOperation"
          >
            <template slot-scope="slotProps" :slot="'apply_no'">
              <el-link
                type="primary"
                style="line-height:16px;vertical-align: baseline;"
                @click="toDetail(slotProps.row)"
              >
                {{ slotProps.row.apply_no }}
              </el-link>
            </template>
          </CommonTable>
        </template>
      </CommonList>
    </div>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-document"
          @click.native="toDetail(activeTableRow)"
        >
          <span>查看</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import AdvancedSearch from '@/components/AdvancedSearch'
import BottomPopover from '@/components/BottomPopover'
import CommonTable from '@/components/CommonTable'
import Contextmenu from '@/components/Contextmenu'
import { objChangeOrderMap } from "@/utils/goodsFile/goodsFile.js";
export default {
  name: 'ProductSeriesList',
  components: {
    AdvancedSearch,
    CommonList,
    BottomPopover,
    CommonTable,
    Contextmenu
  },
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
      field_conf: {},
      ...objChangeOrderMap,
    }
  },
  mounted() {
    const { business_type = '' } = this.$route.query
    if (business_type) {
      this.$refs['commonList'].listQuery.business_type = business_type
    }
  },
  methods: {
    // 打开查询时的列表loading
    openListLoading() {
      this.listLoading = true
    },
    // 回调
    handleGetListCb(data) {
      this.field_conf = data.fieldConf
      this.total = data.total
      this.list = data.list
      // 查询需重置分页
      if (this.$refs['commonList'].listQuery.page_no === 1) {
        this.$refs['commonTable1'].listQuery.page_no = 1
        this.listLoading = false
      } else {
        this.listLoading = false
      }
    },
    /**
     * @description: 点击当前行操作
     * @param {*} childProps
     * @return {*}
     */
    rowClick(childProps) {
      const { row } = childProps
      this.activeTableRow = row
    },
    // 右键操作
    rightMenuOperation(data) {
      // 右键点击打开菜单
      const { row, column, event } = data
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    getList(data = {}) {
      this.$refs.commonList && this.$refs.commonList.getList(data)
    },
    // 详情
    toDetail(row) {
      const obj = {
          t: +new Date(),
          backPath: 'changeOrderList',
          order_id: row.id,
          type: '2'
        }
      obj.routerPermissionName = this.routerPermissionName[row.business_type] || 'changeOrderDetail'
      this.$router.push({
        path: '/product/changeOrderDetail',
        query: obj
      })
    }
  }
}
</script>
