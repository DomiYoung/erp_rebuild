<!--
 * @Author: etong
 * @Date: 2021-06-07 11:25:56
 * @LastEditTime: 2022-11-03 15:37:24
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\MerchantInfo\index.vue
 * Think first, Program later
-->
<template>
  <div>
    <!-- 新增主体弹窗 -->
    <el-form ref="ruleForm" :model="formdata" :rules="rules" label-width="180px" class="demo-ruleForm">
      <el-row>
        <el-col :span="12">
          <el-form-item label="主体名称" prop="name">
            <el-input v-trim v-model="formdata.name" placeholder="主体名称" clearable @change="changeName" />
            <p v-if="+formdata.name_type===3" class="el-form-item__error">此公司为缙嘉组织内公司，不可修改</p>
          </el-form-item>
        </el-col>
        <el-col v-show="formdata.name_type!=3" :span="12">
          <el-form-item label="主体属性" prop="name_type">
            <!-- 0 公司  1个人 -->
            <el-select
              v-trim
              v-model="formdata.name_type"
              :disabled="isDisabledChangeNameType"
              clearable
              filterable
              placeholder="主体属性"
              @change="changeNameType">
              <el-option v-for="item in name_type1" :key="item.value" :label="item.label" :value="item.value"/>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col v-show="formdata.name_type!=3" :span="12">
          <el-form-item label="是否境外" prop="enterprises_type">
            <el-select v-trim v-model="formdata.enterprises_type" clearable filterable placeholder="是否境外">
              <el-option v-for="item in enterprises_type_option" :key="item.value" :label="item.label" :value="item.value"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col v-if="formdata.name_type==1" :span="12">
          <el-form-item label="个人/法人身份证号" prop="legal_person_id_card">
            <el-input v-trim v-model="formdata.legal_person_id_card" placeholder="个人/法人身份证号"/>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <!-- 字段 -->
        <el-col v-if="formdata.name_type==0&&formdata.enterprises_type=='0'" :span="12">
          <el-form-item label="营业执照" prop="business_license">
            <UploadFile id="logo" :files="formdata.business_license" :accepted-files="'.jpg,.png'" :max-files="1" @changeFile="changeFile"/>
            <span class="minuscolor fz-s">请将营业执照放正，会自动识别主体信息</span>
          </el-form-item>
        </el-col>
        <el-col v-if="formdata.name_type==0&&formdata.enterprises_type=='0'" :span="12">
          <el-form-item label="统一社会信用代码" prop="registration_no">
            <el-input v-trim v-model="formdata.registration_no" placeholder="统一社会信用代码" clearable/>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <!-- 字段 -->
        <el-col v-if="formdata.name_type==0&&formdata.enterprises_type=='0'" :span="12">
          <el-form-item label="法人姓名" prop="legal_person_name">
            <el-input v-trim v-model="formdata.legal_person_name" placeholder="法人姓名" clearable/>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <!-- 字段 -->
        <el-col v-if="formdata.name_type==0&&formdata.enterprises_type=='0'" :span="12">
          <el-form-item label="公司类型" prop="type_dscrb">
            <el-input v-trim v-model="formdata.type_dscrb" placeholder="公司类型" clearable/>
          </el-form-item>
        </el-col>
        <!-- 字段 -->
        <el-col v-if="formdata.name_type==0&&formdata.enterprises_type=='0'" :span="12">
          <el-form-item label="注册地" prop="registration">
            <el-input v-trim v-model="formdata.registration" placeholder="注册地" clearable/>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <!--  时间区间-->
        <el-col v-if="formdata.name_type==0&&formdata.enterprises_type=='0'" :span="12">
          <el-form-item label="营业期限起" prop="period_start">
            <el-date-picker v-trim v-model="formdata.period_start" clearable type="date" placeholder="营业期限起"/>
          </el-form-item>
        </el-col>
        <el-col v-if="formdata.name_type==0&&formdata.enterprises_type=='0'" :span="12">
          <el-form-item label="营业期限止" prop="period_end">
            <el-date-picker v-trim v-model="formdata.period_end" clearable type="date" placeholder="营业期限起"/>
          </el-form-item>
        </el-col>
        <!-- 下拉-->
        <el-col v-if="formdata.name_type==0&&formdata.enterprises_type=='0'" :span="12">
          <el-form-item label="是否一般纳税人" prop="is_general_tax">
            <el-select v-trim v-model="formdata.is_general_tax" clearable filterable placeholder="是否一般纳税人">
              <el-option v-for="item in is_general_tax" :key="item.value" :label="item.label" :value="item.value"/>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <!-- 字段 上传 -->
        <el-col v-if="formdata.name_type==0&&formdata.enterprises_type=='0'&&formdata.is_general_tax==1" :span="12">
          <el-form-item label="上传纳税人资质" prop="qualification">
            <UploadFile id="logo1" :files="formdata.qualification" :accepted-files="'.jpg,.png'" :max-files="1" @changeFile="changeFile1"/>
            <el-popover placement="right" width="800" trigger="hover">
              <img :src="BASE_CDN_API+'/erpapi/Uploads/20200713/5ee310bcdafa119d8245119e795a3fb_d5cdbee2-e89f-4907-a825-498cbd2dfaa1.png'" />
              <span slot="reference" class="minuscolor fz-s">图例</span>
            </el-popover>
            <el-link type="success" href="http://www.foochen.com/zty/ybnsr/yibannashuiren.html" style="line-height:16px;vertical-align: baseline;" target="_blank">查询链接</el-link>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <div slot="footer" class="dialog-footer text-right">
      <el-button @click="handleClose">取消</el-button>
      <el-button :loading="saveLoading" :disabled="+formdata.name_type===3 || isExist" type="primary" @click="submitApply('ruleForm')">保存</el-button>
    </div>
  </div>
</template>

<script>
import UploadFile from '@/components/UploadFile'
import {
  GetMerchantList,
  AnalysisImg,
  SaveMerchant
} from '@/api/stockcontrol'
import {
  GetCreditCodeByName
} from '@/api/customersManagement'

export default {
  name: 'MerchantInfo',
  components: {
    UploadFile
  },
  directives: {
  },
  props: {
    isEdit: {
      type: Boolean,
      default: false
    },
    // 编辑 还是新增
    type: {
      type: [String, Number],
      default: 'create'
    },
    // 客商数据
    formdataObject: {
      type: Object,
      default: () => {}
    },
    isMustUpload: {
      type: Boolean,
      default: true
    }
  },
  data() {
    var validateIDCard = (rule, value, callback) => {
      const reg = /^([0-9A-HJ-NPQRTUWXY]{2}\d{6}[0-9A-HJ-NPQRTUWXY]{10}|[1-9]\d{14})$/
      if (!reg.test(value)) {
        callback(new Error('请确认正确的企业信用代码'))
      } else {
        callback()
      }
    }
    return {
      formdata: {
        name: '',
        name_type: 0,
        enterprises_type: '0',
        business_license: '',
        registration_no: '',
        legal_person_name: '',
        type_dscrb: '',
        registration: '',
        period_start: '',
        period_end: '',
        is_general_tax: 2,
        qualification: '',
        legal_person_id_card: ''
      },
      BASE_CDN_API: process.env.BASE_CDN_API,
      name_type1: [
        { value: 1, label: '个人' },
        { value: 0, label: '公司' }
      ],
      enterprises_type_option: [
        { value: '0', label: '境内' },
        { value: '1', label: '境外' }
      ],
      is_general_tax: [
        { value: 1, label: '是' },
        { value: 2, label: '否' }
      ],
      rules: {
        legal_person_id_card: [{
          required: true, message: '请填写个人/法人身份证号', trigger: 'blur'
        }],
        name: [
          { required: true, message: '请填写客户主体', trigger: 'change' }
        ],
        enterprises_type: [
          {
            required: true,
            message: '请选择是否境外',
            trigger: 'change'
          }
        ],
        name_type: [
          { required: true, message: '请填写主体属性', trigger: 'change' }
        ],
        registration_no: [
          {
            required: true,
            message: '请填写统一社会信用代码',
            trigger: 'change'
          },
          { required: true, validator: validateIDCard, trigger: 'change' }
        ],
        business_license: [
          {
            required: !!this.isMustUpload,
            message: '请上传营业执照',
            trigger: 'change'
          }
        ],
        is_general_tax: [
          {
            required: true,
            message: '请选择是否一般纳税人',
            trigger: 'change'
          }
        ],
        qualification: [
          {
            required: true,
            message: '请上传纳税人资质',
            trigger: 'change'
          }
        ]
      },
      saveLoading: false,
      isExist: false
    }
  },
  computed: {
    isDisabledChangeNameType() {
      return this.type !== 'create' && this.formdata && 'nc_customer_no' in this.formdata &&
              this.formdata['nc_customer_no'] !== null
    }
  },
  watch: {
    formdataObject: {
      handler: function(newVal, oldVal) {
        if (newVal && Object.keys(newVal).length > 0) {
          this.formdata = Object.assign({}, newVal)
        } else {
          this.formdata = this.$options.data().formdata
          this.$nextTick(() => {
            this.$refs['ruleForm'].clearValidate()
          })
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {
    this.isExist = false
  },
  mounted() {

  },
  destroyed() {},
  methods: {
    // 提交
    submitApply() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          //  保存主体接口
          let formdata = {}
          formdata = Object.assign({}, this.formdata)
          // 公司 境内  // 清除身份证号
          if (this.formdata.name_type == 0 && this.formdata.enterprises_type == '0') {
            formdata.legal_person_id_card = ''
            if (this.formdata.is_general_tax == 2) {
              formdata.qualification = ''
            }
          }
          // 公司 境外
          if (this.formdata.name_type == 0 && this.formdata.enterprises_type == '1') {
            formdata.legal_person_id_card = ''
            formdata.business_license = ''
            formdata.registration_no = ''
            formdata.legal_person_name = ''
            formdata.type_dscrb = ''
            formdata.period_start = ''
            formdata.period_end = ''
            formdata.is_general_tax = ''
            formdata.registration = ''
            formdata.qualification = ''
            // 个人
          } else if (this.formdata.name_type == 1) {
            formdata.business_license = ''
            formdata.registration_no = ''
            formdata.legal_person_name = ''
            formdata.type_dscrb = ''
            formdata.period_start = ''
            formdata.period_end = ''
            formdata.is_general_tax = ''
            formdata.registration = ''
            formdata.qualification = ''
          }

          formdata['is_edit'] = this.isEdit || false
          this.saveLoading = true
          SaveMerchant(formdata).then(response => {
            this.saveLoading = false

            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.handleClose()
              this.handleSuccessCb(response.data.res_content || {})
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    /**
     * @description: 获取图片信息 并填充内容
     * @param {*} i
     * @return {*}
     */
    changeFile(i) {
      this.$set(this.formdata, 'business_license', i)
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
              this.formdata,
              'registration_no',
              response.data.res_content.registration_no
            )
            this.$set(
              this.formdata,
              'registration',
              response.data.res_content.registration
            )
            this.$set(
              this.formdata,
              'type_dscrb',
              response.data.res_content.type_dscrb
            )
            this.$set(
              this.formdata,
              'legal_person_name',
              response.data.res_content.legal_person_name
            )
            this.$set(
              this.formdata,
              'period_start',
              response.data.res_content.period_start
            )
            this.$set(
              this.formdata,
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
    },
    changeFile1(i) {
      this.$set(this.formdata, 'qualification', i)
    },
    /**
      * @description: 主体名称输入后，请求接口，查询此主体名称是否存在，如果存在，则填充其他字段
      * @param {*} i
      * @return {*}
      */
    changeName(i) {
      this.isExist = false
      if (!i) return false
      this.changeNameType()
      this.$nextTick(() => {
        this.$refs['ruleForm'].clearValidate()
      })
      GetMerchantList({
        name: i,
        is_fuzzy: false, // 默认模糊 此处创建为精确
        page_size: 20,
        page_no: 1
      }).then(response => {
        if (response.data.res_status_code == 0) {
          const { data_list } = response.data.res_content
          if (response.data.res_content && data_list && data_list[0]) {
            if (data_list[0].id + '' !== this.formdataObject['id'] + '') {
              this.$message({
                type: 'warning',
                message: '此客商名称已存在，如新建个人客商，客商名称需拼接身份证号，如需修改，请从列表前往编辑'
              })
            }
            this.isExist = this.type === 'create' || (this.type !== 'create' && this.formdataObject && this.formdataObject.name !== i)
            // 如果名字一致，则填充
            // if (response.data.res_content.data_list[0].name == i) {
            //   if (response.data.res_content.data_list[0].name_type) {
            //     this.$set(
            //       this.formdata,
            //       'name_type',
            //       response.data.res_content.data_list[0].name_type
            //     )
            //   }
            //   if (response.data.res_content.data_list[0].enterprises_type) {
            //     this.$set(
            //       this.formdata,
            //       'enterprises_type',
            //       response.data.res_content.data_list[0].enterprises_type
            //     )
            //   }
            //   if (response.data.res_content.data_list[0].business_license) {
            //     this.$set(
            //       this.formdata,
            //       'business_license',
            //       response.data.res_content.data_list[0].business_license
            //     )
            //   }
            //   if (response.data.res_content.data_list[0].registration_no) {
            //     this.$set(
            //       this.formdata,
            //       'registration_no',
            //       response.data.res_content.data_list[0].registration_no
            //     )
            //   }
            //   if (response.data.res_content.data_list[0].legal_person_name) {
            //     this.$set(
            //       this.formdata,
            //       'legal_person_name',
            //       response.data.res_content.data_list[0].legal_person_name
            //     )
            //   }
            //   if (response.data.res_content.data_list[0].type_dscrb) {
            //     this.$set(
            //       this.formdata,
            //       'type_dscrb',
            //       response.data.res_content.data_list[0].type_dscrb
            //     )
            //   }
            //   if (response.data.res_content.data_list[0].registration) {
            //     this.$set(
            //       this.formdata,
            //       'registration',
            //       response.data.res_content.data_list[0].registration
            //     )
            //   }
            //   if (response.data.res_content.data_list[0].period_start) {
            //     this.$set(
            //       this.formdata,
            //       'period_start',
            //       response.data.res_content.data_list[0].period_start
            //     )
            //   }
            //   if (response.data.res_content.data_list[0].period_end) {
            //     this.$set(
            //       this.formdata,
            //       'period_end',
            //       response.data.res_content.data_list[0].period_end
            //     )
            //   }
            //   if (response.data.res_content.data_list[0].is_general_tax) {
            //     this.$set(
            //       this.formdata,
            //       'is_general_tax',
            //       response.data.res_content.data_list[0].is_general_tax
            //     )
            //   }
            //   if (response.data.res_content.data_list[0].qualification) {
            //     this.$set(
            //       this.formdata,
            //       'qualification',
            //       response.data.res_content.data_list[0].qualification
            //     )
            //   }
            // }
          } else {
            const { name_type, enterprises_type } = this.formdata
            if (name_type < 1 && enterprises_type < 1) {
              this.GetCreditCodeByNameFn()
            }
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 取消
     * @param {*}
     * @return {*}
     */
    handleClose() {
      this.$emit('handleCloseMerchant')
    },
    /**
     * @description: 成功回调
     * @param {*}
     * @return {*}
     */
    handleSuccessCb(data) {
      const cbData = Object.assign({}, data)
      this.$emit('handleSuccessCb', cbData)
    },
    /**
     * @description: 获取信用代码
     * @param {*}
     * @return {*}
     */
    GetCreditCodeByNameFn() {
      GetCreditCodeByName({
        name: this.formdata.name,
        page_size: 20,
        page_no: 1
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$set(
            this.formdata,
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
     * @description: 切换主体属性
     * @param {*}
     * @return {*}
     */
    changeNameType() {
      const { name } = Object.assign({}, this.formdata)
      const cpDataObj = Object.assign({}, this.formdataObject || {})
      const initFormData = this.$options.data().formdata
      const initFormdataObj = this.type + '' === 'create' ? initFormData : name === cpDataObj.name ? cpDataObj : initFormData
      if (this.formdata.name_type > 0) {
        this.formdata = initFormdataObj
        this.$set(this.formdata, 'name_type', 1)
      } else {
        this.formdata = initFormdataObj
        this.$set(this.formdata, 'name_type', 0)
      }
      this.$set(this.formdata, 'name', name)
    }

  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>

</style>
