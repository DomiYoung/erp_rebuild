<template>
  <div class="">
    <div>
      <CommonList ref="commonList" :select-init="selectInit" :table-height="visible?'calc(100vh - '+(bottomPopoverHeight+200)+'px)':'72vh'" module-prop="erp" doc-model-prop="PreStockinRepeatManagement" @listRowClick="listRowClick">
        <template slot="multipleListTopBtns" slot-scope="multipleData">
          <el-button v-waves :loading="loading" class="filter-item " type="primary" @click="handlePush(multipleData.scopeData)">批量提交出库</el-button>
          <el-button v-waves :loading="loading" class="filter-item " type="primary" @click="handleotherPush(multipleData.scopeData)">批量其他入库</el-button>
        </template>
      </CommonList>
    </div>

    <div slot="listCustomeSlot">
      <BottomPopover v-if="visible" ref="BottomPopover" :visible.sync="visible" :height.sync="bottomPopoverHeight" :client-height.sync="clientHeight">
        <div slot="header">
          <el-tabs v-model="activeTabName" class="topTab" type="border-card" >
            <el-tab-pane label="入库单明细" name="stockInDetails"/>
            <el-tab-pane label="出库明细" name="stockOutDetails"/>
          </el-tabs>
        </div>
        <div slot="body" class="table-wrapper">
          <keep-alive>
            <CommonTable
              v-if="activeTabName === 'stockInDetails'"
              ref="commonTable"
              :list="stockInList"
              :offset-y="clientHeight-80"
              :height="bottomPopoverHeight-30"
              :total="total"
              :table-key="activeTabName"
              :list-loading="detailsListLoading"
              :selection="false"
              field-conf-method="GetStockinDetailsByStcokinId"
            />
          </keep-alive>
          <keep-alive>
            <CommonTable
              v-if="activeTabName === 'stockOutDetails'"
              ref="commonTable"
              :list="stockOutList"
              :offset-y="clientHeight-80"
              :height="bottomPopoverHeight-30"
              :total="total"
              :table-key="activeTabName"
              :list-loading="detailsListLoading"
              :selection="false"
              field-conf-method="GetStockoutDetailsBySrcOrderNo"
            />
          </keep-alive>
        </div>
      </BottomPopover>
      <el-dialog :visible.sync="dialogDetailVisible" :append-to-body="true" title="推送信息" width="40%" class="errorMessageList">
        <div v-for="(item,index) in errorList" :key="index">
          <p>
            <span>{{ item['orderNo'] + ','+item['pushMessage'] }}</span>
          </p>
        </div>
        <div slot="footer" class="dialog-footer">
          <el-button type="primary" @click="dialogDetailVisible = false">我知道了</el-button>
        </div>

      </el-dialog>
    </div>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import Apis from '@/api/commonPage/commonList.js'
import BottomPopover from '@/components/BottomPopover'
import UploadTemplate from '@/components/UploadTemplate'

import Log from '@/components/Log'
import {
  GetStockoutDetailsByOutsourceNo,
  BatchPush,
  DoStockin
} from '@/api/preStockinRepeatManagementTableList'
export default {
  name: 'PreStockinRepeatManagementTableList',
  components: {
    CommonList,
    CommonTable,
    BottomPopover,
    Log,
    UploadTemplate
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      visible: false,
      total: 0,
      list: [],
      detailsListLoading: false,
      bottomPopoverHeight: 200,
      clientHeight: 680,
      loading: false,
      activeTabName: 'stockInDetails',
      stockInList: [],
      stockOutList: [],
      dialogDetailVisible: false,
      errorList: []

    }
  },
  computed: {},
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
    listRowClick(data) {
      this.visible = true
      this.getList(data.row)
      this.stockOutList = []
      if (data.row.outsource_no) {
        this.getOutList(data.row)
      }
    },

    /**
     * @description: 获取入库单明细
     * @param {*} stockin_id
     * @param {*}
     * @return {*}
     */
    getList(row) {
      console.log(row)
      this.detailsListLoading = true
      const queryData = {
        DocModel: 'PreStockinRepeatManagement',
        'queryName': 'GetStockinDetailsByStcokinId',
        Query: {
          stockin_id: row.stockin_id
        }
      }
      const params = {
        module: 'erp',
        params: { ...queryData }
      }
      Apis.GetList({
        ...params
      }).then(response => {
        this.detailsListLoading = false
        if (+response.data.res_status_code === 0) {
          this.stockInList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 获取出库单明细
     * @param {*} outsource_no
     * @param {*}
     * @return {*}
     */
    getOutList(row) {
      console.log('row', row)
      this.detailsListLoading = true
      const params = {
        outsourceNo: row.outsource_no
      }

      GetStockoutDetailsByOutsourceNo(params).then(response => {
        this.detailsListLoading = false
        if (+response.data.res_status_code === 0) {
          this.stockOutList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
       * @description:推送
       * @param {type}
       * @return {type}
       */

    handlePush(multipleData) {
      const params = multipleData.map(item => item.order_no)
      this.loading = true
      BatchPush(params).then(response => {
        this.loading = false
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '推送成功'
          })
          this.$refs['commonList'].handleFilter()
          this.errorList = response.data.res_content
          this.dialogDetailVisible = true
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
       * @description:批量其他入库
       * @param {type}
       * @return {type}
       */

    handleotherPush(multipleData) {
      const orderNos = multipleData.map(item => item.order_no)
      const params = {
        orderNos,
        stockinType: 6
      }
      this.loading = true
      DoStockin(params).then(response => {
        this.loading = false
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '推送成功'
          })
          this.$refs['commonList'].handleFilter()
          this.errorList = response.data.res_content
          this.dialogDetailVisible = true
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 待提交，提交失败，已取消状态可以勾选，其他状态不能勾选
     * @param {*} 'status = 1'
     * @return {*}
     */

    selectInit(row, index) {
      if (row.status === '-1' || row.status === '50' || row.status === '10') {
        return false
      } else {
        return true
      }
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>

</style>
