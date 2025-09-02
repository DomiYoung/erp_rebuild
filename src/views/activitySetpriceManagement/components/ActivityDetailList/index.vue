<!--
 * @Author: your name
 * @Date: 2021-02-23 11:10:46
 * @LastEditTime: 2021-04-28 15:12:24
 * @LastEditors: your name
 * @Description: In User Settings Edit
 * @FilePath: \oak\src\views\activitySetpriceManagement\components\ActivityDetailList\index.vue
-->
<template>
    <div class=''>
        <CommonTable :list="listData.list" :total="listData.total" :fieldConf="listData.field_conf" height="72vh" 
        :listLoading="listLoading" @rightMenuOperation="rightMenuOperation" @refresh="refresh">
            <template slot="status_name" slot-scope="slotProps">
                <tag :scene="changeType(slotProps.row)[1]">{{changeType(slotProps.row)[0]}}</tag>
            </template>
            <!-- 店铺 -->
            <template slot="shop_name" slot-scope="scope">
                <el-popover popper-class="nickname-tooltip-container" placement="right" :width="scope.row.shop_name.length>1?'600':'150'" trigger="click">
                    <table class="custome-show-tip-table">
                        <tr v-for="(item,index) in scope.row.shop_name" :key="index" v-if="scope.row.shop_name.length>4 && (index)%4===0">
                            <td>{{scope.row.shop_name[index]==null?"":scope.row.shop_name[index]}}</td>
                            <td>{{scope.row.shop_name[index+1]==null?"":scope.row.shop_name[index+1]}}</td>
                            <td>{{scope.row.shop_name[index+2]==null?"":scope.row.shop_name[index+2]}}</td>
                            <td>{{scope.row.shop_name[index+3]==null?"":scope.row.shop_name[index+3]}}</td>
                        </tr>
                        <tr v-if="scope.row.shop_name.length>1&&scope.row.shop_name.length<=4">
                            <td>{{scope.row.shop_name[0]==null?"":scope.row.shop_name[0]}}</td>
                            <td>{{scope.row.shop_name[1]==null?"":scope.row.shop_name[1]}}</td>
                            <td>{{scope.row.shop_name[2]==null?"":scope.row.shop_name[2]}}</td>
                            <td>{{scope.row.shop_name[3]==null?"":scope.row.shop_name[3]}}</td>
                        </tr>
                        <tr v-if="scope.row.shop_name.length===1">
                            <td>{{scope.row.shop_name[0]==null?"":scope.row.shop_name[0]}}</td>
                        </tr>
                    </table>
                    <span class="primarycolor cp" slot="reference">{{ scope.row.shop_name.length>1?`(${scope.row.shop_name.length})`:'' }}{{ scope.row.shop_name[0] || '全部' }}</span>
                </el-popover>
            </template>
            <!-- 生效日期 -->
            <template slot-scope="scope">
                <div>
                    <span>{{ `${parseTime(scope.row.start_validity_date)}-${parseTime(scope.row.end_validity_date)}` }}</span>
                </div>
            </template>
            <!-- 活动商品 -->
            <template slot="goods_count" slot-scope="scope">
                <span v-if="scope.row.goods_count<=0">0</span>
                <a v-else @click="gotoProductPage(scope.row)" rel="noopener noreferrer">{{ scope.row.goods_count }}</a>
            </template>
            <!-- 活动名称 -->
            <template slot="title" slot-scope="scope">
                <a @click="lookProductPage(scope.row)" rel="noopener noreferrer">{{ scope.row.title }}</a>
            </template>
        </CommonTable>
    </div>
</template>

<script>
import CommonTable from "@/components/CommonTable";

export default {
    name:'activityDetailList',
    components: {
        CommonTable, //
    },
    directives: {
    },
    props: {
        // 列表数据源
        listData: {
            type: Object
        },
        // 下拉框数据源
        baseInfo: {
            type: Object
        },
        // 是否可以支持右键操作
        isCanRightOpr: {
            type: Boolean,
            default: true
        },
        listLoading: {
            type: Boolean,
        }
    },
    data() {
        return {

        };
    },
    computed: {},
    watch: {},
//生命周期 - 创建完成（可以访问当前this实例）
    created() {

    },
//生命周期 - 挂载完成（可以访问DOM元素）
    mounted() {

    },
    methods: {
        refresh( data ) {
            this.$emit("refresh", data);
        },
        // 右键操作
        rightMenuOperation(childProps) {
            let { row, column, event } = childProps;
            this.isCanRightOpr && this.$emit('rightMenuOperation', childProps)
        },
        /**
         * @description: 活动状态
         * @param {*} row
         * @return {*}
         */
        changeType(row) {
            let returnVal = [];
            this.baseInfo.PromotionApplyStatus &&
                this.baseInfo.PromotionApplyStatus.forEach(element => {
                if ( element.value == row.active_status ) {
                    returnVal.push(element.name);
                    returnVal.push(element.style_label);
                }
                });
            return returnVal;
        },
        /**
         * @description: 打开活动商品弹框
         * @param {*}
         * @return {*}
         */
        gotoProductPage( row ) {
            console.log('row',row)
            this.$emit('gotoProductPage', row)
        },
        /**
         * @description: 活动名称 查看详情
         * @param {*}
         * @return {*}
         */
        lookProductPage( row ) {
            this.$emit('handleLook', row)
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

</style>