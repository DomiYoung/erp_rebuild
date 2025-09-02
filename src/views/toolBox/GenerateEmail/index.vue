<template>
  <div class="generator-container">
    <!-- 全屏画布背景 -->
    <div class="canvas-background"></div>

    <!-- 顶部工具栏 - 仅模式切换 -->
    <div class="top-toolbar">
      <div class="toolbar-content">
        <div class="mode-switcher">
          <div class="mode-toggle">
            <div class="toggle-option" :class="{ active: currentMode === 'signature' }" @click="switchMode('signature')">
              <i class="el-icon-edit-outline"></i>
              <span>签名</span>
            </div>
            <div class="toggle-option" :class="{ active: currentMode === 'businesscard' }" @click="switchMode('businesscard')">
              <i class="el-icon-postcard"></i>
              <span>名片</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 右侧浮动表单面板 -->
    <div class="floating-form-panel">
      <div class="panel-header">
        <h2 class="panel-title">{{ currentMode === 'signature' ? '邮件签名信息' : '名片信息' }}</h2>
        <el-button
          type="primary"
          size="mini"
          round
          class="panel-export-btn"
          :loading="isExporting"
          @click="handleExport('jpg')"
        >
          <i v-if="!isExporting" class="el-icon-download"></i>
          <span v-if="!isExporting">导出</span>
          <span v-else>{{ exportStatus }}</span>
        </el-button>
      </div>

      <div class="panel-content">
        <div class="form-grid">
          <!-- 基本信息卡片 -->
          <div class="form-card">
            <div class="card-header">
              <i class="el-icon-user card-icon"></i>
              <h3 class="card-title">基本信息</h3>
            </div>
            <div class="card-content">
              <!-- 姓名行 -->
              <div class="form-row">
                <el-input
                  v-model="formData.chineseName"
                  placeholder="请输入中文姓名"
                  prefix-icon="el-icon-user"
                  class="modern-input"
                  clearable
                />
              </div>

              <div class="form-row">
                <el-input
                  v-model="formData.englishName"
                  placeholder="请输入英文姓名"
                  prefix-icon="el-icon-edit"
                  class="modern-input"
                  clearable
                />
              </div>

              <!-- 职位行 -->
              <div class="form-row">
                <el-input
                  v-model="formData.chineseTitle"
                  placeholder="请输入中文职位"
                  prefix-icon="el-icon-office-building"
                  class="modern-input"
                  clearable
                />
              </div>

              <div class="form-row">
                <el-input
                  v-model="formData.englishTitle"
                  type="textarea"
                  placeholder="请输入英文职位（支持多行）"
                  class="modern-textarea"
                  :rows="4"
                  resize="none"
                  show-word-limit
                  maxlength="100"
                />
              </div>
            </div>
          </div>

          <!-- 联系信息卡片 -->
          <div class="form-card">
            <div class="card-header">
              <i class="el-icon-phone card-icon"></i>
              <h3 class="card-title">联系信息</h3>
            </div>
            <div class="card-content">
              <!-- 电话 -->
              <div class="form-row">
                <el-input
                  v-model="formData.phone"
                  placeholder="请输入联系电话"
                  prefix-icon="el-icon-phone"
                  class="modern-input"
                  clearable
                />
              </div>

              <!-- 邮箱输入组合 -->
              <div class="form-row">
                <div class="email-input-container">
                  <i class="el-icon-message email-icon"></i>
                  <el-input
                    v-model="formData.emailUser"
                    placeholder="请输入用户名"
                    class="email-user-part"
                  />
                  <span class="email-separator">@</span>
                  <el-select
                    v-model="formData.emailDomain"
                    placeholder="选择域名"
                    class="email-domain-part"
                  >
                    <el-option
                      v-for="domain in domainOptions"
                      :key="domain"
                      :label="domain.replace('@', '')"
                      :value="domain"
                    />
                  </el-select>
                </div>
              </div>

              <!-- 网址 -->
              <div class="form-row">
                <el-input
                  v-model="formData.website"
                  placeholder="请输入网站地址"
                  prefix-icon="el-icon-link"
                  class="modern-input"
                  clearable
                />
              </div>

              <!-- 地址 -->
              <div class="form-row">
                <el-select
                  v-model="selectedAddressIndex"
                  placeholder="请选择办公地址"
                  class="modern-select"
                  clearable
                  @change="handleAddressChange"
                >
                  <el-option
                    v-for="(address, index) in addressOptions"
                    :key="index"
                    :label="address.name"
                    :value="index"
                  />
                </el-select>
              </div>
            </div>
          </div>

          <!-- 附件上传卡片 - 仅在名片模式下显示 -->
          <div v-if="currentMode === 'businesscard'" class="form-card">
            <div class="card-header">
              <i class="el-icon-camera card-icon"></i>
              <h3 class="card-title">二维码制作</h3>
            </div>
            <div class="card-content">
              <div class="qr-layout">
                <!-- 左侧：上传区域 -->
                <div class="qr-upload-section">
                  <el-upload
                    class="attachment-uploader"
                    action=""
                    :show-file-list="false"
                    :before-upload="handleBeforeUpload"
                    :http-request="handleCustomUpload"
                    accept="image/*,.txt,.json,.xml,.csv"
                  >
                    <el-button slot="trigger" size="small" type="primary" icon="el-icon-camera">生成二维码</el-button>
                    <div slot="tip" class="el-upload__tip">
                      上传二维码图片将自动添加Logo，或上传文本文件生成二维码，文件不超过2MB
                    </div>
                  </el-upload>
                </div>

                <!-- 右侧：预览区域 -->
                <div class="qr-preview-section">
                  <div v-if="formData.attachmentUrl && !formData.attachmentUrl.includes('testlogo.png')" class="attachment-preview">
                    <img :src="formData.attachmentUrl" alt="附件预览" class="preview-image" />
                    <el-button size="mini" type="danger" icon="el-icon-delete" @click="removeAttachment" />
                  </div>
                  <div v-else class="qr-placeholder">
                    <i class="el-icon-picture-outline"></i>
                    <p>二维码预览</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>

    <!-- 主画布预览区域 -->
    <div class="main-canvas">
      <div class="canvas-content">
        <!-- 邮件签名卡片 -->
        <div v-if="currentMode === 'signature'" id="signature-to-export" class="signature-card" :class="{ printing: isPrinting, updating: isUpdating }">
          <!-- 扫描线动画 -->
          <div v-if="isPrinting && !tempHidePrintingStatus" class="scan-line"></div>

          <!-- 打印进度 -->
          <div v-if="isPrinting && !tempHidePrintingStatus" class="print-progress-container">
            <div class="print-progress-bar">
              <div class="print-progress-fill" :style="{ width: printProgress + '%' }"></div>
            </div>
            <div class="print-status">{{ printStatus }}</div>
          </div>

          <!-- 彩纸动画 -->
          <template v-if="!tempHidePrintingStatus">
            <div
              v-for="piece in confetti"
              :key="piece.id"
              class="confetti-piece"
              :style="{
                left: piece.x + 'px',
                backgroundColor: piece.color,
                animationDelay: piece.delay + 'ms',
                animationDuration: piece.duration + 'ms'
              }"
            ></div>
          </template>

          <!-- 签名主要内容 -->
          <div class="signature-header">
            <!-- 姓名显示 -->
            <h1 class="signature-name">
              <span v-if="formData.chineseName" class="name-chinese" :data-length="formData.chineseName.length">{{ formData.chineseName }}</span>
              <span v-if="formData.chineseName && formData.englishName" class="name-separator"> / </span>
              <span v-if="formData.englishName" class="name-english">{{ formData.englishName }}</span>
            </h1>

            <!-- 中文职位 -->
            <div v-if="formData.chineseTitle" class="signature-title-chinese">{{ formData.chineseTitle }}</div>

            <!-- 英文职位 -->
            <div v-if="formData.englishTitle" class="signature-title-english">{{ formData.englishTitle }}</div>

            <!-- 联系方式区域 -->
            <div class="signature-contact">
              <!-- 联系信息行 -->
              <div class="contact-row">
                <!-- 电话 -->
                <div v-if="formData.phone" class="contact-item contact-phone">{{ formData.phone }}</div>
                <!-- 邮箱 -->
                <div v-if="formData.emailUser && formData.emailDomain" class="contact-item contact-email">
                  <span class="email-user">{{ formData.emailUser }}</span><span class="email-domain">{{ formData.emailDomain }}</span>
                </div>
              </div>

              <!-- 网址 -->
              <div v-if="formData.website" class="contact-item contact-website">{{ formData.website }}</div>

              <!-- 地址 -->
              <div v-if="formData.address" class="contact-item contact-address">
                <div class="address-chinese">{{ formData.address }}</div>
                <div v-if="formData.addressEnglish" class="address-english">{{ formData.addressEnglish }}</div>
              </div>
            </div>

            <!-- 电话图标 -->
            <div v-if="formData.phone" class="contact-phone-container">
              <img src="@/assets/email/contact_phone.png" alt="电话" class="contact-phone-icon" />
            </div>

            <!-- 邮箱图标 -->
            <div v-if="formData.emailUser && formData.emailDomain" class="contact-email-container">
              <img src="@/assets/email/contact_email.png" alt="邮箱" class="contact-email-icon" />
            </div>

            <!-- 网址图标 -->
            <div v-if="formData.website" class="contact-web-container">
              <img src="@/assets/email/contact_web.png" alt="网址" class="contact-web-icon" />
            </div>

            <!-- 地址图标 -->
            <div v-if="formData.address" class="contact-poi-container">
              <img src="@/assets/email/contact_poi.png" alt="地址" class="contact-poi-icon" />
            </div>

            <!-- 品牌Logo -->
            <div class="logo-brand-container">
              <img src="@/assets/email/logo_brand.png" alt="品牌Logo" class="logo-brand-icon" />
            </div>

            <!-- 地点Logo -->
            <div class="logo-place-container">
              <img src="@/assets/email/logo_place.png" alt="地点Logo" class="logo-place-icon" />
            </div>
          </div>
        </div>

        <!-- 商务名片 -->
        <div v-else-if="currentMode === 'businesscard'" id="businesscard-to-export" class="business-card" :class="{ printing: isPrinting }">
          <!-- 扫描线动画 -->
          <div v-if="isPrinting && !tempHidePrintingStatus" class="scan-line"></div>

          <!-- 打印进度 -->
          <div v-if="isPrinting && !tempHidePrintingStatus" class="print-progress-container">
            <div class="print-progress-bar">
              <div class="print-progress-fill" :style="{ width: printProgress + '%' }"></div>
            </div>
            <div class="print-status">{{ printStatus }}</div>
          </div>

          <!-- 彩纸动画 -->
          <template v-if="!tempHidePrintingStatus">
            <div
              v-for="piece in confetti"
              :key="piece.id"
              class="confetti-piece"
              :style="{
                left: piece.x + 'px',
                backgroundColor: piece.color,
                animationDelay: piece.delay + 'ms',
                animationDuration: piece.duration + 'ms'
              }"
            ></div>
          </template>

          <div class="business-card-content">
            <!-- 顶部区域 -->
            <div class="card-brand-info">
              <div class="brand-logo">
                <img src="@/assets/email/logo_place.png" alt="主Logo" class="brand-logo-img" />
              </div>
            </div>

            <!-- 中间姓名职位区域 -->
            <div class="card-identity">
              <div class="card-name">
                <span v-if="formData.chineseName" class="card-name-chinese" :data-length="formData.chineseName.length">{{ formData.chineseName }}</span>
                <span v-if="formData.chineseName && formData.englishName"> / </span>
                <span v-if="formData.englishName" class="card-name-english">{{ formData.englishName }}</span>
              </div>
              <div v-if="formData.chineseTitle" class="card-title-chinese">{{ formData.chineseTitle }}</div>
              <div v-if="formData.englishTitle" class="card-title-english">{{ formData.englishTitle }}</div>
            </div>

            <!-- 联系方式区域 -->
            <div class="card-contact-info">
              <div v-if="formData.phone" class="card-contact-item card-phone">{{ formData.phone }}</div>
              <div v-if="formData.emailUser && formData.emailDomain" class="card-contact-item card-email">
                {{ formData.emailUser }}{{ formData.emailDomain }}
              </div>
            </div>

            <!-- 地址区域 -->
            <div class="card-address-info">
              <div class="card-address-chinese">{{ formData.address }}</div>
              <div v-if="formData.addressEnglish" class="card-address-english">{{ formData.addressEnglish }}</div>
              <div class="card-contact-item card-website">{{ formData.website }}</div>
            </div>

            <!-- 二维码区域 -->
            <div class="card-qr-section">
              <img :src="formData.attachmentUrl" alt="二维码" class="card-qr-code" />
            </div>

            <!-- 合作伙伴Logo区域 -->
            <div class="card-partners">
              <img src="@/assets/email/VCard.png" alt="合作伙伴" class="card-partners-logos" />
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
// 引入 html2canvas 库
import html2canvas from 'html2canvas'
import { getGeneralEmail } from '@/api/toolBox/generalemail'
import QRCode from 'qrcode'

export default {
  name: 'SignatureGenerator',

  data() {
    return {

      // 彩纸动画
      confetti: [],
      // 使用一个对象来存储所有签名信息
      // 我在这里填入了示例数据，方便您一打开页面就能看到效果
      signature: {
        nameChinese: '杨杨',
        nameEnglish: 'DomiYoung',
        titleChinese: '信息技术开发工程师',
        titleEnglish: 'IT Developer',
        phoneCode: '+86',
        phoneNumber: '16888888888',
        emailUser: 'yangtao',
        emailDomain: '@shjinjia.com.cn',
        website: 'https://www.shjinjia.com.cn',
        selectedAddress: 0, // 默认选择盛夏路地址
        addressChinese: '中国上海市盛夏路500号1号楼4楼',
        addressEnglish: '4F, Building 1, No. 500 Shengxia Rd, Pudong New Area, Shanghai, China',
        backgroundImage: null
      },
      // 域名选项列表
      domainOptions: [
        '@shjinjia.com.cn',
        '@gencagroup.com',
        '@gencagroup.com.cn',
        '@gmail.com',
        '@163.com',
        '@qq.com',
        '@outlook.com',
        '@company.com',
        '@company.com.cn',
        '@corp.com',
        '@enterprise.com',
        '@business.com'
      ],
      // 国家/地区区号选项
      phoneCodeOptions: [
        { code: '+86', country: '中国' },
        { code: '+1', country: '美国/加拿大' },
        { code: '+44', country: '英国' },
        { code: '+81', country: '日本' },
        { code: '+82', country: '韩国' },
        { code: '+65', country: '新加坡' },
        { code: '+852', country: '香港' },
        { code: '+853', country: '澳门' },
        { code: '+886', country: '台湾' },
        { code: '+61', country: '澳大利亚' },
        { code: '+33', country: '法国' },
        { code: '+49', country: '德国' },
        { code: '+39', country: '意大利' },
        { code: '+7', country: '俄罗斯' }
      ],
      // 地址选项列表
      addressOptions: [
        {
          name: '盛夏路地址',
          chinese: '中国上海市盛夏路500号1号楼4楼',
          english: '4F, Building 1, No. 500 Shengxia Rd, Pudong New Area, Shanghai, China'
        },
        {
          name: '嘉里城地址',
          chinese: '中国上海市浦东新区芳甸路1155号嘉里城写字楼20楼',
          english: '17F&20F, Kerry Centre Office Tower, 1155 Fangdian Rd, Pudong New Area, Shanghai, China'
        },
        {
          name: '研发中心地址',
          chinese: '中国上海市青浦区徐民路308弄10号楼',
          english: 'Building 10, Lane 308, Xumin Rd, Qingpu District, Shanghai, China'
        },
        {
          name: '德必地址',
          chinese: '中国上海市浦东新区芳华路139号B座103&106&111',
          english: '103&106&111, Block B, 139 Fanghua Rd, Pudong New Area, Shanghai, China'
        },
        {
          name: '无锡地址',
          chinese: '中国江苏省无锡市惠山区智慧路22号中智科技园2栋6F',
          english: '6F, Building 2, 22 Zhihui Rd, Huishan District, Wuxi, Jiangsu, China'
        }
      ],
      // 导出菜单状态
      showExportMenu: false,
      // 打印动画状态
      isPrinting: false,
      printProgress: 0,
      printStatus: '准备导出...',
      showScanLine: false,
      exportOriginalIsPrinting: undefined, // 导出时临时保存isPrinting状态
      tempHidePrintingStatus: false, // 导出时临时隐藏打印状态
      // 导出按钮状态
      isExporting: false,
      exportStatus: '正在扫描...',
      // 模式选择
      currentMode: 'signature', // 'signature' | 'businessCard',
      // 实时更新动画状态
      isUpdating: false,
      updateTimer: null,

      // 浮动面板状态 (已移除折叠功能)
      // panelCollapsed: false,

      // 表单数据映射到新结构
      formData: {
        chineseName: '杨杨',
        englishName: 'DomiYoung',
        chineseTitle: '信息技术开发工程师',
        englishTitle: 'IT Developer',
        phone: '+86 16888888888',
        emailUser: 'yangtao',
        emailDomain: '@shjinjia.com.cn',
        website: 'www.shjinjia.com.cn',
        address: '中国上海市盛夏路500号1号楼4楼',
        addressEnglish: '4F, Building 1, No. 500 Shengxia Rd, Pudong New Area, Shanghai, China',
        attachmentUrl: require('@/assets/email/testlogo.png')
      },

      // 地址选择索引
      selectedAddressIndex: 0,

      // 背景图片base64缓存
      backgroundImageBase64: null,

      // 表单验证规则
      formRules: {
        nameChinese: [
          { required: true, message: '请输入中文姓名', trigger: 'blur' },
          { min: 2, max: 20, message: '长度在 2 到 20 个字符', trigger: 'blur' }
        ],
        nameEnglish: [
          { required: true, message: '请输入英文姓名', trigger: 'blur' },
          { min: 2, max: 30, message: '长度在 2 到 30 个字符', trigger: 'blur' }
        ],
        titleChinese: [
          { required: true, message: '请输入中文职位', trigger: 'blur' }
        ],
        titleEnglish: [
          { required: true, message: '请输入英文职位', trigger: 'blur' }
        ],
        phoneNumber: [
          { required: true, message: '请输入电话号码', trigger: 'blur' },
          { pattern: /^[0-9-+\s()]+$/, message: '请输入有效的电话号码', trigger: 'blur' }
        ],
        website: [
          { pattern: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/, message: '请输入有效的网址', trigger: 'blur' }
        ],
        emailUser: [
          { required: true, message: '请输入邮箱用户名', trigger: 'blur' },
          { pattern: /^[a-zA-Z0-9._-]+$/, message: '邮箱用户名格式不正确', trigger: 'blur' }
        ]
      }
    }
  },
  computed: {
    /**
     * @description 完整的电话号码（区号+号码）
     */
    fullPhoneNumber() {
      if (!this.signature.phoneNumber) {
        return this.signature.phoneCode || '+86'
      }
      return `${this.signature.phoneCode || '+86'} ${this.signature.phoneNumber}`
    }
  },
  watch: {
    // 监听表单数据变化，触发更新动画
    formData: {
      handler() {
        this.triggerUpdateAnimation()
      },
      deep: true
    }
  },
  mounted() {
    // 点击外部关闭导出菜单
    document.addEventListener('click', this.handleClickOutside)

    // 初始化默认地址
    this.initializeDefaultAddress()

    // 预加载背景图片为base64
    this.preloadBackgroundImage()
  },
  beforeDestroy() {
    // 清理事件监听器
    document.removeEventListener('click', this.handleClickOutside)
  },
  methods: {
    /**
     * @description 简化的浏览器检测（仅检测Edge和360）
     */
    detectBrowser() {
      var ua = navigator.userAgent
      var browser = {
        isEdge: false,
        is360: false,
        isModern: true
      }

      // 检测Edge浏览器
      if (ua.indexOf('Edge') !== -1 || ua.indexOf('Edg/') !== -1) {
        browser.isEdge = true
      }

      // 检测360浏览器
      if (ua.indexOf('360SE') !== -1 || ua.indexOf('360EE') !== -1 || ua.indexOf('QihooBrowser') !== -1) {
        browser.is360 = true
      }

      return browser
    },
    /**
     * @description 检测html2canvas支持情况
     */
    checkHtml2CanvasSupported() {
      try {
        // 检查html2canvas是否存在
        if (typeof html2canvas === 'undefined') {
          console.warn('html2canvas库未加载')
          return false
        }

        // 检查基本的Canvas支持
        var canvas = document.createElement('canvas')
        if (!canvas.getContext || !canvas.getContext('2d')) {
          console.warn('浏览器不支持Canvas 2D')
          return false
        }

        // 检查基本的文件API支持
        if (!window.URL || !window.URL.createObjectURL) {
          console.warn('浏览器不支持URL.createObjectURL')
          return false
        }

        return true
      } catch (error) {
        console.error('检测html2canvas支持时出错:', error)
        return false
      }
    },
    /**
     * @description 禁用导出时的动画效果
     */
    disableAnimationsForExport() {
      try {
        // 获取需要导出的元素
        var elementId = this.currentMode === 'signature' ? 'signature-to-export' : 'businesscard-to-export'
        var element = document.getElementById(elementId)

        if (element) {
          // 添加导出状态类，CSS中已定义相关样式来禁用动画
          element.classList.add('exporting')

          // 隐藏所有可能影响截图的UI元素
          var style = document.createElement('style')
          style.id = 'export-animation-disable'
          style.textContent = `
            *, *::before, *::after {
              animation-duration: 0s !important;
              animation-delay: 0s !important;
              transition-duration: 0s !important;
              transition-delay: 0s !important;
            }
            /* 隐藏导出过程中的UI元素 */
            .scan-line,
            .print-progress-container,
            .el-loading-mask,
            .el-message,
            .el-notification,
            .confetti-piece {
              display: none !important;
              visibility: hidden !important;
              opacity: 0 !important;
            }
            /* 确保导出元素显示正常 */
            .signature-card.exporting,
            .business-card.exporting {
              transform: none !important;
              transition: none !important;
              animation: none !important;
            }
          `
          document.head.appendChild(style)

          // 临时隐藏isPrinting相关的状态显示
          this.tempHidePrintingStatus = true
        }
      } catch (error) {
        console.warn('禁用动画时出错:', error)
      }
    },
    /**
     * @description 恢复导出后的动画效果
     */
    enableAnimationsAfterExport() {
      try {
        // 移除导出状态类
        var elementId = this.currentMode === 'signature' ? 'signature-to-export' : 'businesscard-to-export'
        var element = document.getElementById(elementId)

        if (element) {
          element.classList.remove('exporting')
        }

        // 移除动画禁用样式
        var style = document.getElementById('export-animation-disable')
        if (style) {
          style.remove()
        }

        // 恢复打印状态显示
        this.tempHidePrintingStatus = false
      } catch (error) {
        console.warn('恢复动画时出错:', error)
      }
    },

    /**
     * @description 检查html2canvas支持
     */
    checkHtml2CanvasSupport() {
      // 检查必要的API支持
      return typeof Promise !== 'undefined' &&
             typeof HTMLCanvasElement !== 'undefined' &&
             document.createElement('canvas').getContext
    },

    /**
     * @description 地址选择改变事件
     */
    onAddressChange(index) {
      const selectedAddress = this.addressOptions[index]
      if (selectedAddress) {
        this.signature.addressChinese = selectedAddress.chinese
        this.signature.addressEnglish = selectedAddress.english
      }
    },

    /**
     * @description 处理地址下拉选择改变
     */
    handleAddressChange(index) {
      // 如果是清空操作
      if (index === null || index === undefined) {
        this.selectedAddressIndex = null
        // 清空地址数据
        this.formData.address = ''
        this.formData.addressEnglish = ''
        this.signature.addressChinese = ''
        this.signature.addressEnglish = ''
        this.signature.selectedAddress = null
        return
      }

      this.selectedAddressIndex = index
      const selectedAddress = this.addressOptions[index]
      if (selectedAddress) {
        // 更新formData中的地址显示
        this.formData.address = selectedAddress.chinese
        this.formData.addressEnglish = selectedAddress.english
        // 同时更新signature中的地址信息
        this.signature.addressChinese = selectedAddress.chinese
        this.signature.addressEnglish = selectedAddress.english
        this.signature.selectedAddress = index

        console.log('[Address] 地址选择更新:', {
          selectedIndex: index,
          selectedAddressIndex: this.selectedAddressIndex,
          formDataAddress: this.formData.address,
          formDataAddressEnglish: this.formData.addressEnglish,
          signatureAddressChinese: this.signature.addressChinese,
          signatureAddressEnglish: this.signature.addressEnglish
        })
      }
    },

    /**
     * @description 初始化默认地址
     */
    initializeDefaultAddress() {
      // 设置默认地址索引，优先使用 signature 中保存的选择
      let addressIndex = this.signature.selectedAddress

      // 如果 signature 中没有保存选择的地址索引，尝试根据已有的中文地址查找
      if (addressIndex === undefined || addressIndex === null) {
        if (this.signature.addressChinese) {
          addressIndex = this.addressOptions.findIndex(addr => addr.chinese === this.signature.addressChinese)
          if (addressIndex === -1) {
            addressIndex = 0 // 未找到匹配的地址，使用默认的第一个
          }
        } else {
          addressIndex = 0 // 默认使用第一个地址
        }
      }

      // 确保索引在有效范围内
      if (addressIndex >= this.addressOptions.length || addressIndex < 0) {
        addressIndex = 0
      }

      this.selectedAddressIndex = addressIndex
      const selectedAddress = this.addressOptions[addressIndex]
      if (selectedAddress) {
        // 更新formData中的地址显示
        this.formData.address = selectedAddress.chinese
        this.formData.addressEnglish = selectedAddress.english
        // 确保signature中的地址信息正确
        this.signature.addressChinese = selectedAddress.chinese
        this.signature.addressEnglish = selectedAddress.english
        this.signature.selectedAddress = this.selectedAddressIndex

        console.log('[Address] 初始化地址数据:', {
          addressIndex: this.selectedAddressIndex,
          chinese: selectedAddress.chinese,
          english: selectedAddress.english
        })
      }
    },

    /**
     * @description 验证地址数据同步的调试方法
     */
    validateAddressData() {
      const addressData = {
        selectedAddressIndex: this.selectedAddressIndex,
        formData: {
          address: this.formData.address,
          addressEnglish: this.formData.addressEnglish
        },
        signature: {
          addressChinese: this.signature.addressChinese,
          addressEnglish: this.signature.addressEnglish,
          selectedAddress: this.signature.selectedAddress
        }
      }

      console.log('[Address] 地址数据同步验证:', addressData)

      // 检查数据一致性
      const isConsistent =
        this.formData.address === this.signature.addressChinese &&
        this.formData.addressEnglish === this.signature.addressEnglish &&
        this.selectedAddressIndex === this.signature.selectedAddress

      console.log('[Address] 数据一致性检查:', isConsistent)

      return isConsistent
    },

    /**
     * @description 计算个人信息完成度
     */
    getPersonalInfoProgress() {
      const fields = ['nameChinese', 'nameEnglish', 'titleChinese', 'titleEnglish']
      const completedFields = fields.filter(field => this.signature[field] && this.signature[field].trim())
      return Math.round((completedFields.length / fields.length) * 100)
    },

    /**
     * @description 计算联系信息完成度
     */
    getContactInfoProgress() {
      const fields = ['phoneNumber', 'website', 'emailUser']
      const completedFields = fields.filter(field => this.signature[field] && this.signature[field].trim())
      return Math.round((completedFields.length / fields.length) * 100)
    },

    /**
     * @description 计算地址信息完成度
     */
    getAddressInfoProgress() {
      const isAddressSelected = this.signature.selectedAddress !== null && this.signature.selectedAddress !== undefined
      return isAddressSelected ? 100 : 0
    },

    /**
     * @description 处理导出格式命令
     */
    exportWithFormat(command) {
      const [format, quality] = command.split(',')
      this.exportToJpgWithFormat(format, quality)
    },

    /**
     * @description 准备签名数据并保存到后端
     */
    async saveSignatureData() {
      try {
        const formData = {
          id: 0,
          chinese_name: this.signature.nameChinese,
          english_name: this.signature.nameEnglish,
          chinese_title: this.signature.titleChinese,
          english_title: this.signature.titleEnglish,
          phone_number: this.signature.phoneCode + this.signature.phoneNumber,
          company_website: this.signature.website,
          email: this.signature.emailUser + this.signature.emailDomain,
          company_address: this.signature.addressChinese,
          company_address_english: this.signature.addressEnglish,
          create_user_id: 123,
          update_user_id: 123,
          deleted: 0,
          create_time: new Date().toISOString(),
          update_time: new Date().toISOString()
        }

        const data = {
          DocModel: 'ErpGencaSign',
          FormData: JSON.stringify(formData)
        }

        console.log('[Address] 保存到后端的地址数据:', {
          company_address: formData.company_address,
          company_address_english: formData.company_address_english
        })

        await getGeneralEmail(data)
        console.log('签名数据保存成功')
      } catch (error) {
        console.error('保存签名数据失败:', error)
      }
    },

    /**
     * @description 简化的导出方法 - 兼容Edge和360浏览器
     */
    exportToJpgWithFormat(format = 'jpg', quality = 'high') {
      console.log('开始导出' + format + '格式，质量: ' + quality)

      // 检测浏览器兼容性
      var browser = this.detectBrowser()
      var isSupported = this.checkHtml2CanvasSupported()

      if (!isSupported) {
        this.showCompatibilityWarning()
        this.fallbackExport()
        return
      }

      // 静默保存签名数据
      this.saveSignatureData()

      // 更新导出状态
      this.exportStatus = '正在处理...'
      this.isPrinting = true
      this.printStatus = '正在导出...'
      this.printProgress = 50

      var elementId = this.currentMode === 'signature' ? 'signature-to-export' : 'businesscard-to-export'
      var element = document.getElementById(elementId)

      if (!element) {
        console.error('找不到要导出的元素')
        this.isPrinting = false
        this.enableAnimationsAfterExport()
        return
      }

      // 禁用动效
      this.disableAnimationsForExport()

      var self = this
      setTimeout(function() {
        // 获取设备像素比并提高质量
        var devicePixelRatio = window.devicePixelRatio || 1
        var scale = Math.max(devicePixelRatio * 3, 4) // 从2倍提升到3倍，最小值从3提升到4

        // 360浏览器适当降低质量，但仍保持较高质量
        if (browser.is360) {
          scale = Math.min(scale, 3) // 从2提升到3
        }

        var actualWidth = self.currentMode === 'signature' ? 1200 : 400
        var actualHeight = self.currentMode === 'signature' ? 300 : 855

        var options = {
          backgroundColor: '#ffffff',
          scale: scale,
          useCORS: true,
          allowTaint: false,
          logging: false,
          width: actualWidth,
          height: actualHeight,
          removeContainer: true,
          imageTimeout: browser.is360 ? 3000 : 0,
          foreign: false,
          x: 0,
          y: 0,
          scrollX: 0,
          scrollY: 0
        }

        self.exportWithHtml2Canvas(element, options, format, quality)
      }, 300)
    },

    /**
     * @description html2canvas导出处理
     */
    exportWithHtml2Canvas(element, options, format, quality) {
      var self = this

      try {
        html2canvas(element, options).then(function(canvas) {
          self.enableAnimationsAfterExport()
          self.exportStatus = '正在生成文件...'

          if (format === 'jpg') {
            self.compressAndDownloadJpg(canvas, quality)
          } else {
            self.downloadCanvasAsImage(canvas, format)
          }
        }).catch(function(error) {
          console.error('导出失败:', error)
          self.isPrinting = false
          self.isExporting = false
          self.exportStatus = '导出失败'
          self.enableAnimationsAfterExport()
          self.fallbackExport()
        })
      } catch (error) {
        console.error('html2canvas初始化失败:', error)
        this.fallbackExport()
      }
    },

    /**
     * @description JPG压缩和下载
     */
    compressAndDownloadJpg(canvas, quality = 'high') {
      const targetSize = quality === 'high' ? 8 * 1024 * 1024 : 4 * 1024 * 1024 // 提高目标大小：高质量8MB，标准4MB
      const maxSize = 15 * 1024 * 1024 // 最大15MB，允许更大文件以保证画质
      const maxAttempts = 3 // 减少压缩尝试次数，优先保证质量
      let attempts = 0
      let qualityValue = quality === 'high' ? 0.99 : 0.95 // 进一步提高初始质量值

      const tryCompress = () => {
        const imgData = canvas.toDataURL('image/jpeg', qualityValue)
        const actualSize = Math.round((imgData.length * 3) / 4) // base64转实际大小

        console.log(`压缩尝试 ${attempts + 1}: 质量=${qualityValue.toFixed(2)}, 大小=${(actualSize / 1024 / 1024).toFixed(2)}MB`)

        // 如果大小合适或已达到最大尝试次数，直接下载
        if (actualSize <= targetSize || attempts >= maxAttempts) {
          this.downloadImage(imgData, actualSize, quality)
          return
        }

        // 如果超过目标大小，谨慎调整压缩，优先保证质量
        if (actualSize > targetSize && qualityValue > 0.90) {
          // 根据超出程度调整压缩步幅，使用更小的步长
          const overratio = actualSize / targetSize
          const step = overratio > 2 ? 0.03 : 0.015 // 进一步减少压缩步长，保持更高质量
          qualityValue = Math.max(0.90, qualityValue - step) // 最低质量提高到0.90
          attempts++
          if (attempts < maxAttempts) {
            tryCompress()
            return
          }
        }

        // 如果超过最大尺寸限制，适度压缩但保持较高质量
        if (actualSize > maxSize) {
          qualityValue = Math.max(0.90, qualityValue - 0.03) // 仍保持更高质量
          attempts++
          if (attempts < maxAttempts && qualityValue >= 0.90) {
            tryCompress()
            return
          }
        }

        // 达到最大尝试次数或质量在合理范围，直接下载
        this.downloadImage(imgData, actualSize, 'high-quality')
      }

      tryCompress()
    },

    /**
      * @description 下载图片
      */
    downloadImage(imgData, fileSize, qualityMode = 'high-quality') {
      const link = document.createElement('a')
      link.href = imgData

      // 生成带时间戳和质量标识的文件名
      const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-')
      const sizeMB = (fileSize / 1024 / 1024).toFixed(2)
      const qualityPrefix = qualityMode === 'high-quality' ? 'HQ-' : ''
      link.download = `${qualityPrefix}email-signature-${timestamp}-${sizeMB}MB.jpg`

      // 模拟点击下载
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      const qualityText = qualityMode === 'high-quality' ? '高质量' : '标准'
      console.log(`${qualityText}导出完成: ${sizeMB}MB`)

      // 下载完成，清理导出状态
      this.isPrinting = false
      this.isExporting = false
      this.exportStatus = '导出完成'
      this.enableAnimationsAfterExport()
    },

    /**
     * @description 简化的下载方法
     */
    downloadCanvasAsImage(canvas, format) {
      var self = this
      try {
        var imgData = canvas.toDataURL('image/' + format)
        var link = document.createElement('a')
        link.href = imgData
        link.download = this.currentMode + '-' + Date.now() + '.' + format

        if (typeof link.download === 'undefined') {
          window.open(imgData)
          this.showManualDownloadTip()
        } else {
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link)
        }

        setTimeout(function() {
          self.isPrinting = false
          self.isExporting = false
          self.exportStatus = '导出完成'
          self.enableAnimationsAfterExport()
        }, 1000)
      } catch (error) {
        console.error('图片下载失败:', error)
        this.fallbackExport()
      }
    },

    /**
     * @description 简化的兼容性提示
     */
    showCompatibilityWarning() {
      var message = '当前浏览器可能不支持高级导出功能，建议使用Chrome、Firefox或Edge浏览器获得最佳体验。'
      if (this.$message) {
        this.$message.warning(message)
      } else {
        alert(message)
      }
    },

    /**
     * @description 手动下载提示
     */
    showManualDownloadTip() {
      var message = '图片已在新窗口打开，请右键选择"图片另存为"进行保存。'
      if (this.$message) {
        this.$message.info(message)
      }
    },

    /**
     * @description 简化的降级导出方案
     */
    fallbackExport() {
      var self = this
      this.exportStatus = '使用备用方案导出...'

      setTimeout(function() {
        var printWindow = window.open('', '_blank')
        var elementId = self.currentMode === 'signature' ? 'signature-to-export' : 'businesscard-to-export'
        var element = document.getElementById(elementId)

        if (element && printWindow) {
          var htmlContent = '<!DOCTYPE html><html><head><title>导出内容</title>'
          htmlContent += '<style>body{margin:0;padding:20px;} .signature-card,.business-card{transform:none!important;}</style>'
          htmlContent += '</head><body>'
          htmlContent += element.outerHTML
          htmlContent += '</body></html>'

          printWindow.document.write(htmlContent)
          printWindow.document.close()
          printWindow.focus()

          setTimeout(function() {
            printWindow.print()
          }, 500)

          self.$message && self.$message.info('已打开打印预览，您可以在打印对话框中选择"另存为PDF"或直接打印。')
        } else {
          self.$message && self.$message.error('导出失败，请尝试截图保存或联系技术支持。')
        }

        self.isPrinting = false
        self.isExporting = false
        self.exportStatus = '导出完成'
        self.enableAnimationsAfterExport()
      }, 1000)
    },

    /**
      * @description 设置预览缩放比例
      */
    setPreviewScale(scale) {
      this.previewScale = scale
    },

    /**
     * @description 开始打印动画
     */
    startPrintAnimation() {
      this.isPrinting = true
      this.printProgress = 0
      this.showScanLine = true

      // 更自然的进度条动画序列
      const progressSteps = [
        { progress: 0, status: '正在分析图像...', delay: 0 },
        { progress: 15, status: '扫描文档结构...', delay: 300 },
        { progress: 35, status: '处理字体和样式...', delay: 500 },
        { progress: 55, status: '优化图像质量...', delay: 400 },
        { progress: 75, status: '生成高清图像...', delay: 600 },
        { progress: 90, status: '压缩和优化...', delay: 400 },
        { progress: 100, status: '导出完成！', delay: 300 }
      ]

      let currentStep = 0

      const nextStep = () => {
        if (currentStep < progressSteps.length) {
          const step = progressSteps[currentStep]
          this.printProgress = step.progress
          this.printStatus = step.status

          currentStep++
          setTimeout(nextStep, step.delay)
        } else {
          // 显示完成状态稍作停留
          setTimeout(() => {
            this.showSuccessAnimation()
          }, 500)
        }
      }

      // 开始进度序列
      nextStep()
    },

    /**
     * @description 显示成功动画
     */
    showSuccessAnimation() {
      // 开始彩纸动画
      this.createConfetti()

      // 1秒后结束打印状态
      setTimeout(() => {
        this.isPrinting = false
        this.confetti = []
        this.enableAnimationsAfterExport()
      }, 1000)
    },

    /**
     * @description 创建彩纸效果
     */
    createConfetti() {
      const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff']
      this.confetti = []

      for (let i = 0; i < 50; i++) {
        this.confetti.push({
          id: i,
          x: Math.random() * 400,
          color: colors[Math.floor(Math.random() * colors.length)],
          delay: Math.random() * 1000,
          duration: 2000 + Math.random() * 1000
        })
      }
    },

    /**
     * @description 处理点击外部关闭导出菜单
     */
    handleClickOutside(event) {
      // 检查是否点击在导出菜单外部
      const exportMenu = this.$refs.exportMenu
      if (exportMenu && !exportMenu.contains(event.target)) {
        this.showExportMenu = false
      }
    },

    /**
     * @description 预加载背景图片为base64
     */
    preloadBackgroundImage() {
      const img = new Image()
      img.crossOrigin = 'anonymous' // 避免跨域问题

      img.onload = () => {
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')

        canvas.width = img.width
        canvas.height = img.height
        ctx.drawImage(img, 0, 0)

        this.backgroundImageBase64 = canvas.toDataURL('image/png')
        console.log('背景图片预加载完成')
      }

      img.onerror = () => {
        console.warn('背景图片加载失败，使用默认背景')
      }

      // 这里应该是实际的背景图片路径
      img.src = require('@/assets/email/email_background.png')
    },

    /**
     * @description 切换模式
     */
    switchMode(mode) {
      this.currentMode = mode
    },

    /**
     * @description 处理输入框聚焦
     */
    handleInputFocus(event) {
      const inputGroup = event.target.closest('.floating-input-group')
      if (inputGroup) {
        inputGroup.classList.add('focused')
      }
    },

    /**
     * @description 处理输入框失焦
     */
    handleInputBlur(event) {
      const inputGroup = event.target.closest('.floating-input-group')
      if (inputGroup) {
        inputGroup.classList.remove('focused')
      }
    },

    /**
     * @description 处理导出
     */
    handleExport(format) {
      this.isExporting = true
      this.exportStatus = '正在扫描...'
      this.exportToJpgWithFormat(format)
    },

    /**
     * @description 触发实时更新动画
     */
    triggerUpdateAnimation() {
      // 防抖处理，避免频繁触发
      if (this.updateTimer) {
        clearTimeout(this.updateTimer)
      }

      this.updateTimer = setTimeout(() => {
        this.isUpdating = true

        // 200ms后取消更新状态
        setTimeout(() => {
          this.isUpdating = false
        }, 200)
      }, 50) // 50ms防抖延迟
    },

    /**
     * @description 上传前验证
     */
    handleBeforeUpload(file) {
      const isImage = /\.(jpg|jpeg|png|gif|bmp|webp)$/i.test(file.name)
      const isText = /\.(txt|json|xml|csv|html|md)$/i.test(file.name) || file.type.startsWith('text/')
      const isValidFile = isImage || isText
      const isLt2M = file.size / 1024 / 1024 < 2

      if (!isValidFile) {
        this.$message.error('请上传图片文件(JPG/PNG)或文本文件(TXT/JSON等)')
        return false
      }
      if (!isLt2M) {
        this.$message.error('上传文件大小不能超过 2MB!')
        return false
      }
      return true
    },

    /**
     * @description 自定义上传处理
     */
    handleCustomUpload(param) {
      const file = param.file

      // 检查是否是图片文件
      if (file.type.startsWith('image/')) {
        // 检查是否可能是二维码图片（通过文件名或让用户选择）
        this.processImageUpload(file)
      } else {
        // 非图片文件，生成二维码
        this.generateQRCodeFromFile(file)
      }
    },

    /**
     * @description 处理图片上传
     */
    async processImageUpload(file) {
      try {
        const reader = new FileReader()
        reader.onload = async(e) => {
          const imageDataURL = e.target.result

          // 直接为上传的图片添加Logo
          try {
            this.$message.info('正在为二维码添加Logo...')
            const qrWithLogo = await this.addLogoToQRCode(imageDataURL)
            this.formData.attachmentUrl = qrWithLogo
            this.$message.success('二维码Logo添加成功!')
            this.triggerUpdateAnimation()
          } catch (error) {
            console.error('添加Logo失败:', error)
            this.$message.error('添加Logo失败: ' + error.message)
            // 失败时直接使用原图
            this.formData.attachmentUrl = imageDataURL
            this.triggerUpdateAnimation()
          }
        }
        reader.onerror = () => {
          this.$message.error('图片上传失败!')
        }
        reader.readAsDataURL(file)
      } catch (error) {
        console.error('处理图片失败:', error)
        this.$message.error('处理图片失败!')
      }
    },

    /**
     * @description 从上传文件生成二维码
     */
    async generateQRCodeFromFile(file) {
      try {
        this.$message.info('正在生成二维码...')

        // 读取文件内容
        const content = await this.parseFileContent(file)

        if (!content) {
          this.$message.error('无法解析文件内容，请上传文本文件或输入链接')
          return
        }

        // 生成带logo的二维码
        const qrCodeDataURL = await this.generateQRCodeWithLogo(content)

        // 更新附件URL
        this.formData.attachmentUrl = qrCodeDataURL
        this.$message.success('二维码生成成功!')
        this.triggerUpdateAnimation()
      } catch (error) {
        console.error('生成二维码失败:', error)
        this.$message.error('生成二维码失败: ' + error.message)
      }
    },

    /**
     * @description 解析文件内容
     */
    parseFileContent(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader()

        reader.onload = (e) => {
          const content = e.target.result

          // 如果是文本文件，直接使用内容
          if (file.type.startsWith('text/')) {
            resolve(content.trim())
          } else if (file.name.includes('http') || content.includes('http')) {
            // 如果文件名包含网址特征，尝试解析
            // 提取URL
            const urlMatch = content.match(/https?:\/\/[^\s]+/i)
            if (urlMatch) {
              resolve(urlMatch[0])
            } else {
              resolve(content.trim())
            }
          } else {
            // 其他情况，使用文件名作为内容
            resolve(file.name)
          }
        }

        reader.onerror = () => {
          reject(new Error('文件读取失败'))
        }

        // 读取为文本
        reader.readAsText(file, 'UTF-8')
      })
    },

    /**
     * @description 为现有二维码图片添加Logo
     */
    async addLogoToQRCode(qrImageDataURL) {
      try {
        // 1. 加载二维码图片
        const qrImg = await this.loadImage(qrImageDataURL)

        // 2. 创建Canvas
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')
        canvas.width = qrImg.width
        canvas.height = qrImg.height

        // 3. 绘制原始二维码
        ctx.drawImage(qrImg, 0, 0)

        // 4. 加载并绘制logo
        const logoImg = await this.loadImage(require('@/assets/email/logocenter.png'))

        // 计算logo尺寸（调整到23%，平衡可见性和扫描性）
        const logoSize = Math.min(canvas.width, canvas.height) * 0.23
        const logoX = (canvas.width - logoSize) / 2
        const logoY = (canvas.height - logoSize) / 2

        // 绘制白色圆形背景（让logo更突出且不影响扫描）
        const bgSize = logoSize + 12
        const bgX = (canvas.width - bgSize) / 2
        const bgY = (canvas.height - bgSize) / 2

        ctx.fillStyle = '#FFFFFF'
        ctx.beginPath()
        ctx.arc(bgX + bgSize / 2, bgY + bgSize / 2, bgSize / 2, 0, 2 * Math.PI)
        ctx.fill()

        // 绘制logo（保持原比例）
        ctx.drawImage(logoImg, logoX, logoY, logoSize, logoSize)

        // 5. 返回处理后的DataURL
        return canvas.toDataURL('image/png', 0.9)
      } catch (error) {
        throw new Error('Logo嵌入失败: ' + error.message)
      }
    },

    /**
     * @description 生成带logo的二维码（从文本内容）
     */
    async generateQRCodeWithLogo(content) {
      try {
        // 1. 生成基础二维码到Canvas
        const qrCanvas = document.createElement('canvas')
        await QRCode.toCanvas(qrCanvas, content, {
          width: 200,
          margin: 2,
          color: {
            dark: '#054890',
            light: '#FFFFFF'
          }
        })

        // 2. 将Canvas转为DataURL，然后使用addLogoToQRCode方法
        const qrDataURL = qrCanvas.toDataURL('image/png')
        return await this.addLogoToQRCode(qrDataURL)
      } catch (error) {
        throw new Error('二维码生成失败: ' + error.message)
      }
    },

    /**
     * @description 加载图片
     */
    loadImage(src) {
      return new Promise((resolve, reject) => {
        const img = new Image()
        img.onload = () => resolve(img)
        img.onerror = () => reject(new Error('Logo图片加载失败'))
        img.src = src
      })
    },

    /**
     * @description 移除附件
     */
    removeAttachment() {
      this.formData.attachmentUrl = require('@/assets/email/testlogo.png')
      this.$message.success('已恢复默认图片')
      this.triggerUpdateAnimation()
    }

  }
}
</script>

<style scoped>
@import './styles.scss';
</style>
