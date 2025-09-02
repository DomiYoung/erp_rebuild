<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-10-12 14:15:07
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-08-21 14:49:15
-->

<template>
  <el-dialog v-if="dialogVisible" :visible.sync="dialogVisible" :close-on-click-modal="false" :fullscreen="fullscreen" :append-to-body="true" :show-close="false" custom-class="iframeDialog" width="90%" top="2vh">
    <div class="flex_between_center fz-ll">
      <div>
        <span>{{ title }}</span>
      </div>
      <div>
        <el-link :underline="false" @click="handleFullScreen">
          <el-tooltip class="item" effect="dark" content="全屏" placement="top-start">
            <i class="el-icon-full-screen iframe_icon"></i>
          </el-tooltip>
        </el-link>
        <el-link :underline="false" @click="handleClose">
          <el-tooltip class="item" effect="dark" content="关闭" placement="top-start">
            <i class="el-icon-close iframe_icon"></i>
          </el-tooltip>
        </el-link>
      </div>
    </div>
    <div class="flex_start_center mg_10_0">
      <span class="spanbg text_ellipsis" style="width:80%">{{ routePath }}</span>
      <span class="ml_05">
        <span>调试截止时间：</span>
        <span>{{ parseTime(iframeInfo.authorizationEndTime) }}</span>
      </span>
    </div>
    <div v-if="flag==='past'" class="mg_20_0 fz-l height_700">
      授权已过期，请重新发起授权！
    </div>
    <div v-loading="iframeLoading" v-else element-loading-text="正在加载中，请稍后..." element-loading-spinner="el-icon-loading">
      <iframe
        id="shJinjiaIframe"
        ref="newScreen"
        :src="debugUrl"
        frameborder="0"
        class="iframe-container height_700"
        allowfullscreen
        sandbox="allow-same-origin allow-forms allow-scripts"
      >
        <p>你的浏览器不支持 iframe。</p>
      </iframe>
    </div>

  </el-dialog>
</template>

<script>
import Recombination from '@/components/Recombination'
import Api from '@/api/loginAuthorization'
import { parseTime } from '@/utils/index'
export default {
  components: {
    Recombination
  },
  props: {

  },
  data() {
    return {
      title: '调试',
      debugUrl: '',
      dialogVisible: false,
      fullscreen: false,
      iframeLoading: false,
      iframeInfo: {},
      flag: 'onGoing',
      routePath: ''
    }
  },
  mounted() {
    window.addEventListener('message', this.getIframeMsg)
  },
  beforeDestroy() {
    window.removeEventListener('message', this.getIframeMsg)
  },
  methods: {
    parseTime,
    getIframeMsg(evt) {
      const res = evt.data
      if (res.cmd === 'jinjiaIframe') {
        this.$set(this, 'routePath', res.params.path)
      }
    },
    openDialog(data) {
      this.getAuthorizationPast(data)
      const iframeInfo = Object.assign({}, data)
      this.dialogVisible = true
      this.iframeLoading = true
      if (data.issueLink && (data.issueLink.includes('https://oak.shjinjia.com.cn/') || data.issueLink.includes('http://oak.shjinjia.com.cn/'))) {
        var regExp = new RegExp(/^http(s)?:\/\/(.*?)\//)
        data.issueLink = location.origin + data.issueLink.replace(regExp, '')
      }
      const url = data.issueLink || location.origin
      const msgData = {}
      this.$set(this, 'debugUrl', url)
      Api.StartDebug({
        authorizationCode: data.authorizationCode
      }).then(response => {
        if (response.data.res_status_code === '0') {
          msgData.token = response.data.res_content // 授权人token
          msgData.authorizationCode = this.iframeInfo.authorizationCode
          this.sendMessage(msgData)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      this.$set(this, 'iframeInfo', iframeInfo)
    },
    // 更新授权有效期
    getAuthorizationPast(data) {
      this.clock = setInterval(() => {
        if (new Date().getTime() > new Date(data.authorizationEndTime).getTime()) {
          clearInterval(this.clock)
          this.$set(this, 'flag', 'past')
        } else {
          this.$set(this, 'flag', 'onGoing')
        }
      }, 1000)
    },
    // 获取授权人token
    sendMessage(msgData) {
      const mapFrame = this.$refs.newScreen
      const iframeWin = mapFrame && mapFrame.contentWindow
      if (mapFrame.attachEvent) { // 兼容浏览器判断
        mapFrame.attachEvent('onload', () => {
          this.iframeLoading = false
          iframeWin.postMessage({
            cmd: 'myIframe',
            params: msgData
          }, '*')
        })
      } else {
        mapFrame.onload = () => {
          this.iframeLoading = false
          iframeWin.postMessage({
            cmd: 'myIframe',
            params: msgData
          }, '*')
        }
      }
    },
    // 全屏
    handleFullScreen() {
      this.fullscreen = !this.fullscreen
    },
    // 关闭弹框
    handleClose() {
      this.dialogVisible = false
      clearInterval(this.clock)
    }
  }

}
</script>
<style lang="scss" scoped>
 /deep/ .iframeDialog{
    .el-dialog__header,
    .el-dialog__footer {
      padding: 0;
    }
    .el-dialog__body{
      padding: 20px 10px;
    }
    .iframe_icon{
      font-size: 20px;
      margin: 0 5px;
    }
    .iframe-container{
      width: 100%;
      margin: 5px auto;

    }
    .height_700{
      height: 700px;
    }
  }

</style>
