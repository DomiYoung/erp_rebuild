<!--
 * @Descripttion: 收货单详情
 * @version: 
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: etong
 * @LastEditTime: 2020-12-14 14:26:10
-->
<template>
    <div class="">
        <CommonTable :list="list" :summaryMethod="summaryMethod"  :total="total" :fieldConf="fieldConf" :listLoading="listLoading" @refresh="getList">
            <template slot="status" slot-scope="slotProps">
                <span v-if="slotProps.row.status == 10">草稿</span>
                <span v-if="slotProps.row.status == 20">确认</span>
                <span v-if="slotProps.row.status == 25">待审核</span>
                <span v-if="slotProps.row.status == 30">审核通过</span>
                <span v-if="slotProps.row.status == 40">在途</span>
                <span v-if="slotProps.row.status == 50">收货中</span>
                <span v-if="slotProps.row.status == 60">收货完成</span>
                <span v-if="slotProps.row.status == 5">已删除</span>
            </template>
        </CommonTable>
    </div>
</template>

<script>
import { GetAsnStockInDetailByAsnId } from "@/api/bhStockControl/createASN";
import { GetBaseDataByCondition, GetWarehouseList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat, addClac } from "@/utils/index";
import CommonTable from "@/components/CommonTable";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
    name:'getAsnStockInDetailByAsnId',
    components: {
        CommonTable, 
    },
    directives: {
        waves
    },
    props: {
        id: {
            type: [String, Number]
        }
    },
    data() {
        return {
            tableKey: 0,
            total: 0,
            listLoading: false, //加载loading
            listQuery: {
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: ""
            }, //搜索条件
            list: [],
            fieldConf: {},
            slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
        };
    },
    computed: {},
    watch: {
        id: {
            handler: function( newVal, oldVal ) {
                console.log(newVal,oldVal)
                newVal && this.getList();
            },
            deep: true,
            immediate: true
        }
    },
//生命周期 - 创建完成（可以访问当前this实例）
    created() {
    },
//生命周期 - 挂载完成（可以访问DOM元素）
    mounted() {

    },
    methods: {
        addClac,
        checkPermissionByMeta,
        /**
         * @description: 获取列表
         * @param {*}
         * @return {*}
         */
        getList(data = {}) {
            let { tableListQuery = {} } = data;
            this.listLoading = true;
            let listQuery = Object.assign({},this.listQuery);
            GetAsnStockInDetailByAsnId({
                ...listQuery,
                id: this.id
            }).then(response => {
                    this.listLoading = false;
                    if (response.data.res_status_code == 0) {
                        this.list = response.data.res_content.data_list;
                        this.fieldConf = response.data.res_content.field_conf;
                } else {
                    this.$message({
                        type: "error",
                        message: response.data.res_message
                    });
                }
            });
        },
        /**
         * @description: 总计
         * @param {type} 
         * @return {type} 
         */
        summaryMethod(param) {
            const {
                columns,
                data
            } = param;
            let sums = [];
            let values = {};
            values["send_qty"] = data.map(item => Number(item["send_qty"]));
            values["putaway_qty"] = data.map(item => Number(item["putaway_qty"]));
            values["pushto_wdt_qty"] = data.map(item => Number(item["pushto_wdt_qty"]));
            columns.forEach((column, index) => {
                if(index === 0) {
                    sums[index] = '合计';
                    return;
                }
                switch(column.property) {
                    case "send_qty":
                        sums[index] = this.sum(values["send_qty"]);
                    break;
                    case "putaway_qty":
                        sums[index] = this.sum(values["putaway_qty"]);
                    break;
                    case "pushto_wdt_qty":
                        sums[index] = this.sum(values["pushto_wdt_qty"]);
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
    },
    destroyed() {}, //生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
    a {
        color: rgb(66, 185, 131);
        text-decoration: underline;
    }
</style>