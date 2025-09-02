<template>
    <div class="purchaseTemplate">
        <el-select v-trim v-model="purchase_no" class="purchaseNo" style="width:82%" @change="handleChangeNoList" filterable remote reserve-keyword placeholder="请输采购/调拨单号" :remote-method="remoteMethodNoList" :loading="loadingNoList">
            <el-option
            v-for="item in purchaseNoList"
            :key="item.code"
            :label="item.code + ' ' +item.name"
            :value="item.code">
            </el-option>
        </el-select>
        <el-button style="padding: 6px 6px;" icon="el-icon-more" @click="handlePurchaseNo"></el-button>
        <el-dialog title="选择采购单" :visible.sync="dialogVisible" :append-to-body="true" width="1250px" :close-on-click-modal="false">
            <div class="filter-container chooseMain">
                <el-select v-trim v-model='listQuery.status' filterable placeholder='完成状态' style="width: 200px;vertical-align: top" class="filter-item" @change="handleFilter" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in statusList" :key="item.code" :label="item.name" :value="item.code">
                    </el-option>
                </el-select>
                <el-input placeholder='请输入采购单号'  prefix-icon="el-icon-search" v-trim v-model='listQuery.purchase_no' clearable filterable style="width: 250px;vertical-align: top" class="filter-item" @blur="handleFilter" @keyup.enter.native="handleFilter" /> 
                <span>已经选择<b>（{{currentSeleItem.length}}/{{total}}）</b></span>
                <el-button type="success" icon="el-icon-s-claim" :disabled="currentSeleItem.length <= 0" @click="handleComplate(1)">标记为预分摊完成</el-button>
                <el-button type="primary" icon="el-icon-s-claim" :disabled="currentSeleItem.length <= 0" @click="handleComplate(2)">标记为分摊完成</el-button>
            </div> 
            <el-table v-loading="listLoading" class="purchaseTemplate" :key="3" ref="table" :data="list" border :row-key="getRowKeys" stripe highlight-current-row fit  @selection-change="handleSelectionChange" style="width: 100%;margin-top:10px;" :height="400" header-cell-class-name="headerstyle">
                <el-table-column type="selection" :reserve-selection="true" width="50" align="center"></el-table-column>
                <el-table-column label='采购单号' prop='wdt_purchase_no' width="120" align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.wdt_purchase_no}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='已分摊金额(￥)' prop='ori_total_share_amount_rmb' width="100" align="left">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.ori_total_share_amount_rmb)}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='供应商名称' prop='provider_name' :show-overflow-tooltip="true" min-width="120" align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.provider_name }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='订单状态' prop='order_status' width="100" align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.order_status_name }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='到货仓库' prop='warehouse_name' width="120" align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.warehouse_name }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='采购总数' prop='purchase_num' width="90" align="right">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.purchase_num) }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='已入库数量' prop='stockin_num' width="90" align="right">
                    <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.stockin_num) }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='总金额(原币)' prop='total_amount' width="90" align="right">
                    <template slot-scope="scope">
                       <span>{{ amountFormat(scope.row.total_amount) }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='总金额(RMB)' prop='total_amount_rmb' width="90" align="right">
                    <template slot-scope="scope">
                       <span>{{ amountFormat(scope.row.total_amount_rmb) }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='采购部门' prop='dept' width="100" align="left">
                    <template slot-scope="scope">
                       <span>{{ scope.row.dept }}</span>
                    </template>
                </el-table-column>
                <el-table-column label='建单员' prop='user_name' width="90" align="left">
                    <template slot-scope="scope">
                       <span>{{ scope.row.user_name }}</span>
                    </template>
                </el-table-column>
            </el-table>
            <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
            <span slot="footer" class="dialog-footer">
                <el-button @click="dialogVisible = false">取 消</el-button>
                <el-button type="primary" @click="handleSure">确 定</el-button>
            </span>
            
        </el-dialog>
    </div>
</template>

<script>
import {
    GetPurchaseShareStatusDropDown, // 完成状态接口
    GetPurcahseList, // 采购单列表接口 
    GetPurchaseListForDDl, // 采购单模糊搜索
    SignPurchaseOrderStatus, // 标记
    GetAllocateInfo
} from "@/api/stockcontrol";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
    name:'purchaseTemplate', 
    props: {
        shareType:{
            type: Number,
            default:1, // 打开/关闭供应商模态框
        }, 
        listArr:{
            type:Array,
            default:function(){
                return [];
            }
        }    
    },
    components:{Pagination},
    created(){
        // this.getList();
        this.getInfo();
    },
    data(){
        return {
            listLoading:false,
            total:0,
            purchase_no:'', // 采购单号
            listQuery:{
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: "",
                status:'1', // 默认全部未完成
            },
            list:[],
            currentSeleItem:[], // 多选选择项
            statusList:[], // 完成状态
            purchaseNoList:[], // 采购单list
            loadingNoList:false, // 采购单模糊搜索
            dialogVisible:false, // 
        }
    },
    methods:{
        parseTime,
        amountFormat,
        // 查询
        handleFilter(){
            this.listQuery.page_no = 1;
            this.getList();
        },
        getInfo(){
           GetPurchaseShareStatusDropDown().then(res => {
               if(res.data.res_status_code == 0){
                  this.statusList = res.data.res_content;
               }else{
                   this.$message({
                       type:'error',
                       message:res.data.res_message
                   })
               }
           }) 
        },
        getList(){
            this.listLoading = true;
            let listQuery = Object.assign({},this.listQuery);
            let list = JSON.parse(JSON.stringify(this.listArr));
                list.pop();
                list = list.map(item => item.wdt_purchase_no);
                let ignore_purchase_no = list.join(',');
            GetPurcahseList({
                ...listQuery,
                ignore_purchase_no
            }).then(res => {
                this.listLoading = false;
                if(res.data.res_status_code == 0){
                    this.list = res.data.res_content.data_list;
                    this.total = res.data.res_content.total_count;
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })
        },
        getRowKeys(row) {
            return row.wdt_purchase_no;
        },
        // 多选
        handleSelectionChange(rows){
            this.currentSeleItem = rows;
        },
        // 标记完成
        handleComplate(i){
            let purchase_order_list = [];
            this.currentSeleItem.forEach(item => {
                purchase_order_list.push(item.wdt_purchase_no);
            })
            SignPurchaseOrderStatus({
                purchase_order_list: purchase_order_list,
                tag: i
            }).then(res => {
                if(res.data.res_status_code == 0){
                    this.$message({
                        type: "success",
                        message: "标记完成"
                    });
                    this.getList();
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })
        },
        // change选择时
        handleChangeNoList(){
            if(!this.purchase_no)return;
            let str = this.purchase_no.slice(0,2);
            if(str === 'CG'){
                GetPurcahseList({
                    purchase_no:this.purchase_no,
                    page_size: 50,
                    page_no: 1,
                    order_by: "",
                    direction: "",
                }).then(res =>{
                    if(res.data.res_status_code == 0){
                        // 返回一条数据push
                        let obj = res.data.res_content.data_list[0];
                        this.$emit('updateData',obj);
                    }else{
                        this.$message({
                            type:'error',
                            message:res.data.res_message
                        }) 
                    }
                })     
            }else if(str === 'TF'){
                GetAllocateInfo({
                    business_no:this.purchase_no
                }).then(res => {
                    if(res.data.res_status_code == 0){
                        let obj = res.data.res_content;
                        this.$emit('updateData',obj);
                    }else{
                        this.$message({
                            type:'error',
                            message:res.data.res_message
                        }) 
                    }
                })
            }
        },
        // 关键字搜索  
        remoteMethodNoList(query){
            if (query !== '') {
            // 处理存在得单号
                let list = JSON.parse(JSON.stringify(this.listArr));
                list.pop();
                list = list.map(item => item.wdt_purchase_no);
                let ignore_purchase_no = list.join(',');
                let str = query.slice(0,2); 
                if(str === 'CG' || str === 'TF'){
                    this.loadingNoList = true;
                    GetPurchaseListForDDl({
                        ignore_purchase_no:ignore_purchase_no,  // 采购单过滤 
                        purchase_no:query
                    }).then(res => {
                        if(res.data.res_status_code == 0){
                            this.loadingNoList = false;
                            let arr = res.data.res_content;
                            this.purchaseNoList = [...arr];
                        }else{
                            this.$message({
                                type:'error',
                                message:res.data.res_message
                            })
                        }
                    })
                } 
            }
        },
        // 点击打开弹窗
        handlePurchaseNo(){
            this.dialogVisible = true;
            this.$nextTick(() => {
                this.$refs.table.clearSelection()
                this.$set(this,'currentSeleItem',[])
                this.getList();
            })
        },
        // 确定按钮
        handleSure(){
            let length = this.currentSeleItem.length;
            if(length <= 0){
                return this.$message({
                    type:'error',
                    message:'请至少勾选一个采购单添加！'
                })
            }
            // 返还给父组件
            this.$emit('updateFromTable',this.currentSeleItem);
            this.dialogVisible = false;
        },

    }
}
</script>

<style scoped>
.chooseMain >>> .el-input__suffix .el-input__validateIcon {
  display: none !important;
}   
.purchaseNo >>> .el-input__inner{
    padding-right:15px;
    padding-left:15px;
}
.el-table >>> .warning-row {
  background-color: blue;
}
</style>