<!--
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-10-21 15:30:15
 * @LastEditors: etong
 * @LastEditTime: 2020-12-03 14:28:26
-->
<template>
    <div class='addImport-container'>
        <el-form v-loading="importLoading">
            <el-form-item label="" prop="sku_no" label-width="30px">
                <el-input type="textarea" :rows="8" v-trim v-model="formdata.sku_no" placeholder="请输入保宏备案编号，多个编号请用换行隔开" />
                <!-- <span v-if="isShowTotalNum" class="calcTotal">合计{{ stringLength }}条</span> -->
            </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
            <el-row :gutter="20" type="flex" align="middle">
                <el-col :span="8" class="calcTotal">
                    <span v-if="isShowTotalNum">合计 {{ stringLength }} 条</span>
                </el-col>
                <el-col :span="16">
                    <el-button v-if="!isShowCloseBtn" type="default" class="hasIcon-btn color333" icon="el-icon-refresh"  @click="clearForm">清空</el-button>
                    <el-button v-if="!isShowCloseBtn" type="primary" size="mini" class="hasIcon-btn primary-btn" :loading="importLoading" icon="el-icon-upload2" @click="submitImport()">确认导入</el-button>
                    <el-button v-if="isShowCloseBtn" type="primary" size="mini" class="hasIcon-btn primary-btn" :loading="importLoading" icon="el-icon-upload2" @click="clearForm">再次导入</el-button>
                    <el-button v-if="isShowCloseBtn" type="default" class="hasIcon-btn color333" size="mini" icon="el-icon-close" @click="handlerClose">关闭窗口</el-button>
                </el-col>
            </el-row>
        </div>
    </div>
</template>
 
<script>
import { SycnGoodsHandly } from "@/api/bhStockControl/recordsGoodsList";
import waves from "@/directive/waves"; // Waves directive
export default {
    name:'addImportCode',
    components: {
    },
    directives: {
        waves
    },
    props: {
        dialogVisibleAdd: 
            {
                type: Boolean,
                default: false
            },
        warehouse_no: 
        {
            type: String
        }
    },
    data() {
        return {
            formdata: {
                sku_no: "",
            },
            isShowTotalNum: true,
            importLoading: false, 
            isShowCloseBtn: false,
            warehouse_code: ""
        };
    },
    computed: {
        stringLength() {
            // 去除最后一个换行
            return this.formdata.sku_no && this.formdata.sku_no.split(/[\n]/).filter(item=>item).length || 0;
        }
    },
    watch: {
        dialogVisibleAdd: {
            handler: function( newVal, oldVal ) {
                console.log(newVal)
            },
            immediate: true,
            deep: true
        },
        warehouse_no: {
            handler: function( newVal, oldVal ) {
                if(newVal){
                    this.warehouse_code = newVal
                }else{
                    this.warehouse_code = ''
                }
            },
            immediate: true,
            deep: true           
        }
    },
//生命周期 - 创建完成（可以访问当前this实例）
    created() {
        // this.clearForm();
    },
//生命周期 - 挂载完成（可以访问DOM元素）
    mounted() {
        console.log(1)
    },
    methods: {
        /**
         * @description: 提交
         * @param {type} 
         * @return: 
         */        
        submitEditAdress() {
            if(!formdata.sku_no) {
                this.$message({
                    type: "warning",
                    message: '请输入保宏备案编号'
                });
                return;
            };
            
        },
        /**
         * @description: 关闭窗口 close the modal
         * @param {type} 
         * @return: 
         */
        handlerClose() {
            this.formdata = {};
            this.$emit("handleCloseThat", false);
        },
        /**
         * @description: 确认导入
         * @param {*}
         * @return {*}
         */
        submitImport() {
            if(!this.warehouse_code){ 
                this.$message.warning('请选择仓库')
                return false
            }
            let skuNos = this.formdata.sku_no.trim().split(/[\n]/).filter( item => item ).filter(( value, index, self ) => ( self.indexOf( value ) !== index ) );
            let repeatSkuNosString = skuNos.join(',');
            if(this.formdata.sku_no.length<=0) {
                this.$message({
                    type: "error",
                    message: `请输入数据`
                });
                return;
            }
            if(skuNos.length>0) {
                this.$message({
                    type: "error",
                    message: `${repeatSkuNosString}备案编号重复，请检查导入数据`
                });
                return;
            }
            this.importLoading = true;
            // 去除最后一个换行
            SycnGoodsHandly({
                sku_no: this.formdata.sku_no.trim().split(/[\n]/).filter(item=>item),
                warehouse_code: this.warehouse_code
            }).then(response => {
                this.importLoading = false;
                this.isShowCloseBtn = true;
                if (response.data.res_status_code == 0) {
                    let { res_content } = response.data;
                    this.isShowTotalNum = false;
                    this.$set(this.formdata, 'sku_no', res_content);
                    this.$emit('refresh'); // 刷新列表
                } else {
                    this.$message({
                        type: "error",
                        message: response.data.res_message
                    });
                }
            });
        },
        /**
         * @description: 清空
         * @param {*}
         * @return {*}
         */
        clearForm() {
            this.formdata = {};
            this.isShowTotalNum = true;
            this.isShowCloseBtn = false;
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
    .addImport-container {
        /deep/ .el-form-item__content {
            margin-left: 0!important;
        }
        /deep/ .el-textarea__inner {
            width: 550px;
            height: 300px;
            margin: 0 auto;
            box-sizing: border-box;
        }
        .dialog-footer {
            width: 550px;
            margin: 0 auto;
            .el-col-16 {
                padding-right: 0!important;
            }
        }
    }
</style>