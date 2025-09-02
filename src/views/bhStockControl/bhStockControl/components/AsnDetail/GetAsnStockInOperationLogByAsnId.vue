<!--
 * @Descripttion: 收货单详情
 * @version: 
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: etong
 * @LastEditTime: 2020-12-10 10:13:44
-->
<template>
    <div class="">
        <CommonTable :list="list" :total="total"  :fieldConf="fieldConf" :listLoading="listLoading" @refresh="getList">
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
            <template slot="status_before" slot-scope="slotProps">
                <span v-if="slotProps.row.status_before == 10">草稿</span>
                <span v-if="slotProps.row.status_before == 20">确认</span>
                <span v-if="slotProps.row.status_before == 25">待审核</span>
                <span v-if="slotProps.row.status_before == 30">审核通过</span>
                <span v-if="slotProps.row.status_before == 40">在途</span>
                <span v-if="slotProps.row.status_before == 50">收货中</span>
                <span v-if="slotProps.row.status_before == 60">收货完成</span>
                <span v-if="slotProps.row.status_before == 5">已删除</span>
            </template>
        </CommonTable>
    </div>
</template>

<script>
import { GetAsnStockInOperationLogByAsnId } from "@/api/bhStockControl/createASN";
import { GetBaseDataByCondition, GetWarehouseList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import CommonTable from "@/components/CommonTable";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
    name:'getAsnStockInOperationLogByAsnId',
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
            GetAsnStockInOperationLogByAsnId({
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