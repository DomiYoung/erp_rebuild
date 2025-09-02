<!--
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: your name
 * @LastEditTime: 2021-04-06 14:47:01
-->
<template>
    <div class="padding-10-container app-container hlDetail-card-class1 common-detail">
        <div class="flex-box">
            <div class="header">
                <!-- <sticky :stickyTop="104" :zIndex="10" :position="'fixed'" style="height: 36px;"> -->
                    <el-row :gutter="30" class="headInfo-container">
                        <div class="opr-header-container">
                            <!-- <el-col :span="14">
                            </el-col> -->
                            <el-col :span="24" class="right-align-center">
                                <span class="fz-s">最后一次同步时间: {{formdata.update_time}}</span>
                                <el-button v-waves class="color333 hasIcon-btn" size="mini" round type="default" icon="el-icon-refresh" :loading="syncDataLoading" @click="syncLastestData">获取最新数据</el-button>
                                <el-button-group>
                                    <el-button size="mini" :disabled="btnPrev?false:true" class="special-mini-button coloraaa" @click="handleArrowUp">
                                        <el-tooltip class="item" effect="dark" content="上一个记录" placement="top-start">
                                            <i class="el-icon-arrow-left fz-ll"></i>
                                        </el-tooltip>
                                    </el-button>
                                    <el-button size="mini" :disabled="btnNext?false:true" class="special-mini-button coloraaa" @click="handleArrowDown">
                                        <el-tooltip class="item" effect="dark" content="下一个记录" placement="top-start">
                                            <i class="el-icon-arrow-right fz-ll"></i>
                                        </el-tooltip>
                                    </el-button>
                                </el-button-group>
                            </el-col>
                        </div>
                    </el-row>
                <!-- </sticky> -->
            </div>
            <div class="body">
                <el-card class=" ">
                    <div slot="header">
                        <el-row class="header1">
                            <el-col :span="16">
                                <el-row>
                                    <el-col :span="8"><span style="font-weight:700;color:#666">货品编号: </span>{{ formdata.spec_no }}</el-col>
                                    <el-col :span="8"><span style="font-weight:700;color:#666">货品条码: </span>{{ formdata.barcode }}</el-col>
                                </el-row>
                            </el-col>
                            <el-col :span="8">
                                <el-row>
                                    <el-col :span="8" class="record">
                                        <el-button type="text" size="medium" @click="handleBack()" :disabled="formdata.bh_status == '0'">
                                            {{ formdata.bh_status && formdata.bh_status != '0' ? '保宏已备案 ('+ formdata.bh_status  +')' : '保宏未备案' }}
                                        </el-button>
                                    </el-col>
                                    <el-col :span="8" class="record">
                                        <el-button type="text" size="medium" @click="handleBack()" :disabled="formdata.sq_status == '0'">
                                            {{ formdata.sq_status && formdata.sq_status != '0' ? '商丘已备案 ('+ formdata.sq_status +')': '商丘未备案' }}
                                        </el-button>
                                    </el-col> 
                                    <el-col :span="8" class="record">
                                        <el-button type="text" size="medium" @click="handleBack()" :disabled="formdata.cn_status == '0'">
                                            {{ formdata.cn_status && formdata.cn_status != '0' ? '菜鸟已备案 ('+ formdata.cn_status +')': '菜鸟未备案' }}
                                        </el-button>
                                    </el-col>
                                </el-row>
                            </el-col>
                        </el-row>
                    </div>
                    <el-form class="pd10" v-loading="loading" ref="ruleForm" :model="formdata" :rules="rules" label-width="160px">
                        <el-row :gutter="30">
                            <el-col :span="8">
                                <el-form-item label="备案编号" prop="sku_no">
                                    <el-input v-trim v-model="formdata.sku_no" placeholder="请填写备案编号" clearable :disabled="disabled" />
                                </el-form-item>
                            </el-col>
                            <el-col :span="8">
                                <el-form-item label="产品名称" prop="product_name">
                                    <el-input v-trim v-model="formdata.product_name" placeholder="请填写产品名称" clearable :disabled="disabled" />
                                </el-form-item>
                            </el-col>
                            <el-col :span="8">
                                <el-form-item label="英文名称" prop="proudct_name_en">
                                    <el-input v-trim v-model="formdata.proudct_name_en" placeholder="请填写英文名称" clearable :disabled="disabled" />
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row :gutter="30">
                            <el-col :span="8">
                                <el-form-item label="海关品名" prop="hs_product_name">
                                    <el-input v-trim v-model="formdata.hs_product_name" placeholder="请填写海关品名" clearable :disabled="disabled" />
                                </el-form-item>
                            </el-col>
                            <el-col :span="8">
                                <el-form-item label="单位" prop="uom">
                                    <el-select ref="shopselect" :disabled="disabled" v-trim v-model="formdata.uom" filterable allow-create default-first-option style="width:100%;" placeholder="请选择订单类型">
                                        <el-option v-for="(item,index) in uomList" :key="item.uom_code" :label="item.uom_name" :value="item.uom_code+''"></el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>
                            <el-col :span="8">
                                <el-form-item label="海关编码" prop="hs_code">
                                    <el-input class="border_trans" disabled v-trim v-model="formdata.hs_code" clearable />
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row :gutter="30">
                            <el-col :span="8">
                                <el-form-item label="产品品类" prop="product_kind">
                                    <el-select ref="shopselect" :disabled="disabled" v-trim v-model="formdata.product_kind" filterable allow-create default-first-option style="width:100%;" placeholder="请选择产品品类">
                                        <el-option v-for="(item,index) in baseInfo.wms_goods_type" :key="item.value" :label="item.name" :value="item.value+''"></el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>
                            <el-col :span="8">
                                <el-form-item label="规格型号" prop="goods_model">
                                    <el-input v-trim v-model="formdata.goods_model" placeholder="请填写海关品名" :disabled="disabled" clearable />
                                </el-form-item>
                            </el-col>
                            <el-col :span="8">
                                <el-form-item label="料件号" prop="customs_goods_declare_no">
                                    <el-input class="border_trans" disabled v-trim v-model="formdata.customs_goods_declare_no" clearable />
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row :gutter="30">
                            <el-col :span="8">
                                <el-form-item label="品牌" prop="brand">
                                    <el-input v-trim v-model="formdata.brand" placeholder="请填写品牌" :disabled="disabled" clearable />
                                </el-form-item>
                            </el-col>
                            <el-col :span="8">
                                <el-form-item label="净重（kg）" prop="net_weight">
                                    <el-input v-trim v-model="formdata.net_weight" placeholder="请填写净重（kg）" :disabled="disabled" clearable />
                                </el-form-item>
                            </el-col>
                            <el-col :span="8">
                                <el-form-item label="消费税率" prop="consumption_tax_rate">
                                    <el-input class="border_trans" disabled v-trim v-model="formdata.consumption_tax_rate" clearable />
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row :gutter="30">
                            <el-col :span="8">
                                <el-form-item label="原产国" prop="country_code">
                                    <el-select ref="shopselect" :disabled="disabled"  v-trim v-model="formdata.country_code" filterable allow-create default-first-option style="width:100%;" placeholder="请选择订单类型">
                                        <el-option v-for="(item,index) in countryList" :key="item.country_code" :label="item.country_name_cn" :value="item.country_code"></el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>
                            <el-col :span="8">
                                <el-form-item label="法定第一数量" prop="legal_unit_qty_1">
                                    <el-input v-trim v-model="formdata.legal_unit_qty_1" :disabled="disabled" placeholder="请填写法定第一数量" clearable />
                                </el-form-item>
                            </el-col>
                            <el-col :span="8">
                                <el-form-item label="增值税率" prop="added_value_tax_rate">
                                    <el-input class="border_trans" disabled v-trim v-model="formdata.added_value_tax_rate" clearable />
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row :gutter="30">
                            <el-col :span="8">
                                <el-form-item label="生产企业名称" prop="manufacturer_name">
                                    <el-input v-trim v-model="formdata.manufacturer_name" :disabled="disabled" placeholder="请填写生产企业名称" clearable />
                                </el-form-item>
                            </el-col>
                            <el-col :span="8">
                                <el-form-item label="法定第二数量" prop="legal_unit_qty_2">
                                    <el-input v-trim v-model="formdata.legal_unit_qty_2" :disabled="disabled" placeholder="请填写法定第二数量" clearable />
                                </el-form-item>
                            </el-col>
                            <el-col :span="8">
                                <el-form-item label="综合税率" prop="general_tax_rate">
                                    <el-input class="border_trans" disabled v-trim v-model="formdata.general_tax_rate" clearable />
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row :gutter="30">
                            <el-col :span="8">
                                <el-form-item label="条码类型" prop="barcode_type_name">
                                    <el-select ref="shopselect" :disabled="disabled" v-trim v-model="formdata.barcode_type_name" filterable allow-create default-first-option style="width:100%;" placeholder="请选择订单类型">
                                        <el-option v-for="(item,index) in baseInfo.wms_goods_barcode_type" :key="item.value" :label="item.name" :value="item.value+''"></el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>
                            <el-col :span="8">
                                <el-form-item label="备案条码" prop="barcode">
                                    <el-input v-trim v-model="formdata.barcode" :disabled="disabled" placeholder="请填写备案条码" clearable />
                                </el-form-item>
                            </el-col>
                            <el-col :span="8">
                                <el-form-item label="免税额" prop="exempt_value">
                                    <el-input class="border_trans" disabled v-trim v-model="formdata.exempt_value" clearable />
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row :gutter="30">
                            <el-col :span="8">
                                <el-form-item label="申报币种" prop="currency_code">
                                    <el-select ref="shopselect" v-trim v-model="formdata.currency_code" :disabled="disabled" filterable allow-create default-first-option style="width:100%;" placeholder="请选择订单类型">
                                        <el-option v-for="(item,index) in baseInfo.wms_goods_currency" :key="item.value" :label="item.name" :value="item.value+''"></el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>
                            <el-col :span="8">
                                <el-form-item label="申报价值" prop="declare_value">
                                    <el-input v-trim v-model="formdata.declare_value" :disabled="disabled" placeholder="请填写海关品名" clearable />
                                </el-form-item>
                            </el-col>
                            <el-col :span="8">
                                <el-form-item label="产品分类" prop="product_category">
                                    <el-input class="border_trans" disabled v-trim v-model="formdata.product_category" clearable />
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row :gutter="30">
                            <el-col :span="8">
                                <el-form-item label="产品模式" prop="product_model">
                                    <el-select ref="shopselect" v-trim v-model="formdata.product_model" :disabled="disabled" filterable allow-create default-first-option style="width:100%;" placeholder="请选择订单类型">
                                        <el-option v-for="(item,index) in baseInfo.wms_goods_product_model" :key="item.value" :label="item.name" :value="item.value+''"></el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>
                            <el-col :span="8">
                                <el-form-item label="是否保质期" prop="have_validity_management">
                                    <el-select ref="shopselect" :disabled="disabled" v-trim v-model="formdata.have_validity_management" filterable allow-create default-first-option style="width:100%;" placeholder="请选择订单类型">
                                        <el-option v-for="(item,index) in baseInfo.wms_goods_deadline" :key="item.value" :label="item.name" :value="item.value+''"></el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>
                            <el-col :span="8">
                                <el-form-item label="产品状态" prop="status">
                                    <el-select ref="shopselect" :disabled="disabled" v-trim v-model="formdata.status" filterable allow-create default-first-option style="width:100%;" placeholder="请选择订单类型">
                                        <el-option v-for="(item,index) in baseInfo.wms_goods_status" :key="item.value" :label="item.name" :value="item.value+''"></el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row :gutter="30">
                            <el-col :span="8">
                                <el-form-item label="申报要素" prop="declare_keys">
                                    <el-input :disabled="disabled" v-trim v-model="formdata.declare_keys" 
                                    type="textarea"
                                    :rows="3"
                                    placeholder="请填写申报要素" clearable />
                                </el-form-item>
                            </el-col>
                            <el-col :span="8">
                                <el-form-item label="主要成份" prop="ingredient">
                                    <el-input :disabled="disabled" v-trim v-model="formdata.ingredient"
                                    type="textarea"
                                    :rows="3"
                                    placeholder="请填写主要成份" clearable />
                                </el-form-item>
                            </el-col>

                            <el-col :span="8">
                                <el-form-item label="锁定状态" prop="record_status">
                                    <el-input class="border_trans" disabled v-trim v-model="formdata.record_status==1?'正常':'锁定'" clearable />
                                </el-form-item>
                                <el-form-item label="产品接收类型" prop="product_receive_type">
                                    <el-input class="border_trans" disabled v-trim v-model="formdata.product_receive_type" clearable />
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row :gutter="30">
                            <el-col :span="8">
                                <el-form-item label="备注" prop="memo">
                                    <el-input :disabled="disabled" v-trim v-model="formdata.memo" placeholder="请填写备注" clearable />
                                </el-form-item>
                            </el-col>
                            <el-col :span="8">
                                <el-form-item label="版本号" prop="version">
                                    <el-input :disabled="disabled" v-trim v-model="formdata.version" placeholder="请填写版本号" clearable />
                                </el-form-item>
                            </el-col>
                            <el-col :span="8">
                                <el-form-item label="行邮税号" prop="post_tax_no">
                                    <el-input class="border_trans" disabled v-trim v-model="formdata.post_tax_no" clearable />
                                </el-form-item>
                            </el-col>
                        </el-row>
                    <el-tabs type="border-card">
                        <el-tab-pane>
                            <span slot="label"><i class="el-icon-date"></i> 产品日志</span>
                        </el-tab-pane>
                        <el-tab-pane label="库存详情">库存详情</el-tab-pane>
                        <el-tab-pane label="库存变动记录">库存变动记录</el-tab-pane>
                        <el-tab-pane label="产品订单">产品订单</el-tab-pane>
                        <el-tab-pane label="产品ASN">产品ASN</el-tab-pane>
                        <el-tab-pane label="货品图片">货品图片</el-tab-pane>
                        <el-tab-pane label="国检附件">国检附件</el-tab-pane>
                    </el-tabs>
                    </el-form>
                </el-card>
            </div>
        </div>
    </div>
</template>

<script>
import "@/styles/bhStockControl/index.scss";
import { GetGoodById, SycnGoodsUpdate } from "@/api/bhStockControl/recordsGoodsDetail";
import { GetBaseDataByCondition, GetCountryList, GetUomList, GetBaseData } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Sticky from "@/components/Sticky";

export default {
    name:'recordsGoodsDetail',
    components: {
        Sticky
    },
    directives: {
        waves
    },
    props: {
    },
    data() {
        return {
            disabled: true,
            formdata: {
                bh_status: '0',
                sq_status: '0',
                cn_status: '0'
            },
            rules: {
                sku_no: [
                    { required: true, message: "请输入备案编号", trigger: "blur" }
                ],
                product_name: [
                    { required: true, message: "请输入产品名称", trigger: "blur" }
                ],
                hs_product_name: [
                    { required: true, message: "请输入海关品名", trigger: "blur" }
                ],
                uom: [
                    { required: true, message: "请选择单位", trigger: "change" }
                ],
                product_kind: [
                    { required: true, message: "请选择产品品类", trigger: "change" }
                ],
                goods_model: [
                    { required: true, message: "请输入规格型号", trigger: "blur" }
                ],
                brand: [
                    { required: true, message: "请输入品牌", trigger: "blur" }
                ],
                net_weight: [
                    { required: true, message: "请输入净重（kg）", trigger: "blur" }
                ],
                original_country_code: [
                    { required: true, message: "请选择原产国", trigger: "change" }
                ],
                legal_unit_qty_1: [
                    { required: true, message: "请输入法定第一数量", trigger: "blur" }
                ],
                manufacturer_name: [
                    { required: true, message: "请输入生产企业名称", trigger: "blur" }
                ],
                legal_unit_qty_2: [
                    { required: true, message: "请输入法定第二数量", trigger: "blur" }
                ],
                barcode: [
                    { required: true, message: "请输入备案条码", trigger: "blur" }
                ],
                declare_value: [
                    { required: true, message: "请输入申报价值", trigger: "blur" }
                ],
                declare_keys: [
                    { required: true, message: "请输入申报要素", trigger: "blur" }
                ],
                ingredient: [
                    { required: true, message: "请输入主要成份", trigger: "blur" }
                ],
            },
            loading: false, 
            countryList: [], // 原产国
            uomList: [], // 单位
            syncDataLoading: false, // 
            btnPrev: this.$route.query.btnPrev,
            btnNext: this.$route.query.btnNext,
            detailId: this.$route.query.id,
            baseInfo: {},
            baseCodes: [
                {
                    name: "wms_goods_type", // 产品品类
                    value: "product_kind"
                },
                {
                    name: "wms_goods_barcode_type", // 条码类型
                    value: "barcode_type_name"
                },
                {
                    name: "wms_goods_product_model", // 产品模式
                    value: "product_model"
                },
                {
                    name: "wms_goods_deadline", // 是否过期管理
                    value: "have_validity_management"
                },
                {
                    name: "wms_goods_currency", // 申请币种
                    value: "currency_code"
                },
                {
                    name: 'wms_goods_status', // 产品状态
                    value: 'status'
                }
            ],
        };
    },
    computed: {},
    watch: {},
//生命周期 - 创建完成（可以访问当前this实例）
    created() {
        this.loading = true;
        this.getInfo();
    },
//生命周期 - 挂载完成（可以访问DOM元素）
    mounted() {

    },
    methods: {
        /**
         * @description: 获取下拉框数据
         * @param {*}
         * @return {*}
         */
        async getInfo() {
            let codes = [];
            this.baseCodes.forEach(element => {
                codes.push(element.name);
            });
            await GetBaseData({
                codetypes: codes.join(",")
            }).then(response => {
                if (response.data.res_status_code == 0) {
                    this.baseInfo = response.data.res_content;
                } else {
                this.$message({
                    type: "error",
                    message: response.data.res_message
                });
                }
            });
            // 原产国
            await GetCountryList({}).then(response => {
                if (response.data.res_status_code == 0) {
                    this.countryList = response.data.res_content;
                } else {
                this.$message({
                    type: "error",
                    message: response.data.res_message
                });
                }
            });
            // 单位
            await GetUomList({}).then(response => {
                if (response.data.res_status_code == 0) {
                    this.uomList = response.data.res_content;
                } else {
                this.$message({
                    type: "error",
                    message: response.data.res_message
                });
                }
            });
            this.getDetail(this.detailId, 0);
        },
        /**
         * @description: 上一条数据
         * @param {type} 
         * @return {type} 
         */
        handleArrowUp() {
            this.getDetail(this.detailId, -1);
        },
        /**
         * @description: 下一条数据
         * @param {type} 
         * @return {type} 
         */
        handleArrowDown() {
            this.getDetail(this.detailId, 1);
        },
        /**
         * @description: 
         * @param {*}
         * @return {*}
         */
        getDetail( id, offset = 0 ) {
            GetGoodById({
                id: this.$route.query.id,
                offset,
                next: this.btnNext,
                prev: this.btnPrev,
            }).then(response => {
                this.loading = false;
                if (response.data.res_status_code == 0) {
                    this.formdata = response.data.res_content;
                    this.btnNext = response.next;
                    this.btnPrev = response.prev;
                    this.detailId = response.id;
                    this.$nextTick( () => {
                        this.$refs.ruleForm.clearValidate();
                    })
                } else {
                this.$message({
                    type: "error",
                    message: response.data.res_message
                });
                }
            });
        },
        /**
         * @description: 
         * @param {*}
         * @return {*}
         */
        syncLastestData() {
            this.syncDataLoading = true;
            SycnGoodsUpdate({
                // id: this.$route.query.id,
                sku: this.$route.query.sku,
                warehouse_code: this.$route.query.warehouse_code,
            }).then(response => {
                this.syncDataLoading = false;
                if (response.data.res_status_code == 0) {
                    this.$message({
                        type: "success",
                        message: '同步成功'
                    });
                    this.getDetail();
                } else {
                this.$message({
                    type: "error",
                    message: response.data.res_message
                });
                }
            });
        },
        handleBack(){
            this.$router.push({
                path: "recordsGoodsList",
                query: {
                    obj: this.formdata,
                    btnPrev: this.btnPrev,
                    btnNext: this.btnNext,
                    t: +new Date(),
                    backUrl: "recordsGoodsDetail"
                }
            })
        }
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
.header1{
    height: 50px;
    line-height: 50px;
    padding-left: 20px;
    font-size: 14px;
}
.record{
    border-left:1px solid #EBEEF5;
    text-align:center
}
/deep/ {
    .el-card__header{
        padding: 0;
    }
}
</style>