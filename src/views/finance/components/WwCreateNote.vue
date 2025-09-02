<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: your name
 * @LastEditTime: 2023-02-15 14:05:13
-->
<template>
  <div class="">
    <div class="filter-container">
      <el-input
        v-model="listQuery.credit_note_no"
        placeholder="请输入信用票号"
        clearable
        filterable
        style="width: 180px;"
        class="filter-item"
        @keyup.enter.native="handleFilter" />
      <el-input
        v-model="listQuery.provider_ref_no"
        placeholder="请输入供应商参考号"
        clearable
        filterable
        style="width: 180px;"
        class="filter-item"
        @keyup.enter.native="handleFilter" />
      <el-select
        v-model.trim="listQuery.status"
        class="filter-item"
        style="width: 150px;"
        filterable
        clearable
        placeholder="状态"
        @keyup.enter.native="handleFilter"
        @change="handleFilter">
        <el-option
          v-for="item in baseInfo.provider_credit_status"
          :key="item.value"
          :label="item.name"
          :value="item.value"/>
      </el-select>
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
  SelectCreditNote
} from '@/api/finance'

import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat, deepClone } from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import {
  GetBaseData
} from '@/api/common'

export default {
  name: 'WwCreateNote',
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
        statement_id: this.$route.query.id,
        credit_note_id_filter: []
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
      fieldConfMethod: '',
      baseInfo: {}
    }
  },
  computed: {
  },
  watch: {
    objData: {
      handler: function(newVal, oldVal) {
        this.listQuery = {
          page_size: 50,
          page_no: 1,
          order_by: '',
          direction: '',
          statement_id: this.$route.query.id
        }
        if (
          newVal.credit_note_id_filter &&
          newVal.credit_note_id_filter.length > 0
        ) {
          this.listQuery['credit_note_id_filter'] = []
          this.listQuery['credit_note_id_filter'] = newVal.credit_note_id_filter
        }

        this.list = []
        this.fieldConf = {}
        this.total = 0
        this.getInfo()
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
    getInfo() {
      GetBaseData({
        codetypes: 'provider_credit_status'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = this.listQuery
      SelectCreditNote({
        ...listQuery,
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
