<!--
 * @Descripttion:
 * @Author: jiayi
 * @Date: 2022-10-10 09:56:09
 * @LastEditors: WangQi
 * @LastEditTime: 2023-07-13 18:56:33
-->
<template>
  <div class="">
    <div>
      <CommonList ref="commonList" :module-prop="modules" doc-model-prop="GoodsSuites" @handleGetListCb="handleGetListCb" @openListLoading="openListLoading">
        <template slot="contextMenuItemSlots">
          <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleShowLog()">
            <span>操作日志</span>
          </el-dropdown-item>
        </template>
        <template slot="tableListSlots">
          <CommonTable
            ref="commonTable1"
            :list="list"
            :total="total"
            :selection="false"
            :list-loading="listLoading"
            :height="visible?'calc(100vh - '+(bottomPopoverHeight+200)+'px)':'72vh'"
            :field-conf="field_conf"
            table-key="commonTable1"
            @refresh="getList"
            @rowClick="rowClick"
            @rightMenuOperation="rightMenuOperation"
          >
            <template slot-scope="slotProps" :slot="'suite_no'">
              <div class="flex_start_center">
                <div :style="{background:(slotProps.row.warning_state==='0'?'#35b23a':'yellow')}" class="circular"></div>
                <div class="ml_05">{{ slotProps.row.suite_no }}</div>
              </div>
            </template>
          </CommonTable>
        </template>
      </CommonList>
    </div>
    <div slot="listCustomeSlot">
      <BottomPopover v-if="visible" ref="BottomPopover" :visible.sync="visible" :height.sync="bottomPopoverHeight" :client-height.sync="clientHeight">
        <div slot="header">
          <el-tabs v-model="activeTabName">
            <el-tab-pane label="组合装单品" name="details"/>
          </el-tabs>
        </div>
        <div slot="body">
          <CommonTable
            ref="detailCommonTable"
            :list="detailsList"
            :offset-y="clientHeight-80"
            :height="bottomPopoverHeight-30"
            :total="total"
            :table-key="activeTabName"
            :field-conf="detailsFieldConf"
            :list-loading="detailsListLoading"
            :selection="false"
          />
        </div>
      </BottomPopover>
    </div>
    <el-dialog
      :visible.sync="dialogVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="操作日志"
    >
      <el-table
        ref="table"
        :loading="logListLoading"
        :data="logList"
        stripe
        border
        fit
        highlight-current-row
        height="400"
        class="tableStyle2 W100"
        header-cell-class-name="headerstyle2">
        <el-table-column label="序号" type="index" prop="id" align="center"/>
        <el-table-column label="操作员" width="100" align="center" prop="create_user_name"/>
        <el-table-column label="操作" align="left" prop="log_content"/>
        <el-table-column label="操作时间" width="150" align="left" sortable>
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.create_time) }}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import CommonTable from '@/components/CommonTable'
import BottomPopover from '@/components/BottomPopover'
import Apis from '@/api/commonPage/commonList.js'
import LogApis from '@/api/financialManagement/freeGoodsConfig.js'
import { parseTime } from '@/utils/index'
export default {
  name: 'GoodsSuites',
  components: {
    CommonList,
    BottomPopover,
    CommonTable
  },
  props: {},
  data() {
    return {
      modules: 'erp',
      visible: false,
      activeTabName: 'details',
      total: 0,
      list: [],
      detailsList: [],
      logList: [],
      listLoading: false,
      detailsListLoading: false,
      logListLoading: false,
      detailsFieldConf: {},
      field_conf: {},
      bottomPopoverHeight: 200,
      clientHeight: 680,
      dialogVisible: false,
      activeTableRow: {},
      isShowMore: true
    }
  },

  methods: {
    parseTime,

    // 打开查询时的列表loading
    openListLoading() {
      this.listLoading = true
    },

    // 回调
    handleGetListCb(data) {
      this.field_conf = data.fieldConf
      this.total = data.total
      this.list = data.list
      this.listLoading = false
      this.visible = false
      this.detailsList = []
    },

    getList(data = {}) {
      this.$refs.commonList && this.$refs.commonList.getList(data)
    },

    rowClick(childProps) {
      this.visible = true
      const { row } = childProps
      this.getDetailList(row)
    },

    rightMenuOperation(childProps) {
      const { row } = childProps
      this.activeTableRow = row
      this.$refs.commonList.rightMenuOperation(childProps)
    },

    handleShowLog() {
      this.dialogVisible = true
      this.logList = []
      const { suite_id } = this.activeTableRow
      LogApis.GetGoodsSuitesLogList({
        suite_id
      }).then(response => {
        this.logListLoading = true
        if (+response.data.res_status_code === 0) {
          this.logList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      }).finally(() => {
        this.logListLoading = false
      })
    },

    getDetailList(row) {
      this.visible = true
      const queryData = {
        module: this.modules,
        params: {
          docModel: 'GoodsSuitesDetail',
          queryName: 'GetGoodsSuitesDetailList',
          query: {
            'suite_id': row.suite_id
          }
        }
      }
      this.detailsListLoading = true
      Apis.GetDocumentPageList(queryData).then(response => {
        this.detailsListLoading = false
        if (+response.data.res_status_code === 0) {
          const { data_list, field_conf } = response.data.res_content
          this.detailsList = data_list
          this.detailsFieldConf = field_conf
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
<style scoped>
.circular{
  display: inline-block;
  width: 15px;
  height: 15px;
  border-radius: 50%;
}
</style>
