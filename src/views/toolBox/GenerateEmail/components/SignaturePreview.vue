<template>
  <!-- 邮件签名预览 -->
  <div
    ref="signaturePreview"
    class="signature-card"
    :class="{ 'card-3d-hover': isHovering, 'printing': isPrinting }"
    :style="cardTransformStyle"
  >
    <!-- 上部区域：姓名和职位 -->
    <div class="signature-header">
      <h3 class="signature-name">
        <span class="name-chinese">{{ signature.nameChinese || '缙嘉' }}</span>
        <span class="name-separator"> / </span>
        <span class="name-english">{{ signature.nameEnglish || 'GENCA' }}</span>
      </h3>
      <div class="logo-brand-container">
        <img src="@/assets/email/logo_brand.png" alt="" class="logo-brand-icon" />
      </div>
      <div class="contact-phone-container">
        <img src="@/assets/email/contact_phone.png" alt="" class="contact-phone-icon" />
      </div>
      <div class="contact-email-container">
        <img src="@/assets/email/contact_email.png" alt="" class="contact-email-icon" />
      </div>
      <div class="contact-poi-container">
        <img src="@/assets/email/contact_poi.png" alt="" class="contact-poi-icon" />
      </div>
      <div class="contact-web-container">
        <img src="@/assets/email/contact_web.png" alt="" class="contact-web-icon" />
      </div>
      <div class="logo-place-container">
        <img src="@/assets/email/logo_place.png" alt="" class="logo-place-icon" />
      </div>
      <p class="signature-title-chinese">{{ signature.titleChinese || '缙嘉集团 / 品牌全球化' }}</p>
      <p class="signature-title-english">{{ signature.titleEnglish || 'Jinjia Group / IT Center' }}</p>
    </div>

    <!-- 下部区域：联系方式 -->
    <div class="signature-contact">
      <!-- 第一行：电话和邮箱 -->
      <div class="contact-row contact-row-1">
        <div class="contact-item contact-phone">
          <span>{{ fullPhoneNumber }}</span>
        </div>
        <div class="contact-item contact-email">
          <span><span class="email-user">{{ signature.emailUser || 'yangtao' }}</span><span class="email-domain">{{ signature.emailDomain || '@shjinjia.com.cn' }}</span></span>
        </div>
      </div>

      <!-- 第二行：网址 -->
      <div class="contact-row contact-row-2">
        <div class="contact-item contact-website">
          <span>{{ signature.website || 'www.shjinjia.com.cn' }}</span>
        </div>
      </div>

      <!-- 第三行：地址 -->
      <div class="contact-row contact-row-3">
        <div class="contact-item contact-address">
          <div class="address-chinese">{{ signature.addressChinese || '中国上海市浦东新区盛夏路500号1号楼4楼' }}</div>
          <div class="address-english">{{ signature.addressEnglish || '4th Floor, Building 1, No. 500, Shengxia Road, Pudong New Area, Shanghai, China' }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SignaturePreview',
  props: {
    signature: {
      type: Object,
      required: true
    },
    fullPhoneNumber: {
      type: String,
      required: true
    },
    isHovering: {
      type: Boolean,
      default: false
    },
    isPrinting: {
      type: Boolean,
      default: false
    },
    cardTransformStyle: {
      type: Object,
      default: () => ({})
    }
  }
}
</script>
