<template>
  <div class="">
    <!-- :slot-del-ids="[1,2]" -->
    <CommonPage
      ref="commonPage"
      :slots-form-data="slotsFormData"
      :is-custom-back-path="true"
      module-prop="recon"
      doc-model-prop="DFAdJustMent"
      custom-back-path="/recon/commonList/DFAdJustList/DFAdJustMent"
      old-detail-list="oldDetailList"
      new-detail-list="newDetailList"
      @getFormThisData="getFormThisData"
      @getDocumentPageListData = "getDocumentPageListData"
    >

      <template slot="tableItemsSlots">
        <CommonTable
          :list="list"
          :list-query="listQuery"
          :field-conf="field_conf"
          :field-conf-method ="field_conf.function_method"
          :total="total"
          :list-loading="listLoading"
          height="72vh"
          @refresh="getList"
        >
          <template slot="exception_status" slot-scope="scope">
            <tag :scene="scope.row.exception_status_style">{{ scope.row.exception_status_name }}</tag>
          </template>
        </CommonTable>
      </template>

    </CommonPage>

  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive

import _ from 'lodash'
export default {
  name: 'DFAdJustMentForm',
  components: {
    CommonPage,
    CommonTable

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
      list: [],
      total: 0,
      field_conf: {
        function_method: 'DFAdJustMent.df_adjustment_detail_tbl.GetPageList'

      },
      listLoading: false

    }
  },
  computed: {

  },
  watch: {

  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {

  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前

  destroyed() {},
  methods: {

    /**
     * @description: 获取子组件form对象
     * @param {*}
     * @return {*}
     */
    getFormThisData(data) {
      console.log('getFormThisData data', data)
    },
    getList(val) {
      const { method = '', listQuery } = val
      const formInstance = this.$refs['commonPage']
      console.log('0000')
      console.log(formInstance)
      formInstance.listQuery = { ...listQuery, ...this.listQuery }
      const id = this.$route.query.id
      formInstance.getDetailList(id, 0)
    },

    getDocumentPageListData(data) {
      if (data) {
        this.list = data.list
        this.total = data.total
        // this.field_conf = data.field_conf
        this.flagType = data.flagType
        console.log(data, 'refresh1')
      }
    }

  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>

</style>
