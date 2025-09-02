<!--
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-09-22 10:54:49
 * @LastEditors: etong
 * @LastEditTime: 2020-10-30 10:44:46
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
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" v-if="$route.query.activity_goods_type>0 && (!$route.query.examine_status || $route.query.examine_status == '01' || $route.query.examine_status == 40)" @click="handleAdd">添加</el-button>
        </div>
        <div class="multiple-operation-button-group" v-if="$route.query.activity_goods_type>0 && ( !$route.query.examine_status || $route.query.examine_status == '01' || $route.query.examine_status == 40)">
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-folder-add" @click="handleImportOpen">批量导入参加活动</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-folder-remove" @click="handleQuitActivity(tableTemplateList, 1)">批量退出活动</el-button>
        </div>
        <el-table v-loading="listLoading"  ref="table" 
        tooltip-effect="dark"
        :data="list" border fit stripe highlight-current-row  style="width: 100%;"
        :row-key="'good_no'"
        :row-style="{height:'40px'}" 
        @selection-change="handleSelectionChange"
        :height="height-50-summaryHeight" header-cell-class-name="headerstyle">
        <el-table-column
        type="selection"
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
                    <a rel="noopener noreferrer" @click="lookProductActivity(scope.row)">{{ scope.row.goods_active_num }}</a>
                </div>
            </template>
            </el-table-column>
        </template>
        <el-table-column label='操作' prop='trade_no' align="left" width="130" fixed="right" v-if="$route.query.activity_goods_type>0">
            <template slot-scope="scope">
                <div>
                    <el-button
                    icon="el-icon-position"
                    :loading="submitQuitLoading"
                    type="primary"
                    v-if="$route.query.activity_goods_type>0 && (!$route.query.examine_status ||  $route.query.examine_status == '01' || $route.query.examine_status == 40)"
                    @click="handleQuitActivity(scope.row, 0)"
                    >退出活动</el-button>
                </div>
            </template>
        </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <el-dialog title="添加商品" v-if="dialogVisible" :visible.sync="dialogVisible" :close-on-click-modal="false"
        :before-close="handleClose" 
        :append-to-body="true" width="1300px">
            <TfxActivityProductsAdd :height="height" v-if="dialogVisible"/>
        </el-dialog>
        <el-dialog :title="productActivityTitle"  v-if="dialogproductActivityVisible" 
        :visible.sync="dialogproductActivityVisible" :close-on-click-modal="false" 
        :append-to-body="true" width="1300px">
            <!-- 淘分销参与的商品活动 -->
            <TfxProductsActivity :height="height" v-if="dialogproductActivityVisible" :objData="productInfoObj" />
        </el-dialog>
        <el-dialog :close-on-click-modal="false" class="repeatProduct-container" :visible.sync="dialogproductVisible" :append-to-body="true" width="1000px">
        <div slot="title" class="header-title">
            <div class="title-name" style="color:red"><i class="el-icon-error"></i></div>
            <div class="title-age">
                <h4>导入异常</h4>
                <h5>以下货品已参与活动，不可重复参与</h5>
            </div>
        </div>
        <!-- 淘分销参与的商品导入失败 -->
        <el-table v-loading="repeatProductLoading" ref="table" 
        :row-key="(row) => { row.goods_no }"
        tooltip-effect="dark"
        :data="repeatProductList" border fit stripe highlight-current-row  style="width: 100%;"
        :row-style="{height:'40px'}" 
        @selection-change="handleSelectionChange"
        :height="height-50-summaryHeight" header-cell-class-name="headerstyle">
            <el-table-column label='货品编码' prop='goods_no' align="left" width="130" fixed >
                <template slot-scope="scope">
                    <div>
                        <span ref="list-copy" style="cursor:pointer;">{{ scope.row.goods_no }}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label='货品名称' prop='goods_name' align="left" fixed>
                <template slot-scope="scope">
                    <div>
                        <span>{{ scope.row.goods_name }}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label='已参与活动编码' prop='active_code' align="left" width="200" fixed>
                <template slot-scope="scope">
                    <div>
                        <el-popover
                            placement="bottom-end"
                            title="参与活动"
                            width="800"
                            trigger="hover"
                            @show="getActivityList(scope.row)"
                            >
                            <el-table v-loading="gridActivityLoading" :data="gridActivityData">
                                <el-table-column label='活动名称' prop='name' align="left" fixed >
                                    <template slot-scope="scope">
                                        <div>
                                        <span ref="list-copy" style="cursor:pointer;">{{ scope.row.name }}</span>
                                        </div>
                                    </template>
                                </el-table-column>
                                <el-table-column label='活动规则' prop='rule_name' align="left" width="130" fixed >
                                    <template slot-scope="scope">
                                        <div>
                                        <span ref="list-copy" style="cursor:pointer;">{{ scope.row.rule_name }}</span>
                                        </div>
                                    </template>
                                </el-table-column>
                                <el-table-column label='状态' prop='examine_status' align="left" width="130" fixed >
                                    <template slot-scope="scope">
                                        <el-tag type="info" v-if="scope.row.examine_status == '01'" >草稿</el-tag>
                                        <!-- 审核中 -->
                                        <el-tag v-if="scope.row.examine_status == '05'">审核中(一级审核)</el-tag>
                                        <el-tag v-if="scope.row.examine_status == '10'">审核中(二级审核)</el-tag>
                                        <el-tag v-if="scope.row.examine_status == '15'">审核中(三级审核)</el-tag>
                                        <el-tag v-if="scope.row.examine_status == '20'">审核中(终审)</el-tag>
                                        <el-tag type="warning" v-if="scope.row.examine_status == '25'">未开始</el-tag>
                                        <el-tag v-if="scope.row.examine_status == '30'">进行中</el-tag>
                                        <el-tag v-if="scope.row.examine_status == '35'">已结束</el-tag>
                                        <el-tag type="danger" v-if="scope.row.examine_status == '40'">已驳回</el-tag>
                                    </template>
                                </el-table-column>
                                <el-table-column label='效期' prop='end_validity_date' align="left" width="160" fixed >
                                    <template slot-scope="scope">
                                        <div>
                                            <span>{{ `${parseTime(scope.row.start_validity_date)} ~ ${parseTime(scope.row.end_validity_date)}` }}</span>
                                        </div>
                                    </template>
                                </el-table-column>
                                <el-table-column label='创建时间' prop='create_time_yyyymmdd' align="left" width="130" fixed >
                                    <template slot-scope="scope">
                                        <div>
                                        <span ref="list-copy" style="cursor:pointer;">{{ scope.row.create_time_yyyymmdd }}</span>
                                        </div>
                                    </template>
                                </el-table-column>
                                <el-table-column label='创建人' prop='create_user_name' align="left" width="130" fixed >
                                    <template slot-scope="scope">
                                        <div>
                                        <span ref="list-copy" style="cursor:pointer;">{{ scope.row.create_user_name }}</span>
                                        </div>
                                    </template>
                                </el-table-column>
                            </el-table>
                            <a rel="noopener noreferrer" slot="reference">{{ scope.row.active_code }}</a>
                        </el-popover>
                    </div>
                </template>
            </el-table-column>
        </el-table>
        </el-dialog>
        <!-- 导入模态框 -->
        <UploadTemplate ref="uploadTemplate" :exampleFileUrl="exampleFileUrl" :exampleFileName="exampleFileName" @submitFile="submitFile" />
    </div>
</template>

<script>
import {
    GetCanJoinTfxActivityGoodsList, // 参与活动列表
    GetBrandDropDownList, // 获取品牌
    GoodsQuitActive, // 退出活动
    ImportActivityGoods, // 商品导入
    GetTfxActivityByGoodsNo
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
import TfxActivityProductsAdd from "./components/TfxActivityProductsAdd"; // 添加商品
import TfxProductsActivity from "./components/TfxProductsActivity"; // 淘分销商品参与活动
import UploadTemplate from "@/components/UploadTemplate";
export default {
    name:'TfxActivityProducts',
    components: {
        Pagination,
        Contextmenu,
        AdvancedSearch,
        HeaderContextmenu,
        Log,
        TfxActivityProductsAdd,
        TfxProductsActivity,
        UploadTemplate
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
            productInfoObj: {}, // 当前商品的信息
            tfxProductClassList: [], // 淘分销商品分类
            tfxProductBrandList: [], // 淘分销商品品牌
            list: [], // 列表数据
            gridActivityData: [], // 导入异常数据的参与活动详情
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
            dialogproductActivityVisible: false, // 
            dialogproductVisible: false, // 导入异常
            formdata: {},
            exampleFileUrl: process.env.BASE_Download_API + 'Templates/活动货品导入模板.xlsx', // 模板导入实例文件地址
            exampleFileName: '活动货品导入模板', // 模板导入实例文件名称
            repeatProductList: [], // 导入重复商品列表
            repeatProductLoading: false, // 导入重复的loading
            timer: null,
            gridActivityLoading: false, // 活动列表Loading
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
            this.$refs.table.clearSelection();
            this.handleFilter();
        },
        handleFilter() {
            this.listQuery.page_no = 1;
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
            listQuery['join_active'] = 0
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
         * @description: 打开导入弹框
         * @param {type} 
         * @return {type} 
         */
        handleImportOpen() {
            this.$refs.uploadTemplate.handleOpen();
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
         * @description: 推出活动
         * @param {type} 
         * @return {type} 
         */
        handleQuitActivity(row,type){
            this.$confirm("确认退出?", "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning"
            }).then(() => {
                console.log('this.tableTemplateList',this.tableTemplateList)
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
                GoodsQuitActive({
                    activity_id: this.$route.query.active_id,
                    goods_no: type>0?goodsNos:row.good_no
                 }).then(response => {
                    if (response.data.res_status_code == 0) {
                        this.$message({
                            type: "success",
                            message: "退出成功"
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
         * @description: 查看商品参加活动
         * @param {type} 
         * @return {type} 
         */
        lookProductActivity(row) {
            this.productActivityTitle = `${row.goods_name} 已参与活动`;
            this.dialogproductActivityVisible = true;
            this.productInfoObj = row;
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
        /**
         * @description: 关闭弹框
         * @param {type} 
         * @return {type} 
         */
        handleClose() {
            this.dialogVisible = false;
            this.getList();
        },
        /**
         * @description: 导入确认按钮
         * @param {type} 
         * @return {type} 
         */
        submitFile(file_path) {
            this.formdata.list_detail = [];
            ImportActivityGoods({
                path: file_path,
                activity_id: this.$route.query.active_id
            }).then(res => {
                if (res.data.res_status_code == 0) {
                    let res_content = res.data.res_content;
                    this.$refs.uploadTemplate.handleClose();
                    this.handleFilter();
                    if(res_content&&res_content.length>0) {
                        res.data.res_content.forEach(element => {
                            this.formdata.list_detail.push(element);
                        });
                        let timer = setTimeout(()=>{
                            this.dialogproductVisible = true;
                            this.repeatProductList = res.data.res_content;
                        },200);
                        this.$once('hook:beforeDestory',()=>{
                            clearTimeout(timer);
                            timer = null;
                        });
                    }
                } else {
                    this.$refs.uploadTemplate.handleChangeSubmitLoading();
                    this.$message({
                        type: "error",
                        message: res.data.res_message,
                        duration: "5000"
                    });
                }
            });
        },
        /**
         * @description: 查询已参与活动列表
         * @param {type} 
         * @return {type} 
         */
        getActivityList(el){
            this.gridActivityData = [];
            this.gridActivityLoading = true;
            GetTfxActivityByGoodsNo({ active_code: el.active_code, ...this.listQuery }).then(res => {
                this.gridActivityLoading = false;
                if (res.data.res_status_code == 0) {
                    this.gridActivityData = res.data.res_content.data_list;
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
    .header-title {
        background: #fef0f0;
        display: flex;
        align-items: center;
        line-height: 1.4;
        padding: 6px;
        box-sizing: border-box;
        .title-name {
            i {
                font-size: 34px;
                margin-right: 10px;
            }
        }
        h4, h5 {
            margin: 0;
            padding: 0;
            color: #f56c6c;
        }
        h4 {
            font-size: 15px;
        }
        h5 {
            font-weight: 200;
        }
    }
    .repeatProduct-container {
        /deep/ .el-dialog__header {
            padding: 0;
        }
    }

</style>