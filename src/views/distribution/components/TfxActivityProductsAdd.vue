<!--
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-09-22 10:54:49
 * @LastEditors: etong
 * @LastEditTime: 2020-10-22 09:48:50
-->
<template>
    <div class="app-container">
        <div class="filter-container">
            <el-input placeholder='请输入货品编码' v-trim v-model='listQuery.goods_no' clearable filterable class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter"  />
            <el-input placeholder='请输入货品名称' v-trim v-model='listQuery.goods_name' clearable filterable class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter"  />
            <el-select v-trim v-model='listQuery.classname' class="filter-item" clearable style="width: 200px;" placeholder='分类' @keyup.enter.native="handleFilter" multiple collapse-tags  filterable>
                <el-option v-for="item in tfxProductClassList" :key="item.value" :label="item.name" :value="item.value">
                </el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.brand_codes'
            remote
            :remote-method="remoteMethod"
            class="filter-item" clearable style="width: 200px;" 
            placeholder='品牌'
            reserve-keyword
            value-key="brand_name"
            @change="selectGetItem(2, $event)"
            @clear="setValueNull"
            @keyup.enter.native="handleFilter" 
            multiple collapse-tags
            ref="selectDom"
            filterable>
                <el-option v-for="item in tfxProductBrandList" :key="item.brand_name" :label="item.brand_name" :value="item.brand_name">
                </el-option>
            </el-select>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"></el-button>
        </div>
        <div class="multiple-operation-button-group">
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-folder-add" @click="handleJoinActivity(tableTemplateList, 1)">批量参加活动</el-button>
        </div>
        <el-table v-loading="listLoading"  ref="table" 
        :row-key="'good_no'"
        tooltip-effect="dark"
        :data="list" border fit stripe highlight-current-row  style="width: 100%;"
        :row-style="{height:'40px'}" 
        @selection-change="handleSelectionChange"
        :height="height-50-summaryHeight" header-cell-class-name="headerstyle">
        <el-table-column
        type="selection"
        :reserve-selection="true"
        width="55">
        </el-table-column>
        <template v-for="(item,index) in field_conf.field_list">
            <el-table-column v-if="item.field_code=='good_no'" :show-overflow-tooltip='true' :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <!-- <el-table-column label='货品编码' prop='trade_no' align="left" width="130" fixed > -->
            <template slot-scope="scope">
                <div>
                <span ref="list-copy" style="cursor:pointer;">{{ scope.row.good_no }}</span>
                </div>
            </template>
            </el-table-column>
            <el-table-column v-if="item.field_code=='goods_name'" :show-overflow-tooltip='true' :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <!-- <el-table-column label='货品名称' prop='trade_no' align="left" width="130" fixed> -->
            <template slot-scope="scope">
                <div>
                    <span>{{ scope.row.goods_name }}</span>
                </div>
            </template>
            </el-table-column>
            <el-table-column v-if="item.field_code=='class_name'" :show-overflow-tooltip='true' :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <!-- <el-table-column label='分类' prop='trade_status' align="center" width="100" fixed> -->
                <template slot-scope="scope">
                    <span>{{ scope.row.class_name }}</span>
                </template>
            </el-table-column>
            <el-table-column v-if="item.field_code=='brand_name'" :show-overflow-tooltip='true' :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <!-- <el-table-column label='品牌' prop='trade_status' align="center" width="100" fixed> -->
                <template slot-scope="scope">
                    <span>{{ scope.row.brand_name }}</span>
                </template>
            </el-table-column>
            <el-table-column v-if="item.field_code=='goods_active_num'" :show-overflow-tooltip='true' :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <!-- <el-table-column label='参与活动数' prop='trade_no' align="left" width="130" fixed> -->
            <template slot-scope="scope">
                <div>
                <span>{{ scope.row.goods_active_num }}</span>
                </div>
            </template>
            </el-table-column>
        </template>
        <el-table-column label='操作' prop='trade_no' align="left" width="130" fixed="right">
            <template slot-scope="scope">
                <div>
                    <el-button
                    icon="el-icon-position"
                    :loading="submitQuitLoading"
                    type="primary"
                    @click="handleJoinActivity(scope.row, 0)"
                    >参加活动</el-button>
                </div>
            </template>
        </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>

<script>
import {
    GetCanJoinTfxActivityGoodsList, // 参与活动列表
    GetBrandDropDownList, // 获取品牌
    GoodsJoinActive, // 参加活动
} from "@/api/taoDistribution/RebateActivityManagement";
import { GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat, debounce, } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import AdvancedSearch from "@/components/AdvancedSearch";
import HeaderContextmenu from "@/components/HeaderContextmenu";
import Log from "@/components/Log";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
import TfxActivityProductsAdd from "./TfxActivityProductsAdd"; // 添加商品
import TfxProductsActivity from "./TfxProductsActivity"; // 淘分销商品参与活动

export default {
    name:'TfxActivityProducts',
    components: {
        Pagination,
        Contextmenu,
        AdvancedSearch,
        HeaderContextmenu,
        Log,
        TfxActivityProductsAdd,
        TfxProductsActivity
    },
    directives: {
        waves
    },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    },
    data() {
        return {
            total: 0,
            activeTableRow: {},
            tfxProductClassList: [], // 淘分销商品分类
            tfxProductBrandList: [], // 淘分销商品品牌
            list: [], // 列表数据
            field_conf: {}, // 表头
            listLoading: true, //加载loading
            listQuery: {
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: "",
            }, //搜索条件
            summaryHeight: 0,
            dialogVisible: false, // 添加商品弹框
            tableTemplateList: [], // 选择的商品
            popoverChooseActivityObject: [], // popover choose activity object
            submitQuitLoading: false, // 提交
        };
    },
    computed: {},
    watch: {},
    //生命周期 - 创建完成（可以访问当前this实例）
    created() {
        this.getInfo();
    },
    //生命周期 - 挂载完成（可以访问DOM元素）
    mounted() {

    },
    methods: {
        checkPermissionByMeta,
        parseTime,
        amountFormat,
        async getInfo() {
            // 商品分类
            await GetBaseDataByCodetype({ codetype: "purchase_team_group_qhyl" }).then(response => {
                if (response.data.res_status_code == 0) {
                    this.tfxProductClassList = response.data.res_content;
                } else {
                this.$message({
                    type: "error",
                    message: response.data.res_message
                });
                }
            });
            this.getList();
        },
        /**
         * @description: 清空查询条件 
         * @param {type} 
         * @return {type} 
         */
        clearQuery() {
            this.listQuery.time1 = [];
            this.$refs["searchForm"].resetFields();
            this.handleFilter();
        },
        handleFilter() {
            this.listQuery.page_no = 1;
            this.$refs.table.clearSelection();
            this.getList();
        }, 
        /**
         * @description: 查询列表
         * @param {type} 
         * @return {type} 
         */
        getList(){
            this.listLoading = true;
            this.tableTemplateList = [];
            let listQuery = Object.assign({},this.listQuery, this.$route.query);
            // 分类
            this.listQuery['classname']&& (listQuery['classname'] = this.listQuery['classname'].join(','));
            // 品牌
            this.listQuery['brand_codes']&& (listQuery['brand_codes'] = this.listQuery['brand_codes'].join(','));
            listQuery['join_active'] = 1
            GetCanJoinTfxActivityGoodsList(listQuery).then(res => {
                this.listLoading = false;
                if (res.data.res_status_code == 0) {
                    this.list = res.data.res_content.data_list;
                    this.total = res.data.res_content.total_count;
                    this.field_conf = res.data.res_content.field_conf;
                    this.$nextTick(() => {
                        this.$refs["table"].doLayout();
                    });
                    this.$nextTick(() => {
                        this.summaryHeight = 1;
                        this.$refs.table.doLayout();
                    });
                } else {
                    return this.$message({
                        type: "error",
                        message: res.data.res_message
                    });
                }
            });
        },
        /**
         * @description:
         * @param {type}
         * @return {type}
         */
        selectGetItem(type, item) {
            this.popoverChooseActivityObject = item;
        },
        /**
         * @description: // 清空值 clear the input field
         * @param {type}
         * @return:
         */
        setValueNull() {
            this.activityObjectList = [];
        },
        /**
         * @description: 远程搜索
         * @param query {String} query 搜索条件
         * @return:
         */
        remoteMethod(query) {
            if (query === "") return;
            let queryObj = {
                brand_name: query,
            };
            debounce(this.getGetBrandDropDownList(queryObj), 500);
        },
        /**
         * @description: 查询品牌列表
         * @param {type} 
         * @return {type} 
         */
        getGetBrandDropDownList(queryObj){
            GetBrandDropDownList(queryObj).then(res => {
                if (res.data.res_status_code == 0) {
                    this.tfxProductBrandList = JSON.parse(JSON.stringify(res.data.res_content));
                    this.listQuery.brand_codes.forEach(item => {
                        this.$refs.selectDom.cachedOptions.push({
                            currentLabel: item.brand_name,
                            currentValue: {
                                brand_name: item.brand_name,
                            },
                            label: item.brand_name,
                            value: {
                                brand_name: item.brand_name
                            },
                        })
                    })
                } else {
                    return this.$message({
                        type: "error",
                        message: res.data.res_message
                    });
                }
            });
        },
        /**
         * @description: 新增
         * @param {type} 
         * @return {type} 
         */
        handleAdd(row){
            this.dialogVisible = true;
        },
        /**
         * @description: 参加活动
         * @param {type} 
         * @return {type} 
         */
        handleJoinActivity(row,type){
            let goodsNos = this.tableTemplateList.map((item)=>{
                return item.good_no;
            }).join(',');
            
            if(type>0&&goodsNos.length<=0) {
                this.$message({
                    type: "warning",
                    message: "请先选择商品"
                });
                return;
            }
            this.$confirm("确认参加?", "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning"
            }).then(() => {
                console.log('this.tableTemplateList',this.tableTemplateList)

                
                GoodsJoinActive({
                    activity_id: this.$route.query.active_id,
                    goods_no: type>0?goodsNos:row.good_no
                 }).then(response => {
                    if (response.data.res_status_code == 0) {
                        this.$message({
                            type: "success",
                            message: "参加成功"
                        });
                        this.handleFilter();
                    } else {
                        this.$message({
                            type: "error",
                            message: response.data.res_message
                        });
                    };
                });
            }).catch((err) =>{
                this.$message({
                    type: "info",
                    message: "已取消提交"
                });
            })
        },
        /**
         * @description: 新建修改保存
         * @param {type} 
         * @return {type} 
         */    
        handleSave(type) {
            this.$refs["ruleForm"].validate(valid => {
                if(valid) {
                    this.$confirm("确认提交?", "提示", {
                        confirmButtonText: "确定",
                        cancelButtonText: "取消",
                        type: "warning"
                    }).then(() => {
                        this.saveLoading = true;
                        UpdateTfxCustomerGroupById(this.ruleForm).then(response => {
                            if (response.data.res_status_code == 0) {
                                this.$message({
                                    type: "success",
                                    message: "保存成功"
                                });
                                this.dialogVisible = false;
                                this.handleFilter();
                            } else {
                                this.$message({
                                    type: "error",
                                    message: response.data.res_message
                                });
                            };
                            this.saveLoading = false;
                        });
                    }).catch((err) =>{
                        this.$message({
                            type: "info",
                            message: "已取消提交"
                        });
                    })
                }
            })
        },
        
        /**
         * @description: 点击客商数量跳转
         * @param {type} 
         * @return {type} 
         */
        handleGotoPage() {
            this.$router.push({
                name: "TaoDistributionCustomerManagement"
            });
        },
        /**
         * @description: 选择列表
         * @param {type} 
         * @return {type} 
         */        
        handleSelectionChange(item){
            this.tableTemplateList = item;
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
    a {
        color: rgb(66, 185, 131);
        text-decoration: underline;
    }
    /* 用来设置当前页面element全局table 选中某行时的背景色*/
    /deep/.el-table__body tr.current-row > td {
        background-color: #f0f9eb !important;
    }
    .multiple-operation-button-group {
        overflow: hidden;
        margin-bottom: 10px;
    }
</style>