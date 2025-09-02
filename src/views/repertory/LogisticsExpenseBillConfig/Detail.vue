<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-11-17 17:59:41
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-04-28 14:32:12
-->
<template>
  <div v-loading="loading">
    <CommonPage
      ref="commonPage"
      :slots-form-data="formdata"
      :module-prop="module"
      :doc-model-prop="'LogisticsExpenseBillConfig'"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <template slot="formItemsSlots">
        <el-form ref="formSlots" :model="formdata" label-width="90px">
          <el-row>
            <el-col :span="6">
              <el-form-item label="账期" prop="expense_bill_time">
                <el-date-picker
                  v-model="formdata.expense_bill_time"
                  disabled
                  type="month"
                  placeholder="选择月"
                  style="width:100%;"
                  value-format="yyyy-MM" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="公司主体">
                <el-input v-model.trim="formdata.company_name" disabled />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="物流供应商">
                <el-input v-model="formdata.provider_name" disabled />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="总金额">
                <el-input v-model="formdata.amount" disabled >
                  <template slot="append">元</template>
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="账单类型">
                <el-input v-model="formdata.bill_type_name" disabled />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </template>
      <template slot="tableItemsSlots">
        <el-tabs v-model="activeName" @tab-click="handleTabClick">
          <div class="filter-container" v-if="activeName==='GetLogisticsExpenseBillDataList' || activeName==='GetLogisticsExpenseBillMonthlyList'" >
            <span v-if="activeName==='GetLogisticsExpenseBillDataList'">
              <el-select v-model="detailListQuery1.logistics_expense_type" class="filter-item wth_150" clearable filterable placeholder="请选择费用类型">
                <el-option v-for="item in baseInfo.logistics_expense_type" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
              <el-input v-trim v-model="detailListQuery1.logistics_no" placeholder="请输入物流单号" clearable class="filter-item wth_150" />
              <el-input v-trim v-model="detailListQuery1.business_no" placeholder="请输入业务单号" clearable class="filter-item wth_150" />
              <el-input v-trim v-model="detailListQuery1.inventory_no" placeholder="请输入出入库单号" clearable class="filter-item wth_150" />
            </span>
            <span v-if="activeName==='GetLogisticsExpenseBillMonthlyList'">
              <el-select v-model="detailListQuery2.logistics_expense_type" class="filter-item wth_150" clearable filterable placeholder="请选择物料">
                <el-option v-for="item in baseInfo.logistics_expense_type" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
              <el-select v-model="detailListQuery2.shop_no" :remote-method="(query)=>{remoteMethod(query,'shop')}" remote clearable filterable placeholder="请选择店铺" class="filter-item wth_200" >
                <el-option v-for="item in shopList" :key="item.Key" :label="item.Value" :value="item.Key"/>
              </el-select>
              <el-select v-model="detailListQuery2.brand_code" :remote-method="(query)=>{remoteMethod(query,'brand')}" remote clearable filterable placeholder="请选择品牌" class="filter-item wth_200" >
                <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
              </el-select>
            </span>
            <el-button v-waves class="filter-item primary-btn" type="primary" icon="el-icon-search" @click="handleFilter"/>
          </div>
          <el-tab-pane label="明细" name="GetLogisticsExpenseBillDataList">
            <CommonTable
              ref="commonTable1"
              :total="detailTotal1"
              :list="detailList1"
              :field-conf="detailFieldConf1"
              :list-loading="detailListLoading1"
              :height="tableHeight"
              @refresh="getDetailList"/>
          </el-tab-pane>
          <el-tab-pane label="汇总" name="GetLogisticsExpenseBillMonthlyList">
            <CommonTable
              ref="commonTable2"
              :total="detailTotal2"
              :list="detailList2"
              :field-conf="detailFieldConf2"
              :list-loading="detailListLoading2"
              :height="tableHeight"
              @refresh="getDetailList"/>
          </el-tab-pane>
          <el-tab-pane label="SRM汇总" name="GetLogisticsExpenseBillToSRMList">
            <CommonTable
              ref="commonTable3"
              :total="detailTotal3"
              :list="detailList3"
              :field-conf="detailFieldConf3"
              :list-loading="detailListLoading3"
              :height="tableHeight"
              @refresh="getDetailList"/>
          </el-tab-pane>
        </el-tabs>
      </template>
    </CommonPage>
  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import { deepClone } from '@/utils/index'
import { GetBaseData, GetBrandList } from '@/api/common'
import { GetAllShops } from '@/api/storeWarehouseLogisticsRelationship'
import waves from '@/directive/waves'
import Apis from '@/api/commonPage/commonList.js'
import CommonTable from '@/components/CommonTable'
import { debounce } from 'lodash'

export default {
  name: 'LogisticsExpenseBillConfigDetail',
  components: {
    CommonPage,
    CommonTable
  },
  directives: { waves },
  data() {
    return {
      loading: false,
      tableHeight: 0,
      module: 'erp',
      DocModel: 'LogisticsExpenseBillConfig',
      formdata: {},
      activeName: 'GetLogisticsExpenseBillDataList',
      detailListQuery1: {
        page_no: 1,
        page_size: 50
      },
      detailListQuery2: {
        page_no: 1,
        page_size: 50
      },
      detailListQuery3: {
        page_no: 1,
        page_size: 50
      },
      detailList1: [],
      detailList2: [],
      detailList3: [],
      detailTotal1: 0,
      detailTotal2: 0,
      detailTotal3: 0,
      detailFieldConf1: {},
      detailFieldConf2: {},
      detailFieldConf3: {},
      detailListLoading1: false,
      detailListLoading2: false,
      detailListLoading3: false,
      baseInfo: {},
      shopList: [],
      brandList: [],
      tabIndex: 1,
      apiFunList: {
        'brand': GetBrandList,
        'shop': GetAllShops
      }
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.resizeTable()
    })
    // 监听窗口调整大小事件
    window.addEventListener('resize', this.resizeTable)
  },
  beforeDestroy() {
    // 移除窗口调整大小事件监听
    window.removeEventListener('resize', this.resizeTable)
  },
  created() {
    this.getInfo()
  },
  methods: {
    deepClone,
    /**
     * @description: 计算明细列表高度
     */
    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$refs[`commonTable${this.tabIndex}`].$refs.table.$el
      const offsetTop = table.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 50
    },

    /**
     * @description: 获取数据源
     */
    getInfo() {
      GetBaseData({
        codetypes:
          'logistics_expense_type'
      }).then((response) => {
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
     * @description: 获取详情数据回调
     * @param {Object} data - 回调数据
     * @return {*}
     */
    getDocumentByIdData(data) {
      if (data) {
        this.loading = true
        this.formdata = deepClone(data.formValue)
        this.$nextTick(() => {
          this.loading = !this.formdata.id
        })
        this.getDetailList()
      }
    },

    /**
     * @description: 获取明细列表数据
     * @param {Object} data 分页等数据
     * @return {*}
     */
    getDetailList(data = {}) {
      const { id } = this.formdata
      const index = this.activeName === 'GetLogisticsExpenseBillDataList' ? 1 : (this.activeName === 'GetLogisticsExpenseBillMonthlyList' ? 2 : 3)
      const formatListQuery = data.tableListQuery ? { ...this[`detailListQuery${index}`], ...data.tableListQuery } : { ...this[`detailListQuery${index}`] }
      const { page_size, page_no, ...listQuery } = formatListQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const paramsObj = {
        module: this.module,
        params: {
          DocModel: this.DocModel,
          queryName: this.activeName,
          Query: {
            id,
            ...listQuery
          },
          ...PageInfo
        }
      }
      this[`detailListLoading${index}`] = true
      Apis.GetDocumentPageList({ ...paramsObj }).then(res => {
        if (res.data.res_status_code === '0') {
          const { data_list, field_conf, total_count } = res.data.res_content
          this.$set(this, [`detailList${index}`], data_list)
          this.$set(this, [`detailFieldConf${index}`], field_conf)
          this.$set(this, [`detailTotal${index}`], total_count)
          this.resizeTable()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).finally(() => {
        this[`detailListLoading${index}`] = false
      })
    },

    /**
     * @description: 查询列表
     */
    handleFilter() {
      this[`detailListQuery${this.tabIndex}`].page_no = 1
      this.getDetailList(this.tabIndex)
    },

    /**
     * @description: tab选中事件
     * @param {Object}tab 被选中的标签 tab 实例
     * @return {*}
     */
    handleTabClick(tab) {
      this.$set(this, 'tabIndex', Number(tab.index) + 1)
      this.getDetailList(this.tabIndex)
    },

    /**
     * @description: 远程搜索
     * @param {String} query - 查询关键字
     * @param {String} type - 类型：区分品牌/店铺
     * @return {*}
     */
    remoteMethod(query, type) {
      if (query) {
        this.getSelectList(query, type)
      } else {
        this[`${type}List`] = []
      }
    },

    /**
     * @description: 输入时防抖事件
     * @param {String} query - 查询关键字
     * @param {String} type - 类型：区分品牌/店铺
     * @return {*}
     */
    getSelectList: debounce(async function(query, type) {
      const params = {
        [`${type}_name`]: query
      }
      try {
        const res = await this.apiFunList[type]({
          ...params
        })
        if (res.data.res_status_code === '0') {
          this[`${type}List`] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (err) {
        console.log(err)
      }
    }, 500)
  }
}
</script>
