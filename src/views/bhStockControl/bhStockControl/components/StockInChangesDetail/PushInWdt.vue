<!--
 * @Descripttion: 收货操作日志
 * @version: 
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: etong
 * @LastEditTime: 2020-12-10 10:59:00
-->
<template>
    <div class="app-container">
        <el-form ref="ruleForm" :model="formdata">
            <el-table
                id="goodDetail"
                v-loading="listLoading"
                :key="1"
                ref="multipleTable"
                :data="formdata.detail_list"
                border
                fit
                stripe
                highlight-current-row
                show-summary
                :summary-method="getSum"
                style="width: 100%;"
                :height="300"
                header-cell-class-name="headerstyle2"
                :row-class-name="tableRowClassName"
                @selection-change="handleSelectionChange"
                class="headerstyle2"
            >
                <el-table-column label="备案编号" prop="sku_no" align="left" width="120">
                    <template slot-scope="scope">
                        <span>{{ scope.row.sku_no }}</span>
                    </template>
                </el-table-column>
                <el-table-column label="货品名称" prop="product_name" align="left" >
                    <template slot-scope="scope">
                        <span>{{ scope.row.product_name }}</span>
                    </template>
                </el-table-column>
                <el-table-column label="出库仓库" prop="down_warehouse_no" align="left" width="120">
                    <template slot-scope="scope">
                        <el-select class="w100" v-trim v-model='scope.row.down_warehouse_no' disabled clearable placeholder='出库仓库' filterable>
                            <el-option v-for="item in scope.row.outStockWareHouseList" :key="item.value" :label="item.name" :value="item.value">
                            </el-option>
                        </el-select>
                    </template>
                </el-table-column>
                <el-table-column label="入库仓库" prop="put_warehouse_no" align="left" width="120">
                    <template slot-scope="scope">
                        <el-select class="w100" v-trim v-model='scope.row.put_warehouse_no' disabled clearable placeholder='入库仓库' filterable>
                            <el-option v-for="item in scope.row.inStockWareHouseList" :key="item.value" :label="item.name" :value="item.value">
                            </el-option>
                        </el-select>
                    </template>
                </el-table-column>
                <el-table-column label="待推旺店通" prop="push_wdt_qty" width="120" align="right">
                    <template slot-scope="scope">
                        <span >{{ scope.row.push_wdt_qty }}</span>
                    </template>
                </el-table-column>
                <el-table-column label="本次数量" prop="now_push_wdt_qty" align="right" width="120">
                    <template slot-scope="scope">
                        <el-form-item :prop="'detail_list.'+scope.$index+'.now_push_wdt_qty'"
                            ref="now_push_wdt_qty"
                            :rules="[{ required: true, message: '请输入', trigger: ['blur'] },
                            {
                                validator: (rule, value, callback)=>{ checkQuantity(rule, value, callback, scope.row) }, //后面的这几个是传的自定义参数
                                trigger: 'blur'
                            }
                            ]"
                            :label-width="'0'"
                            >
                                <el-input class="input-text-align-right" @focus="focus($event)" v-trim v-model="scope.row.now_push_wdt_qty" onkeyup="this.value=this.value.replace(/\D|^0/g,'')" placeholder="请输入"></el-input>
                        </el-form-item>
                    </template>
                </el-table-column>
            </el-table>
        </el-form>
        <div slot="footer" class="dialog-footer">
            <el-button @click="handleCloseThat">取消</el-button>
            <el-button size="mini" class="primary-btn" type="primary" :loading="submitLoading" @click="handlerSave">确定</el-button>
        </div>
    </div>
</template>

<script>
import Apis from "@/api/bhStockControl/stockInChangesDetail";
import { GetBaseDataByCondition, GetWarehouseList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat, addClac, deepClone } from "@/utils/index";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
import "@/styles/bhStockControl/index.scss";

export default {
    name:'pushInWdt',
    components: {
    },
    directives: {
        waves
    },
    props: {
        id: {
            type: String,
            default: '' // 
        },
        type: {
            type: Number,
            default: 0 // 0 采购单 1 调拨单
        },
        objData: {
            type: Object,
            default: () => {}
        },
    },
    data() {
        return {
            tableKey: 0,
            total: 0,
            listLoading: false, //加载loading
            formdata: {},
            listQuery: {
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: ""
            }, //搜索条件
            list: [],
            fieldConf: {},
            slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
            instockNum: 0, // 入库数量
            curInstockNum: 0, // 本次入库数量
            submitLoading: false
        };
    },
    computed: {},
    watch: {
        objData: {
            handler:  function( newVal, oldVal ) {
                if( newVal && newVal.data ) {
                    let cpData = deepClone(newVal);
                    this.$set(this.formdata, 'detail_list', cpData.data);
                }
            },
            immediate: true,
            deep: true
        }
    },
//生命周期 - 创建完成（可以访问当前this实例）
    created() {
    },
//生命周期 - 挂载完成（可以访问DOM元素）
    mounted() {

    },
    methods: {
        checkPermissionByMeta,
        addClac,
        deepClone,
        /**
         * @description: 动态循环校验
         * @param {type} 
         * @return {type} 
         */
        checkQuantity(rule, values, callback, row) {
            if(!values) {
                return callback(new Error('请输入数量'));
            }
            if( values > row.push_wdt_qty ) {
                return callback(new Error('不能超过待推送旺店通数量'));
            }else{
                return callback();
            }
        },
        /**
         * @description: 总计
         * @param {type} 
         * @return {type} 
         */
        getSum(param) {
            const {
                columns,
                data
            } = param;
            let sums = [];
            let values = {};
            values["push_qty"] = data.map(item => Number(item["push_qty"]));
            columns.forEach((column, index) => {
                if(index === 0) {
                    sums[index] = '合计';
                    return;
                }
                switch(column.property) {
                    case "push_qty":
                        sums[index] = this.sum(values["push_qty"]);
                        // this.curInstockNum = this.sum(values["push_qty"]);
                    break;
                    default:
                    break;
                }
            });
            return sums;
        },
        sum(val) {
            return val.reduce((prev, curr) => {
                const value = Number(curr);
                    if (!isNaN(value)) {
                        return this.addClac(prev,curr);
                    } else {
                        return prev;
                    }
            }, 0);
        },
        handlerSave() {
            let formdata = deepClone(this.formdata);
            this.$refs['ruleForm'].validate(valid => {
                if(valid) {
                    this.submitLoading = true;
                    this.$confirm(`确定保存?`, '提示', {
                        confirmButtonText: '确定',
                        cancelButtonText: '取消',
                        type: 'warning'
                    }).then(() => {
                        Apis.GoodsChangePushWdt( {
                            id: this.$route.query.id,
                            stockchange_no: formdata.stockchange_no,
                            detail_list: formdata.detail_list
                        }
                    ).then(res => {
                            this.submitLoading = false;
                            if (res.data.res_status_code == 0) {
                                this.$message({
                                    type: "success",
                                    message: "操作成功！"
                                });
                            } else {
                                this.$message({
                                    type: "error",
                                    message: res.data.res_message
                                });
                            }
                            this.handlerSuccess();
                        });
                    }).catch((err) => {
                        console.log(err)
                        this.submitLoading = false;
                        // this.$message({
                        //     type: 'info',
                        //     message: `已取消操作`
                        // });         
                    });
                } 
            });
        },
        tableRowClassName( row, index ) {
            // 给每条数据添加一个索引
            row.row.index = row.rowIndex;
            // row.row.push_qty = 0;
        },
        handleSelectionChange(val) {
            this.multipleSelection = val;
        },
        /**
         * @description: 取消按钮关闭模态框
         * @param {type} 
         * @return {type} 
         */
        handleCloseThat() {
            this.$emit("handleCloseThat", true);
        },
        /**
         * @description: 成功后的回调
         * @param {*}
         * @return {*}
         */
        handlerSuccess() {
            this.$emit("handlerSuccess", true);
        },
        /**
         * @description: 选中输入框内容
         * @param {*} event
         * @return {*}
         */
        focus(event) {
            event.currentTarget.select();
        },
    },
    destroyed() {}, //生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
    a {
        color: rgb(66, 185, 131);
        text-decoration: underline;
    }
    .header-title-container {
        margin-bottom: 10px;
    }
    /deep/ .el-table__body-wrapper {
        /deep/ .el-form-item--mini.el-form-item {
            margin-bottom: 0;
        }
    }
</style>