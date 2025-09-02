<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: etong
 * @LastEditTime: 2020-12-16 14:03:38
-->
<template>
  <div class="">
    <div class="filter-container">
      <span v-if="flag !== 1 && flag !== 3">
        <el-select v-trim v-model="listQuery.warehouse_no" class="filter-item" clearable style="width: 200px;" placeholder="选择仓库" @keyup.enter.native="handleFilter">
          <el-option v-for="item in baohong_warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
        </el-select>
      </span>
      <span v-if="flag === 1">
        <el-select v-trim v-model="listQuery.warehouse_no" class="filter-item" clearable style="width: 200px;" placeholder="选择目标仓库" @keyup.enter.native="handleFilter">
          <el-option v-for="item in baohong_warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
        </el-select>
      </span>
      <span v-if="flag === 3">
        <el-select v-trim v-model="listQuery.warehouse_no" class="filter-item" clearable style="width: 200px;" placeholder="选择出库仓库" @keyup.enter.native="handleFilter">
          <el-option v-for="item in baohong_warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
        </el-select>
        <el-input v-trim v-model="listQuery.no" placeholder="请输入退货单号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
        <el-input v-trim v-model="listQuery.purchase_no" placeholder="请输入采购单号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
      </span>
      <span v-if="flag === 2">
        <!-- 入库单货品列表 -->
        <el-select v-trim v-model="listQuery.receipt_warehouse_code" class="filter-item" clearable style="width: 150px;" placeholder="选择入库类型" @keyup.enter.native="handleFilter">
          <el-option v-for="item in receipt_warehouseList" :key="item.value" :label="item.name" :value="item.value"/>
        </el-select>
        <el-input v-trim v-model="listQuery.sku_no" placeholder="请输入入库单号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
        <el-input v-trim v-model="listQuery.product_name" placeholder="请输入源单单号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
      </span>
      <span v-if="flag === 0">
        <el-input v-trim v-model="listQuery.provider_name" placeholder="请输入供应商" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
      </span>
      <span v-if="flag === 0">
        <!-- 采购单 -->
        <el-input v-trim v-model="listQuery.no" placeholder="请输入采购单号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
      </span>
      <span v-if="flag === 1">
        <!-- 调拨单 -->
        <el-input v-trim v-model="listQuery.no" placeholder="请输入调拨单号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
      </span>
      <span v-if="flag === 4">
        <!-- 销售单 -->
        <el-input v-trim v-model="listQuery.no" placeholder="请输入销售单号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
      </span>
      <span v-if="flag !== 4">
        <el-input v-trim v-model="listQuery.wdt_spec_no" placeholder="请输入货品编码" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
        <el-input v-trim v-model="listQuery.goods_name" placeholder="请输入货品名称" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
      </span>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
      <el-button v-waves v-if="flag === 1&&type == 1" class="filter-item" type="primary" @click="handleImport">手动同步</el-button>
    </div>
    <CommonTable :list="list" :total="total" :field-conf="fieldConf" :field-conf-method="fieldConfMethod" :list-loading="listLoading" :selection="true" height="42vh" @getSelectionData="getSelectionData" @refresh="getList">
      <template slot="sku_no" slot-scope="slotProps">
        <a target="_blank" rel="noopener noreferrer" @click="handleOpenDetail(slotProps.row)">{{ slotProps.row.sku_no }}</a>
      </template>
      <template slot="status" slot-scope="slotProps">
        <el-tag v-if="slotProps.status == 10" type="info">草稿</el-tag>
        <el-tag v-if="slotProps.status == 30" type="warning">已提交</el-tag>
        <el-tag v-if="slotProps.status == 40" type="success">备案中</el-tag>
        <el-tag v-if="slotProps.status == 60" type="primary">已备案</el-tag>
      </template>
    </CommonTable>
    <div slot="footer" class="dialog-footer">
      <el-button @click="handleCloseThat">取消</el-button>
      <el-button size="mini" class="primary-btn" type="primary" @click="handlerSave">确定</el-button>
    </div>
    <Recombination v-if="type == 1" ref="RecombinationAdd" :title="titleName" :icon-flag="false" top="5vh" width="625" @handleBeforeClose="dialogVisibleAdd=false">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <div class="addImport-container">
            <el-form v-loading="importLoading">
              <el-form-item label="" prop="order_list" label-width="30px">
                <el-input :rows="8" v-trim v-model="formdata.order_list" type="textarea" placeholder="请输入旺店通单据，多个单据请用换行隔开" />
              </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
              <el-row :gutter="20" type="flex" align="middle">
                <el-col :span="8" class="calcTotal">
                  <span vQ-if="isShowTotalNum">合计 {{ stringLength }} 条</span>
                </el-col>
                <el-col :span="16">
                  <el-button v-if="!isShowCloseBtn" type="default" class="hasIcon-btn color333" icon="el-icon-refresh" @click="clearForm">清空</el-button>
                  <el-button v-if="!isShowCloseBtn" :loading="importLoading" type="primary" size="mini" class="hasIcon-btn primary-btn" icon="el-icon-upload2" @click="submitImport()">{{ importLoading?'同步中':"同步" }}</el-button>
                  <el-button v-if="isShowCloseBtn" :loading="importLoading" type="primary" size="mini" class="hasIcon-btn primary-btn" icon="el-icon-upload2" @click="clearForm">再次同步</el-button>
                  <el-button v-if="isShowCloseBtn" type="default" class="hasIcon-btn color333" size="mini" icon="el-icon-close" @click="handlerClose">关闭窗口</el-button>
                  <!-- <el-button type="primary" size="mini" class="hasIcon-btn primary-btn" :loading="importLoading" @click="submitImport()">{{importLoading?'同步中':"同步"}}</el-button> -->
                </el-col>
              </el-row>
            </div>
          </div>
        </transition>
      </div>
    </Recombination>
  </div>

</template>

<script>
import {
  GetAllotGoodsList,
  GetPurchaseList,
  SycnTransferOrderManually,
  GetPurchaseRefundList,
  GetTarnsactionList
} from '@/api/bhStockControl/createASN'
import {
  GetBaseDataByCondition,
  GetWarehouseList,
  GetBaoHongWarehouseList,
  GetWarehouseListByWarehouseCode
} from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat, deepClone } from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import Recombination from '@/components/Recombination'
// import AddImport from "./components/AddImport"; // 导入模板

export default {
  name: 'PurchaseList',
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable,
    Recombination
  },
  directives: {
    waves
  },
  props: {
    objData: {
      type: Object,
      default: () => {}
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
        current_id: this.$route.query.id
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
    stringLength() {
      // 去除最后一个换行
      return this.formdata.order_list && this.formdata.order_list.split(/[\n]/).filter(item => item).length || 0
    }
  },
  watch: {
    flag: {
      handler: function(newVal, oldVal) {
        // this.getInfo();
      },
      immediate: true,
      deep: true
    },
    objData: {
      handler: function(newVal, oldVal) {
        console.log('newVal', newVal)
        console.log('this.flag', this.flag)
        this.listQuery = {
          page_size: 50,
          page_no: 1,
          order_by: '',
          direction: '',
          current_id: this.$route.query.id
        }
        if (
          newVal.filterData[this.flag] &&
          newVal.filterData[this.flag].length > 0
        ) {
          this.listQuery['filter_no_list'] = []
          this.listQuery['filter_no_list'] = newVal.filterData[this.flag]
        }
        if (newVal.warehouse_code) {
          this.listQuery['warehouse_code'] = newVal.warehouse_code
          this.getInfo(newVal.warehouse_code)
        }
        this.list = []
        this.fieldConf = {}
        this.total = 0
        this.flag !== 4 && this.getList()
        if (this.flag === 4) {
          this.fieldConfMethod = 'ERPAssistant.Api.Controllers.WmsStockOutController.GetTarnsactionList'
        }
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
  mounted() {},
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    GetPurchaseList,
    GetAllotGoodsList,
    deepClone,
    checkPermissionByMeta,
    GetPurchaseRefundList,
    GetTarnsactionList,
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      const { tableListQuery = {}} = data
      const typeMap = new Map([
        [
          0,
          {
            type: 0,
            typeName: '采购单',
            methodName: 'GetPurchaseList'
          }
        ],
        [
          1,
          {
            type: 1,
            typeName: '调拨单',
            methodName: 'GetAllotGoodsList'
          }
        ],
        [
          2,
          {
            type: 2,
            typeName: '入库单',
            methodName: 'GetAllotGoodsList'
          }
        ],
        [
          3,
          {
            type: 3,
            typeName: '采购退货单',
            methodName: 'GetPurchaseRefundList'
          }
        ],
        [
          4,
          {
            type: 4,
            typeName: '销售单',
            methodName: 'GetTarnsactionList'
          }
        ]
      ]);
      (this.$route.path.search('createASN') >= 0 ||
        this.$route.path.search('editASN') >= 0) &&
        (this.listQuery.source_type = 1)
      this.listLoading = true
      const listQuery = this.listQuery
      this.$options.methods[typeMap.get(this.flag)['methodName']]({
        ...this.listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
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
     * @description: 获取下拉框数据
     * @param {*}
     * @return {*}
     */
    async getInfo(value) {
      // 目标仓库列表
      // await GetBaoHongWarehouseList({}).then(response => {
      await GetWarehouseListByWarehouseCode({ warehouse_code: value }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baohong_warehouseList = response.data.res_content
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
    handleImport() {
      this.$refs.RecombinationAdd.handleOpenDialog()
      this.dialogVisibleAdd = true
      this.titleName = '同步旺店通单据'
      this.isShowCloseBtn = false
      this.formdata = {}
    },
    handleAddCloseThat(val) {
      this.dialogVisibleAdd = false
      this.$refs.RecombinationAdd.handleClose()
    },
    submitImport() {
      const orderList = this.formdata.order_list.trim().split(/[\n]/).filter(item => item).filter((value, index, self) => (self.indexOf(value) !== index))
      const repeatSkuNosString = orderList.join(',')
      if (this.formdata.order_list.length <= 0) {
        this.$message({
          type: 'error',
          message: `请输入数据`
        })
        return
      }
      if (orderList.length > 0) {
        this.$message({
          type: 'error',
          message: `${repeatSkuNosString}单据重复，请检查同步数据`
        })
        return
      }
      this.importLoading = true
      // 去除最后一个换行
      SycnTransferOrderManually({
        order_list: this.formdata.order_list.trim().split(/[\n]/).filter(item => item)
      }).then(response => {
        this.importLoading = false
        this.isShowCloseBtn = true
        if (response.data.res_status_code == 0) {
          const { res_content } = response.data
          this.isShowTotalNum = false
          this.$set(this.formdata, 'order_list', res_content)
          this.$message({
            type: 'success',
            message: '同步成功'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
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
