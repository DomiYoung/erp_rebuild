<template>
  <div>
    <CommonPage
      ref="commonPage"
      :is-custom-back-path="true"
      doc-model-prop="ExpressFeeError"
      custom-back-path="/nc/commonList/repertory/ExpressFeeError"
      @getDocumentByIdData="getDocumentByIdData"
      @handleInitCb="handleInitCb"
    >
      <template slot="tableItemsSlots">
        <el-row>
          <Search ref="Search" active-name="error" @search="handleFilter" @upload="uploadHandle"/>
        </el-row>
        <CommonTable
          ref="commonTable2"
          :list="list"
          :total="total"
          :field-conf="fieldConf"
          :list-loading="listLoading"
          height="50vh"
          @refresh="getList"
        />
      </template>
    </CommonPage>
  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import CommonTable from '@/components/CommonTable'
import { addClac } from '@/utils/index'
import Search from '@/views/repertory/EstimateExpressFee/components/Search'
import getListUploadMinix from '@/utils/getListUploadMinix'
export default {
  name: 'ExpressFeeErrorDetail',
  components: {
    CommonPage,
    CommonTable,
    Search
  },
  mixins: [getListUploadMinix],
  props: {
  },
  data() {
    return {
      list: [],
      total: 0,
      fieldConf: {},
      listLoading: false,
      listQuery: {
        page_size: 50,
        page_no: 1
      },
      detailQuery: {}

    }
  },
  created() {
    this.listLoading = true
    const { row } = this.$route.query
    this.detailQuery = JSON.parse(row)
    this.getList()
  },
  methods: {
    addClac,
    handleInitCb(data) {
      data.formValue = this.detailQuery
    },
    getDocumentByIdData(data) {
      if (data) {
        // 获取表格数据
        this.getList()
      }
    },
    /**
* @description:
* @param {*}
* @return {*}
*/
    handleFilter(obj) {
      this.listQuery = Object.assign(this.listQuery, obj)
      this.listQuery.page_no = 1
      this.getList()
    },
    buildPageQueryParams(activeName, listQuery) {
      const { financial_month, logistics_code, error_type, warehouse_no } = this.detailQuery
      listQuery.financial_month = financial_month
      listQuery.logistics_code = logistics_code
      listQuery.error_type = error_type
      listQuery.warehouse_no = warehouse_no
      const pageInfo = {
        page_size: listQuery.page_size,
        page_no: listQuery.page_no
      }
      return {
        module: 'nc',
        params: {
          docModel: 'ExpressFeeError',
          queryName: 'ExpressFeeErrorDetail',
          ...pageInfo,
          query: listQuery
        }
      }
    }
  }
}
</script>
<style lang='scss' scoped>

.ExpressFeeError_search {
 margin: 10px 0 15px 0;
}
</style>
