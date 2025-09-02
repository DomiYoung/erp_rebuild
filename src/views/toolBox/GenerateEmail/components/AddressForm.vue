<template>
  <el-card class="form-card" shadow="hover">
    <div slot="header" class="card-header">
      <div class="card-header-icon">
        <i class="el-icon-location"></i>
      </div>
      <div class="card-header-text">
        <span class="card-title">地址信息</span>
      </div>
    </div>
    <el-form :model="localSignature" label-width="100px" class="custom-form">
      <el-form-item label="预设地址">
        <el-select
          v-model="selectedAddress"
          placeholder="选择预设地址或手动输入"
          size="medium"
          clearable
          style="width: 100%"
          @change="handleAddressSelect"
        >
          <el-option
            v-for="address in addressOptions"
            :key="address.name"
            :label="address.name"
            :value="address.name"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="中文地址">
        <el-input
          :value="localSignature.addressChinese"
          type="textarea"
          placeholder="请先选择预设地址"
          :rows="4"
          resize="none"
          size="medium"
          readonly
        />
      </el-form-item>
      <el-form-item label="英文地址">
        <el-input
          :value="localSignature.addressEnglish"
          type="textarea"
          placeholder="请先选择预设地址"
          :rows="4"
          resize="none"
          size="medium"
          readonly
        />
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script>
export default {
  name: 'AddressForm',
  props: {
    signature: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      selectedAddress: '',
      addressOptions: [
        {
          name: '盛夏路总部',
          chinese: '中国上海市盛夏路500号1号楼4楼',
          english: '4F, Building 1, No. 500 Shengxia Rd, Pudong New Area, Shanghai, China'
        },
        {
          name: '嘉里城办公室',
          chinese: '中国上海市浦东新区芳甸路1155号嘉里城写字楼20楼',
          english: '17F&20F, Kerry Centre Office Tower, 1155 Fangdian Rd, Pudong New Area, Shanghai, China'
        },
        {
          name: '青浦研发中心',
          chinese: '中国上海市青浦区徐民路308弄10号楼',
          english: 'Building 10, Lane 308, Xumin Rd, Qingpu District, Shanghai, China'
        },
        {
          name: '德必创意园区',
          chinese: '中国上海市浦东新区芳华路139号B座103&106&111',
          english: '103&106&111, Block B, 139 Fanghua Rd, Pudong New Area, Shanghai, China'
        },
        {
          name: '无锡分公司',
          chinese: '中国江苏省无锡市惠山区智慧路22号中智科技园2栋6F',
          english: '6F, Building 2, 22 Zhihui Rd, Huishan District, Wuxi, Jiangsu, China'
        }
      ]
    }
  },
  computed: {
    localSignature: {
      get() {
        return this.signature
      },
      set(value) {
        this.$emit('update:signature', value)
      }
    }
  },
  methods: {
    handleAddressSelect(addressName) {
      if (addressName) {
        const selectedAddressInfo = this.addressOptions.find(addr => addr.name === addressName)
        if (selectedAddressInfo) {
          const updatedSignature = { 
            ...this.signature, 
            addressChinese: selectedAddressInfo.chinese,
            addressEnglish: selectedAddressInfo.english
          }
          this.$emit('update:signature', updatedSignature)
        }
      } else {
        // 清空选择时也清空地址
        const updatedSignature = { 
          ...this.signature, 
          addressChinese: '',
          addressEnglish: ''
        }
        this.$emit('update:signature', updatedSignature)
      }
    }
  }
}
</script>
