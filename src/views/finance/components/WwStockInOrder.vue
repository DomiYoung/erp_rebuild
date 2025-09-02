<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: your name
 * @LastEditTime: 2023-02-17 13:29:51
-->
<template>
  <div class="">
    <div class="filter-container">
      <el-date-picker
        v-model="listQuery.sdeliveryDate"
        style="width: 220px;vertical-align: middle;margin-bottom: 10px;"
        type="daterange"
        value-format="yyyy-MM-dd"
        range-separator="——"
        placeholder="委外日期"
        start-placeholder="委外开始日期"
        end-placeholder="委外结束日期"
        @keyup.enter.native="handleFilter"/>
      <el-date-picker
        v-model="listQuery.stockInDate"
        style="width: 220px;vertical-align: middle;margin-bottom: 10px;"
        type="daterange"
        value-format="yyyy-MM-dd"
        range-separator="——"
        placeholder="入库日期"
        start-placeholder="入库开始日期"
        end-placeholder="入库结束日期"
        @keyup.enter.native="handleFilter"/>
      <el-input
        v-model="listQuery.wdt_spec_no"
        placeholder="产品编号"
        clearable
        filterable
        style="width: 180px;"
        class="filter-item"
        @keyup.enter.native="handleFilter" />
      <el-input
        v-model="listQuery.stock_in_order_no"
        placeholder="入库单号"
        clearable
        filterable
        style="width: 180px;"
        class="filter-item"
        @keyup.enter.native="handleFilter" />
      <el-input
        v-model="listQuery.goods_name"
        placeholder="产品名称"
        clearable
        filterable
        style="width: 180px;"
        class="filter-item"
        @keyup.enter.native="handleFilter" />
      <el-input
        v-model="listQuery.process_no"
        placeholder="生产单号"
        clearable
        filterable
        style="width: 180px;"
        class="filter-item"
        @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
    </div>
    <CommonTable
      :list="list"
      :total="total"
      :field-conf="fieldConf"
      :field-conf-method="fieldConfMethod"
      :list-loading="listLoading"
      :selection="true"
      height="42vh"
      @getSelectionData="getSelectionData"
      @refresh="getList"/>
    <div slot="footer" class="text-right dialog-footer" style="margin-top:10px">
      <el-button @click="handleCloseThat">取消</el-button>
      <el-button size="mini" class="primary-btn" type="primary" @click="handlerSave">确定</el-button>
    </div>
  </div>

</template>

<script>
import {
  SelectStockInDetail
} from '@/api/finance'

import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat, deepClone } from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数

export default {
  name: 'WwStockInOrder',
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    objData: {
      type: Object,
      default: () => {}
    },
    id: {
      type: [Number, String],
      default: ''
    },
    flag: {
      type: Number,
      default: 0 // 0 采购单 1 调拨单 2 入库单 3 采购退货单 4 销售单
    },
    type: {
      type: Number // 0 ASN 1 复出境 2
    }
  },
  data() {
    return {
      time1: '',
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      dialogVisible: false, //
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        stock_in_order_no: '',
        stock_in_detail_id_filter: []
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      receipt_warehouseList: [],
      baohong_warehouseList: [], // 保宏仓库
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      multipleSelection: [],
      dialogVisibleAdd: false,
      titleName: '',
      isShowTotalNum: true,
      importLoading: false,
      formdata: {},
      isShowCloseBtn: false,
      fieldConfMethod: ''
    }
  },
  computed: {
  },
  watch: {
    objData: {
      handler: function(newVal, oldVal) {
        console.log('newVal', newVal)
        console.log('this.flag', this.flag)
        this.listQuery = {
          page_size: 50,
          page_no: 1,
          order_by: '',
          direction: '',
          statement_id: this.$route.query.id,
          stock_in_detail_id_filter: []
        }
        if (
          newVal.stock_in_detail_id_filter &&
          newVal.stock_in_detail_id_filter.length > 0
        ) {
          this.listQuery['stock_in_detail_id_filter'] = []
          this.listQuery['stock_in_detail_id_filter'] = newVal.stock_in_detail_id_filter
        }

        this.list = []
        this.fieldConf = {}
        this.total = 0
        this.flag !== 4 && this.getList()
      },
      immediate: true,
      deep: true
    }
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
    deepClone,
    checkPermissionByMeta,
    initListQuery() {
      if (this.listQuery.stockInDate && this.listQuery.stockInDate.length > 0) {
        this.listQuery.stock_in_date_s = this.listQuery.stockInDate[0]
        this.listQuery.stock_in_date_e = this.listQuery.stockInDate[1]
      } else {
        this.listQuery.stock_in_date_s = ''
        this.listQuery.stock_in_date_e = ''
      }

      if (this.listQuery.sdeliveryDate && this.listQuery.sdeliveryDate.length > 0) {
        this.listQuery.outSource_date_s = this.listQuery.sdeliveryDate[0]
        this.listQuery.outSource_date_e = this.listQuery.sdeliveryDate[1]
      } else {
        this.listQuery.outSource_date_s = ''
        this.listQuery.outSource_date_e = ''
      }
    },
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.initListQuery()
      this.listLoading = true
      SelectStockInDetail({
        ...this.listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          this.fieldConf = response.data.res_content.field_conf
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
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
     * @description: 获取子组件多选数据
     * @param {*}
     * @return {*}
     */
    getSelectionData(data) {
      this.multipleSelection = data
    },
    /**
     * @description: 选中后的结果
     * @param {*}
     * @return {*}
     */
    handlerSave() {
      const data = deepClone(this.multipleSelection)
      // data.map(item=>item.idType=`${item.src_id}${this.flag}`);
      this.$emit('getGoodsData', data)
      this.handleCloseThat()
    },
    clearForm() {
      this.formdata = {}
      this.isShowTotalNum = true
      this.isShowCloseBtn = false
    },
    handlerClose() {
      this.formdata = {}
      this.handleAddCloseThat()
    }
  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
a {
  color: rgb(66, 185, 131);
  text-decoration: underline;
}
.calcTotal {
  color: #7F7F7F;
  display: inline-block;
  text-align: left;
}
.addImport-container {
  /deep/ .el-form-item__content {
    margin-left: 0!important;
  }
  /deep/ .el-textarea__inner {
    width: 550px;
    height: 300px;
    margin: 0 auto;
    box-sizing: border-box;
  }
  .dialog-footer {
    width: 550px;
    margin: 0 auto;
    .el-col-16 {
      padding-right: 0!important;
    }
  }
}
</style>
