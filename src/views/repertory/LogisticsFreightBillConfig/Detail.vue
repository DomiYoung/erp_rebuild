<template>
  <div>
    <CommonPage
      ref="commonPage"
      :is-custom-back-path="true"
      doc-model-prop="LogisticsFreightBillConfig"
      custom-back-path="/nc/commonList/repertory/LogisticsFreightBillConfig"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <template slot="tableItemsSlots">
        <el-tabs v-model="activeName" type="card" @tab-click="handleClick">
          <el-tab-pane
            v-for="(item, index) in activeNameList"
            :key="index"
            :label="item.label"
            :name="item.name"
          >
            <el-row v-if="activeName !== 'srmMent' && activeName !== 'resultMent'">
              <Search
                ref="Search"
                :active-name="activeName"
                @search="handleFilter"
                @upload="uploadHandle"
              />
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
          </el-tab-pane>
        </el-tabs>
      </template>
    </CommonPage>
  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import CommonTable from '@/components/CommonTable'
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
        page_no: 1,
        master_id: this.$route.query.id
      },
      activeName: 'result',
      activeNameList: [
        {
          name: 'result',
          label: '对账结果'
        },
        {
          name: 'statement',
          label: '对账单汇总'
        },
        {
          name: 'adjustment',
          label: '调整单汇总'
        },
        {
          name: 'resultMent',
          label: '对账结果汇总'
        },
        {
          name: 'srmMent',
          label: 'SRM汇总'
        }
      ],
      logisticCompanysList: [] // 物流公司

    }
  },
  created() {
    this.listLoading = true
  },
  methods: {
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
      this.listQuery.brand_code = this.listQuery.brand_no
      this.listQuery.logistics_code = this.listQuery.logistics_name
      this.listQuery.page_no = 1
      this.getList()
    },
    // 公共方法：构造分页查询参数
    buildPageQueryParams(activeName, listQuery) {
      const pageInfo = {
        page_size: listQuery.page_size,
        page_no: listQuery.page_no
      }
      const queryNames = {
        'result': 'GetLogisticsFreightBillList',
        'statement': 'GetLogisticsFreightSettlementList',
        'adjustment': 'GetLogisticsFreightDiffList',
        'resultMent': 'GetLogisticsFreightToResultList',
        'srmMent': 'GetLogisticsFreightToSRMList',
      }
      return {
        module: 'nc',
        params: {
          docModel: 'LogisticsFreightBillConfig',
          queryName: queryNames[activeName],
          ...pageInfo,
          query: listQuery
        }
      }
    },
    handleClick() {
      this.listQuery.logistics_code = ''
      this.listQuery.brand_code = ''
      this.listQuery.no = ''
      this.list = []
      this.getList()
    }
  }
}
</script>
<style lang='scss' scoped>
</style>
