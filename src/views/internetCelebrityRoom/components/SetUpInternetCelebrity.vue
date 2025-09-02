<template>
  <div>
    <el-dialog
      :class="showMore ? 'h60' : 'h50'"
      :title="titleName"
      :visible.sync="dialogFormVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      class="redMan-container"
      top="10vh"
      width="30%"
    >
      <el-form
        ref="formPaper"
        :model="formPaper"
        :rules="rulesPaper"
        class="ruleFormPaper"
        label-width="120px"
        label-position="right"
      >
        <el-form-item label="红人昵称" prop="nick_name">
          <el-input
            v-model="formPaper.nick_name"
            v-trim
            placeholder="请输入红人昵称"
            clearable
          />
        </el-form-item>
        <el-form-item v-if="title == 0" label="主平台" prop="platform_code">
          <el-select
            v-model="formPaper.platform_code"
            v-trim
            class="w100"
            clearable
            filterable
            placeholder="请选择主平台"
            @change="handleChangePlatform"
          >
            <el-option
              v-for="item in baseInfo['cele_plateform_code']"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          v-if="title == 0 && formPaper.platform_code != 'wx'"
          label="主页链接"
          prop="link_url"
        >
          <el-input
            v-model="formPaper.link_url"
            v-trim
            placeholder="请输入主页链接"
            clearable
            @change="analysisHandle"
          />
          <div
            v-if="formPaper.link_url && !hasLink"
            class="el-form-item__error"
          >
            <div class="error">
              该平台不支持自动获取，请手动输入
            </div>
          </div>
        </el-form-item>
        <el-form-item v-if="title == 0" label="平台昵称" prop="platform_nick">
          <el-input
            v-model="formPaper.platform_nick"
            v-trim
            :disabled="isDisabled"
            placeholder="请输入平台昵称"
            clearable
          />
        </el-form-item>
        <el-form-item v-if="title == 0" label="平台ID" prop="platform_id">
          <el-input
            v-model="formPaper.platform_id"
            v-trim
            :disabled="isDisabled"
            placeholder="请输入平台ID"
            clearable
          />
          <!-- eslint-disable-next-line -->
          <template v-if="formPaper.platform_id" slot="error" slot-scope="slot">
            <div class="el-form-item__error">
              <div class="error">
                已存在相同平台ID的红人
                <a
                  style="color:#02a7f0"
                  class="pointer"
                  @click="ToRedManDetail(alreadyExistData)"
                >{{ alreadyExistData && alreadyExistData.nick }}</a>
                ,请确认信息正确后再录入
              </div>
            </div>
          </template>
        </el-form-item>
        <el-form-item v-if="title == 0" label="粉丝数" prop="fans_num">
          <el-input-number
            v-model="formPaper.fans_num"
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
        <el-form-item v-if="title == 0 && (formPaper.platform_code === 'xhs' || formPaper.platform_code === 'dy')" label="是否入驻平台" prop="is_stay_platform">
          <el-select
            v-model="formPaper.is_stay_platform"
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
        <el-form-item v-if="title == 0 && (formPaper.platform_code === 'xhs' || formPaper.platform_code === 'dy')" label="入驻平台ID" prop="stay_platform_id" :rules="formPaper.is_stay_platform === 1 ? rulesPaper.stay_platform_id : [{required:false}]">
          <el-input
            v-model="formPaper.stay_platform_id"
            v-trim
            :placeholder="`${formPaper.platform_code === 'xhs' ? '请输入达人蒲公英平台id' : '请输入达人星图平台id'}`"
            clearable
          />
        </el-form-item>
        <el-form-item label="性别" prop="sex">
          <el-select
            v-model="formPaper.sex"
            v-trim
            class="w100"
            clearable
            filterable
            placeholder="请选择性别"
          >
            <el-option
              v-for="item in baseInfo['sex']"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="红人标签" prop="label_list">
          <el-button
            v-if="!formPaper.label_list || formPaper.label_list.length == 0"
            v-model="formPaper.label_list"
            v-trim
            @click="handleSetLabel"
          >设置标签</el-button>
          <tag
            v-for="v in formPaper['label_list']"
            v-else
            :key="v.label_id"
            v-model="formPaper.label_list"
            v-trim
            :style-options="{
              'border-color': v.label_colour,
              color: v.label_colour,
              'background-color': '#fff'
            }"
            class="cp"
            @click="handleSetLabel"
          >{{ v.label_name }}</tag>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input
            v-model="formPaper.remark"
            v-trim
            :rows="4"
            type="textarea"
            placeholder="请输入备注"
            clearable
          />
        </el-form-item>
        <el-form-item v-if="title == 0" label-width="0px" class="more">
          <el-button
            type="text"
            @click="showMore = !showMore"
          >更多信息<i
            :class="showMore ? 'el-icon-arrow-down' : 'el-icon-arrow-right'"
            class="el-icon--right"
          ></i></el-button>
        </el-form-item>
        <transition name="el-zoom-in-top">
          <div v-show="showMore || title == 1" style="margin-top:30px">
            <el-form-item label="红人头像" prop="head_img">
              <el-row>
                <el-col :span="4">
                  <el-avatar v-model="formPaper.head_img" v-trim>
                    <img v-if="formPaper.head_img" :src="formPaper.head_img" />
                    <span v-else>{{ avatarText }}</span>
                  </el-avatar>
                </el-col>
                <el-col :span="20">
                  <el-upload
                    :show-file-list="false"
                    :on-success="handleAvatarSuccess"
                    :before-upload="beforeAvatarUpload"
                    action="https://api.shjinjia.com.cn/api/Upload/UploadFiles"
                  >
                    <el-button size="small" type="text">{{
                      title == 0 ? "上传头像" : "更换头像"
                    }}</el-button>
                  </el-upload>
                </el-col>
              </el-row>
            </el-form-item>
            <el-form-item label="年龄" prop="age">
              <el-input
                v-model="formPaper.age"
                v-trim
                type="number"
                placeholder="请输入年龄"
                clearable
              />
            </el-form-item>
            <el-form-item label="签约公司" prop="company_id">
              <el-select
                v-model="formPaper.company_id"
                v-trim
                clearable
                filterable
                placeholder="请选择签约公司"
                class="w100"
              >
                <el-option
                  v-for="item in companyList"
                  :key="item.id"
                  :label="item.company_name"
                  :value="item.id"
                />
              </el-select>
            </el-form-item>
            <!-- <el-form-item label="合同号" prop="contract_no">
              <el-input
                v-trim v-model="formPaper.contract_no"
                placeholder="请输入合同号"
                clearable
              />
            </el-form-item> -->
            <el-form-item label="微信号" prop="wx">
              <el-input
                v-model="formPaper.wx"
                v-trim
                placeholder="请输入微信号"
                clearable
              />
            </el-form-item>
            <el-form-item label="电子邮箱" prop="email">
              <el-input
                v-model="formPaper.email"
                v-trim
                placeholder="请输入电子邮箱"
                clearable
              />
            </el-form-item>
            <el-form-item label="财务邮箱" prop="financial_email">
              <el-input
                v-model="formPaper.financial_email"
                v-trim
                :disabled="checkPermissionByMeta('financial_email',$route.meta.page_functions)!=='9'"
                placeholder="请输入财务邮箱"
                clearable
              />
            </el-form-item>
            <el-form-item label="联系电话" prop="phone">
              <el-input
                v-model="formPaper.phone"
                v-trim
                placeholder="请输入联系电话"
                clearable
              />
            </el-form-item>
            <el-form-item label="联系地址" prop="address">
              <el-input
                v-model="formPaper.address"
                v-trim
                placeholder="请输入联系地址"
                clearable
              />
            </el-form-item>
            <el-form-item label="所在地区">
              <el-row class="dfx">
                <el-select
                  v-model="formPaper.province"
                  v-trim
                  clearable
                  filterable
                  placeholder="请选择省"
                  @change="changeProvince()"
                >
                  <el-option
                    v-for="item in provinceList"
                    :key="item.region_id"
                    :label="item.region_name"
                    :value="item.region_id"
                  />
                </el-select>
                <el-select
                  v-model="formPaper.city"
                  v-trim
                  style="margin:0 5px"
                  clearable
                  filterable
                  placeholder="请选择市"
                  @change="changeCity()"
                >
                  <el-option
                    v-for="item in cityList"
                    :key="item.region_id"
                    :label="item.region_name"
                    :value="item.region_id"
                  />
                </el-select>
                <el-select
                  v-model="formPaper.district"
                  v-trim
                  clearable
                  filterable
                  placeholder="请选择区"
                >
                  <el-option
                    v-for="item in countyList"
                    :key="item.region_id"
                    :label="item.region_name"
                    :value="item.region_id"
                  />
                </el-select>
              </el-row>
            </el-form-item>
            <el-form-item label="学历" prop="education">
              <el-input
                v-model="formPaper.education"
                v-trim
                placeholder="请输入学历"
                clearable
              />
            </el-form-item>
            <el-form-item label="专业" prop="major">
              <el-input
                v-model="formPaper.major"
                v-trim
                placeholder="请输入专业"
                clearable
              />
            </el-form-item>
            <el-form-item label="毕业院校" prop="college">
              <el-input
                v-model="formPaper.college"
                v-trim
                placeholder="请输入毕业院校"
                clearable
              />
            </el-form-item>
            <el-form-item label="职业" prop="job">
              <el-input
                v-model="formPaper.job"
                v-trim
                placeholder="请输入职业"
                clearable
              />
            </el-form-item>
          </div>
        </transition>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button
          :loading="loading"
          type="primary"
          @click="submitSave()"
        >保存</el-button>
      </div>
    </el-dialog>
    <SetLabel
      ref="SetLabel"
      :type="0"
      :obj-data="formPaper"
      @setTag="setTag"
    />
  </div>
</template>

<script>
/* eslint-disable*/
import SetLabel from './SetLabel'
import {
  SaveCelebrityLibraryInfo,
  SpiderCelebrityFans
} from '@/api/internetCelebrityRoom/internetCelebrityLibrary'
import {
  GetRegionList,
  GetBaseData,
  GetCelebrityCompanyList
} from '@/api/common'
import { CheckCelebrityPlatformExist } from '@/api/internetCelebrityRoom/internetCelebrityPlatform'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数

export default {
  name: 'SetUpInternetCelebrity',
  components: { SetLabel },
  props: {
    titleName: {
      type: String,
      default: '新增红人'
    },
    title: {
      type: Number,
      default: 0 // 0代表新增,1代表编辑
    },
    rowData: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    const validatePlatformId = (rule, value, callback) => {
      if (value) {
        let id = null
        if (this.actionType === 'edit') {
          id = this.formdata.id
        } else {
          id = null
        }
        CheckCelebrityPlatformExist({
          celebrity_id: this.formPaper.celebrity_id,
          platform_type: this.formPaper.platform_code,
          platform_code: value,
          id
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.alreadyExistData = res.data.res_content
            if (this.alreadyExistData) {
              callback(new Error())
            } else {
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
    const validateLinkUrl = (rule, value, callback) => {
      if (value) {
        // 若无平台则先选择
        if (!this.formPaper.platform_code) {
          return this.$message({
            type: 'error',
            message: '请选择平台'
          })
        } else {
          const hasLink = this.platformCodeList.some(item => {
            if (item.value == this.formPaper.platform_code) {
              return true
            } else {
              return false
            }
          })
          this.hasLink = hasLink
          if (hasLink) {
            const obj = this.platformCodeList.find(
              item =>
                item.value == this.formPaper.platform_code &&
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
      BASE_CDN_API: process.env.BASE_CDN_API,
      dialogFormVisible: false,
      baseInfo: {},
      shopList: [],
      formPaper: {
        nick_name: '',
        platform_code: '',
        link_url: '',
        platform_nick: '',
        platform_id: null,
        fans_num: undefined,
        label_list: [],
        remark: '',
        head_img: '',
        sex: '0',
        age: null,
        company_id: null,
        wx: '',
        email: '',
        financial_email: '',
        phone: '',
        address: '',
        country: null,
        province: null,
        city: null,
        district: null,
        education: '',
        major: '',
        college: '',
        job: '',
        is_stay_platform: '',
        stay_platform_id: ''
        // contract_no: ''
      },
      rulesPaper: {
        nick_name: [
          {
            required: true,
            message: '请输入红人昵称',
            trigger: ['blur', 'change']
          }
        ],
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
        platform_nick: [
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
          },
          { validator: validatePlatformId, trigger: ['blur', 'change'] }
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
      showMore: false,
      imageUrl: '',
      provinceList: [],
      cityList: [],
      countyList: [],
      isDisabled: true,
      unableCrawlFans: true,
      loading: false,
      companyList: [],
      alreadyExistData: {}, // 已存在相同平台ID红人数据
      hasLink: true
    }
  },
  computed: {
    avatarText() {
      if (this.formPaper.nick_name && this.formPaper.nick_name.length >= 2) {
        return this.formPaper.nick_name.slice(0, 2)
      } else {
        return this.formPaper.nick_name
      }
    }
  },
  created() {},
  methods: {
    checkPermissionByMeta,
    async getInfo() {
      await GetBaseData({
        codetypes: 'cele_plateform_code,sex,common_bool'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 查询省
      await GetRegionList({ parent_id: '1' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.provinceList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 签约公司
      GetCelebrityCompanyList().then(res => {
        if (res.data.res_status_code == 0) {
          this.companyList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleDiaOpen() {
      this.isDisabled = true
      this.unableCrawlFans = true
      this.dialogFormVisible = true
      this.showMore = false
      this.getInfo()
      this.$nextTick(() => {
        if (this.title == 0) {
          this.$refs['formPaper'].resetFields()
          this.formPaper = {
            nick_name: '',
            platform_code: '',
            link_url: '',
            platform_nick: '',
            platform_id: null,
            fans_num: undefined,
            label_list: [],
            remark: '',
            head_img: '',
            sex: '0',
            age: null,
            company_id: null,
            wx: '',
            email: '',
            phone: '',
            address: '',
            country: null,
            province: null,
            city: null,
            district: null,
            education: '',
            major: '',
            college: '',
            job: '',
            is_stay_platform: '',
            stay_platform_id: ''
          }
        } else {
          this.$refs['formPaper'].clearValidate()
          this.formPaper = Object.assign({}, this.rowData)
          if (this.formPaper.province) {
            this.getProvinceCity()
          }
          if (this.formPaper.city) {
            this.getCityCountry()
          }
        }
      })
    },
    // 切换平台
    handleChangePlatform(val) {
      // 平台为微信，不显示主页链接，可直接输入
      if (val === 'wx') {
        this.isDisabled = false
      } else {
        this.isDisabled = true
        this.unableCrawlFans = true
      }
      // 清空平台数据
      if (this.formPaper.platform_id) {
        this.$set(this.formPaper, 'platform_id', '')
      }
      this.analysisHandle()
      this.$set(this.formPaper, 'link_url', '')
      this.$set(this.formPaper, 'platform_nick', '')
      this.$set(this.formPaper, 'fans_num', undefined)
      this.$set(this.formPaper, 'head_img', '')
      this.$set(this.formPaper, 'is_stay_platform', '')
    },

    // 蒲公英平台入驻id自动解析生成
    analysisHandle() {
      const { platform_code, link_url, is_stay_platform } = this.formPaper
      const isXhsPlatform = platform_code === 'xhs'
      const hasLinkUrl = !!link_url
      const isSettledIn = is_stay_platform === 1

      if (isXhsPlatform && hasLinkUrl && isSettledIn) {
        this.formPaper.stay_platform_id = this.extractUserId(link_url)
      } else {
        this.formPaper.stay_platform_id = ''
      }
    },

    extractUserId(url) {
      // 正则表达式匹配用户 ID：直接匹配路径最后的 UUID 或查询参数中的 ID
      const regex = /(?:profile\/)([\w]+)(?:\?|$)/
      const matches = url.match(regex)
      return matches ? matches[1] : null
    },

    getPlatformInfo() {
      if (this.formPaper.link_url && this.formPaper.platform_code !== 'xhs') {
        SpiderCelebrityFans({
          link_url: this.formPaper.link_url,
          platform_type: this.formPaper.platform_code
        }).then(response => {
          if (response.data.res_status_code == 0) {
            const result = response.data.res_content.data
            this.$set(this.formPaper, 'platform_nick', result.nick_name)
            this.$set(this.formPaper, 'platform_id', result.id)
            // 如果没爬到粉丝数，手动填写
            if (result.fans === '0') {
              this.unableCrawlFans = false
            } else {
              this.unableCrawlFans = true
              this.$set(this.formPaper, 'fans_num', result.fans) // 粉丝数
            }
            this.$set(this.formPaper, 'head_img', result.img)
            this.$set(this.formPaper, 'link_url', result.url)
            this.isDisabled = true
            if (!result.id || !result.nick_name || !result.fans) { this.isDisabled = false }
          } else if (response.data.res_status_code == 50050) {
            this.isDisabled = true
            this.unableCrawlFans = true
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          } else {
            this.$refs['formPaper'] && this.$refs['formPaper'].validateField(['nick_name', 'code', 'fans_num'])
            // 若没有爬到数据，则手动输入
            this.isDisabled = false
            this.unableCrawlFans = false
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }
      // 小红书平台，粉丝数可编辑
      if (this.formPaper.platform_code === 'xhs') {
        this.isDisabled = false
        this.unableCrawlFans = false
      }
    },
    handleSetLabel() {
      if (this.$refs.SetLabel) {
        this.$refs.SetLabel.handleDiaOpen()
      }
    },
    setTag(label_list) {
      this.$set(this.formPaper, 'label_list', label_list)
    },
    submitSave() {
      this.$refs['formPaper'].validate(valid => {
        if (valid) {
          this.loading = true
          SaveCelebrityLibraryInfo(this.formPaper).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })

              this.$emit('handleSuccess', true)
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          }).finally(() => {
            this.loading = false
            this.dialogFormVisible = false
          })
        } else {
          return false
        }
      })
    },
    handleAvatarSuccess(res, file) {
      this.imageUrl = res.File
      this.$set(this.formPaper, 'head_img', this.BASE_CDN_API + this.imageUrl)
    },
    beforeAvatarUpload(file) {
      const isJPG = file.type === 'image/jpeg'
      const isLt2M = file.size / 1024 / 1024 < 2

      if (!isJPG) {
        this.$message.error('上传头像图片只能是 JPG 格式!')
      }
      if (!isLt2M) {
        this.$message.error('上传头像图片大小不能超过 2MB!')
      }
      return isJPG && isLt2M
    },
    /**
     * @description: 获取省列表
     * @param {type}
     * @return {type}
     */
    getProvinceList() {
      // 查询省
      GetRegionList({ parent_id: '1' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.provinceList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 选择省
    changeProvince() {
      this.getProvinceCity()
      this.$set(this.formPaper, 'district', '')
      this.$set(this.formPaper, 'city', '')
    },
    /**
     * @description: 省改后 获取市等操作
     * @param {*}
     * @return {*}
     */
    getProvinceCity() {
      if (!this.formPaper.province) return
      GetRegionList({ parent_id: this.formPaper.province }).then(response => {
        if (response.data.res_status_code == 0) {
          this.cityList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 选择市
    changeCity() {
      this.getCityCountry()
      this.$set(this.formPaper, 'district', '')
    },
    /**
     * @description: 获取市 区县相关
     * @param {*}
     * @return {*}
     */
    getCityCountry() {
      if (!this.formPaper.city) return

      GetRegionList({ parent_id: this.formPaper.city }).then(response => {
        if (response.data.res_status_code == 0) {
          this.countyList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 跳转到红人详情
    ToRedManDetail(row) {
      this.dialogFormVisible = false
      this.$router.push({
        path: 'internetCelebrityDetail',
        query: {
          id: row.celebrity_id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: 'internetCelebrityLibrary'
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.h50 {
  /deep/ .el-dialog__body {
    height: 56vh;
  }
}
.h60 {
  /deep/ .el-dialog__body {
    height: 61vh;
  }
}
.redMan-container {
  /deep/ .el-dialog__body {
    overflow: hidden;
    overflow-y: auto;
    .more.el-form-item {
      margin-bottom: 0;
    }
    .el-avatar {
      margin-top: -15px;
      width: 50px;
      height: 50px;
      line-height: 50px;
      background: #688cf5;
      font-size: 16px;
    }
    .el-upload .el-button--small {
      padding: 0;
    }
  }
}
.error {
  color: #f57272;
}
.dfx {
  display: flex;
  justify-content: space-around;
  flex-direction: row;
}
/deep/.el-input__inner {
  text-align: left;
}
</style>
