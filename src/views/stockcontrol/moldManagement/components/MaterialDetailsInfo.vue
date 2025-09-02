<!--
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-08-22 15:58:50
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2022-09-01 15:38:54
 * @FilePath: \oak\src\views\stockcontrol\moldManagement\components\MaterialDetailsInfo.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div>
    <el-row >
      <el-col :span="24" class="text-right ">
        <el-button :loading="exportFlag" class="filter-item hasIcon-btn" round size="mini" icon="el-icon-download" @click="handleExport()" >导出</el-button>
      </el-col>
    </el-row>
    <el-table
      id="goodDetail"
      ref="table"
      :key="999"
      :data="formdata.detail_list"
      :summary-method="getSummaries"
      :show-summary="true"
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
      <el-table-column :label="+formdata.rebates_type === 1? '已入库金额':'已入库数量'" prop="now_total" align="left" />
    </el-table>
  </div>
</template>

<script>
import { amountFormat, exportBlob } from '@/utils/index'
import {
  GetMouldExportList
} from '@/api/moldInformation'

export default {
  name: 'GoodsDetailList',
  components: {
  },
  directives: {
  },
  props: {
    formdata: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      exportFlag: false
    }
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {},
  // 生命周期 - 挂载完成
  mounted() {},
  destroyed() {},
  methods: {
    exportBlob,
    /**
     * @description: 单页合计金额
     * @param {*} param
     * @return {*}
     */
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['now_total'] = data.map(item => Number(item['now_total']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'now_total':
            sums[index] = amountFormat(this.sum(values['now_total']))
            break
          default:
            sums[index] = ''
            break
        }
      })
      return sums
    },

    /**
      * @description: 求和
      * @param {*} val
      * @return {*}
      */
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return prev + curr
        } else {
          return prev
        }
      }, 0)
    },
    /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    handleExport() {
      this.exportFlag = true
      const params = {
        type: 0,
        id: this.formdata.id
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
  margin-top: 5px;
}
</style>
