<!-- 新增/编辑平台信息 -->

<template>
  <div class="container">
    <el-dialog
      :visible.sync="dialogVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="新建红人初选号"
      top="5vh"
      width="30%"
    >
      <el-form
        ref="formdata"
        :model="formdata"
        :rules="formRules"
        label-position="right"
        label-width="130px"
      >
        <el-form-item label="红人平台:" prop="platform_code">
          <el-select
            v-model="formdata.platform_code"
            v-trim
            clearable
            filterable
            placeholder="请选择平台"
            style="width: 100%"
            @change="changePlatform"
          >
            <el-option
              v-for="item in baseInfo.cele_plateform_code"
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
        <el-form-item label="红人平台昵称:" prop="nick_name">
          <el-input
            v-model="formdata.nick_name"
            v-trim
            :disabled="isDisabled"
            placeholder="请输入红人平台昵称"
            clearable
          />
        </el-form-item>
        <el-form-item label="红人平台ID:" prop="platform_id">
          <el-input
            v-model="formdata.platform_id"
            v-trim
            :disabled="isDisabled"
            placeholder="请输入红人平台ID"
            clearable
          />
        </el-form-item>
        <el-form-item label="粉丝数:" prop="fans_num">
          <el-input-number
            v-model="formdata.fans_num"
            v-trim
            :controls="false"
            :disabled="isDisabled && unableCrawlFans"
            type="number"
            placeholder="请输入粉丝数"
            clearable
            class="w100"
          />
        </el-form-item>
        <!-- 是否入驻平台 -->
        <el-form-item
          v-if="
            formdata.platform_code === 'xhs' || formdata.platform_code === 'dy'
          "
          label="是否入驻平台"
          prop="is_stay_platform"
        >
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
          v-if="
            formdata.platform_code === 'xhs' || formdata.platform_code === 'dy'
          "
          :rules="
            formdata.is_stay_platform === 1
              ? formRules.stay_platform_id
              : [{ required: false }]
          "
          label="入驻平台ID"
          prop="stay_platform_id"
        >
          <el-input
            v-model="formdata.stay_platform_id"
            v-trim
            :placeholder="`${
              formdata.platform_code === 'xhs'
                ? '请输入达人蒲公英平台id'
                : '请输入达人星图平台id'
            }`"
            clearable
          />
        </el-form-item>
        <el-form-item label="所属阶段:" prop="belonging_stage">
          <el-select
            v-model="formdata.belonging_stage"
            v-trim
            clearable
            filterable
            placeholder="请选择所属阶段"
            style="width: 100%"
          >
            <el-option
              v-for="item in baseInfo.PickpoolBelongingStage"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="推荐理由:" prop="remark">
          <el-input
            v-model="formdata.remark"
            v-trim
            maxlength="600"
            type="textarea"
            show-word-limit
            rows="3"
            placeholder="请输入推荐理由"
            clearable
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button
          :loading="loading"
          type="primary"
          @click="handleSubmit()"
        >确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { SpiderCelebrityFans } from '@/api/internetCelebrityRoom'
import { GetBaseData } from '@/api/common'
import { RedSave, GetCelebrityPlatform } from '@/api/kolPurchase/RedSelectionPool'
export default {
  name: 'InternetCelebrityPlatformCreate',
  data() {
    const validateLinkUrl = (rule, value, callback) => {
      if (value) {
        // 若无平台则先选择
        if (!this.formdata.platform_code) {
          return this.$message({
            type: 'error',
            message: '请选择平台'
          })
        } else {
          const hasLink = this.platformCodeList.some(item => {
            return item.value === this.formdata.platform_code
          })
          this.hasLink = hasLink
          if (hasLink) {
            const obj = this.platformCodeList.find(
              item =>
                item.value === this.formdata.platform_code &&
                value.includes(item.name)
            )
            if (obj) {
              callback()
              this.getPlatformInfo()
            } else {
              callback(new Error('主页链接有误，请检查后重试'))
            }
          } else {
            this.isDisabled = false
            // new Error("该平台不支持自动获取，请手动输入")
            callback()
          }
        }
      } else {
        callback(new Error('请输入平台链接'))
      }
    }
    return {
      dialogVisible: false,
      baseInfo: {},
      formdata: {
        platform_code: '',
        link_url: '',
        nick_name: '',
        platform_id: null,
        fans_num: undefined,
        remark: '',
        is_stay_platform: '',
        stay_platform_id: '',
        head_img: '',
        source_way: 10,
        belonging_stage: ''
      },
      formRules: {
        platform_code: [
          {
            required: true,
            message: '请选择主平台',
            trigger: 'change'
          }
        ],
        link_url: [
          {
            required: true,
            message: '请输入主页链接',
            trigger: ['blur', 'change']
          },
          {
            validator: validateLinkUrl,
            trigger: 'blur'
          }
        ],
        nick_name: [
          {
            required: true,
            message: '请输入平台昵称',
            trigger: ['blur', 'change']
          }
        ],
        platform_id: [
          {
            required: true,
            message: '请输入平台ID',
            trigger: ['blur', 'change']
          }
        ],
        fans_num: [{
          required: true,
          message: '请输入粉丝数',
          trigger: ['blur', 'change']
        }],
        is_stay_platform: [{
          required: true,
          message: '请选择是否入驻平台',
          trigger: ['blur', 'change']
        }],
        stay_platform_id: [{
          required: true,
          message: '请输入入驻平台ID',
          trigger: ['blur', 'change']
        }],
        belonging_stage: [{
          required: true,
          message: '请选择所属阶段',
          trigger: ['blur', 'change']
        }]
      },
      platformCodeList: [
        {
          name: 'kuaishou.com',
          label: '快手',
          value: 'ks'
        },
        {
          name: 'weibo.com',
          label: '微博',
          value: 'wb'
        },
        {
          name: 'douyin.com',
          label: '抖音',
          value: 'dy'
        },
        {
          name: 'xiaohongshu.com',
          label: '小红书',
          value: 'xhs'
        },
        {
          name: 'bilibili.com',
          label: 'b站',
          value: 'bz'
        }
      ],
      isDisabled: true,
      unableCrawlFans: true,
      loading: false,
      hasLink: true
    }
  },
  computed: {
    // 是否微信
    isWx() {
      return this.formdata.platform_code === 'wx'
    }
  },
  mounted() {
    this.getInfo()
  },
  methods: {
    // 获取基础数据
    getInfo() {
      GetBaseData({
        codetypes: 'common_bool,cele_plateform_code,PickpoolBelongingStage'
      }).then((response) => {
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
      const { platform_code, link_url, is_stay_platform } = this.formdata
      const isXhsPlatform = platform_code === 'xhs'
      const hasLinkUrl = !!link_url
      const isSettledIn = is_stay_platform === 1
      if (isXhsPlatform && hasLinkUrl && isSettledIn) {
        this.formdata.stay_platform_id = this.extractUserId(link_url)
      } else {
        this.formdata.stay_platform_id = ''
      }
    },

    // 提取用户 ID
    extractUserId(url) {
      // 正则表达式匹配用户 ID：直接匹配路径最后的 UUID 或查询参数中的 ID
      const regex = /(?:profile\/)([\w]+)(?:\?|$)/
      const matches = url.match(regex)
      return matches ? matches[1] : null
    },

    // 打开弹窗
    async handleOpen() {
      this.dialogVisible = true
      this.alreadyExist = false
      this.isDisabled = true
      this.unableCrawlFans = true
      await this.$nextTick()
      this.$refs['formdata'].resetFields()
    },

    // 变更平台
    async changePlatform() {
      // 平台为微信，不显示主页链接，可直接输入
      if (this.formdata.platform_code === 'wx') {
        this.isDisabled = false
      } else {
        this.isDisabled = true
        this.unableCrawlFans = true
      }
      this.$set(this.formdata, 'link_url', '')
      this.$set(this.formdata, 'is_stay_platform', '')
      this.$set(this.formdata, 'nick_name', '')
      this.$set(this.formdata, 'fans_num', undefined)
      this.$set(this.formdata, 'platform_id', '')
      this.analysisHandle()
      await this.$nextTick()
      this.$refs['formdata'].clearValidate()
    },

    // 校验链接
    async getPlatformInfo() {
      if (this.formdata.link_url && this.formdata.platform_code !== 'xhs') {
        try {
          const response = await SpiderCelebrityFans({
            link_url: this.formdata.link_url,
            platform_type: this.formdata.platform_code
          })

          const { res_status_code, res_message, res_content } = response.data
          const { nick_name, id, fans, img, url } = res_content && res_content.data || {}

          if (+res_status_code === 0) {
            this.updateFormData({ nick_name, id, fans, img, url })
            this.otherHandle(id)
            this.isDisabled = true
            if (!id || !nick_name || !fans) { this.isDisabled = false }
          } else if (+res_status_code === 50050) {
            this.handleError(res_message, true)
          } else {
            this.handleError(res_message, false)
          }
        } catch (error) {
          this.$message({
            type: 'error',
            message: '请求失败，请稍后重试'
          })
        }
      }
      // 小红书平台，粉丝数可编辑
      if (this.formdata.platform_code === 'xhs') {
        this.isDisabled = false
        this.unableCrawlFans = false
      }
    },

    // 提取其他红人信息
    otherHandle(id) {
      if (!id) return
      const params = {
        platformCode: this.formdata.platform_code,
        platformId: id
      }
      GetCelebrityPlatform(params).then((response) => {
        if (+response.data.res_status_code === 0) {
          const { nick, platform_id, fans_num, is_stay_platform, stay_platform_id } = response.data.res_content
          this.$set(this.formdata, 'nick_name', nick)
          this.$set(this.formdata, 'platform_id', platform_id)
          this.$set(this.formdata, 'fans_num', fans_num)
          this.$set(this.formdata, 'is_stay_platform', is_stay_platform)
          this.$set(this.formdata, 'stay_platform_id', stay_platform_id)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 更新表单数据
    updateFormData({ nick_name, id, fans, img, url }) {
      this.$set(this.formdata, 'nick_name', nick_name)
      this.$set(this.formdata, 'platform_id', id)
      this.$set(this.formdata, 'head_img', img)
      this.$set(this.formdata, 'link_url', url)

      // 如果没爬到粉丝数，手动填写
      this.unableCrawlFans = fans !== '0'
      if (fans !== '0') {
        this.$set(this.formdata, 'fans_num', fans) // 粉丝数
      }
    },

    // 处理错误
    handleError(message, unableCrawlFans) {
      this.isDisabled = unableCrawlFans
      this.unableCrawlFans = unableCrawlFans
      this.$refs['formdata'] && this.$refs['formdata'].validateField(['nick_name', 'platform_id', 'fans_num'])
      this.$message({
        type: 'error',
        message
      })
    },

    // 保存
    handleSubmit() {
      this.$refs['formdata'].validate(valid => {
        if (valid) {
          this.loading = true
          RedSave(this.formdata).then(response => {
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })

              this.$emit('getList')
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          }).finally(() => {
            this.loading = false
            this.dialogVisible = false
          })
        } else {
          return false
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
