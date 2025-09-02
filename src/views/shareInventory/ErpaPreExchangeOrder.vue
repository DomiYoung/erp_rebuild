<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-11-11 14:48:09
 * @LastEditors: WangQi
 * @LastEditTime: 2022-11-28 15:48:13
-->
<template>
  <div>
    <CommonList ref="commonList" doc-model-prop="ErpaPreExchangeOrder" @handleGetListCb="handleGetListCb" @openListLoading="openListLoading">
      <template slot="listContentSlot">
        <el-row v-if=" multipleData.length>0" type="flex" align="middle">
          <el-col :span="24" class="listChoose-floatHeader-container">
            <div class="left-choose-container">
              <i class="el-icon-close cp" @click="closeFloatHeader"></i>
            </div>
            <span class="choose-text-container">已选择 {{ multipleData.length }} 项</span>
            <el-button v-waves :loading="btnLoading" round class="filter-item hasIcon-btn" @click="handleClick(multipleData,'batch')">全部处理</el-button>
          </el-col>
        </el-row>
      </template>
      <template slot="tableListSlots">
        <CommonTable
          ref="commonTable1"
          :list="list"
          :total="total"
          :selection="true"
          :is-show-index="true"
          :list-loading="listLoading"
          :height="visible?'calc(100vh - '+(bottomPopoverHeight+200)+'px)':'72vh'"
          :field-conf="field_conf"
          @refresh="getList"
          @rowClick="rowClick"
          @getSelectionData="getSelectionData"
        >
          <template slot-scope="slotProps" :slot="'status'">
            <el-button :loading="slotProps.row[`loading`]" round type="warning" @click="handleClick(slotProps.row)">{{ slotProps.row[`status_name`] }}</el-button>
          </template>

        </CommonTable>
      </template>
    </CommonList>
    <div slot="listCustomeSlot">
      <BottomPopover v-if="visible" ref="BottomPopover" :visible.sync="visible" :height.sync="bottomPopoverHeight" :client-height.sync="clientHeight">
        <div slot="header">
          <el-tabs v-trim v-model="activeTabName" class="topTab" type="border-card">
            <el-tab-pane label="详情" name="details"/>
          </el-tabs>
        </div>
        <div slot="body" class="table-wrapper">
          <CommonTable
            ref="commonTable2"
            :list="detailsList"
            :offset-y="clientHeight-80"
            :height="bottomPopoverHeight-30"
            :is-show-index="true"
            :summary-method="summaryMethod"
            :total="0"
            :field-conf="detailsFieldConf"
            :list-loading="detailsListLoading"
          />
        </div>
      </BottomPopover>
    </div>
  </div>
</template>
<script>
import CommonTable from '@/components/CommonTable'
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
import BottomPopover from '@/components/BottomPopover'
import listApi from '@/api/commonPage/commonList.js'
import Api from '@/api/shareInventory'
import { addClac } from '@/utils/index'
export default {
  name: 'ErpaExchangeOrderList',
  components: {
    CommonList,
    CommonTable,
    BottomPopover
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      visible: false,
      module: 'erp',
      total: 0,
      detailTotal: 0,
      list: [],
      detailsList: [],
      listLoading: false,
      detailsListLoading: false,
      field_conf: {},
      detailsFieldConf: {},
      bottomPopoverHeight: 200,
      clientHeight: 680,
      activeTabName: 'details',
      multipleData: [],
      btnLoading: false
    }
  },
  computed: {},
  watch: {

  },
  destroyed() {},
  methods: {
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
    },
    getList(data = {}) {
      this.$refs.commonList && this.$refs.commonList.getList(data)
    },
    handleClick(data, type) {
      let list = []
      if (type === 'batch') {
        list = data.map(item => item.id)
        this.btnLoading = true
      } else {
        list = [data.id]
        this.$set(data, 'loading', true)
      }
      Api.ProcessExchangeOrder({
        ids: list
      }).then(response => {
        if (type) {
          this.btnLoading = false
        } else {
          this.$set(data, 'loading', false)
        }
        if (response.data.res_status_code === '0') {
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    rowClick(childProps) {
      this.visible = true
      const { row } = childProps
      this.getDetailList(row)
    },
    getDetailList(row) {
      let params = {}
      const queryData = {
        DocModel: 'ErpaExchangeOrder',
        QueryName: 'DetailList',
        Query: {
          id: row.id
        }
      }
      params = {
        module: this.module,
        params: { ...queryData }
      }
      this.detailsListLoading = true
      listApi.GetDocumentPageList(params).then(response => {
        this.detailsListLoading = false
        if (+response.data.res_status_code === 0) {
          const { data_list, field_conf } = response.data.res_content
          this.detailsList = data_list
          this.detailsFieldConf = field_conf
          if (this.$refs.commonTable2) this.$refs.commonTable2.doLayout()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getSelectionData(val) {
      this.multipleData = val
    },
    closeFloatHeader() {
      this.multipleData = []
      this.$refs.commonTable1.$refs.table.clearSelection()
    },
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['goods_num'] = data.map(item => Number(item['goods_num']))

      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'goods_num':
            sums[index] = this.sum(values['goods_num'])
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
    addClac

  }
}
</script>
