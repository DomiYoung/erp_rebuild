<template>
  <div id="addAddress" class="addAddress">
    <!-- 收货地址的弹框 -->
    <el-dialog :visible.sync="visible" :append-to-body="true" :close-on-click-modal="false" title="收货地址" width="600px">
      <el-form ref="editAdressFormdata" :model="editAdressFormdata" :rules="rules">
        <el-row :gutter="10">
          <el-col :span="12">
            <el-form-item label="省" prop="province_name" label-width="100px">
              <el-select v-trim v-model="editAdressFormdata.province_name" placeholder="请选择省" style="width: 100%" @change="changeProvince()">
                <el-option v-for="item in provinceList" :key="item.region_id" :label="item.region_name" :value="item.region_name"/>
              </el-select>
            </el-form-item>

            <el-form-item label="市" prop="city_name" label-width="100px">
              <el-select v-trim v-model="editAdressFormdata.city_name" placeholder="请选择市" style="width: 100%" @change="changeCity()">
                <el-option v-for="item in cityList" :key="item.region_id" :label="item.region_name" :value="item.region_name"/>
              </el-select>
            </el-form-item>
            <el-form-item label="区/县" prop="county_name" label-width="100px">
              <el-select v-trim v-model="editAdressFormdata.county_name" placeholder="请选择区/县" style="width: 100%">
                <el-option v-for="item in countyList" :key="item.region_id" :label="item.region_name" :value="item.region_name"/>
              </el-select>
            </el-form-item>
            <!-- <el-form-item label="区/县" prop="county_name" label-width="100px">
          <el-select v-trim v-model="editAdressFormdata.county_name" placeholder="请选择区/县" style="width: 100%">
            <el-option v-for="item in countyList" :key="item.region_id" :label="item.region_name" :value="item.region_id"></el-option>
          </el-select>
        </el-form-item> -->
            <el-form-item label="详情地址" prop="detail_address" label-width="100px">
              <el-input v-trim v-model="editAdressFormdata.detail_address" placeholder="请输入收件人详情地址" clearable />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="" prop="identification_address" label-width="30px">
              <span>智能地址识别</span>
              <el-input
                :rows="10"
                v-trim v-model="editAdressFormdata.identification_address"
                type="textarea"
                placeholder="粘贴如“上海市浦东新区盛夏路500号”的信息，可智能识别姓名、电话、地址。"
              />
            </el-form-item>
            <div style="width: 100%; height: 29px; text-align: right">
              <el-button v-waves type="success" round icon="el-icon-data-analysis" @click="handleReceiverBlur">智能识别填写</el-button>
            </div>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="visible = false">取 消</el-button>
        <el-button type="primary" @click="submit()">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { GetRegionList } from '@/api/common'
import { deepClone } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import {
  GetRelatedInfo // 搜索店铺信息
} from '@/api/blackList/BlacklistManagement'
export default {
  name: 'AddAddress',
  components: {
    // 组件的引用
  },
  directives: { waves },
  props: {
    // 父辈向子辈传参
    row: {
      type: Object,
      default: Object
    }
  },
  data() {
    return {
      visible: false,
      editAdressFormdata: {
        province_name: '',
        city_name: '',
        county_name: '',
        region_name: '',
        province_id: '',
        city_id: '',
        county_id: '',
        detail_address: ''
      },
      // editAdressFormdata: {},
      provinceList: [], // 省
      cityList: [], // 市
      countyList: [], // 县
      list1: [],
      list2: [],
      address: [],
      rules: {
        detail_address: [{ required: true, message: '请输入收件人详情地址', trigger: 'blur' }],
        province_name: [
          { required: true, message: '请选择省', trigger: 'change' } // receiver_province
        ],
        city_name: [
          { required: true, message: '请选择市', trigger: 'change' } // receiver_city
        ],
        county_name: [
          { required: true, message: '请选择区/县', trigger: 'change' } // receiver_district
        ]
      }
    }
  },
  computed: {
    // 计算属性
  },
  watch: {
    // 监测变化
  },
  created() {
    // 实例被创建之后时干些事情
    // this.getInfo()
  },
  mounted() {
    // 页面进入时加载内容时干些事情
    this.visible = true
    this.editAdressFormdata = deepClone(this.row)
    this.getInfo()
    // 拿到省份调用城市的接口
    setTimeout(() => {
      this.getProvinceCity()
    }, 500)
    setTimeout(() => {
      // 拿到城市调用区/县的接口
      this.getCityCountry()
    }, 1000)
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  methods: {
    // 方法
    // submit() {},
    // 自动解析按钮
    async handleReceiverBlur() {
      const content = this.smartParse(this.editAdressFormdata.identification_address)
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
      const province_id = this.provinceList.filter(item => item.region_name === province)[0].region_id
      // let province = province
      // 获取市
      let city_id = null
      await GetRegionList({ parent_id: province_id }).then(response => {
        if (response.data.res_status_code == 0) {
          this.cityList = response.data.res_content
          const city = content.city
          this.city = content.city
          city_id = city ? this.cityList.filter(item => item.region_name === city)[0].region_id : this.cityList[0].region_id
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      await GetRegionList({ parent_id: city_id }).then(response => {
        if (response.data.res_status_code == 0) {
          this.countyList = response.data.res_content
          const county = content.county
          const county_id = county ? this.countyList.filter(item => item.region_name === county)[0].region_id : this.countyList[0].region_id
          // this.$set(this.form, 'receiver_name', content.name)
          // this.$set(this.form, 'receiver_phone', content.phone)
          this.$set(this.editAdressFormdata, 'province_name', province)
          this.$set(this.editAdressFormdata, 'city_name', this.city)
          this.$set(this.editAdressFormdata, 'county_name', county)
          this.$set(this.editAdressFormdata, 'detail_address', content.address)
          // this.$set(this.form, 'receiver_zip', content.zipCode)
          // this.$refs['editAdressRuleForm'].clearValidate()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    submit() {
      this.$refs['editAdressFormdata'].validate(valid => {
        if (valid) {
          this.address = this.editAdressFormdata.province_name + this.editAdressFormdata.city_name + this.editAdressFormdata.county_name + this.editAdressFormdata.detail_address
          const params = {
            blacklist_type: 4,
            blacklist_type_detail:
              this.editAdressFormdata.province_name + this.editAdressFormdata.city_name + this.editAdressFormdata.county_name + this.editAdressFormdata.detail_address
          }
          GetRelatedInfo(params).then(res => {
            if (res.data.res_status_code == 0) {
              this.list = res.data.res_content.res_content
              if (this.list.length !== 0) {
                // 有其他信息
                this.other_flag = 1
                // 这里面是有其他信息的
                const content =
                  this.editAdressFormdata.province_name + this.editAdressFormdata.city_name + this.editAdressFormdata.county_name + this.editAdressFormdata.detail_address
                this.$confirm('您所添加的"' + content + '"的收货地址有其他信息可以设置，请确认是否添加其他信息', '提示', {
                  distinguishCancelAndClose: true,
                  confirmButtonText: '去添加',
                  cancelButtonText: '不添加',
                  type: 'warning'
                })
                  .then(() => {
                    /**
                     *  这一步操作是把勾选上的所有信息都回填到信息列表中，采用 push 数据的方法
                     */
                    // this.addAll_flag = 1
                    // this.$emit('transData', this.list)
                    // this.visible = false
                    this.addAll_flag = 1
                    this.list1 = []
                    this.list2 = []
                    this.chunkAddress(this.list).forEach(item => {
                      this.list1.push(item)
                    })
                    // 根据两个字段进行去重
                    // this.list1 = this.dupRemoval(this.list1)
                    this.list1.forEach(item => {
                      if (item.receiver_address === this.address) {
                        this.list2.push(item)
                      }
                    })
                    this.$emit('transData', this.list2)
                    this.visible = false
                  })
                  .catch(action => {
                    if (action === 'cancel') {
                      /**
                       *   在这里操作是把当前页面选中的内容仅添加店铺信息，其他信息不做回填
                       *   采用替换数据的方法
                       */
                      // // this.$emit('addAll_flag', 0)

                      // this.addAll_flag = 0
                      // this.$emit('transData', this.list)
                      // this.visible = false

                      this.addAll_flag = 0
                      this.list1 = []
                      this.list2 = []
                      this.chunkAddress(this.list).forEach(item => {
                        this.list1.push(item)
                      })
                      // 根据两个字段进行去重
                      // this.list1 = this.dupRemoval(this.list1)
                      this.list1.forEach(item => {
                        if (item.receiver_address === this.address) {
                          this.list2.push(item)
                        }
                      })
                      this.$emit('transData', this.list2)
                      this.visible = false
                    }
                  })
              } else {
                /**
                 * 如果没有其他信息就直接把该条数据插入到父组件的表格中
                 *  other_flag 0  没有其他信息
                 *  other_flag 1  有其他信息
                 */
                this.other_flag = 0
                const params = {
                  receiver_address:
                    this.editAdressFormdata.province_name + this.editAdressFormdata.city_name + this.editAdressFormdata.county_name + this.editAdressFormdata.detail_address,
                  province_name: this.editAdressFormdata.province_name,
                  city_name: this.editAdressFormdata.city_name,
                  county_name: this.editAdressFormdata.county_name,
                  detail_address: this.editAdressFormdata.detail_address

                  //            province_name: '',
                  // city_name: '',
                  // county_name: '',
                }
                this.$emit('transData', params)
                this.visible = false
              }
            }
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    chunkAddress(list) {
      var newList = []
      for (let i = 0; i < list.length; i++) {
        if (list[i].receiver_address) {
          if (list[i].receiver_address.split(',').length > 1) {
            var a = list[i].receiver_address.split(',')
            for (let j = 0; j < a.length; j++) {
              const item = this.deepClone(list[i])
              item.receiver_address = a[j]
              newList.push(item)
            }
          } else {
            newList.push(list[i])
          }
        }
      }
      return newList
    },
    deepClone(obj) {
      const objClone = Array.isArray(obj) ? [] : {}
      if (obj && typeof obj === 'object') {
        for (const key in obj) {
          if (obj[key] && typeof obj[key] === 'object') {
            objClone[key] = deepClone(obj[key])
          } else {
            objClone[key] = obj[key]
          }
        }
      }
      return objClone
    },
    /**
     * @description: 初始化数据
     * @param {type}
     * @return:
     */
    async getInfo() {
      await this.getProvince()
    },
    /**
     * @description: 查询省
     * @param {type}
     * @return:
     */
    getProvince() {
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
    /**
     * @description: 选择省
     * @param {type}
     * @return:
     */
    changeProvince() {
      this.getProvinceCity()
    },

    getProvinceCity() {
      this.editAdressFormdata.receiver_city = ''
      this.editAdressFormdata.receiver_district = ''
      if (!this.editAdressFormdata.province_name) return
      this.provinceList.forEach(item => {
        if (this.editAdressFormdata.province_name === item.region_name) {
          this.editAdressFormdata.province_id = item.region_id
        }
      })

      GetRegionList({ parent_id: this.editAdressFormdata.province_id }).then(response => {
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
    /**
     * @description: 选择市
     * @param {type}
     * @return:
     */
    changeCity() {
      this.getCityCountry()
    },
    /**
     * @description: 获取市 区县相关
     * @param {*}
     * @return {*}
     */
    getCityCountry() {
      this.editAdressFormdata.receiver_district = ''
      if (!this.editAdressFormdata.city_name) return
      this.cityList.forEach(item => {
        if (this.editAdressFormdata.city_name === item.region_name) {
          this.editAdressFormdata.city_id = item.region_id
        }
      })

      GetRegionList({ parent_id: this.editAdressFormdata.city_id }).then(response => {
        if (response.data.res_status_code == 0) {
          this.countyList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }
  }
}
</script>
<style scoped lang='scss'>
</style>
