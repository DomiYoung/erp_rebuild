<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-04-13 15:01:10
 * @LastEditors: WangQi
 * @LastEditTime: 2023-02-20 16:56:59
-->
<template>
  <div>
    <el-form ref="ruleForm" :model="promotionFormData" :rules="rules" label-width="120px">
      <el-row :gutter="10">
        <el-col :span="6">
          <el-form-item label="广告项目" prop="ad_project_id">
            <AdProject :ad-project-id-prop.sync="promotionFormData.ad_project_id" :disabled="flagType==3||(flagType==2&&promotionFormData.isDisableIndex>4)" :ad-project-name-prop.sync="promotionFormData.project_name" :ad-project-data-prop.sync="adProjectDataProp" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item :label="operationType==1?'推广编号':'广告编号'" prop="promote_no">
            <el-input v-model.trim="promotionFormData.promote_no" placeholder="待生成" disabled clearable class="w100" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="广告商" prop="vendor_name">
            <el-input v-model.trim="promotionFormData.vendor_name" disabled clearable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="红人昵称" prop="celebrity_name">
            <el-input v-model.trim="promotionFormData.celebrity_name" disabled clearable />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="10">
        <el-col :span="6">
          <el-form-item label="合作形式" prop="cele_work_type_value">
            <el-select v-model.trim="promotionFormData.cele_work_type_value" :disabled="flagType==3||(flagType==2&&promotionFormData.isDisableIndex>4)" filterable class="w100" clearable placeholder="请选择合作形式" >
              <el-option v-for="item in baseInfo.cele_work_type" :key="item.value + item.name" :label="item.name" :value="item.value"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="投放平台" prop="cele_plateform_code_value">
            <el-select v-model.trim="promotionFormData.cele_plateform_code_value" :disabled="flagType==3||(flagType==2&&promotionFormData.isDisableIndex>4)" filterable class="w100" clearable placeholder="请选择投放平台" >
              <el-option v-for="item in baseInfo.cele_plateform_code" :key="item.value + item.name" :label="item.name" :value="item.value"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="预计投放日期" prop="plan_publish_time">
            <el-date-picker v-model.trim="promotionFormData.plan_publish_time" :disabled="flagType==3||(flagType==2&&promotionFormData.isDisableIndex>4)" type="date" placeholder="预计投放日期" style="width: 100%;" clearable format="yyyy-MM-dd" value-format="yyyy-MM-dd"/>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="广告类型" prop="ads_type_value">
            <el-select v-model.trim="promotionFormData.ads_type_value" :disabled="flagType==3||(flagType==2&&[1,6].indexOf(promotionFormData.isDisableIndex)===-1)" filterable class="w100" clearable placeholder="请选择投放平台" >
              <el-option v-for="item in baseInfo.ads_type" :key="item.value + item.name" :label="item.name" :value="item.value"/>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="10">
        <el-col :span="6">
          <el-form-item label="对接人" prop="transact_user_id">
            <el-select
              v-model.trim="promotionFormData.transact_user_id"
              :disabled="flagType==3||(flagType==2&&[10].includes(promotionFormData.isDisableIndex))"
              filterable
              clearable
              placeholder="请选择对接人"
              class="w100">
              <el-option v-for="item in executorList" :key="item.id" :label="item.user_name" :value="item.id" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="执行人" prop="exec_user_id">
            <el-select
              v-model.trim="promotionFormData.exec_user_id"
              :disabled="flagType==3||(flagType==2&&[10].includes(promotionFormData.isDisableIndex))"
              clearable
              filterable
              placeholder="请选择执行人"
              class="w100">
              <el-option v-for="item in executorList" :key="item.id" :label="item.user_name" :value="item.id" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="备注" prop="remark">
            <el-input v-model.trim="promotionFormData.remark" :disabled="flagType==3||(flagType==2&&[10].includes(promotionFormData.isDisableIndex))" clearable class="w100" />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <div v-if="operationType==1" class="text-right">
      <el-button @click="handleCloseDialog('cancel')">取 消</el-button>
      <el-button v-waves :loading="saveLoading" size="mini" class="primary-btn" type="primary" @click="handleSave(1)">保存</el-button>
      <el-button v-waves :loading="saveLoading" size="mini" class="primary-btn" type="primary" @click="handleSave(2)">保存并创建明细</el-button>
      <el-button v-waves :loading="saveLoading" size="mini" class="primary-btn" type="primary" @click="handleSave(3)">保存并复制本条</el-button>
    </div>
    <el-button v-waves v-if="operationType==2&&flagType==2&&promotionFormData.ad_status!=='Accepted'" :loading="saveLoading" size="mini" class="primary-btn" type="primary" @click="handleSave(1)">保存</el-button>

  </div>
</template>
<script>
import AdProject from './AdProject' // 客户主体
import lowCodeApis from '@/api/commonPage/commonForm'
import {
  GetBaseData,
  GetAdsTransactor // 对接人
} from '@/api/common'
import { deepClone } from '@/utils/index'
import waves from '@/directive/waves'
export default {
  name: 'CreatePromotion',
  directives: { waves },
  components: { AdProject },
  props: {
    // 1. 推广弹框 2.广告详情
    operationType: {
      type: [String, Number],
      default: 1
    },
    formdata: {
      type: Object,
      default: () => {}
    },
    flagType: {
      type: [String, Number],
      default: 1
    }
  },
  data() {
    var check_ad_project_id = (rule, value, callback) => {
      this.$nextTick(() => {
        if (!this.promotionFormData.ad_project_id) {
          return callback(new Error('请选择广告项目'))
        } else {
          this.$refs.ruleForm.clearValidate('ad_project_id')
          callback()
        }
      })
    }
    return {
      promotionFormData: {},
      rules: {
        cele_work_type_value: [{ required: true, message: '请选择合作形式', trigger: 'change' }],
        cele_plateform_code_value: [{ required: true, message: '请选择投放平台', trigger: 'change' }],
        plan_publish_time: [{ required: true, message: '请选择预计投放日期', trigger: 'change' }],
        ads_type_value: [{ required: true, message: '请选择广告类型', trigger: 'change' }],
        transact_user_id: [{ required: true, message: '请选择对接人', trigger: 'change' }],
        exec_user_id: [{ required: true, message: '请选择执行人', trigger: 'change' }],
        ad_project_id: [{ required: true, validator: check_ad_project_id, trigger: 'change' }]
      },
      docModel: 'AdPromoteModule',
      module: 'hr',
      baseInfo: {},
      executorList: [],
      saveLoading: false,
      adProjectDataProp: {}
    }
  },
  watch: {
    formdata: {
      handler(newVal, oldVal) {
        if (newVal && newVal.id) {
          const formdata = Object.assign({}, newVal)
          delete formdata.income_list
          delete formdata.expend_list
          this.$set(this, 'promotionFormData', formdata)
        }
      },
      immediate: true,
      deep: true
    },
    adProjectDataProp: {
      handler(newVal, oldVal) {
        if (newVal) {
          this.$set(this.promotionFormData, 'vendor_name', newVal.vendor_name)
          this.$set(this.promotionFormData, 'celebrity_name', newVal.celebrity_name)
        }
      },
      immediate: true,
      deep: true
    }

  },
  mounted() {
    this.getInfo()
  },
  methods: {
    getInfo() {
      GetBaseData({
        codetypes:
          'cele_work_type,cele_plateform_code,ads_type'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 对接人/执行人
      GetAdsTransactor().then(res => {
        if (res.data.res_status_code === '0') {
          this.executorList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    // 新建推广
    handleInit(data) {
      const promotionFormData = {
        ad_project_id: data.id,
        project_name: data.project_name,
        celebrity_name: data.celebrity_name,
        vendor_name: data.vendor_name,
        promote_no: '待生成',
        cele_work_type_value: '', // 合作形式
        cele_plateform_code_value: '', // 投放平台
        plan_publish_time: '', // 预计投放日期
        ads_type_value: '', // 广告类型
        transact_user_id: undefined, // 对接人id
        exec_user_id: undefined, // 执行人id
        remark: '' // 备注
      }
      this.$set(this, 'promotionFormData', deepClone(promotionFormData))
      this.$nextTick(() => {
        this.$refs.ruleForm && this.$refs.ruleForm.clearValidate()
      })
    },
    // 保存
    handleSave(type) {
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          const promotionFormData = deepClone(this.promotionFormData)
          const formData = {
            docModel: this.docModel,
            'formData': JSON.stringify({ ...promotionFormData })
          }
          const params = {
            module: this.module,
            params: { ...formData }
          }
          this.saveLoading = true
          lowCodeApis.SaveDocument(params).then(res => {
            this.saveLoading = false
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              if (type < 3) {
                this.handleCloseDialog('success')
              }
              if (type === 2) {
                this.$router.push({
                  path: '/advertising/advertisingDetail',
                  query: {
                    id: res.data.res_content,
                    type: 2,
                    backPath: '/advertising/AdvertisingList',
                    t: +new Date(),
                    parent_t: this.$route.query.t
                  }
                })
              }
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        }
      })
    },
    handleCloseDialog(type) {
      this.$emit('handleCloseDialog', type)
    }
  }
}
</script>
