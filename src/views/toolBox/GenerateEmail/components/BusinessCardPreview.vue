<template>
  <!-- 商务名片预览 -->
  <div
    ref="businessCardPreview"
    class="business-card"
    :class="{ 'card-3d-hover': isHovering, 'printing': isPrinting }"
    :style="cardTransformStyle"
  >
    <!-- 商务名片内容 -->
    <div class="business-card-content">
      <!-- 顶部Logo区域 -->
      <div class="card-header-section">
        <div class="card-logo-area">
          <img src="@/assets/email/logo_place.png" alt="GENCA" class="card-main-logo" />
          <div class="card-brand-text">
            <div class="card-brand-name">GENCA 缙嘉</div>
            <div class="card-slogan">让美触手可及<br />Connecting Beauty</div>
          </div>
        </div>
      </div>

      <!-- 中间姓名职位区域 -->
      <div class="card-identity-section">
        <h2 class="card-name">
          <span class="card-name-chinese">{{ signature.nameChinese || '王霞' }}</span>
          <span class="card-name-separator"> / </span>
          <span class="card-name-english">{{ signature.nameEnglish || 'MAGGIE' }}</span>
        </h2>
        <div class="card-title-chinese">{{ signature.titleChinese || '集团创始人&CEO' }}</div>
        <div class="card-title-english">{{ signature.titleEnglish || 'Founder&CEO' }}</div>
      </div>

      <!-- 联系信息区域 -->
      <div class="card-contact-section">
        <div class="card-contact-item">
          <span class="card-phone">{{ fullPhoneNumber }}</span>
        </div>
        <div class="card-contact-item">
          <span class="card-email">{{ signature.emailUser || 'maggie' }}{{ signature.emailDomain || '@shjinjia.com.cn' }}</span>
        </div>
        <div class="card-contact-item">
          <span class="card-address-chinese">{{ signature.addressChinese || '中国上海市浦东新区盛夏路500号1号楼4楼' }}</span>
        </div>
        <div class="card-contact-item">
          <span class="card-address-english">{{ signature.addressEnglish || '4F,Building 1,No. 500,Shengxia Road, Pudong,Shanghai,China' }}</span>
        </div>
        <div class="card-contact-item">
          <span class="card-website">{{ signature.website || 'https://www.shjinjia.com.cn/' }}</span>
        </div>
      </div>

      <!-- 二维码区域 -->
      <div class="card-qr-section">
        <img src="@/assets/email/qr_code.png" alt="QR Code" class="card-qr-code" />
      </div>

      <!-- 底部合作伙伴 -->
      <div class="card-partners-section">
        <img src="@/assets/email/logo_brand.png" alt="Partners" class="card-partners" />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BusinessCardPreview',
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
