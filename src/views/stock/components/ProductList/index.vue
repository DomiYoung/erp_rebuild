<!--
 * @Author: your name
 * @Date: 2021-02-23 11:10:46
 * @LastEditTime: 2022-04-22 17:18:40
 * @LastEditors: your name
 * @Description: In User Settings Edit
 * @FilePath: \oak\src\views\stock\components\ProductList\index.vue
-->
<template>
  <div>
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.warehouse_no" placeholder="请选择仓库" disabled style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
      </el-select>
      <el-select v-trim v-model="listQuery.brand_code" placeholder="请选择品牌" filterable clearable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
      </el-select>
      <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编码" clearable style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.goods_name" placeholder="商品名称" clearable style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
      <el-button v-waves :disabled="listLoading" class="filter-item" type="primary" icon="el-icon-plus" @click="handlerSave">批量加入</el-button>
    </div>
    <!-- :rowKey="getRowKey" -->

    <CommonTable
      ref="commonTable"
      :list="list"
      :total="total"
      :selection="true"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      table-class-name="tableStyle2"
      header-cell-class-name="headerstyle2"
      height="40vh"
      @refresh="getList"
      @handleSelectionChangeAll="handleSelectionChangeAll"
      @getSelectionData="getSelectionData" >
      <template slot="purchase_num" slot-scope="slotProps">
        <span>{{ slotProps.row.purchase_num }}</span>
        <span v-if="slotProps.row.purchase_num>0&&slotProps.row.expect_arrive_time" style="display:block;font-size:12px">预计到货日期:{{ slotProps.row.expect_arrive_time }}</span>
      </template>
      <template slot="tax_price" slot-scope="slotProps">
        <span>￥{{ slotProps.row.tax_price }}</span>
      </template>
      <template slot="price" slot-scope="slotProps">
        <span>￥{{ slotProps.row.price }}</span>
      </template>
    </CommonTable>
  </div>

</template>

<script>
import { GetBaseData, GetBrandList } from '@/api/common'
import { parseTime, amountFormat, deepClone, addClac } from '@/utils/index'
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive

import {
  GetBigWareHourseProductForSampleOrder,
  GetBigWareHourseList
} from '@/api/stock'

export default {
  name: 'ProductList',
  components: {
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    objData: {
      type: Object,
      default: () => {}
    }

  },
  data() {
    return {
      recombinationShow: false,
      detailId: '',
      list: [],
      total: 0,
      fieldConf: {},
      multipleSelection: [],
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        have_stock: '1',
        warehouse_no: '007',
        is_oak_user: '1',
        use_id: ''
      }, // 搜索条件
      brandList: [],
      warehouseList: []

    }
  },
  computed: {
  },
  watch: {
    objData: {
      handler: function(newVal, oldVal) {
        if (newVal && newVal !== oldVal) {
          if (newVal.warehouse_no) {
            this.$set(this.listQuery, 'warehouse_no', newVal.warehouse_no)
          }
          if (newVal.use_id) {
            this.$set(this.listQuery, 'use_id', newVal.use_id)
          }
          this.$set(this.listQuery, 'filter_list', newVal.filter_list)
        }
        this.getInfo()
      },
      immediate: true,
      deep: true
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    // this.getInfo();
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
  },
  destroyed() {},
  methods: {
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getInfo() {
      GetBigWareHourseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBrandList().then(response => {
        if (response.data.res_status_code == 0) {
          this.brandList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      this.handleFilter()
    },
    getList(data = {}) {
      console.log('data', data)
      this.listLoading = true
      const { tableListQuery = {}} = data
      const listQuery = { ...this.listQuery, ...tableListQuery }
      GetBigWareHourseProductForSampleOrder(listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          const field_conf = {}
          const { data_list, total_count } = response.data.res_content
          this.list = data_list
          this.total = total_count
          field_conf['field_list'] = [
            {
              field_code: 'goods_no',
              field_name: '商品编码',
              text_align: '',
              field_width: '100',
              is_show: 1
            },
            {
              field_code: 'goods_name',
              field_name: '商品名称',
              text_align: '',
              field_width: '',
              is_show: 1
            },
            {
              field_code: 'wdt_spec_no',
              field_name: '旺店通商品编码',
              text_align: '',
              field_width: '100',
              is_show: 1
            },
            {
              field_code: 'barcode',
              field_name: '条形码',
              text_align: '',
              field_width: '',
              is_show: 1
            },
            {
              field_code: 'warehouse_name',
              field_name: '仓库',
              text_align: '',
              field_width: '',
              is_show: 1
            },
            {
              field_code: 'avaliable_num',
              field_name: '大仓库存',
              text_align: 'right',
              field_width: '100',
              is_show: 1
            },
            {
              field_code: 'purchase_num',
              field_name: '在途库存',
              text_align: 'right',
              field_width: '',
              is_slot: 1,
              is_show: 1
            },
            {
              field_code: 'tax_price',
              field_name: '含税价',
              text_align: 'right',
              field_width: '60',
              is_slot: 1,
              is_show: 1
            },
            {
              field_code: 'price',
              field_name: '价格',
              text_align: 'right',
              field_width: '60',
              is_slot: 1,
              is_show: 1
            }
          ]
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
