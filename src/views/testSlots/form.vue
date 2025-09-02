<!--
 * @Author: etong
 * @Date: 2021-10-09 15:28:24
 * @LastEditTime: 2022-12-07 11:02:27
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\views\testSlots\form.vue
 * Think first, Program later
-->
<template>
  <div class="">
    <CommonPage
      ref="commonPage"
      :slots-form-data="slotsFormData"
      :is-custom-back-path="true"
      slot-del-ids="[1,2]"
      model-code="TestDetail"
      module-prop="erp"
      doc-model-prop="NcReportSkuExpirationDateTbl"
      custom-back-path="/test/123"
      old-detail-list="oldDetailList"
      new-detail-list="newDetailList"
      @getFormThisData="getFormThisData"
    >

      <template slot="formTopLeftBtnSlots">
        <el-button
          type="primary"
          @click="testSubmit">保存并提交审核
        </el-button>
      </template>
      <!-- <template slot="formItemsSlots">
        <el-form ref="formSlots" :inline="true" :rules="rules" :model="testFormData" label-width="80px">
          <el-form-item label="币种" prop="currency_code">
            <el-select
              v-model.trim="testFormData.currency_code"
              filterable
              allow-create
              default-first-option
              style="width:100%;"
              placeholder="请选择订单类型">
              <el-option
                v-for="(item,index) in baseInfo.wms_goods_currency"
                :key="item.value"
                :label="item.name"
                :value="item.value+''"/>
            </el-select>
          </el-form-item>
          <el-form-item label="汇率" prop="exchangeRate">
            <el-input v-model="testFormData.exchangeRate"/>
          </el-form-item>
        </el-form>
      </template> -->
      <template slot="tableItemsSlots">
        <el-form ref="tableSlots" :inline="true" :rules="rules" :model="addJsonForm" label-width="80px">
          <el-table :data="addJsonForm.params" style="width: 100%" border>
            <el-table-column type="selection" width="55" align="center"/>
            <el-table-column label="货品编号" prop="wdt_spec_no" align="left" width="100"/>
            <el-table-column label="货品名称" prop="goods_name" align="left" width="250"/>
            <el-table-column align="center">
              <template slot="header" slot-scope="scope">
                <span style="color:#2d65dc;">原币金额</span>
                <i style="color:#F56C6C;">*</i>
              </template>
              <template slot-scope="scope">
                <el-form-item
                  :prop="'params.' + scope.$index + '.oversea_amount'"
                  :rules="addJsonForm.addJsonRules.oversea_amount"
                >
                  <el-input
                    v-model="scope.row.oversea_amount"
                    type="text"
                    autocomplete="off"
                  />
                </el-form-item>
              </template>
            </el-table-column>
            <el-table-column align="center">
              <template slot="header" slot-scope="scope">
                <span style="color:#2d65dc;">实际金额</span>
                <i style="color:#F56C6C;">*</i>
              </template>
              <template slot-scope="scope">
                <el-form-item
                  :prop="'params.' + scope.$index + '.actual_amount'"
                  :rules="addJsonForm.addJsonRules.actual_amount"
                >
                  <el-input
                    v-model="scope.row.actual_amount"
                    type="text"
                    autocomplete="off"
                  />
                </el-form-item>
              </template>
            </el-table-column>
          </el-table>
          <div>
            <p>
              <span>原币总金额</span>
              <!-- <span>{{ number_format(oversea_amount_total*formdata.exchange_rate) || 0 }}</span> -->
            </p>
            <p>
              <span>实际总金额</span>
              <!-- <span>{{ number_format(actual_amount_total*formdata.exchange_rate) || 0 }}</span> -->
            </p>
          </div>
        </el-form>
      </template>
    </CommonPage>
    <!-- :before-close="handleClose" -->

    <el-dialog
      :visible.sync="dialogVisible"
      title="提示"
      width="30%">
      <span>这是一段信息</span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="dialogVisible = false">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
// const jsDiff = require('diff')
import _ from 'lodash'
import { GetBaseData } from '@/api/common'

export default {
  name: 'TestFormSlots',
  components: {
    CommonPage
  },
  directives: {
  },
  props: {
  },
  data() {
    return {
      baseInfo: {},
      baseCodes: [
        {
          name: 'wms_goods_currency', // 申请币种
          value: 'currency_code'
        }
      ],
      dialogVisible: false,
      testFormData: {},
      slotsFormData: {}, // testFormData副本
      rules: {
        name: [{
          required: true,
          message: '不能为空'
        }]
      },
      addJsonForm: {
        params: [
          {
            wdt_spec_no: 'KT0106',
            goods_name: 'KT 冰淇淋卸妆膏 100g',
            actual_amount: 60249.6,
            oversea_amount: 60249.6
          },
          {
            wdt_spec_no: 'KT0011',
            goods_name: 'KT 土豆泥卸妆膏 100g',
            actual_amount: 222800,
            oversea_amount: 222800
          },
          {
            wdt_spec_no: 'KT007',
            goods_name: 'KT酸奶洗面奶 100g',
            actual_amount: 7940,
            oversea_amount: 7940
          }
        ],
        addJsonRules: {
          name: [
            { required: true, message: '请输入成员名称', trigger: 'blur' }
          ],
          value: [
            { required: true, message: '成员值不能为空', trigger: 'blur' }
          ]
        }
      }

    }
  },
  computed: {

  },
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    const arr1 = [{
      a: 1,
      b: [
        {
          c: 4
        }
      ]
    }
    ]
    const arr2 = [{
      a: 1,
      b: [
        {
          c: 4
        }
      ]
    }]
    console.log(_.differenceWith(arr1, arr2, _.isEqual))
  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    /**
     * @description: 初始化数据
     * @param {*}
     * @return {*}
     */
    getInfo() {
      const codes = []
      this.baseCodes.forEach(element => {
        codes.push(element.name)
      })
      GetBaseData({
        codetypes: codes.join(',')
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 获取子组件form对象
     * @param {*}
     * @return {*}
     */
    getFormThisData(data) {
      console.log('getFormThisData data', data)
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    testSubmit() {
      const formInstance = this.$refs['commonPage']
      console.log('formInstance', formInstance)
      formInstance.onSubmit(this.testCallback)
    },
    /**
     * @description:
     * @param {*} data
     * @param {*} formInstance
     * @return {*}
     */
    testCallback(data, formInstance) {
      console.log('data', data)
      console.log('formInstance', formInstance)
    },
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['formSlots'].validate(valid => {
          if (valid) {
            const testFormDataCp = Object.assign({}, this.testFormData)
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
    },
    slotsTableValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['tableSlots'].validate(valid => {
          if (valid) {
            const testTableDataCp = Object.assign([], this.addJsonForm['params'])
            resolve({
              type: 'table',
              valid,
              tableData: testTableDataCp
            })
          } else {
            reject({
              valid: false,
              message: '表格校验不通过'
            })
          }
        })
      })
    },
    handleClose() {
      this.dialogVisible = false
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>

</style>
