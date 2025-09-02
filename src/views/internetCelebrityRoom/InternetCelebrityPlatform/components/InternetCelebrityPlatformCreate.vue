<!-- 新增/编辑平台信息 -->

<template>
  <div class="container">
    <el-dialog
      :title="actionType=='create'?'新增平台信息':'编辑平台信息'"
      :visible.sync="dialogVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      top="2vh"
      width="600px"
    >
      <el-form
        ref="formSend"
        :model="formdata"
        :rules="formRules"
        label-position="right"
        label-width="130px"
      >
        <el-form-item label="对应红人:" prop="celebrity_id">
          <el-select
            v-model="formdata.celebrity_id"
            v-trim
            :remote-method="remoteMethod"
            :disabled="celebritySelectDisabled"
            clearable
            filterable
            remote
            reserve-keyword
            placeholder="输入搜索"
            style="width: 100%;"
          >
            <el-option
              v-for="item in internetCelebrityList"
              :key="item.id"
              :label="item.nick_name"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="选择平台:" prop="platform_type">
          <el-select
            v-model="formdata.platform_type"
            v-trim
            clearable
            filterable
            placeholder="请选择平台"
            style="width: 100%;"
            @change="changePlatform"
          >
            <el-option
              v-for="item in platformList"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item v-if="!isWx" label="主页链接:" prop="link_url">
          <el-input
            v-model="formdata.link_url"
            v-trim
            placeholder="主页链接"
            clearable
            @change="analysisHandle"
          />
        </el-form-item>
        <el-form-item label="平台昵称:" prop="nick_name">
          <el-input
            v-model="formdata.nick_name"
            v-trim
            :disabled="isDisabled && !isWx"
            placeholder="平台昵称"
            clearable
          />
        </el-form-item>
        <el-form-item label="红人平台ID:" prop="code">
          <el-input
            v-model="formdata.code"
            v-trim
            :disabled="isDisabled && !isWx"
            placeholder="红人平台ID"
            clearable
          />
          <div v-if="alreadyExist" class="el-form-item__error">
            已存在相同红人平台ID的红人<a style="color:#02A7F0;" @click="handleView">{{ alreadyExistData.nick }}</a>，请确认信息正确后再录入。
          </div>
        </el-form-item>
        <el-form-item label="粉丝数:" prop="fans_num">
          <el-input-number
            v-model="formdata.fans_num"
            v-trim
            :controls="false"
            :disabled="(unableCrawlFans && isDisabled && !isWx)"
            placeholder="粉丝数"
            clearable
            style="width:100%;"
          />
        </el-form-item>
        <el-form-item label="主播UID:" prop="streamer_uid">
          <el-input
            v-model="formdata.streamer_uid"
            v-trim
            placeholder="主播UID"
            clearable
          />
        </el-form-item>
        <!-- 是否入驻平台 -->
        <el-form-item v-if="formdata.platform_type === 'xhs' || formdata.platform_type === 'dy'" label="是否入驻平台" prop="is_stay_platform">
          <el-select
            v-model="formdata.is_stay_platform"
            v-trim
            class="w100"
            clearable
            filterable
            placeholder="请选择"
            @change="analysisHandle"
          >
            <el-option
              v-for="item in baseInfo.common_bool"
              :key="item.value"
              :label="item.name"
              :value="+item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          v-if="formdata.platform_type === 'xhs'"
          :rules="formdata.is_stay_platform === 1 ? formRules.stay_platform_id : [{required:false}]"
          label="入驻平台ID"
          prop="stay_platform_id"
        >
          <el-input
            v-model="formdata.stay_platform_id"
            v-trim
            placeholder="请输入达人蒲公英平台id"
            clearable
          />
        </el-form-item>
        <el-form-item
          v-if="formdata.platform_type === 'dy'"
          :rules="formdata.is_stay_platform === 1 ? formRules.stay_platform_id : [{required:false}]"
          label="入驻平台ID"
          prop="stay_platform_id"
        >
          <el-input
            v-model="formdata.stay_platform_id"
            v-trim
            oninput="value=value.replace(/^0|[^0-9]/g,'')"
            :maxlength="19"
            placeholder="请输入达人星图平台id"
            clearable
          />
        </el-form-item>
        <el-form-item label="每周发布频率:" prop="weekly_frequency">
          <el-input-number
            v-model="formdata.weekly_frequency"
            v-trim
            :controls="false"
            placeholder="每周发布频率"
            clearable
            style="width:100%;"
          />
        </el-form-item>
        <!-- 编辑时才显示 -->
        <el-form-item v-if="actionType === 'edit'" label="是否自动获取:" prop="status">
          <el-select
            v-model="formdata.status"
            v-trim
            clearable
            filterable
            placeholder="是否自动获取"
            style="width: 100%;"
          >
            <el-option
              v-for="item in statusList"
              :key="item.value_int"
              :label="item.name"
              :value="item.value_int"
            />
          </el-select>
        </el-form-item>
        <el-form-item v-if="formdata.status==5" label="停止获取原因:" prop="stop_reason">
          <el-select
            v-model="formdata.stop_reason"
            v-trim
            clearable
            filterable
            placeholder="停止获取原因"
            style="width: 100%;"
          >
            <el-option
              v-for="item in reasonList"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="备注:" prop="remark">
          <el-input
            v-model="formdata.remark"
            v-trim
            type="textarea"
            rows="3"
            placeholder="备注"
            clearable
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button v-if="actionType!='create'" @click="handleFetch()">更新</el-button>
        <el-button :loading="btnLoading" type="primary" @click="handleSubmit()">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
/* eslint-disable*/
import { SaveCelebrityPlatformInfo, GetCelebrityPlatformInfo, CheckCelebrityPlatformExist } from '@/api/internetCelebrityRoom/internetCelebrityPlatform'
import { SpiderCelebrityFans } from '@/api/internetCelebrityRoom'
import { GetBaseDataByCodetype, GetCelebrityByCondition, GetBaseData } from '@/api/common'
import { debounce } from 'lodash'
export default {
  name: 'InternetCelebrityPlatformCreate',
  props: {
    actionType: {
      type: [String],
      default: 'create'
    },
    // eslint-disable-next-line vue/prop-name-casing
    celebrity_id: {
      type: [String, Number],
      default: ''
    },
    // eslint-disable-next-line vue/prop-name-casing
    platform_id: {
      type: [String, Number],
      default: ''
    },
    // eslint-disable-next-line vue/prop-name-casing
    celebrity_name: {
      type: String,
      default: ''
    }
  },
  data() {
    // 校验主页链接
    var validateLinkUrl = (rule, value, callback) => {
      if (value) {
        if (!this.formdata.platform_type) {
          return this.$message({
            type: 'error',
            message: '请先选择平台',
            duration: 4000
          })
        }
        // eslint-disable-next-line no-prototype-builtins
        if (this.checkLinkUrlMap.hasOwnProperty(this.formdata.platform_type)) {
          if (!value.includes(this.checkLinkUrlMap[this.formdata.platform_type])) {
            return callback(new Error('主页链接有误，请检查后重试'))
          } else if (!this.isSubmit) {
            this.handleFetch()
          }
          callback()
        } else {
          this.isDisabled = false
          callback()
        }
      }
    }
    // 校验平台id
    var validateCode = (rule, value, callback) => {
      if (!this.formdata.platform_type) {
        return this.$message({
          type: 'error',
          message: '请选择平台'
        })
      }
      if (value) {
        let id = null
        if (this.actionType === 'edit') {
          id = this.formdata.id
        } else {
          id = null
        }
        CheckCelebrityPlatformExist({ celebrity_id: this.formdata.celebrity_id, platform_type: this.formdata.platform_type, platform_code: value, id }).then(res => {
          if (+res.data.res_status_code === 0) {
            this.alreadyExistData = res.data.res_content
            if (this.alreadyExistData) {
              this.alreadyExist = true
              callback(new Error(' '))
            } else {
              this.alreadyExist = false
              callback()
            }
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    }
    return {
      dialogVisible: false,
      btnLoading: false,
      formdata: {
        celebrity_id: '',
        platform_type: '',
        link_url: '',
        nick_name: '',
        code: '',
        fans_num: undefined,
        level: '',
        remark: '',
        weekly_frequency: '',
        is_stay_platform: '',
        stay_platform_id: '',
        streamer_uid: '' },
      formRules: {
        celebrity_id: [{ type: 'number', required: true, message: '请输入对应红人', trrigger: 'blur' }],
        platform_type: [{ required: true, message: '请选择平台', trrigger: 'change' }],
        link_url: [{ required: true, message: '请输入主页链接', trrigger: 'blur' }, { validator: validateLinkUrl, trigger: 'blur' }],
        nick_name: [{ required: true, message: '请输入平台昵称', trrigger: 'blur' }],
        code: [{ required: true, message: '请输入红人平台ID', trrigger: 'blur' }, { validator: validateCode, trigger: 'blur' }],
        fans_num: [{ required: true, message: '请输入粉丝数', trrigger: 'blur', type: 'number' }],
        status: [{ required: true, message: '请输入平台账号状态', trrigger: 'blur', type: 'number' }],
        stop_reason: [{ required: true, message: '请输入停止获取原因', trrigger: 'change' }],
        is_stay_platform: [{
          required: true,
          message: '请选择是否入驻平台',
          trigger: ['blur', 'change']
        }],
        stay_platform_id: [{
          required: true,
          message: '请输入入驻平台ID',
          trigger: ['blur', 'change']
        }]
      },
      platformList: [],
      isDisabled: true,
      unableCrawlFans: true,
      alreadyExist: false,
      alreadyExistData: {
        name: '',
        id: ''
      },
      internetCelebrityList: [],
      celebritySelectDisabled: false,
      checkLinkUrlMap: {
        'ks': 'kuaishou.com',
        'wb': 'weibo.com',
        'dy': 'douyin.com',
        'xhs': 'xiaohongshu.com',
        'bz': 'bilibili.com'
      },
      isSubmit: false,
      plateformStatus: [],
      statusList: [],
      reasonList: [],
      baseInfo: {}
    }
  },
  computed: {
    isWx() {
      return this.formdata.platform_type === 'wx'
    }
  },
  mounted() {
    this.getInfo()
    if (this.celebrity_id && this.celebrity_name) {
      this.internetCelebrityList.push({ id: this.celebrity_id, nick_name: this.celebrity_name })
      this.$set(this.formdata, 'celebrity_id', this.celebrity_id)
      this.celebritySelectDisabled = true
    }
  },
  methods: {
    getInfo() {
      GetBaseDataByCodetype({ codetype: 'cele_plateform_code' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.platformList = Object.freeze(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'cele_plateform_status' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.statusList = Object.freeze(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'cele_plateform_stop_reason' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.reasonList = Object.freeze(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseData({
        codetypes: 'common_bool'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 蒲公英平台入驻id自动解析生成
    analysisHandle() {
      const { platform_type, link_url, is_stay_platform } = this.formdata
      const isXhsPlatform = platform_type === 'xhs'
      const hasLinkUrl = !!link_url
      const isSettledIn = is_stay_platform === 1
      if (isXhsPlatform && hasLinkUrl && isSettledIn) {
        this.formdata.stay_platform_id = this.extractUserId(link_url)
      } else {
        this.formdata.stay_platform_id = ''
      }
    },

    extractUserId(url) {
      // 正则表达式匹配用户 ID：直接匹配路径最后的 UUID 或查询参数中的 ID
      const regex = /(?:profile\/)([\w]+)(?:\?|$)/
      const matches = url.match(regex)
      return matches ? matches[1] : null
    },

    getDetail(id) {
      GetCelebrityPlatformInfo({ id }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.formdata = res.data.res_content
          this.$set(this.formdata, 'fans_num', this.formdata.fans_num.toString())
          this.internetCelebrityList.push({ id: this.formdata.celebrity_id, nick_name: this.formdata.celebrity_name })
          // 如果是小红书平台，isDisabled和unableCrawlFans都为false
          if ( ['xhs','amazon','reddit'].includes(this.formdata.platform_type)) {
            this.isDisabled = false
            this.unableCrawlFans = false
          }

        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    async handleOpen() {
      this.dialogVisible = true
      this.alreadyExist = false
      this.isDisabled = true
      this.unableCrawlFans = true
      await this.$nextTick()
      this.$refs['formSend'].resetFields()
      if (this.actionType === 'edit') {
        this.getDetail(this.platform_id)
      }
    },
    getInternetCelebrityList: debounce(function(nick_name) {
      GetCelebrityByCondition({
        nick_name
      }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.internetCelebrityList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }, 600),
    remoteMethod(query) {
      if (query !== '') {
        this.getInternetCelebrityList(query)
      } else {
        this.internetCelebrityList = []
      }
    },
    async changePlatform() {
      this.$set(this.formdata, 'link_url', '')
      this.$set(this.formdata, 'is_stay_platform', '')
      this.$set(this.formdata, 'stay_platform_id', '')
      this.$set(this.formdata, 'fans_num', undefined)
      this.$set(this.formdata, 'code', '')
      this.$set(this.formdata, 'nick_name', '')
      this.isDisabled = true
      this.unableCrawlFans = true
      this.analysisHandle()
      await this.$nextTick()
      this.$refs['formSend'].clearValidate()
    },
    handleFetch() {
      if (this.formdata.link_url && this.formdata.platform_type !== 'xhs') {
        SpiderCelebrityFans({ platform_type: this.formdata.platform_type, link_url: this.formdata.link_url }).then(res => {
          if (+res.data.res_status_code === 0) {
            this.isDisabled = true
            const data = res.data.res_content.data
            this.$set(this.formdata, 'nick_name', data.nick_name) // 平台昵称
            this.$set(this.formdata, 'code', data.id) // 平台ID
            // 如果没爬到粉丝数，手动填写
            if (data.fans === '0') {
              this.unableCrawlFans = false
            } else {
              this.unableCrawlFans = true
              this.$set(this.formdata, 'fans_num', data.fans) // 粉丝数
            }
            this.$set(this.formdata, 'level', data.level) // 对应阶级
          } else if (+res.data.res_status_code === 50050) {
            this.isDisabled = true
            this.unableCrawlFans = true
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          } else {
            this.$refs['formSend'] && this.$refs['formSend'].validateField(['nick_name', 'code', 'fans_num'])
            this.isDisabled = false
            this.unableCrawlFans = false
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
      // 小红书平台，粉丝数不可编辑
      if (this.formdata.platform_type === 'xhs') {
        this.isDisabled = false
        this.unableCrawlFans = false
      }
    },
    handleSubmit() {
      this.isSubmit = true
      this.$refs['formSend'].validate(valid => {
        if (valid) {
          this.btnLoading = true
          SaveCelebrityPlatformInfo(this.formdata).then(res => {
            if (+res.data.res_status_code === 0) {
              this.$emit('getList')
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          }).finally(() => {
            this.btnLoading = false
            this.isSubmit = false
            this.dialogVisible = false
          })
        } else {
          return false
        }
      })
    },
    // 跳转到红人详情
    handleView() {
      this.dialogVisible = false
      this.$router.push({
        path: 'internetCelebrityDetail',
        query: {
          id: this.alreadyExistData.celebrity_id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: 'internetCelebrityBlackList'
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
/deep/.el-input__inner {
  text-align: left;
}
</style>
