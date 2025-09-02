<template>
  <div class="">
    <CommonPage
      ref="commonPage"
      :slots-form-data="slotsFormData"
      :is-custom-back-path="true"
      module-prop="bsc"
      doc-model-prop="VisitRelationTables"
      custom-back-path="/bsc/commonList/VisitRelation/VisitRelationTables"
      @getFormThisData="getFormThisData"
      @getDocumentPageListData="getDocumentPageListData"
    >
      <template slot="netWorkSlot">
        <div v-show="$route.query.type!==1">
          <div class="filter-wrapper">
            <el-input v-model.number="netWorkQuery.Level" :min="0" placeholder="请输入层级" type="number" filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-button icon="el-icon-search" type="search" class="filter-item" @click="handleFilter"/>
          </div>
          <JJVisNetwork :nodes-array="nodesArray" :edges-array="edgesArray" :is-custom-route="true" :custome-route-params="{route: '/bsc/commonForm/system/VisitRelationTables'}" />
        </div>
      </template>
    </CommonPage>
  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import api from '@/api/commonPage/commonForm.js'
import waves from '@/directive/waves' // W

export default {
  name: 'VisitRelationTables',
  components: {
    CommonPage
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      testFormData: {},
      slotsFormData: {}, // testFormData副本
      flagType: null,
      listQuery: {
        page_size: 50,
        page_no: 1
      },
      netWorkQuery: {
        Level: 3
      },
      list: [],
      total: 0,
      field_conf: {
        function_method: 'VisitRelationTables.table_relation_tbl.GetPageList'
      },
      listLoading: false,
      nodesArray: Object.freeze([]),
      edgesArray: Object.freeze([])
    }
  },
  mounted() {

  },
  created() {
    if (this.$route.query.type !== 1) {
      console.log('111111')
      this.handleFilter()
    }
  },
  destroyed() {},
  methods: {
    handleFilter() {
      const id = this.$route.query.id
      api.GetDocumentTablesNodeRelationInfo({ params: { DocModel: 'VisitRelationTables', id, Level: this.netWorkQuery.Level }}).then(res => {
        if (res.data.res_status_code === '0') {
          this.nodesArray = res.data.res_content.nodesArray
          this.edgesArray = res.data.res_content.edgesArray
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message, duration: '5000'
          })
        }
      })
    },
    getFormThisData(data) {},
    getDocumentPageListData(data) {
      if (data) {
        this.list = data.list
        this.total = data.total
        this.field_conf = data.field_conf
        this.flagType = data.flagType
      }
    }
  }
}
</script>
<style lang='scss' scoped>
.filter-wrapper {
  margin-top: 15px;
}
</style>
