<template>
  <div>
    <el-form
      ref="ruleForm"
      :model="formData"
      :rules="rules"
      :disabled="operation_type === 'view' && type === '2'"
      label-width="140px"
    >
      <el-row :gutter="10">
        <el-col :span="6">
          <el-form-item
            :class="calssCom('name_type')"
            label="主体属性"
            prop="name_type"
          >
            <div
              class="max-width"
              @mouseenter="mouseoverType('name_type')"
              @mouseleave="mouseleaveType('name_type')"
            >
              <div v-if="showFn('name_type')" class="tips">
                {{ changeObj["name_type"] }}
              </div>
              <el-select
                v-trim
                v-model="formData.name_type"
                :disabled="nameTypeDisable()"
                placeholder="主体属性"
                filterable
                clearable
              >
                <el-option
                  v-for="item in baseInfo.biz_customer_type"
                  :key="item.value"
                  :label="item.name"
                  :value="+item.value"
                />
              </el-select>
            </div>
          </el-form-item>
          <el-form-item
            :class="calssCom('nc_customer_no')"
            :rules="formData.name_type===3?[
              { required: true, message: '请输入NC编码', trigger: 'blur' },

            ]:[]"
            label="NC编码"
            prop="nc_customer_no"
          >
            <div
              class="max-width"
              @mouseenter="mouseoverType('nc_customer_no')"
              @mouseleave="mouseleaveType('nc_customer_no')"
            >
              <div v-if="showFn('nc_customer_no')" class="tips">
                {{ changeObj["nc_customer_no"] }}
              </div>
              <el-input
                v-model="formData.nc_customer_no "
                :disabled="Object.keys(changeObj).includes('nc_customer_no') || formData.name_type !== 3"
                clearable
                placeholder="请输入"
                filterable
                class="yellow-border"
              />
            </div>
          </el-form-item>
          <el-form-item
            v-show="!Number(formData.name_type)"
            :class="calssCom('legal_person_name')"
            label="法人姓名"
            prop="legal_person_name"
          >
            <div
              class="max-width"
              @mouseenter="mouseoverType('legal_person_name')"
              @mouseleave="mouseleaveType('legal_person_name')"
            >
              <div v-if="showFn('legal_person_name')" class="tips">
                {{ changeObj["legal_person_name"] }}
              </div>
              <el-input
                v-model="formData.legal_person_name "
                :disabled="Object.keys(changeObj).includes('legal_person_name')"
                clearable
                placeholder="请输入"
                filterable
                class="yellow-border"
              />
            </div>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item
            :class="calssCom('name')"
            label="主体名称"
            prop="name"
          >
            <div
              class="max-width"
              @mouseenter="mouseoverType('name')"
              @mouseleave="mouseleaveType('name')"
            >
              <div v-if="showFn('name')" class="tips">
                {{ changeObj["name"] }}
              </div>
              <el-input
                v-model="formData.name "
                :disabled="Object.keys(changeObj).includes('name')"
                clearable
                placeholder="请输入"
                filterable
                class="yellow-border"
                @change="changeName"
              />
            </div>
          </el-form-item>
          <el-form-item
            :class="calssCom('enterprises_type')"
            label="是否境外"
            prop="enterprises_type"
          >
            <div
              class="max-width"
              @mouseenter="mouseoverType('enterprises_type')"
              @mouseleave="mouseleaveType('enterprises_type')"
            >
              <div v-if="showFn('enterprises_type')" class="tips">
                {{ changeObj["enterprises_type"] }}
              </div>
              <el-select
                v-trim
                v-model="formData.enterprises_type"
                :disabled="Object.keys(changeObj).includes('enterprises_type')"
                placeholder="是否境外"
                filterable
                clearable
              >
                <el-option
                  v-for="item in baseInfo.common_bool"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value"
                />
              </el-select>
            </div>
          </el-form-item>
          <el-form-item
            v-show="!Number(formData.name_type)"
            :class="calssCom('type_dscrb')"
            label="公司类型"
            prop="type_dscrb"
          >
            <div
              class="max-width"
              @mouseenter="mouseoverType('type_dscrb')"
              @mouseleave="mouseleaveType('type_dscrb')"
            >
              <div v-if="showFn('type_dscrb')" class="tips">
                {{ changeObj["type_dscrb"] }}
              </div>
              <el-input
                v-model="formData.type_dscrb "
                :disabled="Object.keys(changeObj).includes('type_dscrb')"
                clearable
                placeholder="请输入"
                filterable
                class="yellow-border"
              />
            </div>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item
            :class="calssCom('company_type')"
            label="客商类型"
            prop="company_type"
          >
            <div
              class="max-width"
              @mouseenter="mouseoverType('company_type')"
              @mouseleave="mouseleaveType('company_type')"
            >
              <div v-if="showFn('company_type')" class="tips">
                {{ changeObj["company_type"] }}
              </div>
              <el-select
                v-trim
                v-model="formData.company_type"
                :disabled="Object.keys(changeObj).includes('company_type') ||Object.keys(changeObj).includes('category_list')"
                placeholder="客商类型"
                filterable
                clearable
              >
                <el-option
                  v-for="item in baseInfo.company_type"
                  :key="item.value"
                  :label="item.name"
                  :value="+item.value"
                />
              </el-select>
            </div>
          </el-form-item>
          <el-form-item
            :class="calssCom('registration_currency')"
            label="使用币种"
            prop="registration_currency"
          >
            <div
              class="max-width"
              @mouseenter="mouseoverType('registration_currency')"
              @mouseleave="mouseleaveType('registration_currency')"
            >
              <div v-if="showFn('registration_currency')" class="tips">
                {{ changeObj["registration_currency"] }}
              </div>
              <el-select
                v-trim
                v-model="formData.registration_currency"
                :disabled="Object.keys(changeObj).includes('registration_currency')"
                placeholder="使用币种"
                filterable
                clearable
              >
                <el-option
                  v-for="item in baseInfo.currency"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value"
                />
              </el-select>
            </div>
          </el-form-item>
          <el-form-item
            v-show="!Number(formData.name_type)"
            :class="calssCom('registration')"
            label="注册地"
            prop="registration"
          >
            <div
              class="max-width"
              @mouseenter="mouseoverType('registration')"
              @mouseleave="mouseleaveType('registration')"
            >
              <div v-if="showFn('registration')" class="tips">
                {{ changeObj["registration"] }}
              </div>
              <el-input
                v-model="formData.registration "
                :disabled="Object.keys(changeObj).includes('registration')"
                clearable
                placeholder="请输入"
                filterable
                class="yellow-border"
              />
            </div>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item
            v-if="formData.name_type !== 1"
            :class="calssCom('registration_no')"
            label="统一社会信用代码"
            prop="registration_no"
          >
            <div
              class="max-width"
              @mouseenter="mouseoverType('registration_no')"
              @mouseleave="mouseleaveType('registration_no')"
            >
              <div v-if="showFn('registration_no')" class="tips">
                {{ changeObj["registration_no"] }}
              </div>
              <el-input
                v-model="formData.registration_no"
                :disabled="Object.keys(changeObj).includes('registration_no')"
                clearable
                placeholder="请输入"
                filterable
                class="yellow-border"
              />
            </div>
          </el-form-item>
          <el-form-item
            v-else
            :class="calssCom('legal_person_id_card')"
            label="身份证"
            prop="legal_person_id_card"
          >
            <div
              class="max-width"
              @mouseenter="mouseoverType('legal_person_id_card')"
              @mouseleave="mouseleaveType('legal_person_id_card')"
            >
              <div v-if="showFn('legal_person_id_card')" class="tips">
                {{ changeObj["legal_person_id_card"] }}
              </div>
              <el-input
                v-model="formData.legal_person_id_card"
                :disabled="Object.keys(changeObj).includes('legal_person_id_card')"
                clearable
                placeholder="请输入"
                filterable
                class="yellow-border"
              />
            </div>
          </el-form-item>
          <el-form-item
            :class="calssCom('source_code')"
            label="来源系统"
            prop="source_code"
          >
            <div
              class="max-width"
              @mouseenter="mouseoverType('source_code')"
              @mouseleave="mouseleaveType('source_code')"
            >
              <div v-if="showFn('source_code')" class="tips">
                {{ changeObj["source_code"] }}
              </div>
              <el-select
                v-trim
                v-model="formData.source_code"
                disabled
                placeholder="来源系统"
                filterable
                clearable
              >
                <el-option
                  v-for="item in baseInfo.DataSource"
                  :key="item.value"
                  :label="item.name"
                  :value="+item.value"
                />
              </el-select>
            </div>
          </el-form-item>

          <el-form-item
            v-show="!Number(formData.name_type)"
            :class="calssCom('is_general_tax')"
            label="是否一般纳税人"
            prop="is_general_tax"
          >
            <div
              class="max-width"
              @mouseenter="mouseoverType('is_general_tax')"
              @mouseleave="mouseleaveType('is_general_tax')"
            >
              <div v-if="showFn('is_general_tax')" class="tips">
                {{ changeObj["is_general_tax"] }}
              </div>
              <el-select
                v-trim
                v-model="formData.is_general_tax"
                :disabled="Object.keys(changeObj).includes('is_general_tax')"
                placeholder="是否一般纳税人"
                filterable
                clearable
              >
                <el-option
                  v-for="item in baseInfo.common_bool"
                  :key="item.value"
                  :label="item.name"
                  :value="+item.value"
                />
              </el-select>
            </div>
          </el-form-item>

        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item
            v-show="!Number(formData.name_type)"
            :class="calssCom('period_start')"
            label="营业期限起"
            prop="period_start"
          >
            <div
              class="max-width"
              @mouseenter="mouseoverType('period_start')"
              @mouseleave="mouseleaveType('period_start')"
            >
              <div v-if="showFn('period_start')" class="tips">
                {{ changeObj["period_start"] }}
              </div>
              <!-- :picker-options="timeOption" -->
              <el-date-picker
                v-model="formData.period_start"
                :disabled="Object.keys(changeObj).includes('period_start')"
                type="date"
                value-format="yyyy-MM-dd"
                filterable
                clearable
                class="yellow-border width"
                placeholder="选择日期"/>
            </div>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item
            v-show="!Number(formData.name_type)"
            :class="calssCom('period_end')"
            label="营业期限止"
            prop="period_end"
          >
            <div
              class="max-width"
              @mouseenter="mouseoverType('period_end')"
              @mouseleave="mouseleaveType('period_end')"
            >
              <div v-if="showFn('period_end')" class="tips">
                {{ changeObj["period_end"] }}
              </div>
              <el-date-picker
                v-model="formData.period_end"
                :disabled="Object.keys(changeObj).includes('period_end')"
                type="date"
                value-format="yyyy-MM-dd"
                filterable
                clearable
                class="yellow-border width"
                placeholder="选择日期"/>
            </div>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item
            v-if="formData.company_type !== 1"
            :class="calssCom('category_list')"
            label="供应商类型"
            prop="category_list"
          >
            <div
              class="max-width"
              @mouseenter="mouseoverType('category_list')"
              @mouseleave="mouseleaveType('category_list')"
            >
              <div v-if="showFn('category_list')" class="tips">
                {{ changeObj["category_list"] }}
              </div>
              <el-select
                v-trim
                v-model="formData.category_list"
                :disabled="Object.keys(changeObj).includes('category_list')"
                placeholder="供应商类型"
                filterable
                multiple
                clearable
              >
                <el-option
                  v-for="item in baseInfo.supplierCategory"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value"
                />
              </el-select>
            </div>
        </el-form-item></el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item
            v-show="!Number(formData.name_type)"
            :class="calssCom('business_license')"
            label="营业执照上传"
            prop="business_license"
          >
            <div
              class="max-width"
              @mouseenter="mouseoverType('business_license')"
              @mouseleave="mouseleaveType('business_license')"
            >
              <div v-if="showFn('business_license')" class="tips">
                {{ changeObj["business_license"] }}
              </div>

              <template>
                <UploadFile id="logo" :is-allow="Object.keys(changeObj).includes('business_license') || !(operation_type === 'view' && +type === 2)" :files="formData.business_license" :accepted-files="'.jpg,.png'" :max-files="1" @changeFile="changeFile"/>
                <span v-show="operation_type === 'edit'" class="minuscolor fz-s mgl">请将营业执照放正，会自动识别主体信息 </span>
              </template>
              <template v-if="operation_type === 'view' && !formData.business_license">
                <span>暂无营业执照</span>
              </template>
            </div>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item v-if="formData.is_general_tax==1" :class="calssCom('qualification')" label="上传纳税人资质" prop="qualification">
            <div
              class="max-width"
              @mouseenter="mouseoverType('qualification')"
              @mouseleave="mouseleaveType('qualification')"
            >
              <div v-if="showFn('qualification')" class="tips">
                {{ changeObj["qualification"] }}
              </div>

              <div class="flex">
                <UploadFile id="logo1" :is-allow="Object.keys(changeObj).includes('qualification') || !(operation_type === 'view' && +type === 2)" :files="formData.qualification" :accepted-files="'.jpg,.png'" :max-files="1" @changeFile="changeFile1"/>
                <div>
                  <el-popover placement="right" width="800" trigger="hover">
                    <img :src="BASE_CDN_API+'/erpapi/Uploads/20200713/5ee310bcdafa119d8245119e795a3fb_d5cdbee2-e89f-4907-a825-498cbd2dfaa1.png'" />
                    <span slot="reference" class="minuscolor fz-s">图例</span>
                  </el-popover>
                  <el-link type="success" href="http://www.foochen.com/zty/ybnsr/yibannashuiren.html" style="line-height:16px;vertical-align: baseline;" target="_blank">查询链接</el-link>
                </div>
              </div>
            </div>
          </el-form-item>
        </el-col>

      </el-row>
      <el-collapse v-if="operation_type === 'view'&&!applyId" v-model="activeNames">
        <el-collapse-item name="1">
          <template slot="title">
            <div class="w100 title">
              <div class="green">收款账号信息</div>
            </div>
          </template>
          <CommonTable
            ref="commonTable"
            :list-loading="CommonListLoading"
            :list="formData.bank_account_list"
            :total="0"
            field-conf-method="NoPlatformAccount"/>

        </el-collapse-item>
        <el-collapse-item name="2">
          <template slot="title">
            <div class="w100 title">
              <div class="w100 title">
                <div class="green">联系方式信息</div>
              </div>
            </div>
          </template>
          <CommonTable
            ref="commonTable"
            :list-loading="CommonListLoading"
            :list="formData.contact_list"
            :total="0"
            field-conf-method="ContactsList"/>
        </el-collapse-item>
      </el-collapse>

    </el-form>
  </div>
</template>

<script>
import '@/styles/baseData/index.scss'
import { mouseoverType, mouseleaveType, filterObjKeys, getMasterBaseData, getChangeApplyCurrentFiled, getLockInfo } from '@/components/CommonMasterData/goodsFile.js'
import { GetBaseData } from '@/api/common'
import UploadFile from '@/components/UploadFile'
import CommonTable from '@/components/CommonTable'
import { deepClone } from '@/utils/index'

import {
  EexcuteDataSource
} from '@/api/system'
import {
  AnalysisImg
} from '@/api/stockcontrol'
import {
  GetCreditCodeByName
} from '@/api/customersManagement'
export default {
  name: 'Customer',
  components: {
    UploadFile,
    CommonTable
  },
  props: {
    type: {
      type: [String, Number],
      default: '2'
    },
    operation_type: {
      type: [String],
      default: ''
    },
    applyId: {
      type: [String, Number],
      default: ''
    }
  },
  data() {
    var validateIDCard = (rule, value, callback) => {
      // 根据formData.enterprises_type判断是否需要验证
      if (+this.formData.enterprises_type === 1) {
        callback()
        return
      }
      const reg = /^([0-9A-HJ-NPQRTUWXY]{2}\d{6}[0-9A-HJ-NPQRTUWXY]{10}|[1-9]\d{14})$/
      if (!reg.test(value)) {
        callback(new Error('请确认正确的企业信用代码'))
      } else {
        callback()
      }
    }
    var validateId = (rule, value, callback) => {
      const reg = /(^[1-9]\d{5}(18|19|([23]\d))\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$)|(^[1-9]\d{5}\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\d{2}$)/g
      if (value === '') {
        callback(new Error('请输入身份证号'))
      } else if (!reg.test(value)) {
        callback(new Error('请输入正确的身份证号'))
      } else {
        callback()
      }
    }
    return {
      show_name: false,
      CommonListLoading: false,
      BASE_CDN_API: process.env.BASE_CDN_API,
      formData: {
        bank_account_list: [],
        contact_list: [],
        name_type: 0,
        company_type: 1,
        source_code: 0
      },
      formdataObject: {
        id: this.$route.query.id,
        name: this.$route.query.name
      },
      rules: {
        name: [
          { required: true, message: '请填写主体名称', trigger: 'blur' }
        ],
        name_type: [
          { required: true, message: '请选择主体属性', trigger: 'blur' }
        ],
        company_type: [
          { required: true, message: '请选择客商类型', trigger: 'blur' }
        ],
        registration_no: [
          {
            required: true,
            message: '请填写统一社会信用代码',
            trigger: 'change'
          },
          { required: true, validator: validateIDCard, trigger: 'change' }
        ],
        legal_person_id_card: [
          {
            required: true,
            message: '请填写身份证',
            trigger: 'change'
          },
          { required: true, validator: validateId, trigger: 'change' }
        ],
        qualification: [
          { required: true, message: '请上传纳税人资质', trigger: 'blur' }
        ]
      },
      redList: [], // 红色标识
      mrpList: [],
      baseInfo: {},
      changeObj: {},
      changeObjRed: { },
      changeObjYellow: {},
      visible: {}, // 用于存储哪些字段应当显示
      activeNames: ['2', '1'],
      arrTransferInt: ['is_general_tax', 'name_type', 'company_type'],
      flag: this.$route.query.type,
      allList: []
      // timeOption: {
      //   disabledDate: date => {
      //     return date.getTime() <= new Date().getTime()
      //   }
      // }
    }
  },
  computed: {
    calssCom() {
      return function(key) {
        const class1 = this.redList.includes(key) ? 'red' : ''
        const class2 = (this.operation_type !== 'view' && Object.keys(this.changeObj).includes(key)) ? 'yellow' : ''
        return [class1, class2]
      }
    },
    borderCom() {
      return function(list, index) {
        return list.length === index + 1 ? '' : 'border'
      }
    },
    nameTypeDisable() {
      return function(value) {
        let flag = false
        if (+this.type === 1) {
          flag = false
        } else if (Object.keys(this.changeObj).includes('service_level') || this.formData.status !== 20) {
          flag = true
        }
        return flag
      }
    }
  },
  watch: {
    operation_type: {
      handler: function(newVal, oldVal) {
        if (newVal === 'view' && this.type === '2') {
          this.changeObj = this.changeObjRed
        }
        if (newVal === 'edit') {
          this.changeObj = this.filterObjKeys(this.changeObjYellow, this.redList)
        }
      },
      immediate: true,
      deep: true
    }
  },
  created() {
    this.initInfo()
  },
  methods: {
    mouseoverType,
    mouseleaveType,
    filterObjKeys,
    getMasterBaseData,
    getChangeApplyCurrentFiled,
    getLockInfo,
    deepClone,
    showFn(type, status) {
      return this.visible[type] || false
    },
    // 主题属性
    // nameTypeChange(val, type) {
    //   // 集团
    //   if (val === 3) {
    //     this.baseInfo.company_type = this.allList.filter(v => v.value !== '2')
    //   } else {
    //     // 个人和公司
    //     this.baseInfo.company_type = this.allList.filter(v => v.value === '1')
    //     this.formData.company_type = 1
    //   }
    // },
    // 主体数据切换清空数据
    clearableHandle() {
      this.formData.is_general_tax = ''
      this.formData.registration = ''
      this.formData.period_end = ''
      this.formData.type_dscrb = ''
      this.formData.period_start = ''
      this.formData.legal_person_name = ''
      this.formData.business_license = ''
    },
    initInfo() {
      /**
       * @description: 获取品牌
       * @param {*} name
       * @return {*}
       */
      GetBaseData({
        codetypes: 'biz_customer_type,company_type,common_bool,is_general_tax,currency,company_type_dscrb,DataSource,company_fund_bank_tbl,sex,supplierCategory'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
          // this.allList = deepClone(this.baseInfo.company_type)
          // this.nameTypeChange(this.formData.name_type, 1)
          // 初始化数据
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 获取下拉或者复选框组数据源
     * @param {*}
     * @return {*}
     */
    getAjaxOptions(query) {
      EexcuteDataSource({ data_source_code: 'company_fund_bank_tbl', keyword_value: query || '' }).then(response => {
        if (+response.data.res_status_code === 0) {
          const listData = response.data.res_content
          this.$set(this.baseInfo, 'company_fund_bank_tbl', [...listData])
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    },
    changeFile1(i) {
      this.$set(this.formData, 'qualification', i)
    },
    async initFormData(formData) {
      const obj = {}
      getLockInfo(formData.id, 5).then(res => {
        const changeArr = res.data.res_content
        changeArr.forEach(item => {
          const key = item.value
          this.changeObjYellow[key] = item.title
          if (key === 'category') {
            this.changeObjYellow['category_list'] = item.title
          }
        })
        if (this.applyId) {
        // 查询当前变更字段
          this.getChangeApplyCurrentFiled(this.applyId)
            .then(res => {
              this.redList = res.data.res_content.map(item => item.value)
              if (this.redList.includes('category')) {
                this.redList = this.redList.map(item => (item === 'category' ? 'category_list' : item))
              }
              const changeArr = res.data.res_content
              changeArr.forEach(item => {
                const key = item.value
                obj[key] = item.current_value
                this.changeObjRed[key] = item.title
                if (key === 'category') {
                  this.changeObjRed['category_list'] = item.title
                }
              })
              // 根据变更字段更新
              this.formData = { ...formData, ...obj }
              this.formatData()
            })
        } else {
          this.formData = formData
          this.formatData()
        }
      })
    },
    formatData() {
      this.arrTransferInt.forEach(key => {
        if (this.formData[key] && this.formData[key] !== null) {
          this.formData[key] = Number(this.formData[key])
        }
      })
      // 供应商类型处理
      if (this.formData.category) {
        this.formData.category_list = this.formData.category.split(',')
      }
      this.$emit('finish')
    },
    // 必填校验
    submitForm() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          // 客体属性非公司，情况相关数据
          if (Number(this.formData.name_type)) {
            this.clearableHandle()
          }
          if (this.formData.company_type === 1) {
            this.formData.category_list = []
          }
          this.$emit('saveCmtDetail', this.formData)
        } else {
          return false
        }
      })
    },
    /**
      * @description: 主体名称输入后，请求接口，查询此主体名称是否存在，如果存在，则填充其他字段
      * @param {*} i
      * @return {*}
      */
    changeName(i) {
      if (this.formData.name_type === 1) return false
      this.isExist = false
      if (!i) return false
      const { name_type, enterprises_type } = this.formData
      if (name_type < 1 && enterprises_type < 1) {
        this.GetCreditCodeByNameFn()
      }
    },
    /**
     * @description: 获取信用代码
     * @param {*}
     * @return {*}
     */
    GetCreditCodeByNameFn() {
      GetCreditCodeByName({
        name: this.formData.name,
        page_size: 20,
        page_no: 1
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$set(
            this.formData,
            'registration_no',
            res.data.res_content
          )
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).catch(() => {
      })
    },
    /**
     * @description: 获取图片信息 并填充内容
     * @param {*} i
     * @return {*}
     */
    changeFile(i) {
      this.$set(this.formData, 'business_license', i)
      if (i) {
        const loading = this.$loading({
          lock: true,
          text: '图片识别中，请耐心等待...',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)'
        })
        AnalysisImg({ input: i }).then(response => {
          loading.close()
          if (response.data.res_status_code == 0) {
            this.$set(
              this.formData,
              'registration_no',
              response.data.res_content.registration_no
            )
            this.$set(
              this.formData,
              'registration',
              response.data.res_content.registration
            )
            this.$set(
              this.formData,
              'type_dscrb',
              response.data.res_content.type_dscrb
            )
            this.$set(
              this.formData,
              'legal_person_name',
              response.data.res_content.legal_person_name
            )
            this.$set(
              this.formData,
              'period_start',
              response.data.res_content.period_start
            )
            this.$set(
              this.formData,
              'period_end',
              response.data.res_content.period_end
            )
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
}
</script>

<style lang="scss" scoped>
.width {
  width: 100%;
}
.mgl {
 margin-left: -50px;
}

.green{
 color: #008080;
    font-size: 14px;
    font-weight: bold;
}
.border {
 border-bottom: 1px solid #dcdfe6;
 margin-bottom: 5px;
}
.mgt17 {
 margin-top: 17px;
}
::v-deep .el-form-item__content {
  display: flex;
  align-items: center;
}
.mrp-name{
::v-deep .el-select-dropdown {
 left:0 !important
}
}
::v-deep .el-collapse-item__content{
  padding-top:15px
}
.warn-col{
line-height: 28px
}
.warn-icon{
  position: absolute;
    left: 100%;
}
.common-waring-area {
  margin-bottom: 22px;
}

.max-width {
  width: 100%;
  /deep/ .el-select{
    width:100%
  }
    /deep/ .el-input-number{
       width:100%
    }
}
.flex {
  display: flex;
  flex-direction: column;
}
/deep/ .upload {
  margin:0
}
</style>
