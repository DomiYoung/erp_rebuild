<!--
 * @Descripttion: 收货操作日志
 * @version: 
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: etong
 * @LastEditTime: 2020-11-20 13:51:06
-->
<template>
    <div class="app-container hlDetail-card-class">
        <el-form ref="ruleForm" :model="formdata" label-width="100px">
            <el-row>
                <el-col :span="12">
                    <el-form-item label="出库仓库" prop="from_warehouse">
                        <el-select class="w100" v-trim v-model='formdata.from_warehouse' placeholder='请选择仓库' filterable style="width: 220px;">
                            <el-option v-for="item in wms_outsource_bonded_warehouse" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
                            </el-option>
                        </el-select>
                    </el-form-item>
                </el-col>
                <el-col :span="12">
                    <el-form-item label="制单日期" prop="create_date">
                        <el-date-picker
                        v-trim v-model="formdata.create_date"
                        type="date"
                        format="yyyy-MM-dd"
                        value-format="yyyy-MM-dd"
                        :disabled="true"
                        placeholder="请选择"
                        >
                        </el-date-picker>
                    </el-form-item>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="24">
                    <el-form-item label="备注" prop="remark">
                        <el-input type="textarea" :rows="1" v-trim v-model="formdata.remark" placeholder="请填写备注" clearable />
                    </el-form-item>
                </el-col>
            </el-row>
            <el-table
                id="goodDetail"
                :key="1"
                ref="multipleTable"
                :data="formdata.sku_infos"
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
                <el-table-column label="货品名称" prop="goods_name" align="left" >
                    <template slot-scope="scope">
                        <span>{{ scope.row.goods_name }}</span>
                    </template>
                </el-table-column>
                <el-table-column label="待推旺店通" prop="push_num" width="120" align="right">
                    <template slot-scope="scope">
                        <span >{{ scope.row.push_num }}</span>
                    </template>
                </el-table-column>
                <el-table-column label="出库单价（￥）" prop="price" align="right" width="120">
                    <template slot-scope="scope">
                        <el-form-item :prop="'sku_infos.'+scope.$index+'.price'"
                            ref="price"
                            :rules="[{ required: true, message: '请输入', trigger: ['blur'] },
                            ]"
                            :label-width="'0'"
                            >
                                <el-input class="input-text-align-right" v-trim v-model="scope.row.price" @keyup.native ="scope.row.price = moneyLimitRule(scope.row.price, 2)" placeholder="请输入"></el-input>
                        </el-form-item>
                    </template>
                </el-table-column>
                <el-table-column label="本次数量" prop="out_num" align="right" width="120">
                    <template slot-scope="scope">
                        <el-form-item :prop="'sku_infos.'+scope.$index+'.out_num'"
                            ref="out_num"
                            :rules="[{ required: true, message: '请输入', trigger: ['blur'] },
                            {
                                validator: (rule, value, callback)=>{ checkQuantity(rule, value, callback, scope.row) }, //后面的这几个是传的自定义参数
                                trigger: 'blur'
                            }
                            ]"
                            :label-width="'0'"
                            >
                                <el-input class="input-text-align-right" @focus="focus($event)" v-trim v-model="scope.row.out_num" onkeyup="this.value=this.value.replace(/\D|^0/g,'')" placeholder="请输入"></el-input>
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
import Apis from "@/api/bhStockControl/otherOutStockDetail";
import { GetBaseDataByCondition, GetWarehouseList, GetBaoHongWarehouseList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat, addClac, deepClone, moneyLimitRule } from "@/utils/index";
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
            formdata: {

            },
            fieldConf: {},
            slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
            submitLoading: false,
            baseInfo: {},
            wms_outsource_bonded_warehouse: []
        };
    },
    computed: {},
    watch: {
        objData: {
            handler:  function( newVal, oldVal ) {
                if( newVal && newVal.data ) {
                    let cpData = deepClone(newVal);
                    this.$set(this.formdata, 'sku_infos', cpData.data);
                }
            },
            immediate: true,
            deep: true
        }
    },
//生命周期 - 创建完成（可以访问当前this实例）
    created() {
        this.getInfo();
        this.$nextTick(()=> {
            this.$refs['ruleForm'].clearValidate();
        })
    },
//生命周期 - 挂载完成（可以访问DOM元素）
    mounted() {
        this.$set(this.formdata, 'create_date', new Date());
        this.$nextTick(()=> {
            this.$refs['ruleForm'].clearValidate();
        })
        // this.$set(this.formdata, 'sku_infos', this.formdata.data);
    },
    methods: {
        checkPermissionByMeta,
        addClac,
        moneyLimitRule,
        deepClone,
        /**
         * @description: 获取下拉框数据
         * @param {*}
         * @return {*}
         */
        async getInfo() {
            // 目标仓库列表
            await GetBaoHongWarehouseList({}).then(response => {
                if (response.data.res_status_code == 0) {
                    this.wms_outsource_bonded_warehouse = response.data.res_content;
                    this.$set(this.formdata, 'from_warehouse', this.wms_outsource_bonded_warehouse[0].warehouse_no);
                } else {
                this.$message({
                    type: "error",
                    message: response.data.res_message
                });
                }
            });
        },
        /**
         * @description: 动态循环校验
         * @param {type} 
         * @return {type} 
         */
        checkQuantity(rule, values, callback, row) {
            if(!values) {
                return callback(new Error('请输入数量'));
            }
            if( values > row.push_num ) {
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
                        Apis.PushOtherStockOut( {
                            id: this.$route.query.id,
                            ...this.formdata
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