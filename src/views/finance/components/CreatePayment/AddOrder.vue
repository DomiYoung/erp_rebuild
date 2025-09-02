<!--
 * @Descripttion: 引用单据
 * @Author: etong
 * @Date: 2022-04-28 17:36:22
 * @LastEditors: WangQi
 * @LastEditTime: 2022-06-17 16:35:35
-->
<template>
  <el-dialog :visible.sync="dialogVisable" :close-on-click-modal="false" :append-to-body="true" :title="titleName" width="1300px">
    <div class="filter-container">
      <span v-if="orderType=='AdSettlementPayment'">
        <el-input v-model.trim="listQuery.provider_name" clearable disabled class="filter-item wth_200" />
        <el-select v-trim v-model="listQuery.hr_id" :remote-method="remoteMethod" remote clearable filterable placeholder="红人昵称" class="filter-item">
          <el-option v-for="item in redList" :key="item.id" :label="item.nick_name" :value="item.id"/>
        </el-select>
        <el-date-picker v-model.trim="listQuery.settlement_date" type="month" placeholder="账期" class="filter-item wth_150" value-format="yyyy-MM" />
      </span>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
    </div>
    <CommonTable
      ref="table"
      :list-query="listQuery"
      :selection="true"
      :total="total"
      :list="list"
      :offset-y="80"
      :field-conf="field_conf"
      :list-loading="listLoading"
      height="500px"
      @refresh="getList"
      @getSelectionData="getSelectionData"
      @handleSelectionChangeAll="handleSelectionChangeAll"/>
    <div slot="footer" class="flex_between_center">
      <el-checkbox v-model.trim="isKeep" :true-label="1" :false-label="0">确定后继续</el-checkbox>
      <div>
        <el-button @click="dialogVisable=false">取消</el-button>
        <el-button size="mini" type="primary" @click="handlerSave">确定</el-button>
      </div>
    </div>
  </el-dialog>
</template>
<script>
import waves from '@/directive/waves'
import CommonTable from '@/components/CommonTable'
import { GetSettlementListForPaymentOrder } from '@/api/finance'
import { GetCelebrityByCondition } from '@/api/common'
export default {
  name: 'AddOrder',
  components: {
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    // 父组件
    orderType: {
      type: String,
      default: ''
    },
    // 查询参数
    filter_query: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      listQuery: {
        page_no: 1,
        page_size: 50
      },
      titleName: '',
      multipleSelection: Object.freeze([]),
      field_conf: {},
      total: 0,
      list: Object.freeze([]),
      listLoading: false,
      dialogVisable: false,
      redList: [],
      isKeep: false,
      module: 'hr',
      docModel: '',
      queryName: '',
      check_ids: '', // 已引用单据ids参数
      current_id: '' // 引用明细列表ids
    }
  },
  mounted() {
    this.getInfo()
  },
  methods: {
    handleOpen() {
      if (this.orderType == 'AdSettlementPayment') {
        this.titleName = '广告结算单'
        this.check_ids = 'business_ids'
        this.current_id = 'id'
      }
      this.dialogVisable = true
      this.listQuery = {
        page_no: 1,
        page_size: 50
      }
      this.$nextTick(() => {
        this.listQuery = Object.assign(this.listQuery, this.filter_query)
        this.getList()
      })
    },
    getInfo() {
    },
    getList(data) {
      this.list = []
      this.total = 0
      if (data && data.tableListQuery) var tableListQuery = data.tableListQuery
      const listQuery = Object.assign(this.listQuery, tableListQuery)
      this.listLoading = true
      GetSettlementListForPaymentOrder({ ...listQuery }).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          this.list = res.data.res_content.data_list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    remoteMethod(query) {
      if (query !== '') {
        GetCelebrityByCondition({
          nick_name: query
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$set(this, 'redList', res.data.res_content)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getSelectionData(val) { this.multipleSelection = val },
    handleSelectionChangeAll(val) { this.multipleSelection = val },
    handlerSave() {
      this.$emit('getOrderData', this.multipleSelection)
      if (this.isKeep) {
        const idList = this.listQuery[this.check_ids] && this.listQuery[this.check_ids].split(',') || []
        this.multipleSelection && this.multipleSelection.forEach(item => {
          if (item[this.current_id]) {
            idList.push(item[this.current_id])
          }
        })
        this.listQuery[this.check_ids] = [...new Set(idList)].join(',')
        console.log(idList)
        this.getList()
      } else {
        this.dialogVisable = false
      }
    }
  }
}
</script>
<style lang='scss' scoped>
/deep/.tableStyle3 {
  th:first-child .cell span{
    padding: 0;
  }
  .el-table__cell:first-child .cell{
    padding-left: 5px !important;
  }
}
</style>
