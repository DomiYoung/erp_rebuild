<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-16 11:36:37
 * @LastEditors: WangQi
 * @LastEditTime: 2021-12-02 19:59:10
-->
<template>
  <div v-loading="loading">
    <!-- :slot-del-ids="[1,2]" -->
    <CommonPage
      ref="commonPage"
      :slots-form-data="formdata"
      :is-custom-back-path="true"
      module-prop="erp"
      doc-model-prop="CGInternalTransactionConfig"
      custom-back-path="/erp/commonList/purchaseSettlement/CGInternalTransactionConfig"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <template slot="formItemsSlots">
        <el-form ref="formSlots" :rules="rules" :model="formdata" class="topSelectArea" label-width="80px">
          <el-row :gutter="10" class="topSelectArea">
            <el-col :span="8">
              <el-form-item
                label="供应商"
                prop="provider_id">
                <SupplierTemplate
                  :logistics-id-prop.sync ="formdata.provider_id"
                  :logistics-no-prop.sync ="formdata.provider_no"
                  :distinguish="2"
                  :disabled="+flagType !==1"
                  :ten-data-flag="false" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="销售店铺" prop="shop_no">
                <el-select
                  v-trim v-model="formdata.shop_no"
                  :disabled="+flagType == 3"
                  filterable
                  clearable
                  class="w100"
                  placeholder="请选择店铺"
                >
                  <el-option
                    v-for="item in shopList"
                    :key="item.shop_no"
                    :label="item.shop_name"
                    :value="item.shop_no" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="8">
              <el-form-item label="客户网名" prop="customer_name">
                <el-input v-trim v-model="formdata.customer_name" :disabled="+flagType == 3" placeholder="请输入客户网名"/>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="可选仓库" prop="warehouse_no">
                <el-select
                  v-trim v-model="formdata.warehouse_no"
                  :disabled="+flagType == 3"
                  filterable
                  clearable
                  multiple
                  placeholder="请选择可选仓库"
                  class="w100">
                  <el-option
                    v-for="item in warehouseList"
                    :key="item.warehouse_no"
                    :label="item.warehouse_name"
                    :value="item.warehouse_no" />
                </el-select>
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
import { GetShopByUser, GetWarehouseList } from '@/api/common'
import SupplierTemplate from '@/views/stockcontrol/components/SupplierTemplate'
import { deepClone } from '@/utils/index'

export default {
  name: 'CGInternalTransactionConfigDetail',
  components: {
    CommonPage,
    SupplierTemplate
  },
  directives: {
  },
  props: {
  },
  data() {
    var check_provider_id = (rule, value, callback) => {
      this.$nextTick(() => {
        if (!this.formdata.provider_id) {
          return callback(new Error('请选择供应商'))
        } else {
          this.$refs.formSlots.clearValidate('provider_id')
          callback()
        }
      })
    }
    return {
      flagType: this.$route.query.type,
      formdata: {
        warehouse_no: []
      },
      loading: false,
      shopList: [],
      warehouseList: [],
      cpformdata: {},
      rules: {
        provider_id: [{
          required: true,
          validator: check_provider_id,
          trigger: 'change'
        }],
        shop_no: [{
          required: true,
          message: '请选择店铺',
          trigger: 'change'
        }],
        customer_name: [{
          required: true,
          message: '请输入客户网名',
          trigger: 'blur'
        }],
        warehouse_no: [{
          required: true,
          message: '请选择可选仓库',
          trigger: 'change'
        }]
      }
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    async getInfo() {
      await GetShopByUser().then(response => {
        if (response.data.res_status_code === '0') {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      await GetWarehouseList().then(response => {
        if (response.data.res_status_code === '0') {
          this.warehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getDocumentByIdData(data) {
      if (data && this.flagType > 1) {
        this.loading = true
        this.changeWarehouseNo(data.formValue)
        this.$nextTick(() => {
          this.loading = !this.formdata.id
        })
      }
    },
    // 仓库号转类型：多选下拉列表为数组
    changeWarehouseNo(formdata){
      const newFormdata = deepClone(formdata)
      if(Object.prototype.toString.call(formdata.warehouse_no) === '[object String]'){
        formdata.warehouse_no && formdata.warehouse_no.split(',').length > 0 && (newFormdata.warehouse_no = newFormdata.warehouse_no.split(','))
      }
      this.$set(this, 'formdata', Object.assign({}, newFormdata))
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
            // 保存时仓库转为字符串
            if(Object.prototype.toString.call(this.formdata.warehouse_no) === '[object Array]'){
              testFormDataCp.warehouse_no = testFormDataCp.warehouse_no.join(',')
            } 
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
<style lang='scss' scoped>
.topSelectArea {
    padding-bottom: 10px;
    box-sizing: border-box;
    .el-form-item--mini.el-form-item {
      margin-bottom: 20px;
    }
    /deep/.el-form-item--mini .el-form-item__label{
      line-height: 28px
    }
  }

</style>
