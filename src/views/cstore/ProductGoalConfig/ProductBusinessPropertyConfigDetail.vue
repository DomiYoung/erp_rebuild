<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-06-21 14:41:23
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-04-01 10:37:01
-->
<template>
  <div v-loading="loading">
    <CommonPage
      ref="commonPage"
      :slots-form-data="formData"
      :is-custom-back-path="true"
      :module-prop="module"
      doc-model-prop="ProductBusinessPropertyConfig"
      custom-back-path="/erp/commonList/cstore/ProductGoalConfig"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <template slot="formItemsSlots">
        <el-form
          ref="formSlots"
          :rules="rules"
          :model="formData"
          label-width="120px"
        >
          <el-row :gutter="10">
            <el-col :span="8">
              <el-form-item label="日期" prop="property_month">
                <el-date-picker
                  :clearable="true"
                  v-model="formData.property_month"
                  :disabled="+flagType === 3"
                  type="month"
                  placeholder="日期"
                  value-format="yyyy-MM"
                  format="yyyy-MM"
                  class="filter-item w100"
                />
              </el-form-item>
            </el-col>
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
          <el-row :gutter="10">
            <el-col :span="8">
              <el-form-item label="发货目标" prop="goal_value">
                <el-input-number
                  v-model="formData.goal_value"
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
              <el-form-item label="商品毛利额目标" prop="goods_grossprofit_value">
                <el-input-number
                  v-model="formData.goods_grossprofit_value"
                  :min="0"
                  :disabled="+flagType === 3"
                  :controls="false"
                  placeholder="请输入"
                  clearable
                  class="w100 inputNum"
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
  GetproductBusinessProperty
} from '@/api/cstore/productBusinessPropertyConfig'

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
      module: 'erp',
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
        property_month: [
          { required: true, message: '请选择日期', trigger: 'change' }
        ],
        goal_value: [
          { required: true, message: '请输入发货目标', trigger: 'blur' }
        ],
        goods_grossprofit_value: [
          { required: true, message: '请输入商品毛利额目标', trigger: 'blur' }
        ],
        property_ids: [
          { required: true, message: '请选择类目', trigger: 'blur' }
        ]
      }
    }
  },
  methods: {
    /**
     * @description: 获取详情数据后的回调函数
     * @param {*} data CommonPage组件的数据
     * @return {*}
     */
    getDocumentByIdData(data) {
      if (data && this.flagType > 1) {
        this.loading = true
        this.$set(this, 'formData', Object.assign({}, data.formValue))
        this.generateData(this.firstNode, this.firstResolve)
        this.getRemoteOption()
        this.closeLoading()
      }
    },

    /**
     * @description: loading关闭函数
     */
    closeLoading() {
      this.$nextTick(() => {
        this.$refs.formSlots.clearValidate()
        this.loading = +this.flagType === 4 ? false : !this.formData.id
      })
    },

    /**
     * @description: 远程搜索
     * @param {*} query 输入关键字
     * @param {*} codeName 数据源code
     * @param {*} list 下拉列表code
     * @return {*}
     */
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

    /**
     * @description: 级联子节点生成
     * @param {*} node 子节点
     * @param {*} resolve
     * @return {*}
     */
    generateData(node, resolve) {
      const { level, data = {}} = node
      const { value } = data
      const params = level >= 1 ? { parent_id: value, level } : { parent_id: 0, level: 0 }
      GetproductBusinessProperty(params).then((response) => {
        let nodes = []
        const { res_content } = response.data
        this.$nextTick(() => {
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
      })
    },

    /**
     * @description: 编辑/查看详情时获取远程搜索下拉列表
     */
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

    /**
     * @description: 选中输入框内容
     * @param {*} event
     * @return {*}
    */
    focus(event) {
      event.currentTarget.select()
    },

    /**
     * @description: 表格验证
     */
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
    }
  }
}
</script>
