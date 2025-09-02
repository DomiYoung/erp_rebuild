<!--
 * @Author: etong
 * @Date: 2021-06-23 10:50:21
 * @LastEditTime: 2022-11-03 15:37:10
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\JjSmartParse\index.vue
 * Think first, Program later
-->
<template>
  <div>
    <el-container>
      <el-header class="height100">
        <slot name="header">
          <el-button v-waves type="success" round icon="el-icon-data-analysis" @click="handleReceiverBlur">智能识别填充</el-button>
        </slot>
      </el-header>
      <el-main>
        <el-input
          v-trim
          :rows="10"
          v-model="identification_address"
          type="textarea"
          placeholder="粘贴如“张三，13812345678，上海市浦东新区盛夏路500号”的信息，可智能识别姓名、电话、地址。" />
      </el-main>
      <el-footer>
        <slot name="footer" ></slot>
      </el-footer>
    </el-container>

  </div>
</template>

<script>
import {
  GetRegionList
} from '@/api/common'
import waves from '@/directive/waves' // Waves directive

export default {
  name: 'JjSmartParse',
  components: {
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      provinceList: [],
      cityList: [],
      countyList: [],
      identification_address: ''
    }
  },
  computed: {},
  watch: {},
  created() {
    // 如何判断接口是否已经调取过了
    this.getProvinceList()
  },
  mounted() {

  },
  destroyed() {},
  methods: {
    /**
     * @description: 获取省列表
     * @param {type}
     * @return {type}
     */
    getProvinceList() {
      // 查询省
      GetRegionList({ parent_id: '1' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.provinceList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 解析回调
     * @param {*}
     * @return {*}
     */
    handleCb(data) {
      let cpData = {}
      cpData = Object.assign({}, data)
      this.$emit('handleCb', cpData)
    },
    /**
     * @description: 将含有冒号的信息 转成字符串拼接的信息
     * @param {*}
     * @return {*}
     */
    convertAddress(data) {
      let address = ''
      let phone = ''
      let name = ''
      let quKey = ''
      let detailAddressKey = ''
      const obj = data.split(/[\n]/).reduce((pre, cur) => {
        const arr = cur.split(':')
        const key = arr[0]
        const val = arr[1]
        pre[key] = val.trim()
        return pre
      }, {})
      for (const key in obj) {
        if (key.indexOf('人') >= 0 || key.indexOf('名') >= 0) {
          name = obj[key]
        } else if (key.indexOf('号') >= 0 || key.indexOf('机') >= 0) {
          phone = obj[key]
        } else if (key.indexOf('区') >= 0) {
          quKey = key
        } else if (key.indexOf('址') >= 0) {
          detailAddressKey = key
        }
        if (Object.keys(obj).length > 3) {
          address = obj[quKey] + obj[detailAddressKey]
        } else {
          address = obj[quKey] || obj[detailAddressKey]
        }
      }

      return `${address},${name},${phone}`
    },

    /**
     * @description: 自动解析
     * @param {*}
     * @return {*}
     */
    async handleReceiverBlur() {
      const identification_address = this.identification_address.replace(/：/gi, ':').replace(/，/gi, ',')
      const isContainColon = identification_address.indexOf(':')
      const address = isContainColon >= 0 ? this.convertAddress(identification_address) : this.identification_address
      const content = this.smartParse(
        address
      )
      if (!content.hasOwnProperty('province') || !content.hasOwnProperty('county') || !content.hasOwnProperty('city')) {
        return this.$message({
          type: 'error',
          message: '解析失败，请自行选择收货地址'
        })
      }
      let province = content.province
      switch (province) {
        case '上海市':
          province = '上海'
          break
        case '北京市':
          province = '北京'
          break
        case '天津市':
          province = '天津'
          break
        case '重庆市':
          province = '重庆'
          break
        default:
          break
      }
      if (!province) {
        return
      }
      const province_id = this.provinceList.filter(
        item => item.region_name === province
      )[0].region_id
      // 获取市
      let city_id = null
      await GetRegionList({ parent_id: province_id }).then(response => {
        if (response.data.res_status_code === '0') {
          this.cityList = response.data.res_content
          const city = content.city
          city_id = city
            ? this.cityList.filter(item => item.region_name === city)[0]
              .region_id
            : this.cityList[0].region_id
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      await GetRegionList({ parent_id: city_id }).then(response => {
        if (response.data.res_status_code === '0') {
          this.countyList = response.data.res_content
          const { name = '', phone = '', city = '', county = '', zipCode = '', address = '' } = content
          const county_id = county
            ? this.countyList.filter(item => item.region_name === county)[0]
              .region_id
            : this.countyList[0].region_id
          const cbData = {
            name, // 姓名
            phone, // 电话
            province, // 省
            city, // 市
            county, // 区
            province_id, // 省id
            city_id, // 市id
            county_id, // 区id
            address, // 详细地址
            zipCode // 邮编
          }
          this.$emit('handleCb', cbData)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
  .height100 {
    height: 100%!important
  }
</style>
