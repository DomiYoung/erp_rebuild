<template>
      <div>
        <el-table v-loading="listLoading" ref="table" stripe :key="tableKey" :data="list" @header-contextmenu="openHeaderMenu" @header-dragend="handleDragent" border fit highlight-current-row style="width: 100%;" height="180" class="tablestyle" header-cell-class-name="headerstyle">
        <template v-for="(item,index) in field_conf.field_list">
           <el-table-column v-if="item.field_code=='process_status'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                <template slot-scope="scope">
                    <el-tag v-if="scope.row.process_status==10">待递交</el-tag>
                    <el-tag type="success" v-else-if="scope.row.process_status==20">已递交</el-tag>
                    <el-tag type="warning" v-else-if="scope.row.process_status==30">部分发货</el-tag>
                    <el-tag type="success" v-else-if="scope.row.process_status==40">已发货</el-tag>
                    <el-tag type="warning" v-else-if="scope.row.process_status==50">部分结算</el-tag>
                    <el-tag type="success" v-else-if="scope.row.process_status==60">已完成</el-tag>
                    <el-tag type="info" v-else-if="scope.row.process_status==70">已取消</el-tag>
                    <span v-else></span>
                </template>
           </el-table-column>
            <el-table-column v-else-if="item.field_code=='status'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <el-tag type="danger" v-if="scope.row.status==10">未确认</el-tag>
                        <el-tag v-else-if="scope.row.status==20">待尾款</el-tag>
                        <el-tag v-else-if="scope.row.status==30">待发货</el-tag>
                        <el-tag v-else-if="scope.row.status==40">部分发货</el-tag>
                        <el-tag type="success" v-else-if="scope.row.status==50">已发货</el-tag>
                        <el-tag type="success" v-else-if="scope.row.status==60">已发货</el-tag>
                        <el-tag type='success' v-else-if="scope.row.status==70">已完成</el-tag>
                        <el-tag type='warning' v-else-if="scope.row.status==80">已退款</el-tag>
                        <el-tag type='info' v-else-if="scope.row.status==90">已关闭</el-tag>
                        <span v-else></span>
                    </template>
            </el-table-column>
            <el-table-column v-else-if="item.field_code=='pay_status'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <el-tag v-if="scope.row.pay_status==0">未付款</el-tag>
                        <el-tag type="warning" v-else-if="scope.row.pay_status==1">部分付款</el-tag>
                        <el-tag type="success" v-else-if="scope.row.pay_status==2">已付款</el-tag>
                        <span v-else></span>
                    </template>
            </el-table-column>
            <el-table-column v-else-if="item.field_code=='refund_status'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <el-tag v-if="scope.row.refund_status==0">无退款</el-tag>
                        <el-tag type="info" v-else-if="scope.row.refund_status==1">申请退款</el-tag>
                        <el-tag type="warning" v-else-if="scope.row.refund_status==2">部分退款</el-tag>
                        <el-tag type="success" v-else-if="scope.row.refund_status==3">全部退款</el-tag>
                        <span v-else></span>
                    </template>
            </el-table-column>
            <el-table-column v-else-if="item.field_code=='adjust_status'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <el-tag v-if="scope.row.adjust_status==0">全部</el-tag>
                        <el-tag type="info" v-else-if="scope.row.adjust_status==1">调高</el-tag>
                        <el-tag type="warning" v-else-if="scope.row.adjust_status==2">调低</el-tag>
                        <span v-else></span>
                    </template>
            </el-table-column>
            <!-- 50已递交仓库 53未确认 55已确认 95已发货 100已签收 105部分打款 110已完成 -->
            <el-table-column v-else-if="item.field_code=='trade_status'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <el-tag v-if="scope.row.trade_status==5">已取消</el-tag>
                        <el-tag type="info" v-else-if="scope.row.trade_status==10">待付款</el-tag>
                        <el-tag type="warning" v-else-if="scope.row.trade_status==12">待尾款</el-tag>
                        <el-tag v-else-if="scope.row.trade_status==13">待选仓</el-tag>
                        <el-tag v-else-if="scope.row.trade_status==15">等未付</el-tag>
                        <el-tag v-else-if="scope.row.trade_status==16">延时审核</el-tag>
                        <el-tag v-else-if="scope.row.trade_status==19">预订单前处理</el-tag>
                        <el-tag v-else-if="scope.row.trade_status==20">前处理(赠品，合并，拆分)</el-tag>
                        <el-tag v-else-if="scope.row.trade_status==21">委外前处理</el-tag>
                        <el-tag v-else-if="scope.row.trade_status==22">抢单前处理</el-tag>
                        <el-tag v-else-if="scope.row.trade_status==25">预订单</el-tag>
                        <el-tag v-else-if="scope.row.trade_status==27">待抢单</el-tag>
                        <el-tag v-else-if="scope.row.trade_status==30">待客审</el-tag>
                        <el-tag v-else-if="scope.row.trade_status==35">待财审</el-tag>
                        <el-tag v-else-if="scope.row.trade_status==40">待递交仓库</el-tag>
                        <el-tag v-else-if="scope.row.trade_status==45">递交仓库中</el-tag>
                        <el-tag type="success" v-else-if="scope.row.trade_status==50">已递交仓库</el-tag>
                        <el-tag  type="success" v-else-if="scope.row.trade_status==53">未确认</el-tag>
                        <el-tag  type="success" v-else-if="scope.row.trade_status==55">已确认</el-tag>
                        <el-tag  type="success" v-else-if="scope.row.trade_status==95">已发货 </el-tag>
                        <el-tag  type="success" v-else-if="scope.row.trade_status==100">已签收 </el-tag>
                        <el-tag  type="success" v-else-if="scope.row.trade_status==105">部分打款 </el-tag>
                        <el-tag  type="success" v-else-if="scope.row.trade_status==110">已完成 </el-tag>
                        <span v-else></span>
                    </template>
            </el-table-column>
            <el-table-column v-else-if="item.field_code=='trade_type'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <el-tag v-if="scope.row.trade_type==1">网店销售</el-tag>
                        <el-tag type="warning" v-else-if="scope.row.trade_type==2">线下零售</el-tag>
                        <el-tag type="info" v-else-if="scope.row.trade_type==3">售后换货</el-tag>
                        <el-tag v-else-if="scope.row.trade_type==4">批发业务</el-tag>
                        <span v-else></span>
                    </template>
            </el-table-column>
            <el-table-column v-else-if="item.field_code=='delivery_term'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <el-tag v-if="scope.row.delivery_term==1">款到发货</el-tag>
                        <el-tag type="warning" v-else-if="scope.row.delivery_term==2">货到付款</el-tag>
                        <el-tag type="success" v-else-if="scope.row.delivery_term==3">分期付款</el-tag>
                        <span v-else></span>
                    </template>
            </el-table-column>
            <el-table-column v-else-if="item.field_code=='invoice_type'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <el-tag v-if="scope.row.invoice_type==0">不需要</el-tag>
                        <el-tag type="success" v-else-if="scope.row.invoice_type==1">普通发票</el-tag>
                        <el-tag type="success" v-else-if="scope.row.invoice_type==2">增值税发票</el-tag>
                        <span v-else></span>
                    </template>
            </el-table-column>  
            <el-table-column v-else-if="item.field_code=='freeze_reason'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span v-if="scope.row.freeze_reason">{{scope.row.freeze_reason}}</span>
                        <span v-else></span>
                    </template>
            </el-table-column>
            <el-table-column v-else-if="item.field_code=='trade_time'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{ parseTime(scope.row.trade_time) }}</span>
                    </template>
            </el-table-column>
            <el-table-column v-else-if="item.field_code=='pay_time'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{ parseTime(scope.row.pay_time) }}</span>
                    </template>
            </el-table-column>
            <el-table-column v-else :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
                <span>{{ scope.row[item.field_code]}}</span>
            </template>
            </el-table-column>
        </template>
        </el-table>
        <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList" :offsetX="20" :offsetY="560"></HeaderContextmenu>
    </div>
</template>
<script>
import {
  GetTradeListByTradeTid
} from "@/api/erpOrder" // 处理单
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import HeaderContextmenu from "@/components/HeaderContextmenu";
export default {
    name:'listGoods',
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
            listLoading: false, //加载loading
            list: [],
            field_conf: {}
        };
    },
    created() {
        // 获取信息
        // if(this.tid){
        //       this.getList();
        // }
         this.getList();
    },
    methods:{
        parseTime,
        getList(){
            this.listLoading = true;
            GetTradeListByTradeTid({tid:this.tid}).then(response => {
            this.listLoading = false;
            if (response.data.res_status_code == 0) {
                this.list = response.data.res_content.data_list;
                this.field_conf = response.data.res_content.field_conf;
                this.total = response.data.res_content.total_count;
                if (this.$refs.table) {
                this.$refs.table.bodyWrapper.scrollTop = 0;
                }
            } else {
                    this.$message({
                    type: "error",
                    message: response.data.res_message
                });
            }
            });
        },
        handleFilter() {
            this.listQuery.page_no = 1;
                this.getList();
            },
        openHeaderMenu(column, event) {
            this.$refs.headerMenu.openMenu(column, event);
        },
        handleDragent(newWidth, oldWidth, column, event) {
            this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event);
        }
      },
      watch: {
        tid: function(newValue,oldValue){
            if (newValue!==oldValue) {
                    this.getList();
                }
            }
        }      
}
</script>