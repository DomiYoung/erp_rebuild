<template>
  <div style="width:300px">
    <p style="font-size: 13px; color: rgb(170, 170, 170);">
        <i class="el-icon-info"></i>修改密码会重置历史数据，耗时较长，请耐心等待
      </p>
    <el-form ref="passwordForm" :rules="passwordRules" :model="passwordForm" label-position="right" label-width="80px">
      <el-form-item label="旧密码" prop="old_key" label-position="right">
        <el-input placeholder="请输入旧密码" type="password" v-trim v-model="passwordForm.old_key" class="input-with-select" autocomplete="new-password"></el-input>
      </el-form-item>
      <el-form-item label="新密码" prop="secret_key" label-position="right">
        <el-input placeholder="请输入新密码" type="password" v-trim v-model="passwordForm.secret_key" class="input-with-select" autocomplete="new-password"></el-input>
      </el-form-item>
      <el-form-item label="验证码" prop="verify_code" label-position="right">
        <el-input placeholder="请输入验证码" v-trim v-model="passwordForm.verify_code" class="input-with-select">
          <el-button slot="append" @click="handleGetVerifyCode" v-if="flag">获取验证码</el-button>
          <el-button slot="append" v-if="!flag">剩余{{second}}s</el-button>
        </el-input>
      </el-form-item>
     
    </el-form>
    <el-button type="primary" style="float:right" @click="handleResetSubmit">提 交</el-button>
  </div>
</template>
<script>
import {
  RequestVerifyCode, // 获取验证码
  ResetSalarySecretKey // 修改密码
} from "@/api/personnelmanagement";
import md5 from "@/utils/md5"; // md5进行加密
export default {
  name: "modifyPassWord",
  data () {
    return {
      second: 60,
      flag: true,
      timer: null,
      passwordRules: {
        verify_code: [{ required: true, message: "请输入验证码", trigger: "blur" }],
        secret_key: [{ required: true, message: "请输入新密码", trigger: "blur" }],
        old_key:[{ required: true, message: "请输入旧密码", trigger: "blur" }],
      },
      passwordForm: {
        verify_code: "",
        old_key:"",
        secret_key: ""
      }
    }
  },
  mounted () {
    this.judgeCode();
  },
  methods: {
    md5,
    getCode() { // 获取验证码
      let that = this;
      RequestVerifyCode().then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "发送成功"
          });
          if (that.flag) {
            that.flag = false;
            let interval = window.setInterval(function() {
              that.setStorage(that.second);
              if (that.second-- <= 0) {
                that.second = 60;
                that.flag = true;
                window.clearInterval(interval);
              }
            }, 1000);
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
            duration:0,
            showClose: true
          });
        }
      })
    },
    setStorage(parm) {
      localStorage.setItem("dalay", parm);
      localStorage.setItem("_time", new Date().getTime());
    },
    getStorage() {
      let localDelay = {};
      localDelay.delay = localStorage.getItem("dalay");
      localDelay.sec = localStorage.getItem("_time");
      return localDelay;
    },
    judgeCode() { // 刷新页面获取剩余时间
      let that = this;
      let localDelay = that.getStorage();
      let secTime = parseInt(
      (new Date().getTime() - localDelay.sec) / 1000
      );
      if(secTime > localDelay.delay) {
        this.second = 60;
        that.setStorage(0);
        that.flag = true;
      }else {
        that.flag = false; 
        let _delay = localDelay.delay - secTime; 
        that.second = _delay; 
        that.timer = setInterval(
          function() {
            if (_delay > 1) {
              _delay--;
              that.setStorage(_delay);
              that.second = _delay; that.flag = false;
              } else {
                that.second = 60;
                that.setStorage(0);
                that.flag = true; window.clearInterval(that.timer);
              } 
          }, 1000); 
      }
    },
    handleGetVerifyCode() { // 获取验证码
      this.getCode()
    },
    handleResetSubmit() { // 提交修改密码
      this.$refs["passwordForm"].validate(valid => {
        if(valid) {
          let passwordForm = Object.assign({},this.passwordForm);
          passwordForm.old_key = this.md5(passwordForm.old_key);
          ResetSalarySecretKey(passwordForm).then(response => {
            if (response.data.res_status_code == 0) {
              this.dialogResetPassVisible = false;
              this.$refs["passwordForm"].resetFields();
              this.second = 60;
              this.setStorage(0);
              this.flag = true;
              this.$message({
                type: "success",
                message: "保存成功"
              });
              location.reload();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message,
                duration:0,
                showClose: true
              });
            }
          })
        }else {
          return false
        }
      })
    }
  }
}
</script>