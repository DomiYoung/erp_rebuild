<template>
  <div>
    <div :class="environment=='production'?'login-container':'login-container login-container-sit'" :style="{background:environment=='production'?'#2d3a4b':'#dd7676'}">
      <el-form ref="loginForm" :style="{background:environment=='production'?'transparent':'#fff',borderRadius:'20px'}" :model="loginForm" :rules="loginRules" class="login-form" auto-complete="on" label-position="left">

        <div class="title-container">
          <h3 :style="{color:environment=='production'?'#eee':'#d9001b'}" class="title">{{ environment=='production'?'系统登录':'测试环境登录' }}</h3>
        </div>

        <el-form-item :style="{background:environment=='production'?'#0000001a':'#000'}" prop="username">
          <span class="svg-container">
            <svg-icon icon-class="user" />
          </span>
          <el-input v-trim v-model="loginForm.username" placeholder="用户名" name="username" type="text" auto-complete="on" />
        </el-form-item>
        <el-form-item :style="{background:environment=='production'?'#0000001a':'#000'}" prop="password">
          <span class="svg-container">
            <svg-icon icon-class="password" />
          </span>
          <el-input :type="passwordType" v-trim v-model="loginForm.password" placeholder="密码" name="password" auto-complete="on" @keyup.enter.native="handleLogin" />
          <span class="show-pwd" @click="showPwd">
            <svg-icon icon-class="eye" />
          </span>
        </el-form-item>

        <!-- @mouseenter.native="enterVerifyBtn"
        @mouseleave.native="leaveVerifyBtn" -->
        <div v-if="isShowVerify">
          <el-button
            :type="isVerifySuccess?'success':'primary'"
            class="vp-waves"
            plain
            style="width:100%;margin-bottom:18px;height: 32px;text-align:left"
            @click="showPopover"
          >
            <svg-icon
              v-if="isShowCircleSvg"
              :icon-class="isVerifySuccess?'verifySuccess':'verify'"
              style="margin:0 10px 0 0;width: 16px;height: 16px"
            />
            <span v-if="!isShowCircleSvg&&!isVerifySuccess" class="seenterCircleAnimationClass"></span>
            <span>{{ isVerifySuccess?'验证成功':'单击进行人机验证' }}</span>
          </el-button>
        </div>
        <!-- :disabled="!isDisabledLoginBtn" -->
        <el-button
          v-preventReClick
          :loading="loading"
          type="primary"
          style="width:100%;margin-bottom:30px;height: 40px;"
          @click.native.prevent="handleLogin">登录</el-button>
      </el-form>
    </div>
    <!--验证码弹窗-->
    <!-- <el-popover
      ref="popover"
      v-model="verifyVisible"
      placement="top"
      popper-class="slidingPictures"
      trigger="manual"
    > -->
    <!-- 登录新增部分 -->
    <el-dialog
      :loading="verifyLoading"
      :visible.sync="verifyVisible"
      :append-to-body="true"
      :show-close="true"
      custom-class="slidingPictures"
    >
      <div class="sliding-pictures">
        <SliderCaptcha
          ref="sliderCaptcha"
          @closePupUp="closePupUp"
          @successCb="verifySuccessCb"
        />
        <div class="operation">
          <!-- <span
            title="关闭验证码"
            class="el-icon-circle-close"
            @click="closePupUp"
          >
          </span> -->
          <span
            title="刷新验证码"
            class="el-icon-refresh-left"
            @click="canvasInit"
          >
          </span>
        </div>
      </div>
    </el-dialog>
    <!-- </el-popover> -->
    <el-dialog :visible.sync="dialogTableVisible" :append-to-body="true" title="修改密码">
      <el-form ref="detail" :model="detail" :rules="detailrules" label-width="150px" class="demo-ruleForm">
        <el-form-item label="原密码" prop="oldpassword">
          <el-input v-trim v-model="detail.oldpassword" type="password"/>
        </el-form-item>
        <el-form-item label="新密码" prop="newpassword">
          <el-input v-trim v-model="detail.newpassword" type="password"/>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="submitdetail('detail')">确认</el-button>
          <el-button @click="resetdetail('detail')">重置</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>

<script>
// LoginV1 登录新增部分
import { ChangePassword, RobotValidate, LoginV1 } from '@/api/login'
import waves from '@/directive/waves' // Waves directive
import SliderCaptcha from '@/components/SliderCaptcha' // 登录新增部分

export default {
  name: 'Login',
  components: {
    // 登录新增部分
    SliderCaptcha
  },
  directives: {
    waves
  },
  data() {
    return {
      // 登录新增部分
      loginForm: {
        username: '',
        password: '',
        request_id: '', // {?string} 人机验证请求id
        datas: [] // {Array[number]} y轴移动轨迹图
      },
      passwordType: 'password',
      loading: false,
      showDialog: false,
      redirect: undefined,
      dialogTableVisible: false,
      detail: {
        oldpassword: '',
        newpassword: ''
      },
      // 登录新增部分
      verifyLoading: false, // 人机校验及登录Loading
      // 登录新增部分
      verifyVisible: false, // 验证码弹框显示属性
      // 登录新增部分
      isShowVerify: false, // 是否显示验证码块
      // 登录新增部分
      isVerifySuccess: false, // 验证人机校验
      // isDisabledLoginBtn: false, // 是否禁用登录按钮
      environment: process.env.NODE_ENV,
      isShowCircleSvg: true
    }
  },
  computed: {
    loginRules: function() {
      var rules = {
        username: [
          {
            required: true,
            trigger: 'blur',
            message: '请输入用户名'
          }
        ],
        password: [
          {
            required: true,
            trigger: 'blur',
            message: '请输入密码'
          }
        ]
      }
      return rules
    },
    detailrules: function() {
      var checknewpassword = (rule, value, callback) => {
        setTimeout(() => {
          if (this.detail.oldpassword == this.detail.password) {
            callback(new Error('新密码和老密码不能一样'))
          } else {
            var str = value
            if (str == null || str.length < 8) {
              callback(new Error('密码不能少于8位'))
            }
            var reg = new RegExp(/[A-Za-z].*[0-9]|[0-9].*[A-Za-z]/)
            if (reg.test(str)) {
              callback()
            } else {
              callback(new Error('密码必须同时包含字母和数字'))
            }
          }
        }, 100)
      }
      var rules = {
        oldpassword: [
          {
            required: true,
            message: '请输入原密码',
            trigger: 'blur'
          }
        ],
        newpassword: [
          {
            required: true,
            message: '请输入新密码',
            trigger: 'blur'
          },
          {
            validator: checknewpassword,
            trigger: 'blur'
          }
        ]
      }
      return rules
    }
  },
  watch: {
    $route: {
      handler: function(route) {
        console.log(route)
        this.redirect = route.query
      },
      immediate: true
    },
    /**
     * 登录新增部分
     */
    verifyVisible: function(val) {
      if (val) {
        this.$nextTick(() => {
          this.$refs['sliderCaptcha'] && this.$refs['sliderCaptcha'].Event_initImg()
          this.isVerifySuccess = false
        })
      }
    }
    // verifyVisible: function(e) {
    //   if (e === true) {
    //     this.$refs['sliderCaptcha'].Event_initImg()
    //     this.isVerifySuccess = false
    //   }
    // }
  },
  created() {
  },
  mounted() {
    this.clearVerifyParams()
  },
  methods: {
    /**
     * @description: 打开验证码弹框
     * @param {*}
     * @return {*}
     */
    showPopover() {
      if (this.isVerifySuccess) {
        return
      }
      this.isVerifySuccess = false
      this.verifyVisible = true
    },
    showPwd() {
      if (this.passwordType === 'password') {
        this.passwordType = ''
      } else {
        this.passwordType = 'password'
      }
    },
    /**
     * NOTE: 人机校验清除这里需要和产品确认清除的内容范围 登录新增部分
     * @description: 清除验证的参数
     * 当登录成功及除人机验证失败之外的场景 都需要清除人机验证
     * @param {*}
     * @return {*}
     */
    clearVerifyParams() {
      this.$set(this.loginForm, 'request_id', '')
      this.$set(this.loginForm, 'datas', [])
    },
    // /**
    //  * @description: 登录之后的回调事件
    //  * @param {*}
    //  * @return {*}
    //  */
    // loginVerifyCbHandler() {
    //   const rules = [
    //     {
    //       match: 0,
    //       action: function() {
    //         this.verifyVisible = false
    //         this.$router.push({ path: this.redirect.redirect, query: this.redirect || '/' })
    //       }
    //     },
    //     {
    //       match: [50007, 50015],
    //       action: function() {
    //         this.verifyVisible = false
    //         this.$router.push({ path: this.redirect.redirect, query: this.redirect || '/' })
    //       }
    //     },
    //     {
    //       match: [50050],
    //       action: function() {
    //         this.verifyVisible = false
    //         this.$router.push({ path: this.redirect.redirect, query: this.redirect || '/' })
    //       }
    //     },
    //     {
    //       match: 0,
    //       action: function() {
    //         this.verifyVisible = false
    //         this.$router.push({ path: this.redirect.redirect, query: this.redirect || '/' })
    //       }
    //     },
    //   ]
    // }
    /**
     * @description: 登录新增部分
     * 50007 首次登陆请修改密码
     * 50008 密码错误
     * 50015 密码已过期，请修改！
     * 50030 账号信息不存在
     * 50050 需要显示人机校验
     * 50051 在有效期内，人机验证失败
     * 50052 RequestId过期(人机校验)
     * 50053 验证太频繁，一分钟后重试
     * 50041 测试系统权限未开通，有需要请联系IT部！
     * @param {*}
     * @return {*}
     */
    handleLogin() {
      const errorStatusArr = ['50008', '50030', '50041', '50052', '50053']
      this.$refs.loginForm.validate(valid => {
        if (valid) {
          this.loading = true
          this.verifyLoading = true
          this.$store
            .dispatch('LoginByUsername', this.loginForm)
            .then(res => {
              const { res_content, res_status_code } = res.data
              this.verifyLoading = false
              this.loading = false

              if (res_status_code == 0) {
                this.verifyVisible = false
                this.$router.push({ path: this.redirect.redirect, query: this.redirect || '/' })
              } else if (res_status_code == '50007' || res_status_code == '50015') {
                this.dialogTableVisible = true
              } else if (res_status_code == '50050') { // 需要进行人机校验
                // this.isShowVerify = true
                this.$set(this.loginForm, 'request_id', res_content || '')
                this.verifyVisible = true
              } else if (errorStatusArr.includes(res_status_code + '')) {
                this.verifyVisible = false
                this.clearVerifyParams()
              } else if (res_status_code == '50051') { // 人机验证失败
                this.verifyVisible = true
                this.canvasInit()
              }
            })
            .catch(() => {
              this.verifyLoading = false
              this.loading = false
            })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    submitdetail(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          var data = {}
          data.login_id = this.loginForm.username
          data.origin_pwd = this.detail.oldpassword
          data.pwd = this.detail.newpassword
          ChangePassword(data).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '修改成功，请重新登录'
              })
              this.dialogTableVisible = false
              this.loginForm.password = ''
              this.loading = false
            } else {
              this.loading = false
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    // 清空form
    resetdetail(formName) {
      if (this.$refs[formName] !== undefined) {
        this.$refs[formName].resetFields()
      }
    },
    /**
     * @description: 刷新拼图验证码 登录新增部分
     * @param {*}
     * @return {*}
     */
    canvasInit() {
      this.$refs.sliderCaptcha.Event_restImg()
    },
    /**
     * @description: 关闭验证码 登录新增部分
     * @param {*}
     * @return {*}
     */
    closePupUp() {
      this.verifyVisible = false
    },
    /**
     * @description: 成功回调 登录新增部分
     * @param {*}
     * @return {*}
     */
    verifySuccessCb(data) {
      this.$refs.loginForm.validate(valid => {
        if (valid) {
          // NOTE: 原先方式：是验证成功失败通过一个接口处理
          // const params = {}
          // params['login_id'] = this.loginForm['username'].trim()
          // params['datas'] = data['trail']
          // RobotValidate(params).then(response => {
          //   if (response.data.res_status_code == 0) {
          //     this.$set(this.loginForm, 'robot_token', response.data.res_content)
          //     this.$message({
          //       type: 'success',
          //       message: '验证成功'
          //     })
          //     this.isVerifySuccess = true
          //     this.closePupUp()
          //   } else {
          //     this.$message({
          //       type: 'error',
          //       message: response.data.res_message
          //     })
          //   }
          // })
          this.$set(this.loginForm, 'datas', data['trail'])
          this.handleLogin()
        }
      })
    },
    /**
     * @description: 移入验证按钮
     * @param {*}
     * @return {*}
     */
    enterVerifyBtn() {
      this.isShowCircleSvg = this.isVerifySuccess
    },
    /**
     * @description: 移出验证按钮
     * @param {*}
     * @return {*}
     */
    leaveVerifyBtn() {
      this.isShowCircleSvg = true
    }
  }
}
</script>

<style rel="stylesheet/scss" lang="scss">
/* 修复input 背景不协调 和光标变色 */
/* Detail see https://github.com/PanJiaChen/vue-element-admin/pull/927 */

$bg: #283443;
$light_gray: #eee;
$cursor: #fff;
$font_gray: #b1b1b1;
@supports (-webkit-mask: none) and (not (cater-color: $cursor)) {
  .login-container .el-input input {
    color: $cursor;
    &::first-line {
      color: $light_gray;
    }
  }
   .login-container-sit .el-input input {
    color: $cursor;
    &::first-line {
      color: $font_gray;
    }
  }
}

/* reset element-ui css */
.login-container {
  .el-input {
    display: inline-block;
    height: 47px;
    width: 85%;
    input {
      background: transparent;
      border: 0px;
      -webkit-appearance: none;
      border-radius: 0px;
      padding: 12px 5px 12px 15px;
      color: $light_gray;
      height: 47px;
      caret-color: $cursor;
      &:-webkit-autofill {
        -webkit-box-shadow: 0 0 0px 1000px $bg inset !important;
        -webkit-text-fill-color: $cursor !important;
      }
    }
  }
  .el-form-item {
    border: 1px solid rgba(255, 255, 255, 0.1);
    background: rgba(0, 0, 0, 0.1);
    border-radius: 5px;
    color: #454545;
  }
}
</style>

<style rel="stylesheet/scss" lang="scss" scoped>
$bg: #2d3a4b;
$dark_gray: #889aa4;
$light_gray: #eee;

.login-container {
  position: fixed;
  height: 100%;
  width: 100%;
  background-color: $bg;
  .login-form {
    position: absolute;
    left: 0;
    right: 0;
    width: 520px;
    max-width: 100%;
    padding: 35px 35px 15px 35px;
    margin: 120px auto;
  }
  .tips {
    font-size: 14px;
    color: #fff;
    margin-bottom: 10px;
    span {
      &:first-of-type {
        margin-right: 16px;
      }
    }
  }
  .svg-container {
    padding: 6px 5px 6px 15px;
    color: $dark_gray;
    vertical-align: middle;
    width: 30px;
    display: inline-block;
  }
  .title-container {
    position: relative;
    .title {
      font-size: 26px;
      color: $light_gray;
      margin: 0px auto 40px auto;
      text-align: center;
      font-weight: bold;
    }
    .set-language {
      color: #fff;
      position: absolute;
      top: 5px;
      right: 0px;
    }
  }
  .show-pwd {
    position: absolute;
    right: 10px;
    top: 7px;
    font-size: 16px;
    color: $dark_gray;
    cursor: pointer;
    user-select: none;
  }
  .thirdparty-button {
    position: absolute;
    right: 35px;
    bottom: 28px;
  }
}

  /* 登录新增部分 */
  /deep/.slidingPictures {
    /* padding: 0; */
    width: 320px;
    padding: 0px;
    border-radius: 22px;
    .el-dialog__body {
      padding: 0
    }
    .el-dialog__header {
      padding-bottom: 30px;
    }
  }

// 登录新增部分
.sliding-pictures {
  width: 100%;
  .operation {
    width: 100%;
    height: 40px;
    text-align: right;
    > span {
      color: #9fa3ac;
      display: inline-block;
      width: 40px;
      font-size: 25px;
      line-height: 40px;
      text-align: center;
      &:hover {
        background: #e2e8f5;
      }
    }
  }
}

// .seenterCircleAnimationClass {
//   display: inline-block;
//   width: 16px;
//   height: 16px;
//   border-radius: 50%;
//   border: 2px solid #ffffff;
//   margin: 0 10px 0 0;
//   background:transparent;
//   vertical-align: middle;
//   animation: vpCircleH 0.8s linear infinite;
// }

// @keyframes vpCircleH {
//   0% {
//     transform: scale(0.8);
//   }
//   50% {
//     transform: scale(1);
//   }
//   100% {
//     transform: scale(0.8);
//   }
// }

// .vp-waves {
//     position: relative;
//     cursor: pointer;
//     overflow: hidden;
//     text-align: center;
//     transition: background-color .25s;
// }

// .vp-waves::after {
//   content: '';
//   position: absolute;
//   top: 0;
//   left: 0;
//   right: 0;
//   bottom: 0;
//   background-image: radial-gradient(circle, #ccc 10%, transparent 10.1%);
//   transform: scale(10);
//   opacity: 0;
//   transition: all .6s;
// }
// .vp-waves:hover::after {
//   transform: scale(0);
//   opacity: .5;
//   transition: 0s;
// }

</style>
