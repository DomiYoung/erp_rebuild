<!--
 * @Descripttion: 收货操作日志
 * @version: 
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: etong
 * @LastEditTime: 2021-01-06 14:00:26
-->
<template>
    <div>
        <CommonTable :list="list" :total="total" :fieldConf="fieldConf" :listLoading="listLoading" @refresh="getList">
        </CommonTable>
        <div slot="footer" class="dialog-footer">
            <el-button @click="handleCloseThat">关闭</el-button>
        </div>
    </div>
</template>

<script>
import Apis from "@/api/bhStockControl/pushLogList";
import { GetBaseDataByCondition, GetWarehouseList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import CommonTable from "@/components/CommonTable";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
    name:'pushLogDetail',
    components: {
        CommonTable, 
    },
    directives: {
        waves
    },
    props: {
        id: {
            type: String,
            default: '' // 
        },
        objData: {
            type: Object,
            default: {} 
        },
    },
    data() {
        return {
            tableKey: 0,
            total: 0,
            listLoading: false, //加载loading
            listQuery: {
                // page_size: 50,
                // page_no: 1,
                // order_by: "",
                // direction: ""
            }, //搜索条件
            list: [],
            fieldConf: {},
            slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
        };
    },
    computed: {},
    watch: {
        objData: {
            handler: function( newVal, oldVal ) {
                if( newVal ) {
                    this.getList();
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
        /**
         * @description: 获取列表
         * @param {*}
         * @return {*}
         */
        getList( data = {} ) {
            let { tableListQuery = {} } = data;
            this.listLoading = true;
            let listQuery = Object.assign(this.listQuery, {});
            Apis.GetPushWdtLogDetail({
                ...listQuery,
                id: this.objData.id,
            }).then(response => {
                    this.listLoading = false;
                    if (response.data.res_status_code == 0) {
                        this.list = response.data.res_content.data_list;
                        // this.total = response.data.res_content.total_count;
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
         * @description: 取消按钮关闭模态框
         * @param {type} 
         * @return {type} 
         */
        handleCloseThat(val) {
            this.$emit('handleCloseThat', true);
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