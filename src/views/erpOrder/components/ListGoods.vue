<template>
  <div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      stripe
      border
      fit
      highlight-current-row
      style="width: 100%;" 
height="180"
      class="tablestyle"
      header-cell-class-name="headerstyle"
      @header-contextmenu="openHeaderMenu"
      @header-dragend="handleDragent">
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column v-if="item.field_code=='process_status'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.process_status==10">待递交</el-tag>
            <el-tag v-else-if="scope.row.process_status==20" type="success">已递交</el-tag>
            <el-tag v-else-if="scope.row.process_status==30" type="warning">部分发货</el-tag>
            <el-tag v-else-if="scope.row.process_status==40" type="success">已发货</el-tag>
            <el-tag v-else-if="scope.row.process_status==50" type="warning">部分结算</el-tag>
            <el-tag v-else-if="scope.row.process_status==60" type="success">已完成</el-tag>
            <el-tag v-else-if="scope.row.process_status==70" type="info">已取消</el-tag>
            <span v-else></span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='status'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.status==10" type="danger">未确认</el-tag>
            <el-tag v-else-if="scope.row.status==20">待尾款</el-tag>
            <el-tag v-else-if="scope.row.status==30">待发货</el-tag>
            <el-tag v-else-if="scope.row.status==40">部分发货</el-tag>
            <el-tag v-else-if="scope.row.status==50" type="success">已发货</el-tag>
            <el-tag v-else-if="scope.row.status==60" type="success">已发货</el-tag>
            <el-tag v-else-if="scope.row.status==70" type="success">已完成</el-tag>
            <el-tag v-else-if="scope.row.status==80" type="warning">已退款</el-tag>
            <el-tag v-else-if="scope.row.status==90" type="info">已关闭</el-tag>
            <span v-else></span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='pay_status'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.pay_status==0">未付款</el-tag>
            <el-tag v-else-if="scope.row.pay_status==1" type="warning">部分付款</el-tag>
            <el-tag v-else-if="scope.row.pay_status==2" type="success">已付款</el-tag>
            <span v-else></span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='refund_status'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.refund_status==0">无退款</el-tag>
            <el-tag v-else-if="scope.row.refund_status==1" type="info">申请退款</el-tag>
            <el-tag v-else-if="scope.row.refund_status==2" type="warning">部分退款</el-tag>
            <el-tag v-else-if="scope.row.refund_status==3" type="success">全部退款</el-tag>
            <span v-else></span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='invoice_type'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.invoice_type==0">不需要</el-tag>
            <el-tag v-else-if="scope.row.invoice_type==1" type="info">普通发票</el-tag>
            <el-tag v-else-if="scope.row.invoice_type==2" type="warning">增值税发票</el-tag>
            <span v-else></span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='order_type'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.order_type==0">正常货品</el-tag>
            <el-tag v-else-if="scope.row.order_type==1" type="info">虚拟货品</el-tag>
            <el-tag v-else-if="scope.row.order_type==2" type="warning">服务</el-tag>
            <span v-else></span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='adjust_status'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.adjust_status==0">全部</el-tag>
            <el-tag v-else-if="scope.row.adjust_status==1" type="info">调高</el-tag>
            <el-tag v-else-if="scope.row.adjust_status==2" type="warning">调低</el-tag>
            <span v-else></span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='delivery_term'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.delivery_term==1">款到发货</el-tag>
            <el-tag v-else-if="scope.row.delivery_term==2" type="warning">货到付款</el-tag>
            <el-tag v-else-if="scope.row.delivery_term==3" type="success">分期付款</el-tag>
            <span v-else></span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='modified'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.modified) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='created'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.created) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" :offset-x="20" :offset-y="560" @refresh="getList"/>
  </div>
</template>
<script>
import {
  GetGoodsListByTradeTid
} from '@/api/erpOrder' // 货品列表
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import HeaderContextmenu from '@/components/HeaderContextmenu'
export default {
  name: 'Preferential',
  components: { HeaderContextmenu },
  props: {
    tid: {
      type: String
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      list: [],
      field_conf: {}
    }
  },
  watch: {
    tid: function(newValue, oldValue) {
      if (newValue !== oldValue) {
        this.getList()
      }
    }
  },
  created() {
    // 获取信息
    // if(this.tid){
    //       this.getList();
    // }
    this.getList()
  },
  methods: {
    parseTime,
    getList() {
      this.listLoading = true
      GetGoodsListByTradeTid({ tid: this.tid }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.field_conf = response.data.res_content.field_conf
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
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    }
  }
}
</script>
