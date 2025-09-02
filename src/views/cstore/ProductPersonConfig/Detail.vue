<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-06-21 14:41:23
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-04-11 14:59:01
-->
<template>
  <div v-loading="loading">
    <CommonPage
      ref="commonPage"
      :slots-form-data="formData"
      :is-custom-back-path="true"
      :module-prop="module"
      doc-model-prop="ProductPersonConfig"
      custom-back-path="/erp/commonList/cstore/ProductPersonConfig"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <template slot="formTopLeftBtnSlots">
        <el-button
          size="mini"
          class="hasIcon-btn color333"
          type="default"
          icon="el-icon-back"
          @click="handleCloseCurrentPage"
        >返回</el-button
        >
        <el-button
          v-if="+flagType === 3"
          icon="el-icon-edit"
          size="mini"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="handleEdit"
        >去编辑</el-button
        >
        <el-button
          v-if="+flagType !== 3"
          :loading="submitLoading"
          size="mini"
          class="primary-btn"
          type="primary"
          @click="handleSubmit()"
        >保存</el-button
        >
      </template>
      <template slot="formItemsSlots">
        <el-form
          ref="formSlots"
          :rules="rules"
          :model="formData"
          label-width="110px"
        >
          <el-row :gutter="10">
            <el-col :span="8">
              <el-form-item label="店铺名称" prop="shop_no">
                <el-select
                  v-model="formData.shop_no"
                  :remote-method="
                    (query) => {
                      remoteMethod(query, 'GetShopListForRemote', 'shopList');
                    }
                  "
                  :disabled="+flagType === 3"
                  filterable
                  remote
                  clearable
                  placeholder="请选择"
                  class="w100"
                >
                  <el-option
                    v-for="item in shopList"
                    :key="item.strValue"
                    :label="item.strKey"
                    :value="item.strValue"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="快递费占比" prop="express_fee_rate">
                <el-input-number
                  v-model="formData.express_fee_rate"
                  :min="0"
                  :disabled="+flagType === 3"
                  :controls="false"
                  placeholder="请输入"
                  clearable
                  class="w100 inputNum"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="平台货品ID" prop="api_goods_id">
                <el-input-number
                  v-model="formData.api_goods_id"
                  :min="0"
                  :disabled="+flagType !== 1 "
                  :controls="false"
                  placeholder="请输入"
                  clearable
                  class="w100 inputNum"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="平台货品名称">
                <el-input
                  v-trim
                  :rows="3"
                  v-model="formData.api_goods_name"
                  type="textarea"
                  disabled/>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="负责人">
                <el-input
                  v-trim
                  v-model="formData.responsible_user"
                  :disabled="+flagType === 3"
                  placeholder="请输入"
                  size="mini"
                  @focus="focus($event)"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="品牌" prop="brand_code">
                <el-select
                  v-trim
                  v-model="formData.brand_code"
                  :remote-method="
                    (query) => {
                      remoteMethod(query, 'GetNormalBrandListForRemote', 'brandList');
                    }
                  "
                  :disabled="+flagType === 3"
                  clearable
                  placeholder="请选择"
                  remote
                  filterable
                  class="w100"
                >
                  <el-option
                    v-for="item in brandList"
                    :key="item.strValue"
                    :label="item.strKey"
                    :value="item.strValue"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="负责主管">
                <el-input
                  v-trim
                  v-model="formData.responsible_super"
                  :disabled="+flagType === 3"
                  placeholder="请输入"
                  size="mini"
                  @focus="focus($event)"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="类目" prop="property_ids">
                <el-cascader
                  ref="ProductPersonConfigCascader"
                  :disabled="+flagType === 3"
                  :props="lazyProps"
                  v-model="formData.property_ids"
                  clearable
                  class="w100"
                />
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
import { EexcuteDataSource } from '@/api/system'
import {
  GetBusinessProperty,
  GetSecondBusinessProperty
} from '@/api/cstore/productBusinessProperty'

import waves from '@/directive/waves'
import _ from 'lodash'
export default {
  name: 'ProductPersonlConfigDetail',
  components: {
    CommonPage
  },
  directives: {
    waves
  },
  data() {
    const self = this
    return {
      flagType: this.$route.query.type,
      loading: false,
      formData: {},
      shopList: [],
      brandList: [],
      module: 'erp',
      submitLoading: false,
      lazyProps: {
        lazy: true,
        lazyLoad(node, resolve) {
          if (!self.firstNode || !self.firstResolve) {
            if (node.level === 0) {
              self.firstNode = node
              self.firstResolve = resolve
              self.generateData(node, resolve)
            }
            return
          }
          self.generateData(node, resolve)
        }
      },
      rules: {
        shop_no: [
          { required: true, message: '请选择店铺名称', trigger: 'change' }
        ],
        express_fee_rate: [
          { required: true, message: '请输入快递费占比', trigger: 'blur' }
        ],
        api_goods_id: [
          { required: true, message: '请输入平台货品ID', trigger: 'blur' }
        ],
        brand_code: [
          { required: true, message: '请选择品牌', trigger: 'blur' }
        ],
        property_ids: [
          { required: true, message: '请选择类目', trigger: 'blur' }
        ],
        end_time: [
          { required: true, message: '请选择结束生效时间', trigger: 'change' }
        ],
        start_time: [
          { required: true, message: '请选择开始生效时间', trigger: 'change' }
        ]
      }
    }
  },
  methods: {
    getDocumentByIdData(data) {
      if (data && this.flagType > 1) {
        this.loading = true
        this.$set(this, 'formData', Object.assign({}, data.formValue))
        this.getRemoteOption()
        this.generateData(this.firstNode, this.firstResolve)
        this.closeLoading()
      }
    },

    closeLoading() {
      this.$nextTick(() => {
        this.$refs.formSlots.clearValidate()
        this.loading = +this.flagType === 4 ? false : !this.formData.id
      })
    },

    remoteMethod(query, codeName, list) {
      if (query) {
        this.GetGoodsList(query, codeName, list)
      } else {
        this[list] = []
      }
    },

    GetGoodsList: _.debounce(async function(query, codeName, list) {
      try {
        const res = await EexcuteDataSource({
          data_source_code: codeName,
          keyword_value: query || ''
        })
        if (+res.data.res_status_code === 0) {
          this[list] = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    generateData(node, resolve) {
      const { level, data = {}} = node
      const { value } = data
      const params = level >= 1 ? { parent_id: value } : { property_level: 0 }
      const Api = level >= 1 ? GetSecondBusinessProperty : GetBusinessProperty
      Api(params).then((response) => {
        let nodes = []
        const { res_content } = response.data
        nodes = res_content.map((item) => {
          const isLeaf = item.is_need_child
          return {
            label: item.property_value,
            value: item.id,
            leaf: !isLeaf
          }
        })
        resolve(nodes)
      })
    },

    // 编辑/查看详情时获取远程搜索下拉列表
    getRemoteOption() {
      const configList = ['shop', 'brand']
      configList.forEach((element) => {
        this[element + 'List'] = []
        this[element + 'List'].push({
          strValue:
            this.formData[
              element === 'shop' ? element + '_no' : element + '_code'
            ],
          strKey: this.formData[element + '_name']
        })
      })
    },

    focus(event) {
      event.currentTarget.select()
    },

    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['formSlots'].validate((valid) => {
          if (valid) {
            const testFormDataCp = Object.assign({}, this.formData)
            testFormDataCp.property_id =
              testFormDataCp.property_ids[
                testFormDataCp.property_ids.length - 1
              ]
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
            this.$message.error('表单校验不通过')
          }
        })
      })
    },

    // 保存
    handleSubmit() {
      Promise.all([this.slotsFormValidate()])
        .then((res) => {
          const formInstance = this.$refs['commonPage']
          this.submitLoading = true
          formInstance.onSubmit({})
        })
        .catch((err) => {
          return err
        })
      setTimeout(() => {
        this.submitLoading = false
      }, 3000)
    },

    // 保存后刷新页面
    successCb() {
      const formInstance = this.$refs['commonPage']
      formInstance.handleOpenDetail({ id: this.formdata.id })
    },

    // 关闭页面
    handleCloseCurrentPage() {
      this.$refs['commonPage'].closeCurrentPage()
    },

    handleCopyOpr() {
      this.$refs['commonPage'].handleCopyOpr()
    },

    // 编辑
    handleEdit() {
      const formInstance = this.$refs['commonPage']
      formInstance.toEdit()
      this.flagType = this.$route.query.type
    }
  }
}
</script>
