<template>
  <div>
    <!-- 操作密码 -->
    <el-dialog title="操作密码" :show-close="false" :visible.sync="dialogVerifyVisible" width="450px" :append-to-body="true">
      <el-form ref="passwordForm" :rules="passwordRules" :model="passwordForm" label-position="right" label-width="120px">
          <el-form-item label="操作密码" prop="secret_key" label-position="right">
            <el-input placeholder="请输入操作密码" type="password" @change="handleSubmit"	 v-trim v-model="passwordForm.secret_key" class="input-with-select" autocomplete="new-password"></el-input>
          </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleSubmit">校 验</el-button>
      </span>
    </el-dialog>
    <!-- 验证码 -->
    <el-dialog title="动态验证码" :show-close="false" :visible.sync="dialogVerifyVisibleCode" width="450px" :append-to-body="true">
      <el-form ref="passwordFormCode" :rules="passwordRulesCode" :model="passwordFormCode" label-position="right" label-width="120px">
          <el-form-item label="动态验证码" prop="secret_key" label-position="right">
            <el-input placeholder="请输入动态验证码" type="password" v-trim v-model="passwordFormCode.secret_key" class="input-with-select" autocomplete="new-password">
              <el-button slot="append" @click="handleGetVerifyCode" v-if="flag">获取验证码</el-button>
              <el-button slot="append" v-if="!flag">剩余{{second}}s</el-button>
            </el-input>
          </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleSubmitCode">校 验</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { 
  CheckInputSecret, // 密码
  PushVerifyCode, // 获取验证码
  GetRequestToken, // 校验验证码
  Brank, // 空方法用于校验token的时效性
  } from "@/api/personnelmanagement"
import md5 from "@/utils/md5"; // md5进行加密
export default {
  props: {
    isupcheck: {
      type: Boolean
    }
  },
  data () {
    return {
      //!密码
      dialogVerifyVisible: false,
      passwordRules: {
        secret_key: [{ required: true, message: "请输入密码", trigger: "blur" }],
      },
      passwordForm: {
        secret_key: ""
      },
      //!动态验证码
      dialogVerifyVisibleCode:false,
      passwordRulesCode: {
        secret_key: [{ required: true, message: "请输入动态验证码", trigger: "blur" }],
      },
      passwordFormCode: {
        secret_key: ""
      },
      flag:true,
      second:'', // 
      timer: null,
    }
  },
  mounted () {
    // 首先获取stroage拿token,如果有token校验token的时效性，
    // 没有则弹出验证码框
    let token = localStorage.getItem("request_token");
    if(token){
      //!校验token的时效性 如果成功则进行密码校验
      Brank().then(res => {
        if(res.data.res_status_code == 0){
          this.dialogVerifyVisible = true;
          this.dialogVerifyVisibleCode = false;
        }else{
          this.judgeCode();
          this.dialogVerifyVisible = false;
          this.dialogVerifyVisibleCode = true; 
        }
      })
    }else{
      this.dialogVerifyVisibleCode = true;
      this.dialogVerifyVisible = false;
      this.judgeCode();
    }
  },
  // 一段时间没有操作， token 过期直接刷新页面
  methods: {
    //!密码
    md5,
    handleSubmit() {
      this.$refs["passwordForm"].validate(valid => {
        if(valid) {
          CheckInputSecret({
            secret_key:this.md5(this.passwordForm.secret_key)
          }).then(response => {
            if(response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "验证成功"
              });
              this.$emit("input", true);
              this.$emit("password",this.passwordForm.secret_key)
              this.dialogVerifyVisible = false;
            }else if(response.data.res_status_code == 50023){
              this.$message({
                type: "error",
                message: response.data.res_message
              });
              this.dialogVerifyVisibleCode = true;
              this.dialogVerifyVisible = false;
            }else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
            
          })
        }else {
          return false
        }
      })
    },
    // 验证码
    getCode() { // 获取验证码
      let that = this;
      PushVerifyCode().then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "发送成功"
          });
          if (that.flag) {
            that.flag = false;
            let interval = window.setInterval(function() {
              that.setStorage(that.second);
              let s = that.second--;
              if ( s <= 0) {
                that.second = 60;
                that.flag = true;
                window.clearInterval(interval);
              }
            }, 1000);
          }
        } else{
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      })
    },
    setStorage(parm) {
      localStorage.setItem("dalaycode", parm);
      localStorage.setItem("_timecode", new Date().getTime());
    },
    getStorage() {
      let localDelay = {};
      localDelay.delay = localStorage.getItem("dalaycode");
      localDelay.sec = localStorage.getItem("_timecode");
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
              that.second = _delay; 
              that.flag = false;
              } else {
                that.second = 60;
                that.setStorage(0);
                that.flag = true; window.clearInterval(that.timer);
              } 
          }, 1000); 
      }
    },
    // 获取验证码
    handleGetVerifyCode(){
      this.getCode();
    },
    // 校验事件
    handleSubmitCode(){
      this.$refs["passwordFormCode"].validate(valid => {
        if(valid) {
          GetRequestToken({
            code:this.passwordFormCode.secret_key
          }).then(res => {
            if(res.data.res_status_code == 0){
              // 校验通过返回token，并且存储token
              let token = res.data.res_content;
              localStorage.setItem("request_token", token);
              // 关闭验证码，放开密码框
              this.dialogVerifyVisibleCode = false;
              this.dialogVerifyVisible = true;
            }else{
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            } 
          })
        }else{
          return false;
        } 
      })
    }
  }
}
</script>