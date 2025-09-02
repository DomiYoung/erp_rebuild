<!--
 * @Descripttion: 广告项目详情
 * @Author: etong
 * @Date: 2022-05-09 08:37:47
 * @LastEditors: WangQi
 * @LastEditTime: 2023-12-22 14:23:04
-->
<template>
  <div v-loading="loading">
    <CommonPage
      ref="commonPage"
      :slots-form-data="formdata"
      :module-prop="module"
      :model-code="'AdProjectModuleDetail'"
      @getDocumentByIdData="getDocumentByIdData"
      @handleInitCb="handleInitCb"
    >
      <template slot="formTopLeftBtnSlots">
        <el-button size="mini" class="hasIcon-btn color333" type="default" icon="el-icon-back" @click="handleCloseCurrentPage">返回</el-button>
        <el-button v-if="+flagType == 3" icon="el-icon-edit" size="mini" class="hasIcon-btn primary-btn" type="primary" @click="handleEdit">去编辑</el-button>
        <el-button v-if="+flagType<3" :loading="saveLoading" size="mini" class="primary-btn" type="primary" @click="handleSubmit(1)">保存</el-button>
        <el-button v-if="+flagType<3" :loading="saveLoading" size="mini" class="primary-btn" type="primary" @click="handleSubmit(2)">保存并创建推广</el-button>
        <el-button v-if="+flagType == 3" size="mini" class="primary-btn" type="primary" @click="handleOpenDialog">创建推广</el-button>
      </template>
      <template slot="formItemsSlots">
        <el-form ref="formSlots" :rules="rules" :model="formdata" label-width="110px">
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="项目号" prop="project_no">
                <el-input v-model.trim="formdata.project_no" disabled clearable placeholder="待生成"/>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="广告名称" prop="project_name">
                <el-input v-model.trim="formdata.project_name" :disabled="flagType==3 || [10].includes(isDisableIndex)" placeholder="请输入广告名称" clearable />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="广告商" prop="vendor_id">
                <el-select v-model.trim="formdata.vendor_id" :disabled="flagType==3 || flagType==2&&[1,6].indexOf(isDisableIndex)===-1" :remote-method="(query)=>{remoteMethod(query,'GetKolCompanyList','vendor_list')}" remote clearable filterable placeholder="请选择广告商" class="w100" @change="handleChangeVendor($event)" >
                  <el-option v-for="item in vendor_list" :key="item.strValue" :label="item.strKey" :value="item.strValue"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="品牌" prop="brand_id">
                <AdprojectBrand :brand-id-prop.sync="formdata.brand_id" :disabled="flagType==3 || [10].includes(isDisableIndex)" :brand-name-prop.sync="formdata.brand_name" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="红人" prop="celebrity_id">
                <el-select v-model.trim="formdata.celebrity_id" :disabled="flagType==3 || [5,10].includes(isDisableIndex)" :remote-method="(query)=>{remoteMethod(query,'GetCelebrityByConditionForRemote','celebrity_list')}" remote clearable filterable placeholder="请选择红人" class="w100" @change="handleChangeCelebrity">
                  <el-option v-for="item in celebrity_list" :key="item.strValue" :label="item.strKey" :value="item.strValue"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="红人结算公司" prop="hr_organ_id">
                <el-select v-model.trim="formdata.hr_organ_id" :disabled="flagType==3 || [5,10].includes(isDisableIndex)" class="w100" clearable filterable placeholder="请选择红人结算公司">
                  <el-option v-for="item in hr_organ_list" :key="item.strValue" :label="item.strKey" :value="item.strValue" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="销售方" prop="paid_account_kol_value">
                <el-select v-model.trim="formdata.paid_account_kol_value" :disabled="flagType==3 || flagType==2&&[1,6].indexOf(isDisableIndex)===-1" clearable filterable class="w100" placeholder="请选择销售方">
                  <el-option v-for="item in baseInfo.paid_account_kol" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="居间服务商" prop="mediate_vendor_id">
                <el-select v-model.trim="formdata.mediate_vendor_id" :disabled="flagType==3 || [5,10].includes(isDisableIndex)" :remote-method="(query)=>{remoteMethod(query,'GetKolCompanyList','mediate_vendor_list')}" remote clearable filterable placeholder="请选择居间服务商" class="w100" >
                  <el-option v-for="item in mediate_vendor_list" :key="item.strValue" :label="item.strKey" :value="item.strValue"/>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="广告来源" prop="ad_source_value">
                <el-select v-model.trim="formdata.ad_source_value" :disabled="flagType==3 || [5,10].includes(isDisableIndex)" class="w100" clearable filterable placeholder="请选择广告来源">
                  <el-option v-for="item in baseInfo.ad_source" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="合同号" prop="contract_no">
                <el-input v-model.trim="formdata.contract_no" :disabled="flagType==3 || flagType==2&&[1,6].indexOf(isDisableIndex)===-1" class="w100" placeholder="请输入合同号" clearable />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="合同币种" prop="currency_value">
                <el-select v-model.trim="formdata.currency_value" :disabled="flagType==3 || [5,10].includes(isDisableIndex)" class="w100" clearable filterable placeholder="请选择合同币种">
                  <el-option v-for="item in baseInfo.currency" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="12">
              <el-form-item label="备注" prop="remark">
                <el-input v-model.trim="formdata.remark" :disabled="flagType==3 || [10].includes(isDisableIndex)" clearable />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </template>
    </CommonPage>
    <el-dialog :visible.sync="dialogVisiblePromotion" :append-to-body="true" :close-on-click-modal="false" title="新建推广" width="80%" >
      <CreatePromotion ref="CreatePromotion" operation-type="1" @handleCloseDialog="handleCloseDialog" />
    </el-dialog>
  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import { GetBaseData } from '@/api/common'
import { deepClone } from '@/utils/index'
import ChooseMain from '@/components/ChooseMain' // 客商
import { EexcuteDataSource } from '@/api/system'
import detailApi from '@/api/advertising/adProject'
import FormApis from '@/api/commonPage/commonForm.js'
import commonListApis from '@/api/commonPage/commonList.js'
import CreatePromotion from '@/views/advertising/components/CreatePromotion'
import AdprojectBrand from './AdprojectBrand'

export default {
  name: 'AdProjectModuleDetail',
  components: {
    CommonPage,
    ChooseMain,
    CreatePromotion,
    AdprojectBrand
  },
  directives: {
  },
  props: {
  },
  data() {
    var validatecontract = (rule, value, callback) => {
      if (value) {
        const { id, vendor_id, paid_account_kol_value } = this.formdata
        if (!id && !vendor_id && !paid_account_kol_value) {
          return this.$message.error('请填写销售方和广告商')
        }
        detailApi.CheckContractNoStatus({
          contract_no: value,
          ad_project_id: id || 0,
          vendor_id,
          paid_account_kol_value
        }).then(
          response => {
            if (response.data.res_status_code === '0') {
              callback()
            } else {
              callback(new Error(response.data.res_message))
            }
          }
        )
      } else {
        callback()
      }
    }
    return {
      flagType: this.$route.query.type,
      formdata: {},
      loading: false,
      vendor_list: [],
      celebrity_list: [],
      hr_organ_list: [],
      mediate_vendor_list: [],
      baseInfo: {},
      saveLoading: false,
      docModel: 'AdProjectModule',
      module: 'hr',
      dialogVisiblePromotion: false,
      isDisableIndex: undefined,
      rules: {
        vendor_id: [{ required: true, message: '请选择广告商', trigger: ['change', 'blur'] }],
        project_name: [{ required: true, message: '请输入广告名称', trigger: 'blur' }],
        brand_id: [{ required: true, message: '请选择品牌', trigger: 'blur' }],
        celebrity_id: [{ required: true, message: '请选择红人', trigger: ['change', 'blur'] }],
        hr_organ_id: [{ required: true, message: '请选择红人结算公司', trigger: ['change', 'blur'] }],
        paid_account_kol_value: [{ required: true, message: '请选择销售方', trigger: ['change', 'blur'] }],
        mediate_vendor_id: [{ required: true, message: '请选择居间服务商', trigger: ['change', 'blur'] }],
        contract_no: [{ validator: validatecontract, trigger: 'blur' }],
        ad_source_value: [{ required: true, message: '请选择广告来源', trigger: ['change', 'blur'] }]
      }
    }
  },
  created() {
    this.getInfo()
  },
  beforeDestroy() {
    sessionStorage.removeItem(this.$route.name)
  },
  methods: {
    async getInfo() {
      await GetBaseData({ codetypes: 'ad_source,currency' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      this.getPaidAccountList()
    },

    getPaidAccountList() {
      const { docModel, module } = this
      const data = {
        module,
        params: {
          docModel,
          QueryName: 'GetAdPaidAccountKols',
          Query: {}
        }
      }
      commonListApis.GetList(data).then(res => {
        if (res.data.res_status_code === '0') {
          this.$set(this.baseInfo, 'paid_account_kol', res.data.res_content || [])
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    getDocumentByIdData(data) {
      if (data && this.flagType > 1) {
        this.$set(this, 'formdata', deepClone(data.formValue))
        this.getRemoteOption()
        // this.remoteMethod(this.formdata.celebrity_name, 'GetHongrenOrgListForRemote', 'hr_organ_list')
        if (+this.flagType === 2) {
          this.getAdDisabledFieldType()
        }
        this.loading = true
        this.$nextTick(() => {
          this.loading = !this.formdata.id
        })
        const storageData = JSON.parse(sessionStorage.getItem(this.$route.name))
        if (storageData && storageData.saveType === 2 && this.flagType === 3) {
          this.handleOpenDialog()
        }
      }
    },
    getAdDisabledFieldType() {
      /*
        isDisableIndex分类规则：
        1：执行中、未开票、未收款
        2：执行中、已开票、未收款
        3：执行中、未开票、已收款
        4：执行中、已开票、已收款
        5：当天>入账月份次月6号
        6：待验收、未开票、未收款、无入账月份或当天<=入账月份次月6号
        7：待验收、已开票、未收款、无入账月份或当天<=入账月份次月6号
        8：待验收、未开票、已收款、无入账月份或当天<=入账月份次月6号
        9：待验收、已开票、已收款、无入账月份或当天<=入账月份次月6号
        10：已验收
      */
      detailApi.GetAdDisabledFieldType({
        adBusinessType: 'AdProject',
        id: this.formdata.id
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.isDisableIndex = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleInitCb(data) {
      data.formValue.currency_value = 'CNY'
      this.$set(this, 'formdata', deepClone(data.formValue))
    },
    // 远程搜索方法
    remoteMethod(query, dataSourceCode, selectList, type) {
      if (query !== '') {
        EexcuteDataSource({
          data_source_code: dataSourceCode,
          keyword_value: query
        }).then(res => {
          if (res.data.res_status_code === '0') {
            this[selectList] = res.data.res_content
            if (selectList == 'hr_organ_list') {
              // 红人变化时，自动带出结算公司
              if (type) {
                this.$set(this.formdata, 'hr_organ_id', '')
                this[selectList].length > 0 && this.$set(this.formdata, 'hr_organ_id', this[selectList][0].strValue)
              }
            }
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    },
    // 编辑/查看详情时获取远程搜索下拉列表
    getRemoteOption() {
      const configList = ['vendor', 'celebrity', 'mediate_vendor', 'hr_organ']
      configList.forEach(element => {
        this[element + '_list'] = []
        this[element + '_list'].push({
          strValue: this.formdata[element + '_id'],
          strKey: this.formdata[element + '_name']
        })
      })
    },
    // 广告商联动方法
    handleChangeVendor(vendor) {
      if (vendor && !this.formdata.mediate_vendor_id) {
        let vendor_name = ''
        this.vendor_list && this.vendor_list.forEach(Element => {
          if (Element.strValue === vendor) {
            vendor_name = Element.strKey
          }
        })
        this.$set(this.formdata, 'mediate_vendor_id', vendor)
        const mediate_vendor_list = []
        mediate_vendor_list.push({
          strValue: vendor,
          strKey: vendor_name
        })
        this.$set(this, 'mediate_vendor_list', mediate_vendor_list)
      }
    },
    // 红人联动方法: 通过红人查询红人结算公司，并自动带出结算公司
    handleChangeCelebrity(celebrity) {
      if (celebrity) {
        let celebrity_name = ''
        this.celebrity_list && this.celebrity_list.forEach(Element => {
          if (Element.strValue === celebrity) {
            celebrity_name = Element.strKey
          }
        })
        this.remoteMethod(celebrity_name, 'GetHongrenOrgListForRemote', 'hr_organ_list', 'celebrityChange')
      }
    },

    /**
     * @description: 表格验证
     * @param {*}
     * @return {*}
     */
    handleSubmit(saveType) {
      this.$refs['formSlots'].validate(valid => {
        if (valid) {
          this.saveType = saveType
          this.checkAdProjectRepeat()
        }
      })
    },
    // 提示有重复的广告单
    checkAdProjectRepeat() {
      detailApi.CheckAdProjectRepeat({
        id: this.formdata.id,
        hr_id: this.formdata.celebrity_id,
        brand_id: this.formdata.brand_id
      }).then(response => {
        if (response.data.res_status_code === '0') {
          const { is_repeat, message_datas } = response.data.res_content
          let sameMsg = ''
          if (message_datas && message_datas.length > 0) {
            sameMsg = message_datas.map(item => item.create_name + '创建的' + item.project_no + '、').toString()
          }
          const tipMesssage = sameMsg.substr(0, sameMsg.length - 1) + '广告单和此广告疑似相同，还要保存吗？'
          if (is_repeat) {
            this.$confirm(`${tipMesssage}`, '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning'
            })
              .then(() => {
                this.handleSave()
              })
          } else {
            this.handleSave()
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleSave() {
      const formData = {
        docModel: this.docModel,
        'formData': JSON.stringify({ ...this.formdata })
      }
      const params = {
        module: this.module,
        params: { ...formData }
      }
      this.saveLoading = true
      FormApis.SaveDocument(params).then(res => {
        this.saveLoading = false
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          sessionStorage.setItem(this.$route.name, JSON.stringify({ saveType: this.saveType }))
          this.successCb({ id: res.data.res_content })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 去编辑
    handleEdit() {
      const { path, query: { id, backPath }} = this.$route
      this.$router.push({
        path,
        query: {
          id,
          type: '2',
          t: +new Date(),
          parent_t: this.$route.query.t,
          backPath
        }
      })
    },
    // 保存后刷新页面
    successCb(row) {
      const formInstance = this.$refs['commonPage']
      formInstance.handleOpenDetail(row)
    },
    // 关闭页面
    handleCloseCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: this.$route.query.backPath,
        query: {
          t: +new Date()
        }
      })
    },
    handleOpenDialog() {
      this.dialogVisiblePromotion = true
      this.$nextTick(() => {
        this.$refs.CreatePromotion && this.$refs.CreatePromotion.handleInit(this.formdata)
      })
    },
    handleCloseDialog() {
      this.dialogVisiblePromotion = false
      this.$refs.commonList && this.$refs.commonList.getList()
    }
  }
}
</script>

