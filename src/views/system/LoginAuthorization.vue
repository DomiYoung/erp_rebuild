<!--
 * @Descripttion: 确认授权页
 * @Author: etong
 * @Date: 2022-10-18 18:02:00
 * @LastEditors: WangQi
 * @LastEditTime: 2022-11-07 17:45:05
-->
<template>
  <div class="app-container graybg">
    <div class="app-container authorization-container">
      <div class="img-container">
        <div class="flex_between_center fff">
          <div class="pl_20">
            <h1>缙嘉技术支持</h1>
            <p>允许缙嘉技术支持访问您的应用。</p>
          </div>
          <img src="../../assets/authorization/authorization_1.jpg" />
        </div>
      </div>
      <div v-if="+type===3" class="app-container">
        <div class="flex_start_center">
          <img src="../../assets/authorization/authorization_2.jpg" />
          <div>
            <p class="fz-ll">授权成功，我们立即为您排查，请放心等待。</p>
            <p class="fz-s coloraaa"><span>有效期至：</span><span>{{ parseTime(formdata.authorizationEndTime) }}</span></p>
          </div>
        </div>
      </div>
      <div v-else>
        <div class="cont mg_10_0">
          <h3 class="border-bottom">尊敬的用户，您好！</h3>
          <p>为确保技术人员能够连接到您的系统，需要确认您当前的登录信息并授权访问。技术人员会在有效期内协助您排查问题。</p>
        </div>
        <div class="cont mg_10_0">
          <el-form ref="send" :model="formdata" label-position="left" label-width="0" >
            <h3 class="border-bottom">确认信息</h3>
            <p>当前账号：</p>
            <p style="margin-bottom: 10px;">{{ userinfo.login_id }}</p>
            <p>授权时长：</p>
            <p style="margin-bottom: 10px;"><span>{{ formdata.authorizationHours }}</span><span>小时</span></p>
            <p>出现问题的页面地址：</p>
            <el-form-item label=" " prop="issueLink">
              <el-input v-model="formdata.issueLink" placeholder="请输入出现问题的页面地址"/>
            </el-form-item>
          </el-form>
          <el-button v-waves :loading="btnLoading" type="primary" @click="handleSure()">确认授权</el-button>
        </div>
      </div>

    </div>
  </div>
</template>
<script>
import waves from '@/directive/waves' // Waves directive
import { mapGetters } from 'vuex'
import Api from '@/api/loginAuthorization'
import { parseTime } from '@/utils/index'
export default {
  name: 'LoginAuthorization',
  components: {
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      type: this.$route.query.type,
      formdata: {
        code: this.$route.params.code
      },
      btnLoading: false
    }
  },
  computed: {
    ...mapGetters(['userinfo'])
  },
  created() {
    this.getList()
  },
  methods: {
    parseTime,
    getList() {
      Api.QueryLoginAuthorizationList({
        AuthorizationCode: this.formdata.code
      }).then(response => {
        if (response.data.res_status_code === '0') {
          const list = response.data.res_content.data_list
          this.$set(this.formdata, 'authorizationHours', list[0].authorizationHours)
          this.$set(this.formdata, 'authorizationEndTime', list[0].authorizationEndTime)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleSure() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          this.btnLoading = true
          Api.ConfirmAuthorization({
            authorizationCode: this.formdata.code,
            issueLink: this.formdata.issueLink
          }).then(response => {
            this.btnLoading = false
            if (response.data.res_status_code === '0') {
              this.$set(this, 'type', 3)
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.authorization-container{
  background-color: #fff;
  width: 850px;
  margin: 0 auto;
}
.img-container{
  background-color: #23a4a1;
  border: 1px solid rgba(121, 121, 121, 1);;
}
.cont{
  padding: 20px;
  border: 1px solid rgba(223, 223, 223, 1);
  border-radius: 3px;
  font-size: 13px;
  p{
    margin: 0;
  }
}
.border-bottom{
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(223, 223, 223, 1);
}
.fff{
  color: #fff;
}
.pl_20{
  padding-left: 20px;
}
</style>

