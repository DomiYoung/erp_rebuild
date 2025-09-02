<!--
 * @Author: etong
 * @Date: 2021-06-07 19:55:44
 * @LastEditTime: 2021-06-29 14:21:26
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\views\customersManagement\components\history.vue
 * Think first, Program later
-->
<template>
  <div class="">
    <el-row class="filter-container">
      <el-col :span="18">
        <el-input v-trim v-model="listQuery.name" placeholder="请输入客商名称" clearable class="filter-item" style="width: 180px;" />
        <el-input v-trim v-model="listQuery.operator_name" placeholder="请输入操作人" clearable class="filter-item" style="width: 180px;" />
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
      </el-col>
      <el-col :span="6" class="text-right">
        <el-popover
          popper-class="stepClass"
          placement="top-end"
          title="合并步骤"
          width="500"
          trigger="hover"
        >
          <el-steps>
            <el-step v-for="(item, index) in baseInfo['merchants_merger_flows']" :key="index" :title="item.name"/>
          </el-steps>
          <i slot="reference" class="el-icon-question fz-larger"/>
        </el-popover>
      </el-col>
    </el-row>
    <CommonTable :list="list" :total="total" :field-conf="fieldConf" :list-loading="listLoading" height="40vh" @refresh="getList">
      <template slot="customer_name_q" slot-scope="slotProps">
        <p>
          <span>{{ `${ slotProps.row.customer_no_q }  ${ slotProps.row.customer_name_q }` || '' }}</span>
        </p>
        <p>
          <span>{{ `${ slotProps.row.customer_no_h }  ${ slotProps.row.customer_name_h }` || '' }}</span>
        </p>
      </template>
      <template slot="customer_name_h" slot-scope="slotProps">
        <span>{{ `${ slotProps.row.customer_no_h } ${ slotProps.row.customer_name_h }` || '' }}</span>
      </template>
      <template slot="merge_status_name" slot-scope="slotProps">
        <!-- <span>{{ renderStatus( slotProps.row ) }}</span> -->
      </template>
    </CommonTable>
    <div slot="footer" class="dialog-footer text-right">
      <el-button @click="handleClose">关闭</el-button>
    </div>
  </div>
</template>

<script>
import {
  GetBaseData
} from '@/api/common'
import CommonTable from '@/components/CommonTable'
import { GetMerchantRecordListByCondition } from '@/api/customersManagement'
import waves from '@/directive/waves' // Waves directive

export default {
  name: 'History',
  components: {
    CommonTable
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      listLoading: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      fieldConf: {},
      total: 0,
      baseInfo: {}
    }
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
    this.getList()
  },
  mounted() {
  },
  destroyed() {},
  methods: {
    /**
     * @description: 获取下拉框数据
     * @param {*}
     * @return {*}
     */
    async getInfo() {
      await GetBaseData({
        codetypes: 'merchants_merger_flows'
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
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    /**
     * @description:
     * @param {*} data
     * @return {*}
     */
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      GetMerchantRecordListByCondition({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.fieldConf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 取消
     * @param {*}
     * @return {*}
     */
    handleClose() {
      this.$emit('handleCloseMergeHistory')
    },
    renderStatus(row) {
      let text = ''
      switch (+row.merge_status) {
        case -1:
          text = '待NC合并'
          break
        case 0:
          text = '合并成功'
          break
        case 1:
          text = '合并失败'
          break
        case 2:
          text = 'ERP合并中'
          break
        case 3:
          text = 'ERP合并完成'
          break
        default:
          break
      }
      return text
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss'>
  .stepClass {
    .el-step__head {
      color: #000;
    }
    .el-step__title {
      color: #000;
    }
    .el-step__title {
        font-size: 12px;
    }

  }
    .fz-larger{
      font-size: 24px;
    }
</style>
<style lang="scss" scoped>
  /deep/.filter-container {
    margin-top: 10px;
  }
</style>
