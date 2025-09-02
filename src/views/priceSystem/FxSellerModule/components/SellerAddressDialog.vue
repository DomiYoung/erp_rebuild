<template>
  <el-dialog
    :visible.sync="dialogVisible"
    :append-to-body="true"
    :close-on-click-modal="false"
    :title="title"
    width="800px"
  >
    <el-form ref="formdata" :model="formdata" :rules="rules" label-position="right" label-width="120px">
      <el-row>
        <el-col :span="14">
          <el-col :span="24">
            <el-form-item label="收件人姓名" prop="receive_person">
              <el-input v-model="formdata.receive_person" v-trim placeholder="请输入" clearable />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="收件人电话" prop="phone_number">
              <el-input v-model="formdata.phone_number" v-trim placeholder="请输入" clearable />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item prop="receiver_area" label="省市区">
              <AreaCascaderSelect
                :selected-value.sync="formdata.receiver_area"
                :using-external-data-sources="true"
                :options="areaCascaderSelectOptions"
                @changeAreaCascader="(value) => changeAreaCascader(value, formdata)"
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="收件详细地址" prop="detail_address">
              <el-input v-model="formdata.detail_address" v-trim placeholder="请输入" clearable />
            </el-form-item>
          </el-col>
        </el-col>
        <el-col :span="10">
          <el-form-item prop="identification_address" label-width="25px">
            <el-input
              v-model="originalAddress"
              v-trim
              :rows="7"
              type="textarea"
              placeholder="粘贴如'张三，13812345678，上海市浦东新区盛夏路500号'的信息，可智能识别姓名、电话、地址。"
            />
          </el-form-item>
          <div class="text-right">
            <el-button class="primary-btn" type="primary" :loading="parseLoading" @click="handleAddressParse">自动解析地址</el-button>
          </div>
        </el-col>
      </el-row>
    </el-form>
    <span slot="footer">
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button :loading="loading" type="primary" @click="handleSubmit">确认</el-button>
    </span>
  </el-dialog>
</template>

<script>
import { deepClone } from '@/utils/index'
import { ResolveAddress } from '@/api/ypOrder/sampleApplicationApi'
import AreaCascaderSelect from '@/components/AreaCascaderSelect'

export default {
  name: 'SellerAddressDialog',
  components: {
    AreaCascaderSelect
  },
  props: {
    // 省市区级联菜单数据源
    areaCascaderSelectOptions: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      dialogVisible: false,
      dialogType: 'add', // add or edit
      formdata: {
        receive_person: '',
        phone_number: '',
        receiver_area: [],
        detail_address: '',
        province_id: '',
        city_id: '',
        county_id: '',
        remark: ''
      },
      title: '',
      loading: false,
      parseLoading: false,
      originalAddress: '',
      rules: {
        receive_person: [
          { required: true, message: '收件人姓名不能为空', trigger: ['blur', 'change'] },
          { pattern: /^[\u4e00-\u9fa5a-zA-Z0-9\n]+$/, message: '收件人姓名只能输入中文、英文和数字', trigger: ['blur'] }
        ],
        phone_number: [
          { required: true, message: '收件人电话不能为空', trigger: ['blur', 'change'] },
          { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号', trigger: ['blur'] }
        ],
        receiver_area: [{ required: true, message: '省市区不能为空', trigger: 'change' }],
        detail_address: [
          { required: true, message: '详细地址不能为空', trigger: ['blur', 'change'] },
          { pattern: /^[\u4e00-\u9fa5a-zA-Z0-9\-\/\s()（）]+$/, message: '地址只能包含中文、英文、数字、空格和常见符号', trigger: ['blur'] }
        ],
        remark: [
          { max: 200, message: '备注长度不能超过 200 个字符', trigger: ['blur', 'change'] },
          {
            validator: (rule, value, callback) => {
              const emojiRegex = /[\uD800-\uDFFF]|[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F700}-\u{1F77F}]|[\u{1F900}-\u{1F9FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/gu
              if (emojiRegex.test(value)) {
                callback(new Error('备注不能包含表情符号'))
              } else {
                callback()
              }
            },
            trigger: ['blur', 'change']
          }
        ]
      }
    }
  },
  methods: {
    handleOpen(type, row) {
      this.dialogVisible = true
      this.title = type === 'add' ? '添加联系人' : '编辑联系人'
      if (type === 'add') {
        this.formdata = {
          receive_person: '',
          phone_number: '',
          receiver_area: [],
          detail_address: '',
          province_id: '',
          city_id: '',
          county_id: '',
          remark: ''
        }
        this.originalAddress = ''
        // 重置表单
        this.$refs['formdata'] && this.$refs['formdata'].resetFields()
      } else if (type === 'edit' && row) {
        this.formdata = deepClone(row)
        // 组装省市区级联数据
        const { county_id, city_id, province_id } = this.formdata
        if (county_id > 0 && city_id > 0 && province_id > 0) {
          this.$set(this.formdata, 'receiver_area', [province_id, city_id, county_id])
        } else {
          this.$set(this.formdata, 'receiver_area', [])
        }
      }
    },

    /**
     * @description: 触发省市区的级联菜单
     */
    changeAreaCascader(value, formdata) {
      const [provinceId, cityId, districtId] = value
      formdata.receiver_province_id = provinceId || ''
      formdata.receiver_city_id = cityId || ''
      formdata.receiver_district_id = districtId || ''
    },

    /**
     * @description: 智能地址识别填写
     */
    async handleAddressParse() {
      if (!this.originalAddress) {
        return this.$message.warning('请先输入地址信息')
      }
      this.parseLoading = true
      try {
        const response = await ResolveAddress({ text: this.originalAddress })
        if (response.data.res_status_code === '0') {
          const { receiver_name, receiver_mobile, receiver_address, receiver_province_id, receiver_city_id, receiver_district_id } = response.data.res_content
          this.$set(this.formdata, 'receive_person', receiver_name)
          this.$set(this.formdata, 'phone_number', receiver_mobile)
          this.$set(this.formdata, 'detail_address', receiver_address)
          this.$set(this.formdata, 'province_id', receiver_province_id)
          this.$set(this.formdata, 'city_id', receiver_city_id)
          this.$set(this.formdata, 'county_id', receiver_district_id)

          if (receiver_province_id > 0 && receiver_city_id > 0 && receiver_district_id > 0) {
            this.$set(this.formdata, 'receiver_area', [receiver_province_id, receiver_city_id, receiver_district_id])
          } else {
            this.$set(this.formdata, 'receiver_area', [])
          }
          this.originalAddress = '' // 清空原始地址输入框
        } else {
          this.$message.error(response.data.res_message)
        }
      } catch (error) {
        this.$message.error('地址解析失败，请稍后重试')
      } finally {
        this.parseLoading = false
      }
    },

    /**
     * @description: 点击保存
     */
    handleSubmit() {
      this.$refs['formdata'].validate(valid => {
        if (!valid) {
          return
        }
        const { province_id, city_id, county_id } = this.formdata
        const { provinceName, cityName, districtName } = this.getRegionNames(this.areaCascaderSelectOptions, province_id, city_id, county_id)
        this.$set(this.formdata, 'receiver_area', `${provinceName} / ${cityName} / ${districtName}`)

        this.loading = true
        try {
          const formdataClone = deepClone(this.formdata)
          this.$emit('submit', formdataClone)
          this.dialogVisible = false
        } catch (error) {
          this.$message.error('提交失败，请稍后重试')
        } finally {
          this.loading = false
        }
      })
    },

    // 获取省市区名称
    getRegionNames(regionList, provinceId, cityId, districtId) {
      let provinceName = ''
      let cityName = ''
      let districtName = ''

      // 找到省份
      const province = regionList.find(item => item.region_id === provinceId)
      if (province) {
        provinceName = province.region_name

        // 找到城市
        const city = province.children_list.find(item => item.region_id === cityId)
        if (city) {
          cityName = city.region_name

          // 找到区县
          const district = city.children_list.find(item => item.region_id === districtId)
          if (district) {
            districtName = district.region_name
          }
        }
      }

      return { provinceName, cityName, districtName }
    }
  }
}
</script>

<style lang="scss" scoped>
.text-right {
  text-align: right;
}
</style>
