<template>
  <div>
    <CommonPage
      ref="commonPage"
      :is-custom-back-path="true"
      doc-model-prop="EstimateExpressFee"
      custom-back-path="/nc/commonList/repertory/EstimateExpressFee"
      @getDocumentByIdData="getDocumentByIdData"

    >
      <template slot="tableItemsSlots">
        <el-tabs v-model="activeName" type="card" @tab-click="handleClick">
          <el-tab-pane v-for="(item, index) in activeNameList" :key="index" :label="item.label" :name="item.name">
            <el-row>
              <Search ref="Search" :active-name="activeName" @search="handleFilter" @upload="uploadHandle"/>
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
import Search from './components/Search'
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
      formdata: {},
      listLoading: false,
      listQuery: {
        page_size: 50,
        page_no: 1
      },
      activeName: 'detail',
      activeNameList: [
        {
          name: 'detail',
          label: '明细'
        },
        {
          name: 'summary',
          label: '汇总'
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
        this.$set(this, 'formdata', data.formValue)
        this.getList()
      }
    },
    /**
    * @description:
    * @param {*}
    * @return {*}
    */
    handleFilter(obj) {
      console.log('获取到的搜索数据', obj)
      this.listQuery = Object.assign(this.listQuery, obj)
      console.log('this.listQuery ', this.listQuery)
      this.listQuery.page_no = 1
      this.getList()
    },

    // 公共方法：构造分页查询参数
    buildPageQueryParams(activeName, listQuery) {
      listQuery.master_id = this.formdata.id

      const pageInfo = {
        page_size: listQuery.page_size,
        page_no: listQuery.page_no
      }
      const docModel = {
        'detail': 'EstimateExpressFee',
        'summary': 'ExpressFeeSummary'
      }
      const queryName = {
        'detail': 'EstimateExpressFeeDetails',
        'summary': 'ExpressFeeSummaryList'
      }
      return {
        module: 'nc',
        params: {
          docModel: docModel[this.activeName],
          queryName: queryName[this.activeName],
          ...pageInfo,
          query: listQuery
        }
      }
    },
    handleClick() {
      this.getList()
    }
  }
}
</script>
<style lang='scss' scoped>

.ExpressFeeError_search {
margin: 10px 0 15px 0;
}
</style>
