<!--
 * @Descripttion:
 * @Author: jiayi
 * @Date: 2022-10-10 09:56:09
 * @LastEditors: WangQi
 * @LastEditTime: 2023-12-14 13:59:10
-->
<template>
  <div>
    <CommonList ref="commonList" module-prop="erp" doc-model-prop="CgSupplyPrice" @listRowClick="listRowClick"/>
    <div slot="listCustomeSlot">
      <BottomPopover v-if="visible" ref="BottomPopover" :visible.sync="visible" :height.sync="bottomPopoverHeight" :client-height.sync="clientHeight">
        <div slot="header">
          <el-tabs v-trim v-model="activeTabName" class="topTab" type="border-card">
            <el-tab-pane label="供货价详情" name="details"/>
          </el-tabs>
        </div>
        <div slot="body" class="table-wrapper ladder-table">

          <el-table
            v-loading="detailsListLoading"
            ref="table"
            :key="999"
            :data="detailsList"
            :row-class-name="'cp'"
            :offset-y="clientHeight-80"
            :height="bottomPopoverHeight-30"
            border
            fit
            stripe
            highlight-current-row
            style="width: 100%"
            header-cell-class-name="headerstyle"

          >
            <el-table-column
              prop="ladder_name"
              label="阶梯名称"
            />
            <el-table-column
              prop="ladder_scope_name"
              label="数量范围"
            />
            <el-table-column
              prop="ladder_price"
              label="供货价"
            >
              <template slot-scope="scope">
                {{
                  scope.row.ladder_price
                    ? number_format(scope.row.ladder_price, 4)
                    : scope.row.ladder_price
                }}
              </template>
            </el-table-column>

          </el-table>
        </div>
      </BottomPopover>
    </div>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import CommonTable from '@/components/CommonTable'
import BottomPopover from '@/components/BottomPopover'
import Apis from '@/api/commonPage/commonList.js'
import { number_format, deepClone } from '@/utils/index'
export default {
  name: 'CgSupplyPriceList',
  components: {
    CommonList,
    BottomPopover,
    CommonTable
  },
  props: {},
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      },
      module: 'erp',
      visible: false,
      activeTabName: 'details',
      total: 0,
      detailsList: [],
      detailsListLoading: false,
      detailsFieldConf: {},
      bottomPopoverHeight: 200,
      clientHeight: 680,
      queryName: 'StockManagermentDetail'
    }
  },
  created() {
    const { isFromOtherDetail, wdt_spec_no, currency, org_code, provider_name, price_type, status, temporary_price } = this.$route.query
    if (isFromOtherDetail) {
      const listQuery = {
        wdt_spec_no,
        currency,
        org_code,
        provider_name,
        status,
        price_type,
        temporary_price
      }
      setTimeout(() => {
        this.getList(listQuery)
      }, 500)
    }
  },
  methods: {
    deepClone,
    number_format,
    /**
     * @description: 列表查询
     * @param {*}
     * @return {*}
     */
    getList(listQuery) {
      const data = {
        tableListQuery: listQuery
      }
      this.$refs.commonList && this.$refs.commonList.getList(data)
    },

    /**
     * @description: 行点击事件
     * @param {Object} row - 当前行数据
     * @return {*}
     */
    listRowClick({ row }) {
      // 阶梯报价显示dialog,否则不显示
      if (row.price_terms === '1') { this.getDetailList(row) } else {
        this.visible = false
      }
    },

    /**
     * @description: 明细列表查询
     * @param {Object} row - 当前行数据
     * @return {*}
     */
    getDetailList(row) {
      this.visible = true
      const queryData = {
        module: 'erp',
        params: {
          docModel: 'CgSupplyPriceLadder',
          queryName: 'CgSupplyPriceLadderGetList',
          query: {
            'guid': row.guid

          }
        }
      }
      this.detailsListLoading = true
      Apis.GetList(queryData).then(response => {
        this.detailsListLoading = false
        if (+response.data.res_status_code === 0) {
          this.detailsList = response.data.res_content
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
