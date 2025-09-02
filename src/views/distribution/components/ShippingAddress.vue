<!--
 * @Descripttion: 新建及编辑收货地址
 * @version: 
 * @Author: etong
 * @Date: 2020-07-29 15:33:05
 * @LastEditors: etong
 * @LastEditTime: 2020-07-30 10:12:16
--> 
<template>
    <div>
        <el-form ref="editAdressRuleForm" :model="editAdressFormdata" :rules="editAdressRules" label-width="100px">
        <el-row>
            <el-col :span="12">
            <el-form-item label="收件人姓名" prop="receiver_name">
                <el-input v-trim v-model="editAdressFormdata.receiver_name" placeholder="请输入收件人姓名" clearable />
            </el-form-item>
            <el-form-item label="收件人电话" prop="receiver_mobile">
                <el-input v-trim v-model="editAdressFormdata.receiver_mobile" placeholder="请输入收件人电话" clearable />
            </el-form-item>
            <el-form-item label="省" prop="receiver_province">
                <el-select v-trim v-model="editAdressFormdata.receiver_province" placeholder="请选择省" @change="changeProvince" style="width: 100%">
                    <el-option v-for="item in provinceList" :key="item.region_name" :label="item.region_name" :value="item.region_name">
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="市" prop="receiver_city">
                <el-select v-trim v-model="editAdressFormdata.receiver_city" placeholder="请选择市" @change="changeCity" style="width: 100%">
                    <el-option v-for="item in cityList" :key="item.region_name" :label="item.region_name" :value="item.region_name">
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="区/县" prop="receiver_district">
                <el-select v-trim v-model="editAdressFormdata.receiver_district" placeholder="请选择区/县" style="width: 100%">
                    <el-option v-for="item in countyList" :key="item.region_name" :label="item.region_name" :value="item.region_name">
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="详情地址" prop="receiver_address">
                <el-input v-trim v-model="editAdressFormdata.receiver_address" placeholder="请输入收件人详情地址" clearable />
            </el-form-item>
            <el-form-item label="邮编" prop="receiver_zip">
                <el-input v-trim v-model="editAdressFormdata.receiver_zip" placeholder="请输入邮编" clearable />
            </el-form-item>
            </el-col>
            <el-col :span="12">
            <el-form-item label="" prop="identification_address" label-width="30px">
                <span>智能地址识别</span>
                <el-input type="textarea" :rows="10" v-trim v-model="editAdressFormdata.identification_address" placeholder="粘贴如“张三，13812345678，上海市浦东新区盛夏路500号”的信息，可智能识别姓名、电话、地址。"/>
            </el-form-item>
            <div style="width: 100%; height: 29px;text-align: right;">
                <el-button v-waves type="success" round icon="el-icon-data-analysis" @click="handleReceiverBlur">智能识别填写</el-button>
            </div>
            </el-col>
        </el-row>
        </el-form>
        <div slot="footer" class="dialog-footer">
        <el-button @click="handlerClose">取消</el-button>
        <el-button type="primary" @click="submitEditAdress()">确认</el-button>
        </div>
    </div>
</template>

<script>
import waves from "@/directive/waves"; // Waves directive
import { GetBaseDataByCodetype, GetRegionList, GetRegionListByName } from "@/api/common";
export default {
    name:'ShippingAddress',
    components: {
        
    },
    directives: { waves },
    props: {
        height: {
        type: Number
        }
    },
    data() {
        return {
            editAdressFormdata: {}, // 收货人地址
            editAdressRules: {
                receiver_name: [
                    { required: true, message: "请输入收件人姓名", trigger: "blur" }
                ],
                receiver_mobile: [
                    {required: true, trigger: 'blur', message: "请输入收件人电话",} //validator: checkMobile
                ],
                receiver_area: [
                    { required: true, message: "请输入收件人详情地址", trigger: "blur" }
                ],
                receiver_province: [
                    { required: true, message: "请选择省", trigger: "change" }
                ],
                receiver_city: [
                    { required: true, message: "请选择市", trigger: "change" }
                ],
                receiver_district: [
                    { required: true, message: "请选择区/县", trigger: "change" }
                ],
                receiver_address: [
                    { required: true, message: "详情地址", trigger: "change" }
                ]
            },
            provinceList: [],
            cityList: [],
            countyList: [],
            formdata: {
                receiver_province: "",
                receiver_city: "",
                receiver_district: "",
                warehouse_no: "",
                buyer_nick: "", // 客户网名
                company_name: "",  // 客商
                receiver_name: "", // 收件人姓名
                receiver_zip: "", // 邮编
                goods_list: [], // 商品清单
                pay_type: '1', // 打款类型默认支付宝
                settlement_type: '0', // 结算类型 默认先款后货
                post_cost: 0, // 运费
            },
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
        /**
         * @description: 初始化数据
         * @param {type} 
         * @return: 
         */
        async getInfo() {
            await this.getProvince();
        },
        /**
         * @description: 查询省
         * @param {type} 
         * @return: 
         */
        getProvince() {
            GetRegionList({ parent_id: "1" }).then(response => {
                if (response.data.res_status_code == 0) {
                this.provinceList = response.data.res_content;
                } else {
                this.$message({
                    type: "error",
                    message: response.data.res_message
                });
                }
            });
        },
        /**
         * @description: 自动解析按钮
         * @param {type} 
         * @return: 
         */         
        async handleReceiverBlur() {
            let content = this.smartParse(this.editAdressFormdata.identification_address);
            this.$set(this.editAdressFormdata, 'receiver_name', content.name);
            this.$set(this.editAdressFormdata, 'receiver_mobile', content.phone);
            this.$set(this.editAdressFormdata, 'receiver_province', content.province);
            this.$set(this.editAdressFormdata, 'receiver_address', content.address);
            this.$set(this.editAdressFormdata, 'receiver_zip', content.zipCode);
            // 获取市
            await this.changeProvince();
            this.$set(this.editAdressFormdata, 'receiver_city', content.city);
            // 获取县
            await this.changeCity();
            this.$set(this.editAdressFormdata, 'receiver_district', content.county);
        },
        /**
         * @description: 选择省
         * @param {type} 
         * @return: 
         */
        changeProvince() {
            let province = this.editAdressFormdata.receiver_province;
            this.editAdressFormdata.receiver_city = "";
            this.editAdressFormdata.receiver_district = "";
            if(!province) return;
            GetRegionListByName({ parent_name: province }).then(
                response => {
                    if (response.data.res_status_code == 0) {
                        let res_content = response.data.res_content;
                        this.cityList.push(...res_content);
                    } else {
                        this.$message({
                            type: "error",
                            message: response.data.res_message
                        });
                    }
                }
            );
        },
        /**
         * @description: 选择市
         * @param {type} 
         * @return: 
         */
        changeCity() {
            let city = this.editAdressFormdata.receiver_city;
            this.editAdressFormdata.receiver_district = "";
            if(!city) return;
            GetRegionListByName({ parent_name: city }).then(
                response => {
                    if (response.data.res_status_code == 0) {
                        let res_content = response.data.res_content;
                        this.countyList.push(...res_content);
                    } else {
                        this.$message({
                            type: "error",
                            message: response.data.res_message
                        });
                    }
                }
            );
        },
        /**
         * @description: 修改收货人地址
         * @param {type} 
         * @return: 
         */
        handleEditAdress() {
            this.dialogVisibleEditAdress = true;
            this.$nextTick(() => {
                this.editAdressFormdata = Object.assign({}, {});
                this.$set(this.editAdressFormdata, 'receiver_name', this.formdata.receiver_name);
                this.$set(this.editAdressFormdata, 'receiver_mobile', this.formdata.receiver_mobile);
                this.$set(this.editAdressFormdata, 'receiver_province', this.formdata.receiver_province);
                this.$set(this.editAdressFormdata, 'receiver_city', this.formdata.receiver_city);
                this.$set(this.editAdressFormdata, 'receiver_district', this.formdata.receiver_district);
                this.$set(this.editAdressFormdata, 'receiver_address', this.formdata.receiver_address);
                this.$set(this.editAdressFormdata, 'receiver_zip', this.formdata.receiver_zip);
                this.$refs["editAdressRuleForm"].resetFields();
            })
        },
        /**
         * @description: 修改收货人地址提交
         * @param {type} 
         * @return: 
         */        
        submitEditAdress() {
            this.$refs["editAdressRuleForm"].validate(valid => {
            if(valid) {
                this.$set(this.formdata, 'receiver_name', this.editAdressFormdata.receiver_name);
                this.$set(this.formdata, 'receiver_mobile', this.editAdressFormdata.receiver_mobile);
                this.$set(this.formdata, 'receiver_province', this.editAdressFormdata.receiver_province);
                this.$set(this.formdata, 'receiver_city', this.editAdressFormdata.receiver_city);
                this.$set(this.formdata, 'receiver_district', this.editAdressFormdata.receiver_district);
                this.$set(this.formdata, 'receiver_address', this.editAdressFormdata.receiver_address);
                this.$set(this.formdata, 'receiver_zip', this.editAdressFormdata.receiver_zip);
                this.dialogVisibleEditAdress = false;
            }else {
                return false;
            }
            })
        },
        /**
         * @description: 关闭窗口 close the modal
         * @param {type} 
         * @return: 
         */
        handlerClose() {
            this.$emit("handleCloseThat", false);
        },
    },
    //生命周期 - 销毁完成
    destroyed() {

    }, 
}
</script>
<style lang='scss' scoped>
    /deep/ .dialog-footer {
        text-align: right;
    }
</style>