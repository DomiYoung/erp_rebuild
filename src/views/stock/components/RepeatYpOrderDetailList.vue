<!--
 * @Author: etong
 * @Date: 2022-03-21 16:21:36
 * @LastEditTime: 2022-03-25 14:37:18
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\views\stock\components\RepeatYpOrderDetailList.vue
 * Think first, Program later
-->
<template>
  <div>
    <CommonTable
      ref="commonTable"
      :list="list"
      :total="total"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      table-class-name="tableStyle2"
      header-cell-class-name="headerstyle2"
      height="40vh"
      @refresh="getList"
    />
  </div>

</template>

<script>
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
import {
  GetRepeatTrade,
  GetRepeatSampleOrderWithImp
} from '@/api/stock'

export default {
  name: 'RepeatYpOrderDeatilList',
  components: {
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    isCustom: {
      type: Boolean,
      default: false
    },
    objData: {
      type: Object,
      default: () => {}
    }

  },
  data() {
    return {
      listLoading: false,
      list: [],
      total: 0,
      fieldConf: {},
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      exportListQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }
    }
  },
  computed: {
  },
  watch: {
    objData: {
      handler: function(newVal, oldVal) {
        if (newVal && newVal !== oldVal) {
          this.isCustom ? this.handleExportFilter() : this.handleFilter()
        }
      },
      immediate: true,
      deep: true
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    // this.getList()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
  },
  destroyed() {},
  methods: {
    handleExportFilter() {
      this.exportListQuery.page_no = 1
      this.getExportList()
    },
    getExportList(data = {}) {
      console.log('data', data)
      this.listLoading = true
      const { tableListQuery = {}} = data
      const listQuery = { ...this.exportListQuery, ...this.objData, ...tableListQuery }
      GetRepeatSampleOrderWithImp(listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          const { data_list, total_count, field_conf } = response.data.res_content
          this.list = data_list
          this.total = total_count
          this.fieldConf = field_conf
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.list = []
          this.total = 0
          this.$message({
            type: 'info',
            message: response.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getList(data = {}) {
      if (this.isCustom) {
        this.getExportList(data = {})
        return
      }
      console.log('data', data)
      this.listLoading = true
      const { tableListQuery = {}} = data
      const listQuery = { ...this.listQuery, ...this.objData, ...tableListQuery }
      GetRepeatTrade(listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          const { data_list, total_count, field_conf } = response.data.res_content
          this.list = data_list
          this.total = total_count
          this.fieldConf = field_conf
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.list = []
          this.total = 0
          this.$message({
            type: 'info',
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
      data && this.callbackData(data)
    },
    /**
         * @description: 获取子组件多选确定后的值
         * @param {*} data
         * @return {*}
         */
    getSelectionData(data) {
      data && this.callbackData(data)
    },
    /**
         * @description: 返回数据处理
         * @param {*}
         * @return {*}
         */
    callbackData(data) {
      let cpData = [] // 子组件返回数据
      cpData = deepClone(data)
      this.multipleSelection = [...cpData]
    },

    /**
         * @description: 选中输入框内容
         * @param {*} event
         * @return {*}
         */
    focus(event) {
      event.currentTarget.select()
    },
    /**
         * @description: 获取子组件多选数据
         * @param {*}
         * @return {*}
         */
    getSelectionData(data) {
      this.multipleSelection = data.slice(0).map(item => {
        item['num'] = 1
        return item
      })
    },
    /**
         * @description: 取消按钮关闭模态框
         * @param {type}
         * @return {type}
         */
    handleCloseThat() {
      this.$emit('handleCloseThat', true)
    },
    /**
         * @description: 选中后的结果
         * @param {*}
         * @return {*}
         */
    handlerSave() {
      const data = deepClone(this.multipleSelection)
      this.$emit('getGoodsData', data)
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
    .main-product .el-table a {
        color: #027DB4;
        text-decoration: underline;
    }
    .dialog-footer {
        margin-top: 20px;
        text-align: right;
    }
</style>
