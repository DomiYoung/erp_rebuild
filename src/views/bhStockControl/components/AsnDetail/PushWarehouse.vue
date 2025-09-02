<template>
  <div>
    <el-row>
      <CommonTable
        :selection="true"
        :list="list"
        :total="total"
        :field-conf="fieldConf"
        :list-loading="listLoading"
        :summary-method="summaryMethod"
        @getSelectionData="getSelectionData"
        @handleSelectionChangeAll="handleSelectionChangeAll"
        @refresh="getList"/>
    </el-row>
    <el-row slot="footer" class="dialog-footer" type="flex" align="middle">
      <el-col :span="12" class="text-align-left"/>
      <el-col :span="12" class="text-align-right">
        <el-button v-waves @click="handleClosePushThat">取消</el-button>
        <el-button
          v-waves
          :disabled="!multipleSelection.length"
          :loading="saveLoading"
          type="primary"
          @click="handleSave"
        >保 存</el-button
        >
      </el-col>
    </el-row>
  </div>
</template>

<script>
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
import { GetPushEntryListByAsnId, PushEntryByAsnId } from '@/api/bhStockControl/createASN'
import { deepClone, addClac } from '@/utils/index'

export default {
  name: 'PushWarehouse',
  directives: {
    waves
  },
  components: {
    CommonTable
  },
  props: {
    asnId: {
      type: [String, Number],
      default: ''
    }
  },
  data() {
    return {
      dialogVisible: false,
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
      fieldConf: {},
      multipleSelection: [],
      saveLoading: false,
      srcOrderNoList: []
    }
  },
  watch: {
    asnId: {
      handler(val) {
        if (val) { this.getList() }
      },
      deep: true,
      immediate: true
    }
  },
  methods: {
    deepClone,
    addClac,
    getList(data = {}) {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      GetPushEntryListByAsnId({
        ...listQuery,
        asnId: this.asnId
      }).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.list = response.data.res_content.data_list
          this.fieldConf = response.data.res_content.field_conf
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 全选
     * @param {*}
     * @return {*}
     */
    handleSelectionChangeAll(data) {
      const cpdata = deepClone(data)
      console.log(cpdata)
    },
    /**
     * @description: 获取子组件确定后的值
     * @param {*} data
     * @return {*}
     */
    getSelectionData(data) {
      let cpData = [] // 子组件返回数据
      let srcOrderNoList = [] // 货品单号
      cpData = deepClone(data)
      srcOrderNoList = cpData.length > 0 ? cpData.map(item => { return { 'src_order_no': item.src_order_no } }) : []
      this.srcOrderNoList = deepClone(srcOrderNoList)
      this.multipleSelection = []
      this.multipleSelection.push(...cpData)
    },
    summaryMethod(param) {
      const {
        columns,
        data
      } = param
      const sums = []
      const values = {}
      values['plan_qty'] = data.map(item => Number(item['plan_qty']))
      values['not_push_qty'] = data.map(item => Number(item['not_push_qty']))
      values['push_wdt_qty'] = data.map(item => Number(item['push_wdt_qty']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'plan_qty':
            sums[index] = this.sum(values['plan_qty'])
            break
          default:
            break
        }
        switch (column.property) {
          case 'not_push_qty':
            sums[index] = this.sum(values['not_push_qty'])
            break
          default:
            break
        }
        switch (column.property) {
          case 'push_wdt_qty':
            sums[index] = this.sum(values['push_wdt_qty'])
            break
          default:
            break
        }
      })

      return sums
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return this.addClac(prev, curr)
        } else {
          return prev
        }
      }, 0)
    },
    handleSave() {
      this.saveLoading = true
      const params = {}
      this.$set(params, 'asn_id', this.asnId)
      this.$set(params, 'push_entry_list', this.srcOrderNoList)
      PushEntryByAsnId({ ...params }).then(response => {
        this.saveLoading = false
        if (+response.data.res_status_code === 0) {
          this.saveLoading = false
          this.$message.success('已推送')
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
        this.handlerSuccess()
      })
    },
    handleClosePushThat() {
      this.$emit('handleClosePushThat', true)
    },
    handlerSuccess() {
      this.$emit('handlerSuccess', true)
    }
  }
}
</script>
