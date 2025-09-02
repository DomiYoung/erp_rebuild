<template>
  <!-- 调拨申请单 -->
  <div class="">
    <div>
      <CommonList ref="commonList" :table-height="visible?'calc(100vh - '+(bottomPopoverHeight+200)+'px)':'72vh'" module-prop="erp" doc-model-prop="TransferApplyOrder" @listRowClick="listRowClick" >
        <template slot="multipleListTopBtns">
          <el-button v-waves class="filter-item " @click="handleBatchOperate(0)" >批量提交</el-button>
          <el-button v-waves class="filter-item " @click="handleBatchOperate(1)" >批量推送</el-button>
        </template>
      </CommonList>
    </div>
    <div slot="listCustomeSlot">
      <BottomPopover v-if="visible" ref="BottomPopover" :visible.sync="visible" :height.sync="bottomPopoverHeight" :client-height.sync="clientHeight">
        <div slot="header">
          <el-tabs v-model.trim="activeTabName" class="topTab" type="border-card">
            <el-tab-pane label="申请单详情" name="applyOrderDetails"/>
            <el-tab-pane label="出库单详情" name="stockOutOrderDetails"/>
            <el-tab-pane label="入库单详情" name="StockInOrderDetails"/>
            <el-tab-pane label="日志" name="log"/>
          </el-tabs>
        </div>
        <div slot="body" class="table-wrapper">
          <CommonTable
            ref="commonTable"
            :list="detailsList"
            :offset-y="clientHeight-80"
            :height="bottomPopoverHeight-30"
            :total="total"
            :table-key="activeTabName"
            :field-conf="detailsFieldConf"
            :list-loading="detailsListLoading"
            :selection="false" />
        </div>
      </BottomPopover>
    </div>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import BottomPopover from '@/components/BottomPopover'
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { number_format, addClac, deepClone, amountFormat } from '@/utils/index'
import Apis from '@/api/commonPage/commonList.js'
import { GetUserListField } from '@/api/erpCommon'
import Log from '@/components/Log'
import Api from '@/api/shareInventory'

export default {
  name: 'TransferApplyOrder',
  components: {
    CommonList,
    BottomPopover,
    CommonTable,
    Log
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      docModel: 'TransferApplyOrder',
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        delete_ids: ''
      },
      visible: false,
      activeTabName: 'applyOrderDetails',
      total: 0,
      detailsList: [],
      detailsListLoading: false,
      detailsFieldConf: {},
      bottomPopoverHeight: 200,
      clientHeight: 680,
      detailFiledConf: {
        'applyOrderDetails': 'TransferApplyOrderDetailList',
        'stockOutOrderDetails': 'TransferApplyOrderCKDetailList',
        'StockInOrderDetails': 'TransferApplyOrderRKDetailList',
        'log': 'TransferApplyOrderLogList'
      },
      queryNameList: {
        'applyOrderDetails': 'GetTransferApplyDetailsList',
        'stockOutOrderDetails': 'GetTransferApplyCKList',
        'StockInOrderDetails': 'GetTransferApplyOrderRKList',
        'log': 'GetTransferApplyLogList'
      },
      activeTabRow: {},
      module: 'erp',
      multipleSelection: []
    }
  },
  computed: {},
  watch: {
    'activeTabName': {
      handler: function(newVal) {
        if (newVal) {
          this.getDetailList()
          this.getFieldList()
        }
      },
      deep: true // 深度监听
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
    checkPermissionByMeta,
    addClac,
    deepClone,
    number_format,
    amountFormat,
    listRowClick(data) {
      this.visible = true
      this.activeTabName = 'applyOrderDetails'
      this.activeTabRow = deepClone(data.row)
      this.getDetailList()
      this.getFieldList()
    },
    getFieldList() {
      GetUserListField({
        function_method: this.detailFiledConf[this.activeTabName]
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.detailsFieldConf = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getDetailList() {
      let params = {}
      const queryData = {
        DocModel: this.docModel,
        QueryName: this.queryNameList[this.activeTabName],
        ...this.listQuery,
        Query: {
          id: this.activeTabRow.id,
          delete_ids: this.activeTabRow.delete_ids
        }
      }
      params = {
        module: this.module,
        params: { ...queryData }
      }
      this.detailsListLoading = true
      Apis.GetList(params).then(response => {
        this.detailsListLoading = false
        if (+response.data.res_status_code === 0) {
          this.detailsList = response.data.res_content
          if (this.$refs.commonTable) this.$refs.commonTable.doLayout()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 批量操作
    handleBatchOperate(type) {
      // type 0批量提交 1批量推送
      const formInstance = this.$refs['commonList']
      this.multipleSelection = deepClone(formInstance.multipleData)
      let statusFlag = false
      let errMessage = ''
      if (!type) {
        statusFlag = this.multipleSelection.every(item => {
          return +item.status === 0
        })
        errMessage = '只有草稿状态可以批量提交'
      } else {
        statusFlag = this.multipleSelection.every(item => {
          return +item.status === 2 || +item.status === 3
        })
        errMessage = '只有已审核状态或者推送失败状态可以批量推送'
      }
      if (!statusFlag) {
        return this.$message({
          type: 'error',
          message: errMessage,
          duration: '2000'
        })
      }
      let list_ids = [] // id
      let list_nos = [] // 申请单号
      list_ids = this.multipleSelection.map(item => {
        return item.id
      })
      list_nos = this.multipleSelection.map(item => {
        return item.apply_no
      })
      if (!type) {
        this.batchSubmit(list_ids)
      } else {
        this.batchPush(list_nos)
      }
    },
    async  batchSubmit(list_ids) {
      let params = {}
      const queryData = {
        DocModel: this.docModel,
        Ids: list_ids
      }
      params = {
        module: this.module,
        params: { ...queryData }
      }
      await Apis.BatchCreateJJFlow(params).then((response) => {
        if (+response.data.res_status_code === 0) {
          // const formdata = response.data.res_content
          const formInstance = this.$refs['commonList']
          formInstance.getList()
          this.$message({
            type: 'success',
            message: '操作成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    async batchPush(list_nos) {
      await Api.BatchPush({ TransferApplyNos: list_nos }).then((response) => {
        if (+response.data.res_status_code === 0) {
          const formInstance = this.$refs['commonList']
          formInstance.getList()
          this.$message({
            type: 'success',
            message: '操作成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
.topTab {
  /deep/.el-tabs__header{
    margin: 0;
  }
  /deep/.el-tabs__content{
    padding: 0;
  }
  /deep/.el-tabs__item{
    color: #303133;
    background-color: #fff;
    height: 30px;
    line-height: 30px;
    margin: 0;
    border-left: 1px solid #dcdfe6 !important;
  }
  /deep/.el-tabs__header .el-tabs__item:not(.is-disabled):hover{
    color: #303133;
  }
  /deep/.el-tabs__item.is-active{
    color: #303133;
    background: #D4E2F9;
  }
}
</style>
