
<template>
  <div class="">
    <CommonList
      ref="commonList"
      module-prop="erp"
      doc-model-prop="PurchaseApplicationYearOrder"
      @openListLoading="openListLoading"
      @handleGetListCb="handleGetListCb"
    >
      <template slot="tableCustomeList">
        <el-table
          v-loading="listLoading"
          ref="table"
          :key="0"
          :data="list"
          height="70vh"
          class="tableStyle2"
          fit
          border
          stripe
          highlight-current-row
          style="width: 100%;"
          header-cell-class-name="headerstyle2">
          <div>
            <template v-for="(item,index) in field_list">
              <el-table-column v-if="index<2" :fixed="item.freeze_type == '' ? false : item.freeze_type" :label="item.field_name" :key="index" :sortable="item.is_sort> 0" :prop="item.field_code" :min-width="item.field_width" :align="item.text_align">
                <template slot-scope="scope">
                  <span >{{ scope.row[item.field_code] }}</span>
                </template>
              </el-table-column>

              <el-table-column v-else :label="item.field_name" :key="index" :prop="item.field_code" :min-width="item.field_width" :align="item.text_align" :sortable="item.is_sort> 0">
                <template slot-scope="scope" >
                  <div class="flex_between_center">
                    <span>申请量:</span>
                    <span v-if="scope.row[item.field_code]">{{ scope.row[item.field_code].ApplicationNum }}</span>
                  </div>
                  <div class="flex_between_center">
                    <span>采购量:</span>
                    <span v-if="scope.row[item.field_code]">{{ scope.row[item.field_code].PurchaseNum }}</span>
                  </div>
                  <div class="flex_between_center">
                    <span>采购入库:</span>
                    <span v-if="scope.row[item.field_code]">{{ scope.row[item.field_code].PurchaseStockinNum }}</span>
                  </div>
                </template>
              </el-table-column>
            </template>
          </div>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination

export default {
  name: 'AnnualPurchaseRequisition',
  components: {
    CommonList,
    Pagination
  },
  props: {
  },
  data() {
    return {
      activeTableRow: {},
      total: 0,
      list: [],
      listQuery: {
        page_no: 1,
        page_size: 50
      },
      field_list: [],
      listLoading: false
    }
  },
  methods: {
    getList() {
      const data = {
        tableListQuery: this.listQuery
      }
      this.$refs.commonList.getList(data)
    },
    // 打开查询时的列表loading
    openListLoading() {
      this.listLoading = true
    },
    // 回调
    handleGetListCb(data) {
      this.field_list = data.fieldConf.field_list
      this.total = data.total
      this.list = data.list
      this.listLoading = false
    }
  }
}
</script>
<style lang='scss' scoped>

</style>
