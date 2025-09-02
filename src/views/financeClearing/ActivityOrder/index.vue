<!--
 * @Descripttion: 活动订单
 * @Author: cc
 * @Date: 2021-05-19 14:28:03
 * @LastEditors: your name
 * @LastEditTime: 2023-11-30 14:49:04
-->
<template>
  <div class="checkList app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-date-picker v-trim v-model="listQuery.year_month" class="filter-item" type="month" value-format="yyyy-MM" placeholder="账期" style="width:160px"/>
          <el-date-picker v-trim v-model="listQuery.settlement_year_month" class="filter-item" type="month" style="width:160px" value-format="yyyy-MM" placeholder="结算月份"/>
          <el-input v-trim v-model="listQuery.title" placeholder="活动名称" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编码" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-select v-trim v-model="listQuery.shop_no" class="filter-item wth_150" clearable filterable placeholder="选择店铺">
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
          </el-select>
          <el-input v-trim v-model="listQuery.src_tid" placeholder="原始单号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.src_oid" placeholder="原始子单号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-date-picker v-trim v-model="listQuery.order_time_from" class="filter-item" value-format="yyyy-MM-dd" type="date" style="width:160px" placeholder="下单日期起"/>
          <el-date-picker v-trim v-model="listQuery.order_time_to" class="filter-item" type="date" value-format="yyyy-MM-dd" style="width:160px" placeholder="下单日期止"/>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
          <el-button v-waves :icon="excelFlag?'el-icon-loading':'el-icon-download'" :disabled="excelFlag" class="filter-item hasIcon-btn" type="default" round @click="handleDownload">导出</el-button>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">

        </div>
      </AdvancedSearch>
    </div>
    <CommonTable ref="commonTable" :list="list" :total="total" :field-conf="fieldConf" :height="height" :list-loading="listLoading" @refresh="getList"/>

  </div>
</template>
<script>
import Api from '@/api/financeClearing/activityOrder'
import { GetShopByClearingShop } from '@/api/common'
import AdvancedSearch from '@/components/AdvancedSearch'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
export default {
  name: 'ActivityOrder',
  directives: { waves },
  components: {
    HeaderContextmenu,
    AdvancedSearch,
    CommonTable
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      total: 0,
      baseInfo: {},
      list: [],
      listLoading: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        year_month: parseTime(new Date(new Date().getTime() - 3600 * 1000 * 24 * 30), '{y}-{m}')
      },
      tableListQuery: {},
      fieldConf: {},
      shopList: [],
      excelFlag: false
    }
  },
  created() {
    this.getList()
    this.getInfo()
  },
  methods: {
    parseTime,
    getInfo() {
      GetShopByClearingShop({ realizable_method: -1, is_kol_clearing: 1 }).then(
        response => {
          if (response.data.res_status_code === '0') {
            this.shopList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    getList(data = {}) {
      data.tableListQuery ? this.tableListQuery = data.tableListQuery : ''
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      this.listLoading = true
      Api.GetPromotionUsedInfo({ ...listQuery, ...this.tableListQuery }).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          this.fieldConf = res.data.res_content.field_conf
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 清空查询条件
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    // 导出
    handleDownload() {
      this.excelFlag = false
      Api.ExportPromotionUsedInfo({ ...this.listQuery, ...this.tableListQuery }).then(res => {
        this.excelFlag = false
        if (res.data.res_status_code === '0') {
          window.open(res.data.res_content)
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    }
  }
}
</script>
