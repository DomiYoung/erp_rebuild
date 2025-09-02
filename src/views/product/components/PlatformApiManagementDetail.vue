<!--
 * @Descripttion: 广告项目详情
 * @Author: etong
 * @Date: 2022-05-09 08:37:47
 * @LastEditors: WangQi
 * @LastEditTime: 2023-03-23 15:08:10
-->
<template>
  <div v-loading="loading">
    <CommonPage
      ref="commonPage"
      :slots-form-data="formdata"
      :module-prop="module"
      :is-custom-back-path="true"
      doc-model-prop="PlatformApiManagement"
      custom-back-path="/product/portList"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <template slot="formItemsSlots">
        <el-form ref="formSlots" :rules="rules" :model="formdata" label-width="110px">
          <el-row :gutter="10">
            <el-col :span="8">
              <el-form-item label="业务类型" prop="business_type">
                <el-select
                  v-trim
                  v-model="formdata.business_type"
                  :disabled="+flagType == 3"
                  filterable
                  clearable
                  placeholder="请选择"
                  class="w100">
                  <el-option
                    v-for="item in baseInfoInt.BusinessType"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="接口类型" prop="type">
                <el-select
                  v-trim
                  v-model="formdata.type"
                  :disabled="+flagType == 3"
                  filterable
                  clearable
                  placeholder="请选择"
                  class="w100"
                  @change="handleChangeType">
                  <el-option
                    v-for="item in baseInfoInt.PlatformApiType"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="平台系统名称" prop="platform_id">
                <el-select
                  v-trim
                  v-model="formdata.platform_id"
                  :disabled="+flagType == 3"
                  filterable
                  clearable
                  placeholder="请选择"
                  class="w100">
                  <el-option
                    v-for="item in platform_list"
                    :key="item.strValue"
                    :label="item.strKey"
                    :value="item.strValue" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="8">
              <el-form-item label="接口名称" prop="isp_service_route_id">
                <el-select v-model.trim="formdata.isp_service_route_id" :disabled="flagType==3" :remote-method="(query)=>{remoteMethod(query,'GetRouteListRemoteSearch','isp_service_route_list')}" remote clearable filterable placeholder="请选择" class="w100">
                  <el-option v-for="item in isp_service_route_list" :key="item.strValue" :label="item.strKey" :value="item.strValue"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="数据流向" prop="data_flow_direction">
                <el-select
                  v-trim
                  v-model="formdata.data_flow_direction"
                  :disabled="+flagType == 3 || formdata.type===1"
                  filterable
                  clearable
                  placeholder="请选择"
                  class="w100">
                  <el-option
                    v-for="item in baseInfoInt.DataFlowDirection"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="16">
              <el-form-item label="备注" prop="remark">
                <el-input v-model.trim="formdata.remark" :disabled="flagType==3" clearable />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </template>
    </CommonPage>
  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import { GetBaseDataInt } from '@/api/common'
import { deepClone } from '@/utils/index'
import { EexcuteDataSource } from '@/api/system'

export default {
  name: 'PlatformApiManagementDetail',
  components: {
    CommonPage
  },
  directives: {
  },
  props: {
  },
  data() {
    return {
      module: 'erp',
      flagType: this.$route.query.type,
      formdata: {},
      loading: false,
      isp_service_route_list: [],
      platform_list: [],
      baseInfoInt: {},
      rules: {
        business_type: [{ required: true, message: '请选择业务类型', trigger: ['change', 'blur'] }],
        type: [{ required: true, message: '请选择接口类型', trigger: ['change', 'blur'] }],
        platform_id: [{ required: true, message: '请选择平台系统名称', trigger: ['change', 'blur'] }],
        isp_service_route_id: [{ required: true, message: '请输入接口名称', trigger: ['change', 'blur'] }],
        data_flow_direction: [{ required: true, message: '请选择数据流向', trigger: ['change', 'blur'] }]
      }
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    async getInfo() {
      await GetBaseDataInt({ codetypes: 'BusinessType,PlatformApiType,DataFlowDirection' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfoInt = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      await EexcuteDataSource({
        data_source_code: 'GetPlatformSystemList'
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.platform_list = res.data.res_content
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
        this.loading = true
        this.$nextTick(() => {
          this.loading = !this.formdata.id
        })
      }
    },
    handleChangeType(val) {
      if (val === 1) this.$set(this.formdata, 'data_flow_direction', 1)
    },
    // 远程搜索方法
    remoteMethod(query, dataSourceCode, selectList) {
      if (query !== '') {
        EexcuteDataSource({
          data_source_code: dataSourceCode,
          keyword_value: query
        }).then(res => {
          if (res.data.res_status_code === '0') {
            this[selectList] = res.data.res_content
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
      const { isp_service_route_id, route_name } = this.formdata
      const list = []
      list.push({
        strValue: isp_service_route_id,
        strKey: route_name
      })
      this.$set(this, 'isp_service_route_list', list)
    },
    /**
     * @description: 表格验证
     * @param {*}
     * @return {*}
     */
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['formSlots'].validate(valid => {
          if (valid) {
            const testFormDataCp = Object.assign({}, this.formdata)
            resolve({
              type: 'form',
              valid,
              formData: testFormDataCp
            })
          } else {
            reject({
              valid: false,
              message: '表单校验不通过'
            })
          }
        })
      })
    }
  }
}
</script>

