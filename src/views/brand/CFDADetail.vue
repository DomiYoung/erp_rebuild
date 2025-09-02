<template>
  <div>
    <el-row style="padding: 20px">
      <el-col :span="24">
        <el-card v-loading="loading" shadow="hover">
          <div slot="header" class="flex_between_center">
            <span>CFDA详情</span>
          </div>
          <!-- <Log v-if="id" type="cfda_progress_track_edit_record" :id="formdata.unique_code" /> -->
          <el-form
            ref="ruleForm"

            :model="formdata"
            :rules="rules"
            label-width="160px"
            class="demo-ruleForm"
          >
            <el-row>
              <el-col :span="6">
                <el-form-item label="产品编号" prop="product_code">
                  <el-input
                    v-trim v-model="formdata.product_code"
                    placeholder="产品编号"
                    @keyup.enter.native="handleGetmessage"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="产品名称" prop="product_name">
                  <el-input
                    v-trim v-model="formdata.product_name"
                    placeholder="产品名称"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label=" 产品中文名" prop="product_chinese_name">
                  <el-input
                    v-trim v-model="formdata.product_chinese_name"
                    placeholder=" 产品中文名"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="批准文号" prop="approval_number">
                  <el-input
                    v-trim v-model="formdata.approval_number"
                    placeholder="批准文号"
                  />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="6">
                <el-form-item label="品牌" prop="brand_code">
                  <el-select
                    v-trim v-model="formdata.brand_code"
                    :loading="selectLoading4"
                    clearable
                    filterable
                    placeholder="品牌"
                    style="width: 100%"
                    class="filter-item"
                  >
                    <el-option
                      v-for="item in brandList"
                      :key="item.brand_code"
                      :label="item.brand_name"
                      :value="item.brand_code"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="负责人" prop="responsible_man">
                  <el-select
                    v-trim v-model="formdata.responsible_man"
                    :loading="selectLoading5"
                    clearable
                    filterable
                    placeholder="负责人"
                    style="width: 100%"
                    class="filter-item"
                  >
                    <el-option
                      v-for="item in userList"
                      :key="item.id"
                      :label="item.user_name"
                      :value="item.id"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item
                  label="预计完成备案日期"
                  prop="estimated_certificate_time"
                >
                  <el-date-picker
                    v-trim v-model="formdata.estimated_certificate_time"
                    type="date"
                    placeholder="预计完成备案日期"
                    value-format="yyyy-MM-dd"
                    style="width: 100%"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="原产地" prop="oringin_region">
                  <el-select
                    v-trim v-model="formdata.oringin_region"
                    :loading="selectLoading6"
                    clearable
                    filterable
                    placeholder="原产地"
                    style="width: 100%"
                    class="filter-item"
                  >
                    <el-option
                      v-for="item in regionList"
                      :key="item.region_name"
                      :label="item.region_name"
                      :value="item.region_name"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="6">
                <el-form-item label="通知申请日期" prop="notice_apply_date">
                  <el-date-picker
                    v-trim v-model="formdata.notice_apply_date"
                    type="date"
                    placeholder="通知申请日期"
                    value-format="yyyy-MM-dd"
                    style="width: 100%"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="关税率" prop="tariff_rate">
                  <el-input
                    v-trim v-model="formdata.tariff_rate"
                    placeholder="关税率"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="批文状态" prop="approval_status">
                  <el-switch
                    v-model="approval_status"
                    active-text="申请完成"
                    inactive-text="申请中"/>
                </el-form-item>

              </el-col>

            </el-row>
            <el-row>
              <el-col :span="6">
                <el-form-item label="包装状态" prop="is_package_checked">
                  <el-select
                    v-trim v-model="formdata.is_package_checked"
                    clearable
                    filterable
                    placeholder="包装状态"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in status"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="配方状态" prop="is_formula_checked">
                  <el-select
                    v-trim v-model="formdata.is_formula_checked"
                    clearable
                    filterable
                    placeholder="配方状态"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in status"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="样品状态 " prop="is_sample_inspection">
                  <el-select
                    v-trim v-model="formdata.is_sample_inspection"
                    clearable
                    filterable
                    placeholder="样品是否已送检"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in sample_status"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="CFS状态 " prop="is_cfs_provided">
                  <el-select
                    v-trim v-model="formdata.is_cfs_provided"
                    clearable
                    filterable
                    placeholder="CFS是否已提供"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in status"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="6">
                <el-form-item label="GMP状态 " prop="is_gmp_provided">
                  <el-select
                    v-trim v-model="formdata.is_gmp_provided"
                    clearable
                    filterable
                    placeholder="GMP是否已提供"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in status"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item
                  label="OEM协议状态 "
                  prop="is_oem_protocal_provided"
                >
                  <el-select
                    v-trim v-model="formdata.is_oem_protocal_provided"
                    clearable
                    filterable
                    placeholder="OEM协议是否已提供"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in status"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item
                  label="生产工艺状态 "
                  prop="is_technology_provided"
                >
                  <el-select
                    v-trim v-model="formdata.is_technology_provided"
                    clearable
                    filterable
                    placeholder="生产工艺是否已提供"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in status"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item
                  label="产品规格书状态 "
                  prop="is_specification_provided"
                >
                  <el-select
                    v-trim v-model="formdata.is_specification_provided"
                    clearable
                    filterable
                    placeholder="产品规格书是否已提供"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in status"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <!-- <el-col :span="6">
                <el-form-item label='备注' prop='remark'>
                  <el-input type="textarea" placeholder='备注' autosize v-trim v-model='formdata.remark'></el-input>
                </el-form-item>
              </el-col> -->
            </el-row>
            <el-row>
              <el-col :span="6">
                <el-form-item label="批准日期" prop="approval_date">
                  <el-date-picker
                    v-trim v-model="formdata.approval_date"
                    type="date"
                    placeholder="批准日期"
                    value-format="yyyy-MM-dd"
                    style="width: 100%"
                    @change="dateChange()"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="4">
                <el-form-item :rules="checked == false ? rules.approval_expired_date : [{ required: false }]" label="批件有效期" prop="approval_expired_date">
                  <el-date-picker
                    ref="approval_expired_date"
                    :disabled="checked"
                    v-trim v-model="formdata.approval_expired_date"
                    :picker-options="pickerOptions"
                    type="date"
                    placeholder="批件有效期"
                    value-format="yyyy-MM-dd"
                    style="width: 130%"
                  />
                </el-form-item>

              </el-col>
              <el-col :span="2">
                <el-form-item label-width="45px" >
                  <el-checkbox v-model="checked" @change="handleCheck()" >批文无限期</el-checkbox>
                </el-form-item>

              </el-col>

            </el-row>
            <el-row>
              <el-col :span="24">
                <el-form-item label="备注" prop="remark">
                  <el-input
                    v-trim v-model="formdata.remark"
                    type="textarea"
                    placeholder="备注"
                    autosize
                  />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-form-item label="授权书及签字委托书" prop="file_list">
                <UploadFile
                  id="logo"
                  :files="compact"
                  :filenames="compact_name"
                  :accepted-files="'.jpg,.gif,.png,.pdf'"
                  :max-files="9999"
                  :disabled="true"
                  @changeFile="changeCompact"
                  @changeFileName="changeFileName"
                />
              </el-form-item>
            </el-row>
            <div class="detail_bottom">
              <el-col :span="24" class="pd20_0 flex_center_center">
                <!-- <back :t="parent_t" link="cfdaList" /> -->
                <i class="el-icon-arrow-left back" @click="handleBack()">返回</i>
                <el-button
                  style="margin: 0 0 0 30px"
                  type="primary"
                  class="floatright"
                  @click="submitForm('ruleForm')"
                >提交</el-button
                >
              </el-col>
            </div>
          </el-form>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>
<script>
import {
  AddCfdaProgressTrack,
  QueryeCfdaRecordDetail,
  UpdateCfdaRecord,
  QueryCfdaProductInfo,
  GetCfdaResponseManList
} from '@/api/brand'
import {
  GetInternalBrandList,
  GetCountryOrRegionList,
  GetBaseDataByCodetype
} from '@/api/common'
import { parseTime } from '@/utils/index'

import waves from '@/directive/waves' // Waves directive
import Back from '@/components/Back'
import UploadFile from '@/components/UploadFile'
import Log from '@/components/Log'
export default {
  name: 'CfdaDetail',
  directives: { waves },
  components: { Back, UploadFile, Log },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      id: '',
      formdata: {
        product_code: '',
        product_name: '',
        product_chinese_name: '',
        approval_number: '',
        brand_code: '',
        responsible_man: '',
        estimated_certificate_time: '',
        is_package_checked: '',
        is_formula_checked: '',
        is_sample_inspection: '',
        is_cfs_provided: '',
        is_gmp_provided: '',
        is_oem_protocal_provided: '',
        is_technology_provided: '',
        is_specification_provided: '',
        remark: '',
        approval_status: 0,
        approval_expired_date: '',
        approval_date: ''
      },
      approval_status: false,
      type: 'create', // 操作类型
      parent_t: this.$route.query.parent_t,
      checked: false,
      pickerOptions: {},
      rules: {
        approval_expired_date: [
          {
            required: true,
            message: '请输入批件有效期',
            trigger: 'blur'
          }
        ],
        approval_date: [
          {
            required: true,
            message: '请输入批准日期',
            trigger: 'blur'
          }
        ],
        product_code: [
          {
            required: true,
            message: '请输入产品编号',
            trigger: 'blur'
          }
        ],
        oringin_region: [
          {
            required: true,
            message: '请输入原产地',
            trigger: 'blur'
          }
        ],
        brand_code: [
          {
            required: true,
            message: '请输入品牌',
            trigger: 'blur'
          }
        ],
        responsible_man: [
          {
            required: true,
            message: '请输入责任人',
            trigger: 'blur'
          }
        ],
        is_package_checked: [
          {
            required: true,
            message: '请选择包装状态',
            trigger: 'blur'
          }
        ],
        is_formula_checked: [
          {
            required: true,
            message: '请选择配方状态',
            trigger: 'blur'
          }
        ],
        is_sample_inspection: [
          {
            required: true,
            message: '请选择样品状态',
            trigger: 'blur'
          }
        ],
        is_cfs_provided: [
          {
            required: true,
            message: '请选择CFS状态',
            trigger: 'blur'
          }
        ],
        is_gmp_provided: [
          {
            required: true,
            message: '请选择GMP状态',
            trigger: 'blur'
          }
        ],
        is_oem_protocal_provided: [
          {
            required: true,
            message: '请选择OEM协议状态',
            trigger: 'blur'
          }
        ],
        is_technology_provided: [
          {
            required: true,
            message: '请选择生产工艺状态',
            trigger: 'blur'
          }
        ],
        is_specification_provided: [
          {
            required: true,
            message: '请选择产品规格书状态',
            trigger: 'blur'
          }
        ]
      }, // 表单规则
      loading: true,
      selectLoading4: true,
      brandList: '',
      selectLoading5: true,
      selectLoading6: true,
      userList: '',
      compact_name: '', // 合同名称
      compact: '',
      regionList: [],
      status: [],
      sample_status: []
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    if (this.$route.query.id) {
      this.id = this.$route.query.id
      this.getDetail()
    }
    this.loading = false
  },
  methods: {
    parseTime,
    // 日期修改
    dateChange() {
      const _this = this
      this.pickerOptions = { // 日期禁用
        disabledDate(date) {
          return date.getTime() < new Date(_this.formdata.approval_date).getTime()
        }
      }
      if (this.formdata.approval_expired_date) {
        const enactDateBeginText = new Date(this.formdata.approval_date).getTime()
        const enactDateEndText = new Date(this.formdata.approval_expired_date).getTime()
        if (enactDateBeginText >= enactDateEndText) {
          this.formdata.approval_expired_date = ''
        }
      }
    },

    handleCheck() {
      if (this.checked) {
        this.formdata.approval_expired_date = '9999-12-31'
        this.$refs.ruleForm.clearValidate('approval_expired_date')
      } else {
        this.formdata.approval_expired_date = ''
      }
    },
    handleBack() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: 'cfdaList',
        query: {
          t: this.parent_t, // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          activeName: 'CFDAListcomponent'
        }
      })
    },

    getDetail() {
      QueryeCfdaRecordDetail({
        id: this.id
      }).then((response) => {
        this.loading = false
        if (response.data.res_status_code == 0) {
          if (response.data.res_content) {
            this.formdata = response.data.res_content
            // this.formdata.approval_status = !!this.formdata.approval_status
            if (this.formdata.approval_status === 1) {
              this.approval_status = true
            } else {
              this.approval_status = false
            }
            this.formdata.approval_date = parseTime(this.formdata.approval_date, '{y}-{m}-{d}')
            this.formdata.approval_expired_date = parseTime(this.formdata.approval_expired_date, '{y}-{m}-{d}')
            if (this.formdata.is_unlimited === 1) {
              this.checked = true
            } else {
              this.checked = false
            }
            var list = []
            var list_names = []
            response.data.res_content.file_list.forEach((element) => {
              list.push(element.file_url)
              list_names.push(element.file_name)
            })
            this.compact_name = list_names.join(',')
            this.compact = list.join(',')
            // 更新的时候触发批件有效期禁用条件
            this.dateChange()
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetInternalBrandList().then((response) => {
        this.selectLoading4 = false
        if (response.data.res_status_code == 0) {
          this.brandList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetCfdaResponseManList().then((response) => {
        this.selectLoading5 = false
        if (response.data.res_status_code == 0) {
          this.userList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetCountryOrRegionList().then((response) => {
        this.selectLoading6 = false
        if (response.data.res_status_code == 0) {
          this.regionList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'CFDA_status' }).then((response) => {
        if (response.data.res_status_code == 0) {
          this.status = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'CFDA_sample_status' }).then(
        (response) => {
          if (response.data.res_status_code == 0) {
            this.sample_status = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    // 保存
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          var data = {}
          // this.formdata.approval_status = this.formdata.approval_status ? 1 : 0
          if (this.approval_status === true) {
            this.formdata.approval_status = 1
          } else {
            this.formdata.approval_status = 0
          }
          if (this.checked === true) {
            this.formdata.is_unlimited = 1
          } else {
            this.formdata.is_unlimited = 0
          }
          data = this.formdata
          if (this.compact !== '') {
            var list = this.compact.split(',')
            var namelist = this.compact_name.split(',')
            var contract_files = []
            list.forEach((element, i) => {
              contract_files.push({
                file_url: element,
                file_name: namelist[i]
              })
            })
            data.file_list = contract_files
          }
          this.$confirm('确认提交?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              if (this.id) {
                UpdateCfdaRecord(data).then((response) => {
                  if (response.data.res_status_code == 0) {
                    this.$message({
                      type: 'success',
                      message: '保存成功'
                    })
                    this.$store.dispatch('delView', this.$route)
                    this.$router.push({
                      name: 'cfdaList',
                      query: {
                        t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
                        activeName: 'CFDAListcomponent'
                      }
                    })
                  } else {
                    this.$message({
                      type: 'error',
                      message: response.data.res_message
                    })
                  }
                })
              } else {
                AddCfdaProgressTrack(data).then((response) => {
                  if (response.data.res_status_code == 0) {
                    this.$message({
                      type: 'success',
                      message: '保存成功'
                    })
                    this.$store.dispatch('delView', this.$route)
                    this.$router.push({
                      name: 'cfdaList',
                      query: {
                        t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
                        activeName: 'CFDAListcomponent'
                      }
                    })
                  } else {
                    this.$message({
                      type: 'error',
                      message: response.data.res_message
                    })
                  }
                })
              }
            })
            .catch(() => {
              this.$message({
                type: 'info',
                message: '已取消'
              })
            })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    // 上传文件
    changeCompact(i) {
      this.compact = i
    },
    changeFileName(i) {
      this.compact_name = i
    },
    handleGetmessage() {
      QueryCfdaProductInfo({ product_code: this.formdata.product_code }).then(
        (response) => {
          if (response.data.res_status_code == 0) {
            this.formdata.brand_code = response.data.res_content.brand_code
            this.formdata.brand_name = response.data.res_content.brand_name
            this.formdata.product_code = response.data.res_content.product_code
            this.formdata.product_name = response.data.res_content.product_name
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    }
  }
}
// {"search":[{"type":"input","placeholder":"产品编号","model":"product_code ","isRequire":true},{"placeholder":"产品名称","type":"input","model":"product_name ","isRequire":true},{"placeholder":" 产品中文名","model":"product_chinese_name","type":"input","isRequire":true},{"placeholder":"批准文号","model":"approval_number","type":"input","isRequire":true},{"type":"select","placeholder":"品牌","model":"brand_code","data":"brandList","func":"GetBrandList","value":"brand_code","label":"brand_name","isRequire":true},{"type":"select","model":"responsible_man","placeholder":"责任人","func":"GetUserList","data":"userList","label":"user_name","value":"id","isRequire":true},{"placeholder":"预计拿证时间","model":"estimated_certificate_time","type":"datepicker","isRequire":false},{"placeholder":"包装状态","type":"checkbox","model":"is_package_checked","true_label":"1","false_label":"0"},{"type":"checkbox","placeholder":"配方状态","model":"is_formula_checked","true_label":"1","false_label":"0"},{"type":"checkbox","placeholder":"样品是否已送检 ","model":"is_sample_inspection","true_label":"1","false_label":"0"},{"type":"checkbox","placeholder":"CFS是否已提供 ","model":"is_cfs_provided","true_label":"1","false_label":"0"},{"model":"is_gmp_provided","placeholder":"GMP是否已提供 ","type":"checkbox","true_label":"1","false_label":"0"},{"placeholder":"OEM协议是否已提供 ","model":"is_oem_protocal_provided","type":"checkbox","true_label":"1","false_label":"0"},{"type":"checkbox","placeholder":"生产工艺是否已提供 ","model":"is_technology_provided","true_label":"1","false_label":"0"},{"placeholder":"产品规格书是否已提供 ","model":"is_specification_provided","type":"checkbox","true_label":"1","false_label":"0"},{"type":"input","placeholder":"备注","model":"remark"}],"table":[],"name":"cfdaDetail","file":"brand","saveport":"AddCfdaProgressTrack","getport":"","getparam":"","link":"cfdaList","title":"CFDA详情"}
</script>
<style scoped>
.demo-ruleForm {
  margin: 40px 0 0 0;
}
.upload_image {
  width: 50px;
  height: 50px;
}
.back {
  cursor: pointer;
}
.back-to-ceiling {
  position: fixed;
  display: inline-block;
  text-align: center;
  cursor: pointer;
}

.back-to-ceiling:hover {
  background: #d5dbe7;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}

.back-to-ceiling .Icon {
  fill: #9aaabf;
  background: none;
}
</style>

