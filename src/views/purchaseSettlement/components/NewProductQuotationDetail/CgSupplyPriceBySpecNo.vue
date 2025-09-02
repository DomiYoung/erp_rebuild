<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-01-31 10:16:18
 * @LastEditors: WangQi
 * @LastEditTime: 2023-04-04 13:32:26
-->
<template>
  <el-dialog :visible.sync="dialogVisable" :close-on-click-modal="false" :append-to-body="true" title="查看明细" width="950px">
    <div v-loading="listLoading">
      <p>
        <span>货品编码：{{ detailData.wdt_spec_no }}</span>
        <span style="margin:0 30px">货品名称：{{ detailData.wdt_spec_no }}</span>
        <span>供应商：{{ list.length>0 &&list[0].provider_name }}</span>
      </p>
      <CommonTable
        :list="list"
        :total="0"
        :table-key="1"
        :field-conf-method="detail_function_method"
        @rowClick="listRowClick"
      />
      <el-table
        v-loading="detailsListLoading"
        v-if="visible"
        ref="table"
        :key="2"
        :data="detailsList"
        :row-class-name="'cp'"
        :height="'200px'"
        class="mt_20"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%"
        header-cell-class-name="headerstyle"
      >
        <el-table-column prop="ladder_name" label="阶梯名称"/>
        <el-table-column prop="ladder_scope_name" label="数量范围"/>
        <el-table-column prop="ladder_price" label="供货价">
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
  </el-dialog>
</template>
<script>
import CommonTable from '@/components/CommonTable'
import Apis from '@/api/commonPage/commonList.js'
import { number_format } from '@/utils/index.js'
export default {
  name: 'CgSupplyPriceDetailBySpecNo',
  components: {
    CommonTable
  },
  props: {
  },
  data() {
    return {
      dialogVisable: false,
      list: [],
      detailsList: [],
      processFieldConf: {},
      detailsListLoading: false,
      listLoading: false,
      visible: false,
      detailData: {},
      detail_function_method: 'GetNewProductionCgSupplyPrice'
    }
  },
  methods: {
    number_format,
    handleOpenDialog(row) {
      this.dialogVisable = true
      this.$set(this, 'detailData', row)
      this.$set(this, 'list', [])
      this.$set(this, 'detailsList', [])
      this.$set(this, 'visible', false)
      this.getList()
    },
    getList() {
      const { wdt_spec_no, provider_id } = this.detailData
      const queryData = {
        module: 'erp',
        params: {
          DocModel: 'CgSupplyPrice',
          Query: {
            'wdt_spec_no': wdt_spec_no,
            'provider_id': provider_id
          },
          queryName: 'CgSupplyPricePageList'
        }
      }
      this.listLoading = true
      Apis.GetDocumentPageList(queryData).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.list = response.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    listRowClick({ row }) {
      // 阶梯报价显示dialog,否则不显示
      if (row.price_terms === '1') { this.getDetailList(row) } else {
        this.visible = false
      }
    },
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
