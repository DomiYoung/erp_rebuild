<template>
    <div>
        <div v-if="isupcheck" class="app-container">
            <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
                <el-tab-pane label="五险一金参数配置" name="fiverisksGoldConfig">
                </el-tab-pane>
                <el-tab-pane label="考勤扣款参数配置" name="attendanceParamSet">
                </el-tab-pane>
                <el-tab-pane label="修改密码" name="modifyPassWord"></el-tab-pane>
                <el-tab-pane label="页面访问记录" name="interfaceRecord"></el-tab-pane>
            </el-tabs>
            <FiverisksGoldConfig ref="fiverisksGoldConfig" :secretKey="secret_key" v-show="activeName==='fiverisksGoldConfig'" :height="height-50"/>
            <AttendanceParamSet ref="attendanceParamSet" :secretKey="secret_key" v-show="activeName==='attendanceParamSet'" :height="height-50"/>
            <ModifyPassWord v-show="activeName==='modifyPassWord'"></ModifyPassWord>
            <InterfaceRecord v-show="activeName==='interfaceRecord'"></InterfaceRecord>
        </div>
        <VerifyPassword ref="VerifyPassword" v-trim v-model="isupcheck" @password="handlePassword"></VerifyPassword>
    </div>
</template>

<script>
import FiverisksGoldConfig from "./components/FiverisksGoldConfig";
import AttendanceParamSet from "./components/AttendanceParamSet";
import ModifyPassWord from './components/ModifyPassWord';
import InterfaceRecord from './components/InterfaceRecord';
import VerifyPassword from "./components/VerifyPassword";
import md5 from "@/utils/md5"; // md5进行加密
export default {
    name: "basicParamsConfig",
    components: { FiverisksGoldConfig,AttendanceParamSet,VerifyPassword,ModifyPassWord,InterfaceRecord },
    props: {
        height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
    },
    data() {
      return {
        activeName: 'fiverisksGoldConfig',
        isupcheck:false,
        secret_key:'',
      };
    },
    created() {
        if (this.$route.query.activeName) {
            this.activeName = this.$route.query.activeName;
        }
    },
    watch: {
        isupcheck(val) {
            if(val) {
               this.isupcheck = val; 
            }
        }
    },
    methods: {
        md5, // md5加密
        // 获取密码
        handlePassword(password){
            this.secret_key = this.md5(password);
        },
       handleClick(tab, event) {
        // if(tab.name === "fiverisksGoldConfig") {
        //     if(!this.$refs["fiverisksGoldConfig"].isupcheck) {
        //         this.$refs["fiverisksGoldConfig"].$children[0].dialogVerifyVisible = true
        //     }
        // }
       }
    }
  };
</script>