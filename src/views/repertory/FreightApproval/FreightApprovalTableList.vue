<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-date-picker
            v-model="time_data"
            :unlink-panels="false"
            type="daterange"
            size="mini"
            value-format="yyyy-MM-dd"
            format="yyyy-MM-dd"
            style="width: 220px; vertical-align: middle; margin-bottom: 10px"
            range-separator="-"
            start-placeholder="开始创建"
            end-placeholder="结束创建"
            @keyup.enter.native="handleFilter"
            @change="changeTime"
          />
          <el-select
            v-model="listQuery.request_type"
            filterable
            clearable
            placeholder="请选择结算对象"
            style="width: 150px;"
            class="filter-item"
          >
            <el-option v-for="item in settlementList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select
            v-model="logisticsParams"
            filterable
            clearable
            placeholder="请选择结算承运商"
            style="width: 180px;"
            class="filter-item"
            @change="changeLogisticsParams()">
            <el-option v-for="item in logisticList" :key="item.logistics_value" :label="item.label" :value="item.logistics_value"/>
          </el-select>
          <el-select
            v-model="listQuery.warehouse_no"
            filterable
            clearable
            placeholder="请选择始发仓库"
            style="width: 200px;"
            class="filter-item">
            <el-option v-for="item in warehouseList" :label="item.name" :key="item.value" :value="item.value"/>
          </el-select>
          <el-select
            v-model="listQuery.oak_logistics_price_status"
            filterable
            clearable
            placeholder="请选择状态"
            style="width: 150px;"
            class="filter-item"
          >
            <el-option v-for="item in logisticsPriceStatusList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.create_user_name" placeholder="创建人" clearable filterable class="filter-item" style="width: 150px" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.rule_name" placeholder="规则名称" clearable filterable class="filter-item" style="width: 150px" @keyup.enter.native="handleFilter" />

        </div>
        <div slot="searchButton">
          <el-button v-waves class="filter-item" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="handleFilter" />
          <el-button v-waves class="filter-item" type="primary" @click="handleCreate()">新增</el-button>
        </div>
        <div slot="searchList" class="filter-container">

        </div>
      </AdvancedSearch>
      <CommonTable
        :list="list"
        :list-query="listQuery"
        :field-conf="field_conf"
        :total="total"
        :list-loading="listLoading"
        style="padding-top: 10px"
        height="72vh"
        @refresh="getList"
        @rightMenuOperation="rightMenuOperation"

      >

        <template slot="approval_code" slot-scope="scope">
          <a target="_blank" @click="handleOpenDetail(scope.row)">{{ scope.row.approval_code }}</a>
        </template>

        <template slot="logistics_name" slot-scope="scope">
          <span>{{ scope.row.logistics_name }}
            <el-tag v-if="scope.row.logistics_type === 0" type="success">快递</el-tag>
            <el-tag v-if="scope.row.logistics_type === 1" >物流</el-tag>
          </span>
        </template>

        <template slot="oak_logistics_price_status" slot-scope="scope">
          <tag :scene="scope.row.oak_logistics_price_status_style">{{ scope.row.oak_logistics_price_status_name }}</tag>
        </template>

      </CommonTable>
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleCopyDetail(row)">
            <span>复制</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-document">
            <Log :id="row.id" title="操作日志" show-type="text" type="oak_logistics_price_config_draft_tbl" detail-type="oak_logistics_price_config_detail_draft_tbl" />
          </el-dropdown-item>
        </div>
      </Contextmenu>
    </div>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log'

import { GetBaseDataByCodetype } from '@/api/common'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import Api from '@/api/repertory/settlementParameter'
import {
  GetAllLogisticsCarrierInfo,
  GetOakConfigList
} from '@/api/repertory/FreightApprovalTableList'
import waves from '@/directive/waves' // Waves directive
export default {
  name: 'CompensationTrack',
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable,
    Contextmenu,
    Log
  },
  directives: {
    waves
  },
  props: {
    // 父辈向子辈传参
  },
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1

      },
      settlementList: [], // 结算对象数组
      logisticList: [],
      warehouseList: [],
      logisticsPriceStatusList: [],
      logisticsParams: '',
      time_data: '',
      // 赔付类型
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      btnPrev: false,
      btnNext: false,
      row: {}
    }
  },
  computed: {

  },
  watch: {
    // 监测变化
  },
  created() {

  },

  mounted() {
    // 页面进入时加载内容时干些事情
    this.getInfo()
    this.getList()
    this.GetlogisticList()
    this.dropDownData()
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  activated() {
    // this.getList()
  },
  methods: {
    // 方法
    checkPermissionByMeta,
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    // 查看详情
    handleOpenDetail(obj) {
      console.log(obj.id)
      this.list.forEach((item, index) => {
        if (obj.id === item.id) {
          this.listindex = index
        }
      })
      const arr = this.$getMenuChangeToStatus(this.list.length, this.listQuery.page_no, this.listQuery.page_size, this.listindex, this.total)
        ;[this.btnPrev, this.btnNext] = arr
      this.$router.push({
        path: 'viewFreightApproval',
        query: {
          id: obj.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: 'freightApprovalTableList'
        }

      })
    },

    /**
     * @description: 复制详情
     * @param {type}
     * @return {type}
     */
    handleCopyDetail(row) {
      this.$router.push({
        path: 'createFreightApproval',
        query: {
          id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 4, // 1 新增 2 修改 3 查看 4复制
          backUrl: 'freightApprovalTableList'
        }
      })
    },

    getList() {
      this.listLoading = true
      GetOakConfigList(this.listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.list = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
    },
    changeTime() {
      this.$set(this.listQuery, 'createtime_from', (this.time_data && this.time_data[0]) || '')
      this.$set(this.listQuery, 'createtime_to', (this.time_data && this.time_data[1]) || '')
    },
    changeLogisticsParams() {
      if (this.logisticsParams) {
        this.logisticList.forEach(item => {
          if (item.logistics_value === this.logisticsParams) {
            this.$set(this.listQuery, 'logistics_name', item.logistics_name)
            this.$set(this.listQuery, 'logistics_type', item.logistics_type_value)
          }
        })
      } else {
        this.$set(this.listQuery, 'logistics_name', '')
        this.$set(this.listQuery, 'logistics_type', '')
      }
    },
    dropDownData() {
      // 始发仓库
      Api.GetWareHouseInfo().then((response) => {
        if (response.data.res_status_code === '0') {
          this.warehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    async getInfo() {
      await this.handleGetBaseDataByCodetype('settlement_object_value', 'settlementList')
      await this.handleGetBaseDataByCodetype('oak_logistics_price_status', 'logisticsPriceStatusList')
    },
    async handleGetBaseDataByCodetype(codetype, obj) {
      await GetBaseDataByCodetype({ codetype }).then(res => {
        if (res.data.res_status_code === '0') {
          this[obj] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    GetlogisticList() {
      GetAllLogisticsCarrierInfo().then(res => {
        if (res.data.res_status_code === '0') {
          this.logisticList = res.data.res_content
          this.logisticList.forEach(el => {
            el.label = el.logistics_name + '(' + el.logistics_type_name + ')'
          })
          console.log(this.logisticList)
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    // 创建新的物流审批
    handleCreate() {
      this.$router.push({
        path: 'createFreightApproval',
        query: {
          // id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 1, // 1 新增 2 修改 3 查看
          backUrl: 'freightApprovalTableList'
        }
      })
      // this.orderDetailData = {};
      // this.orderFlag = 1;
      // this.showOrderDetail = true;
      // this.orderDetailTitle = "创建订单";
    },
    // 右键点击打开菜单
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.row = row
    }

  }
}
</script>
<style scoped lang="scss"></style>
