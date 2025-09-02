<template>
    <!-- 平台信息新增 -->
    <div>
        <el-dialog width="600px" :title="titleName" :visible.sync="innerVisible" :append-to-body="true">
            <p style="color:red;margin-left:130px;">（请务必与红人平台昵称一致）</p>
            <el-form class="ruleFormInfo" :model="ruleFormInfo" ref="ruleFormInfo" :rules="rulesInfo" label-position="right" label-width="130px">
                <el-form-item label="昵称" prop="nick">
                    <el-input v-trim v-model="ruleFormInfo.nick"></el-input>
                </el-form-item>
                <el-form-item label="平台" prop="platform_code">
                    <el-select @change="handleGetLv(1)" v-trim v-model="ruleFormInfo.platform_code" :disabled="disabledInfo" style="width:100%;" placeholder="请选择">
                    <el-option v-for="item in options" :key="item.value" :label="item.name" :value="item.value">
                    </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item v-if="ruleFormInfo.platform_code != 'wb' && ruleFormInfo.platform_code != 'bz'" label="平台ID" prop="platform_id">
                    <el-input v-trim v-model="ruleFormInfo.platform_id"></el-input>
                </el-form-item>
                <el-form-item label="粉丝数" v-if="fansFlag" prop="fans_num">
                    <el-input @blur="handleGetLv(2)" v-trim v-model.number="ruleFormInfo.fans_num"></el-input>
                </el-form-item>
                <!-- 可投粉丝数微博有其他平台均没有手动维护 -->
                <el-form-item v-if="fansVoteFlag" label="微博可投粉丝数" prop="real_fans_num">
                    <el-input v-trim v-model.number="ruleFormInfo.real_fans_num"></el-input>
                </el-form-item>
                <el-form-item label="阶级" prop="level">
                    <el-input disabled v-trim v-model="ruleFormInfo.level"></el-input>
                </el-form-item>
                <el-form-item label="主页链接" prop="link_url" :rules="ruleFormInfo.platform_code === 'bz' ? [{ required: true, message:'平台为b站时必须输入主页链接', trigger: 'blur' },]:[]">
                    <el-input v-trim v-model="ruleFormInfo.link_url"></el-input>
                </el-form-item>
            </el-form>
            <span slot="footer" class="dialog-footer">
                <el-button @click="innerVisible = false">取 消</el-button>
                <el-button type="primary" @click="handleDiaSureInfo">确 定</el-button>
            </span>
      </el-dialog>    
    </div>
</template>

<script>
import {
  GetLevelByPlatFans,
  GetPlateformInfoById,
  GetPlateFollows,
  GetFollowersCountByCondition,
  InterUpdatePlatformInfo
} from "@/api/media";
import { GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
export default {
    name:'platformInfoAe',
    props:{
        titleInfo:{
            type:[Number,String],
            default:1
        }, // 新增或者编辑
        nick_name:{
            type:String,
        }, // 红人名称
        celebrity_id:{
            type:[Number,String]
        },
        platefromObj:{
            type:Object,
        }, // 编辑回显得信息
    },
    data(){
        return {
            innerVisible:false,
            options:[],
            ruleFormInfo: {
                celebrity_id: null, // id
                nick: "", // 昵称
                platform_code: "", // 平台
                platform_id: "", // 平台ID
                fans_num: "", // 粉丝数
                real_fans_num: "", // 可投粉丝数
                link_url: "", // 主页链接
                level: "" // 阶级
            },
            rulesInfo: {
                nick: [{ required: true, message: "请填写昵称", trigger: "blur" }],
                platform_code: [
                    { required: true, message: "请选择平台", trigger: "change" }
                ],
                platform_id: [
                    { required: true, message: "请填写平台Id", trigger: "blur" }
                ]
            },
            fansFlag: false, // 粉丝数
            fansVoteFlag: false, // 可投粉丝数的显示或隐藏只要微博没有编辑时隐藏
            disabledInfo: false, // 平台的禁用启用
            titleName:'',
        }
    },
    created() {
       this.getInfo(); 
    },
    methods: {
        handleOpenPlateFromInfo(){
            this.innerVisible = true;
            if(this.titleInfo == 1){
                this.titleName = '新增'
                this.disabledInfo = false;
                this.$nextTick(() => {
                    this.$refs["ruleFormInfo"].resetFields(); // 打开之前清空一次
                    this.ruleFormInfo.fans_num = "";
                    this.ruleFormInfo.celebrity_id = this.celebrity_id;
                    this.ruleFormInfo.nick=this.nick_name;
                    this.fansVoteFlag = false;
                    this.fansFlag = true;
                });
            }else{
                this.titleName = '编辑';  
                let rowData = Object.assign({}, this.platefromObj); 
                this.disabledInfo = true;
                this.fansVoteFlag = false; // 将粉丝数和微博可投粉丝数隐藏
                this.fansFlag = false; // 粉丝数隐藏
                this.$nextTick(() => {
                    this.$refs["ruleFormInfo"].resetFields(); // 打开之前清空一次
                    this.ruleFormInfo.celebrity_id = this.celebrity_id;
                    this.ruleFormInfo.nick = rowData.nick;
                    this.ruleFormInfo.platform_code = rowData.platform_code;
                    this.ruleFormInfo.fans_num = rowData.fans_num;
                    this.ruleFormInfo.link_url = rowData.link_url; // 主页链接
                    this.ruleFormInfo.level = rowData.level; // 阶级
                    this.ruleFormInfo.platform_id = rowData.platform_id; // 平台id
                    this.handleGetLv(2); 
                }) 
            }

        },
        getInfo() {
            GetBaseDataByCodetype({ codetype: "cele_plateform_code" }).then(
                response => {
                    if (response.data.res_status_code == 0) {
                        this.options = response.data.res_content;
                    } else {
                        this.$message({
                            type: "error",
                            message: response.data.res_message
                        });
                    }
                }
            );
        },
        // 阶级
        handleGetLv(val){
            this.$refs["ruleFormInfo"].clearValidate(); // 打开之前清空一次
            let platform_code = this.ruleFormInfo.platform_code;
            let fans_num = this.ruleFormInfo.fans_num;
            // 选择平台为微博则不显示可投粉丝数
            if (val == 1) {
                if (platform_code == "wb") {
                    this.fansVoteFlag = true;
                    this.ruleFormInfo.real_fans_num = "";
                } else {
                    this.fansVoteFlag = false;
                }
            }
            GetLevelByPlatFans({
                platform_code,
                fans_num
            }).then(res => {
                if (res.data.res_status_code == 0) {
                    this.ruleFormInfo.level = res.data.res_content;
                } else {
                    this.ruleFormInfo.level = "";
                    this.$message({
                        type: "error",
                        message: res.data.res_message
                    });
                }
            });  
        },
        // 平台信息得确定按钮
        handleDiaSureInfo() {
            this.$refs["ruleFormInfo"].validate(valid => {
                if (valid) {
                if (this.ruleFormInfo.platform_code != "wb") {
                    this.ruleFormInfo.real_fans_num = "";
                }
                InterUpdatePlatformInfo({ ...this.ruleFormInfo }).then(res => {
                    if (res.data.res_status_code == 0) {
                    this.$message({
                        type: "success",
                        message: "操作成功！"
                    });
                    this.innerVisible = false;
                    } else {
                    this.$message({
                        type: "error",
                        message: res.data.res_message
                    });
                    }
                    // 刷新请求
                    this.$emit('handleReferPlate'); // 刷新平台
                });
                } else {
                    return false;
                }
            });
        },
    },
}
</script>


<style scoped>
    
</style>