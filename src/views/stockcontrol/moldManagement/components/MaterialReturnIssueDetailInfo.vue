<!--
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-08-22 16:10:05
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2022-09-01 14:52:30
 * @FilePath: \oak\src\views\stockcontrol\moldManagement\components\MaterialWarehousDetailInfo.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div>
    <el-row >
      <el-col :span="14">出库单总量为{{ total_num }}个</el-col>
      <el-col :span="10" class="text-right">
        <el-button :loading="exportFlag" class="filter-item hasIcon-btn" round size="mini" icon="el-icon-download" @click="handleExport()" >导出</el-button>
      </el-col>
    </el-row>
    <el-table
      id="goodDetail"
      ref="table"
      :loading="listLoading"
      :key="999"
      :data="list"
      class="tableStyle3 goodDetail"
      border
      max-height="500"
      fit
      stripe
      highlight-current-row
    >
      <el-table-column type="index" width="50"/>
      <el-table-column label="物料编码" prop="wdt_spec_no" align="left" width="120"/>
      <el-table-column label="物料名称" prop="goods_name" align="left" />
      <el-table-column label="出库单号" prop="order_no" align="left" />
      <el-table-column label="出库数量" prop="stockout_num" align="left" />
    </el-table>
    <pagination v-show="total>0" :total="total" :small="true" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>

<script>
import Pagination from '@/components/Pagination'
import { GetMouldOrderStockOut, GetMouldExportList } from '@/api/moldInformation'
import { exportBlob } from '@/utils/index'
export default {
  name: 'MaterialReturnIssueDetailInfo',
  components: {
    Pagination
  },
  directives: {
  },
  props: {

  },
  data() {
    return {
      detailId: this.$route.query.id,
      listQuery: {
        page_no: 1,
        page_size: 50
      },
      list: [],
      listLoading: false,
      total: 0,
      total_num: 0,
      exportFlag: false
    }
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getList()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  destroyed() {},
  methods: {
    exportBlob,
    /**
     * @description: 查询退货出库
     * @param {*} query
     * @return {*}
     */
    getList() {
      this.listQuery.id = parseInt(this.detailId)
      this.listLoading = true
      GetMouldOrderStockOut(this.listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_detail
          this.list = list
          console.log('lsit', list)
          this.total = res.data.res_content.total_count
          this.total_num = res.data.res_content.total_num
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    handleExport() {
      this.exportFlag = true
      const params = {
        type: 2,
        id: parseInt(this.detailId)
      }
      GetMouldExportList(params).then((res) => {
        this.exportFlag = false
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        } else {
          this.exportBlob(res)
        }
      })
    }

  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
.goodDetail{
  margin-top: 10px;
}
</style>
