<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch
        ref="advancedSearch"
        :is-show-more="false"
        class="filter-item"
        @clearQuery="clearQuery"
      >
        <div slot="searchHeader" style="display:inline-block">
          <el-date-picker
            v-trim v-model="listQuery.time"
            :unlink-panels="false"
            type="daterange"
            size="mini"
            value-format="yyyy-MM-dd"
            format="yyyy-MM-dd"
            style="width: 220px;vertical-align: middle;margin-bottom: 10px; margin-right: 10px;"
            range-separator="-"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim v-model="listQuery.original_no"
            class="filter-item "
            style="width: 200px; margin-right: 10px; "
            filterable
            clearable
            placeholder="原始单号"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim v-model="listQuery.logistics_no"
            class="filter-item "
            style="width: 200px; margin-right: 10px; "
            filterable
            clearable
            placeholder="物流单号"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim v-model="listQuery.refund_no"
            class="filter-item "
            style="width: 200px; margin-right: 10px; "
            filterable
            clearable
            placeholder="申请单号"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim v-model="listQuery.reference_no"
            class="filter-item "
            style="width: 200px; margin-right: 10px; "
            filterable
            clearable
            placeholder="商丘订单号"
            @keyup.enter.native="handleFilter"
          />
          <el-select
            v-trim v-model="listQuery.status"
            class="filter-item "
            style="width: 200px; margin-right: 10px; "
            filterable
            clearable
            placeholder="状态"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in baseInfo.refund_push_status"
              :key="item.value"
              :value="item.value"
              :label="item.name"
            />
          </el-select>
          <el-select
            v-trim v-model="listQuery.stockin_status"
            class="filter-item "
            style="width: 200px; margin-right: 10px; "
            filterable
            clearable
            placeholder="入库状态"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in baseInfo.refund_stockin_status"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-select
            v-trim v-model="listQuery.shop_nos"
            class="filter-item "
            style="width: 220px; margin-right: 10px; "
            filterable
            clearable
            multiple
            collapse-tags
            placeholder="店铺"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in shopList"
              :key="item.shop_no"
              :label="item.shop_name"
              :value="item.shop_no"
            />
          </el-select>
          <el-select
            v-trim v-model="listQuery.is_package"
            class="filter-item "
            style="width: 200px; margin-right: 10px; "
            filterable
            clearable
            placeholder="是否拆包"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in packageList"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-input
            v-trim v-model="listQuery.wdt_spec_no"
            class="filter-item "
            style="width: 200px; margin-right: 10px; "
            filterable
            clearable
            placeholder="商品编码"
            @keyup.enter.native="handleFilter"
          >
            <div slot="searchList" class="searchList">
              <el-form
                ref="searchForm"
                :model="listQuery"
                label-position="right"
                label-width="100px"
              >
                <el-row/>
              </el-form>
            </div>
        </el-input></div>
        <div slot="searchButton" style="display:inline-block">
          <el-button
            v-waves
            icon="el-icon-search"
            type="primary"
            class="filter-item"
            @click="handleFilter"
          />
          <el-button
            v-waves
            :disabled="multipleSelection.length > 0 ? false : true"
            class="filter-item"
            type="primary"
            icon="el-icon-s-promotion"
            @click="handleOperate(1, '1')"
          >推送旺店通</el-button
          >
          <el-button
            v-waves
            :disabled="multipleSelection.length > 0 ? false : true"
            class="filter-item"
            type="primary"
            icon="el-icon-s-promotion"
            @click="handleOperate(2, '1')"
          >递交商丘</el-button
          >
          <el-button
            v-waves
            :disabled="multipleSelection.length > 0 ? false : true"
            class="filter-item"
            type="primary"
            icon="el-icon-s-promotion"
            @click="handleOperate(3, '1')"
          >同步商品信息</el-button
          >
          <el-button
            v-waves
            :disabled="multipleSelection.length > 0 ? false : true"
            class="filter-item"
            type="primary"
            @click="handleOperate(5, '1')"
          >取消退货</el-button
          >
          <el-button
            v-waves
            :disabled="multipleSelection.length > 0 ? false : true"
            class="filter-item"
            type="primary"
            @click="handleOperate(6, '1')"
          >转退巨沃</el-button
          >
        </div>
      </AdvancedSearch>
    </div>
    <div class="list-container">
      <CommonTable
        :list-query="listQuery"
        :list="list"
        :total="total"
        :field-conf="fieldConf"
        :list-loading="listLoading"
        :selection="true"
        :select-init="selectInit"
        height="44vh"
        @refresh="getList"
        @rightMenuOperation="rightMenuOperation"
        @rowClick="rowClick"
        @getSelectionData="getSelectionData"
        @handleSelectionChangeAll="handleSelectionChangeAll"
        @selectChange="selectChange"
      >
        <template slot="original_no" slot-scope="slotProps">
          <el-tooltip
            v-if="slotProps.row.original_no.length > 1"
            effect="dark"
            content=""
            placement="right"
          >
            <div slot="content">
              <span
                v-for="(item, index) in slotProps.row.original_no"
                :key="index"
              >
                <span>{{ item }}</span>
                <br />
              </span>
            </div>
            <span class="color1">{{
              `(${slotProps.row.original_no.length - 1})` +
                slotProps.row.original_no[0]
            }}</span>
          </el-tooltip>
          <span v-else>{{ slotProps.row.original_no[0] }}</span>
        </template>
        <template slot="status_name" slot-scope="slotProps">
          <tag :scene="changeType(slotProps.row)[1]">{{
            changeType(slotProps.row)[0]
          }}</tag>
        </template>
        <template slot="create_time" slot-scope="slotProps">
          <span>{{ parseTime(slotProps.row.create_time) }}</span>
        </template>
        <template slot="update_time" slot-scope="slotProps">
          <span>{{ parseTime(slotProps.row.update_time) }}</span>
        </template>
      </CommonTable>
    </div>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini">
          <span @click="handleOperate(3, '2')">同步商品信息</span>
        </el-dropdown-item>
        <!-- <el-dropdown-item size="mini">
          <span @click="handleOperate(4)"
            >获取最新入库状态</span
          >
        </el-dropdown-item> -->
      </div>
    </Contextmenu>
    <div style="background:white;">
      <el-tabs
        v-trim v-model="activeName"
        type="border-card"
        style="height:100%"
        @tab-click="handleClick"
      >
        <el-tab-pane label="退货详情" name="returnDetails">
          <dataDetails
            v-if="activeName == 'returnDetails'"
            :data-obj="dataObj"
          />
        </el-tab-pane>
        <el-tab-pane label="收货详情" name="receiptDetails">
          <dataDetails
            v-if="activeName == 'receiptDetails'"
            :data-obj="dataObj"
          />
        </el-tab-pane>
        <el-tab-pane label="旺店通退货入库详情" name="returnToWarehouse">
          <dataDetails
            v-if="activeName == 'returnToWarehouse'"
            :data-obj="dataObj"
          />
        </el-tab-pane>
        <el-tab-pane label="旺店通调拨入库详情" name="transfer">
          <dataDetails
            v-if="activeName == 'transfer'"
            :data-obj="dataObj"
          />
        </el-tab-pane>
        <el-tab-pane label="日志" name="log">
          <dataDetails
            v-if="activeName == 'log'"
            :data-obj="dataObj"
          />
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Contextmenu from '@/components/Contextmenu'
import waves from '@/directive/waves'
import { GetBaseData, GetShopList } from '@/api/common'
import { parseTime, deepClone } from '@/utils/index'
import dataDetails from './components/sqDataDetails'
import {
  GetRefundPageList,
  PushToWdt,
  PushToMinquan,
  SynRefundGoods,
  CancelRefund,
  PushToGwall
} from '@/api/sqAffairs'
export default {
  name: 'ReturnRequestList',
  directives: {
    waves
  },
  components: {
    Contextmenu,
    AdvancedSearch,
    CommonTable,
    dataDetails
  },
  props: {
    height: {
      type: Number,
      default: 100
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      },
      activeTableRow: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      list: [],
      listLoading: false, // 加载
      multipleSelection: [],
      fieldConf: {},
      baseInfo: {},
      formdata: {},
      activeName: 'returnDetails',
      dataObj: {
        id: null,
        type: 1,
        rowClick: true
      },
      shopList: [],
      packageList: [
        { value: 1, name: '是' },
        { value: 0, name: '否' }
      ]
    }
  },
  watch: {
    activeTableRow: {
      handler(val) {
        if (val) {
          this.dataObj.id = val.id
        }
      },
      immediate: true,
      deep: true
    }
  },
  created() {
    this.getList()
    this.getInfo()
  },
  methods: {
    parseTime,
    initListQuery() {
      if (this.listQuery.time) {
        this.listQuery.start_time = this.listQuery.time[0]
        this.listQuery.end_time = this.listQuery.time[1]
      } else {
        this.listQuery.start_time = ''
        this.listQuery.end_time = ''
      }
      if (this.listQuery.shop_nos) {
        this.listQuery.shop_no = this.listQuery.shop_nos.join(',')
      }
    },
    // 主列表数据
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      this.initListQuery()
      GetRefundPageList({ ...this.listQuery, ...tableListQuery }).then(
        response => {
          this.listLoading = false
          if (response.data.res_status_code == 0) {
            this.list = response.data.res_content.data_list
            this.total = response.data.res_content.total_count
            this.fieldConf = response.data.res_content.field_conf
            if (this.list.length > 0) {
              // 退货详情，默认显示列表的第一条
              this.activeTableRow = this.list[0]
              this.dataObj.rowClick = true
            } else {
              this.activeTableRow = {}
            }
            if (this.$refs.table) {
              this.$refs.table.bodyWrapper.scrollTop = 0
            }
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    // 公共接口获取字段
    async getInfo() {
      await GetBaseData({
        codetypes: 'refund_push_status,refund_stockin_status'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetShopList().then(res => {
        if (res.data.res_status_code == 0) {
          this.shopList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    //  搜索
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 高级搜索
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    getSelectionData(data) {
      let cpData = [] // 子组件返回数据
      cpData = deepClone(data)
      this.multipleSelection = []
      this.multipleSelection.push(...cpData)
    },
    selectInit(row, index) {
      return true
    },
    handleSelectionChangeAll(data) {
      const cpdata = deepClone(data)
    },
    selectChange() {},
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        const values = data.map(item => Number(item[column.property]))
        values['goods_no'] = data.map(item => item['goods_no'])
        if (column.property == 'goods_no') { sums[index] = [...new Set(values['goods_no'])].length }
        if (!values.every(value => isNaN(value))) {
          sums[index] = values.reduce((prev, curr) => {
            const value = Number(curr)
            if (!isNaN(value)) {
              return prev + curr
            } else {
              return prev
            }
          }, 0)
          sums[index]
        } else {
          sums[index]
        }
      })
      return sums
    },
    changeType(row) {
      const returnVal = []
      this.baseInfo.refund_push_status &&
        this.baseInfo.refund_push_status.forEach(element => {
          if (element.value == row.status) {
            returnVal.push(element.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
    },
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.activeTableRow = row
      this.dataObj.rowClick = false
      // if (event.type == 'click') {
      //   this.dataObj.rowClick = true
      // }
    },
    rowClick(childProps) {
      const { row } = childProps
      this.activeTableRow = row
      this.dataObj.rowClick = true
    },
    async handleOperate(num, type) {
      const detailList = []
      let id
      if (this.multipleSelection.length > 0 && type == '1') {
        // 多选
        if (num && num === 6) {
          this.multipleSelection.forEach(item => {
            detailList.push({
              refund_no: item.refund_no,
              warehouse_no: item.warehouse_no,
              logistics_no: item.logistics_no
            })
          })
        } else {
          id = this.multipleSelection.map(item => {
            return item.id
          })
        }
      } else if (this.activeTableRow.id && type == '2') {
        id = [this.activeTableRow.id]
      }

      let response
      if (num && num === 1) {
        // 推送旺店通
        response = await PushToWdt(id)
      } else if (num && num === 2) {
        // 递交商丘
        response = await PushToMinquan(id)
      } else if (num && num === 3) {
        // 同步商品信息
        response = await SynRefundGoods(id)
      } else if (num && num === 4) {
        // 获取最新入库状态
      } else if (num && num === 5) {
        // 取消退货
        response = await CancelRefund(id)
      } else if (num && num === 6) {
        // 转退巨沃
        response = await PushToGwall(detailList)
      }
      if (response.data.res_status_code === '0') {
        this.$message.success('操作成功')
        this.getList()
      } else {
        this.$message({
          type: 'error',
          message: response.data.res_message
        })
      }
    },
    async handleClick(tab, event) {
      if (tab.name == 'returnDetails') {
        // 退货详情
        this.dataObj = Object.assign(this.dataObj, {
          id: this.activeTableRow.id,
          type: 1
        })
      } else if (tab.name == 'receiptDetails') {
        // 收货详情
        this.dataObj = Object.assign(this.dataObj, {
          id: this.activeTableRow.id,
          type: 2
        })
      } else if (tab.name == 'returnToWarehouse') {
        // 旺店通退货入库详情
        this.dataObj = Object.assign(this.dataObj, {
          id: this.activeTableRow.id,
          type: 3
        })
      } else if (tab.name == 'transfer') {
        // 旺店通调拨入库详情
        this.dataObj = Object.assign(this.dataObj, {
          id: this.activeTableRow.id,
          type: 4
        })
      } else if (tab.name == 'log') {
        // 日志
        this.dataObj = Object.assign(this.dataObj, {
          id: this.activeTableRow.id,
          type: 5
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.color1 {
  color: #72bbc1;
}
.color2 {
  color: red;
}
/deep/ {
  .list-container {
    height: 50vh;
    .el-table__body tr.current-row > td {
      background-color: #b8cfce !important;
    }
  }
}
</style>
