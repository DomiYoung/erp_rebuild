<template>
  <el-dialog :visible.sync="dialogVisable" :close-on-click-modal="false" :append-to-body="true" title="待采购" width="1000px" top="10vh">
    <div class="filter-container">
      <el-row :gutter="24" type="flex" align="middle">
        <el-col :span="8"><span class="fz-s">货品编码:{{ formdata.oak_goods_no }}</span></el-col>
        <el-col :span="10"><span class="fz-s">货品名称:{{ formdata.goods_name }}</span></el-col>
      </el-row>
    </div>
    <CommonTable
      ref="table"
      :list="list"
      :list-query="listQuery"
      :field-conf="field_conf"
      :total="total"
      :list-loading="listLoading"
      style="padding-top: 10px"
      height="50vh"
      field-conf-method="GetPlannedOrderDetailsMX"
      @refresh="getList"
    />

  </el-dialog>
</template>
<script>

import CommonTable from '@/components/CommonTable'
import Apis from '@/api/commonPage/commonList.js'
import waves from '@/directive/waves'
export default {
  name: 'PurchasedDialog',
  components: {
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    activeRow: {
      type: Object,
      default: Object
    }

  },
  data() {
    return {
      formdata: {},
      list: [],
      listLoading: false,
      dialogVisable: false,
      listQuery: {},
      total: 0,
      field_conf: {}
    }
  },
  watch: {
    activeRow: {
      handler: function(newValue, oldValue) {
        if (newValue) {
          const list = newValue
          this.formdata = Object.assign({}, list)
          this.getList()
        }
      },
      deep: true
    }
  },
  mounted() {

  },
  created() {

  },
  methods: {

    /**
     * @description: 打开弹框
     * @param {*} query
     * @return {*}
     */
    handleOpen() {
      this.dialogVisable = true
    },

    /**
     * @description: 查询
     * @param {*} query
     * @return {*}
     */

    getList() {
      this.listLoading = true
      console.log(this.formdata)
      const queryData = {
        DocModel: 'PlannedOrderDetail',
        'queryName': 'PlannedOrderDetailsMX',
        Query: {
          IsFromPreTransferWarningList: 'Y',
          oak_goods_no: this.formdata.oak_goods_no
        }
      }
      const params = {
        module: 'erp',
        params: { ...queryData }
      }
      Apis.GetList({
        ...params
      }).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }
  }
}
</script>
