<!--
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-10-21 15:30:15
 * @LastEditors: etong
 * @LastEditTime: 2020-11-27 16:42:37
-->
<template>
    <div class="multipleEdit-container">
        <el-form ref="ruleForm" :model="formdata">
            <el-form-item label="质保期" prop="month" label-width="130px" :rules="[{ required: true, message: '请输入保质期', trigger: ['blur'] },]">
                <div>
                    <el-form-item prop="isExpire">
                        <el-radio-group v-trim v-model="formdata.isExpire">
                            <el-radio label="0">指定效期</el-radio>
                            <el-radio label="1">长期有效</el-radio>
                        </el-radio-group>
                    </el-form-item>
                </div>
                <div v-if="formdata.isExpire === '0'">
                    <p>
                        <el-input placeholder="请输入"
                        :min='0'
                        :max="180"
                        @focus="focus($event)" style="width:100px;" class="text-right w100" v-trim v-model="formdata.month"></el-input>
                        <span class="displayInline" style="margin-left: 6px;">天</span>
                    </p>
                    <!-- <p v-if="formdata.month>0" style="margin-top: 0"><span class="displayInline text-align-right"  style="padding:0 8px;width: 100px;">合计 {{ formdata.month*30 }} </span> <span class="displayInline" style="margin-left: 6px;">天</span></p> -->
                </div>
            </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
            <el-button @click="handleCloseThat">取消</el-button>
            <el-button type="primary" size="mini" class="primary-btn" :loading="importLoading" @click="submit()">确认</el-button>
        </div>
    </div>
</template>

<script>
import { SycnGoodsHandly, ChangeGoodsShelfLife } from "@/api/bhStockControl/recordsGoodsList";
import waves from "@/directive/waves"; // Waves directive

export default {
    name:'multipleEdit',
    components: {
    },
    directives: {
        waves
    },
    props: {
        flag: {
            type: Number
        },
        objData: {
            type: Array,
            default: () => []
        },
    },
    data() {
        return {
            formdata: {
                sku_no: "",
                isExpire: '0'
            },
            isShowTotalNum: true,
            importLoading: false, 
            skuList: [],
            convertToDays: 0,
        };
    },
    computed: {

    },
    watch: {
        objData: {
            handler:  function( newVal, oldVal ) {
                if( newVal ) {
                    console.log(newVal)
                    this.skuList = [];
                    this.skuList = newVal.map(( item ) => {
                        return item.spec_no;
                    });
                    console.log('this.skuList',this.skuList)
                    if( newVal.length === 1 ) {
                        newVal[0].is_expire > 0 && (this.$set(this.formdata, 'isExpire', newVal[0].isExpire));
                        newVal[0].is_expire <= 0 && (this.$set(this.formdata, 'month', (newVal[0].validity_days)));
                    };
                }
            },
            immediate: true,
            deep: true
        },
        // 'formdata.month': function( newVal, oldVal ) {
        //     if (newVal >= 180) newVal = 180;
        //     if (newVal <= 0) newVal = 0;
        //     this.$set(this.formdata, 'month', newVal);
        // }
    },
//生命周期 - 创建完成（可以访问当前this实例）
    created() {

    },
//生命周期 - 挂载完成（可以访问DOM元素）
    mounted() {

    },
    methods: {
        /**
         * @description: 取消按钮关闭模态框
         * @param {type} 
         * @return {type} 
         */
        handleCloseThat() {
            this.$emit("handleCloseThat", false);
        },
        /**
         * @description: 确认
         * @param {*}
         * @return {*}
         */
        submit() {
            this.importLoading = true;
                // 去除最后一个换行
            ChangeGoodsShelfLife({
                ...this.formdata,
                skuList: this.skuList,
            }).then(response => {
                this.importLoading = false;
                if ( response.data.res_status_code == 0 ) {
                    if (response.data.res_status_code == 0) {
                        this.$message({
                            type: "success",
                            message: "操作成功！"
                        });
                    } else {
                        this.$message({
                            type: "error",
                            message: response.data.res_message
                        });
                    }
                    this.handlerSuccess();
                } else {
                    this.$message({
                        type: "error",
                        message: response.data.res_message
                    });
                }
            });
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
        changeVal(val) {
            console.log(val)
            // this.convertToDays = this.formdata.month * 30;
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
    .calcTotal {
        color: #7F7F7F;
        display: inline-block;
        text-align: left;
    }
    .multipleEdit-container {
        .el-form {
            height: 80px;
            padding: 10px 0;
            box-sizing: border-box;
        }
    }
    /deep/ .el-form-item--mini .el-form-item__label,
    /deep/ .el-form-item--mini .el-form-item__content {
        font-weight: normal;
        line-height: 28px;
        .el-input__inner {
            padding: 0 8px;
            text-align: right;
        }
    }
    p {
        margin: 0;
        margin-top: 10px;
    }
    .displayInline {
        display: inline-block;
    }
</style>