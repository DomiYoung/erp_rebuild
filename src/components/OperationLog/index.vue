<!--
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-10-14 11:46:32
 * @LastEditors: etong
 * @LastEditTime: 2020-10-19 13:35:23
-->
<template>
    <div class=''>
        <div style="max-height:80vh; overflow: auto;">
            <div v-for="(item,index) in list" :key="index" class="mg_10_0 logBox">
            <div>
                <span class="fz-s primarycolor logUser">{{item.user_name}}</span>
                <span class="fz-s color7f">{{item.operation_log}}</span>
            </div>
            <span class="fz-s coloraaa flex_end_center">{{parseTime(item.operation_date_time)}}</span>
            </div>
        </div>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" layout="prev, pager, next, jumper" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>

<script>
import { logList } from "@/api/log";
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
    name:'OperationLog',
    components: {
        Pagination
    },
    directives: {
    },
    props: {
        // log 的type
        type: {
            type: String
        },
        // log 的id
        id: {
            type: [Number, String]
        },
        logtotal: {
            type: [ Number ]
        }
    },
    data() {
        return {
            list: [],
            listLoading: false,
            listQuery: {
                page_size: 20,
                page_no: 1
            },
            total: 0,
        };
    },
    computed: {},
    watch: {
        id: {
            handler(oldVal, newVal) {
                this.getList();
            },
            immediate: true,
            deep: true
        }
    },
//生命周期 - 创建完成（可以访问当前this实例）
    created() {
        this.list = [];
        this.total = 0;
        this.$emit(`update:logtotal`, 0)
        if ( this.id ) {
            this.getList();
        }
    },
//生命周期 - 挂载完成（可以访问DOM元素）
    mounted() {

    },
    watch: {
        
    },
    methods: {
        parseTime, 
        amountFormat,
        getList() {
            this.listLoading = true;
            this.listQuery.operation_name = this.type;
            this.listQuery.key = this.id;
            logList(this.listQuery).then(response => {
                this.listLoading = false;
                if (response.data.res_status_code == 0) {
                    this.list = response.data.res_content.data_list;
                    this.total = response.data.res_content.total_count;
                    this.$emit(`update:logtotal`, response.data.res_content.total_count); // 将日志总数传递出去
                } else {
                    this.$message({
                        type: "error",
                        message: response.data.res_message
                    });
                }
            });
        },
    },
    //beforeCreate() {}, //生命周期 - 创建之前
    //beforeMount() {}, //生命周期 - 挂载之前
    //beforeUpdate() {}, //生命周期 - 更新之前
    //updated() {}, //生命周期 - 更新之后
    //beforeDestroy() {}, //生命周期 - 销毁之前
    destroyed() {}, //生命周期 - 销毁完成
    //activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
  .logBox {
    border-bottom: 1px solid #ddd;
    padding: 5px 0;
  }
</style>