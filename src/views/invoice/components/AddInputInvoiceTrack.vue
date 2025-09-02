<template>
  <!-- 弹框 -->
  <el-dialog
    :title="title"
    :visible.sync="dialogVisible"
    :append-to-body="true"
    :close-on-click-modal="false"
    top="5vh"
    width="55%"
  >
    <el-form
      ref="form"
      :model="formData"
      :rules="rules"
      label-width="130px"
    >
      <el-row :gutter="10">
        <el-col :span="8">
          <el-form-item label="店铺" prop="shop_id">
            <el-select
              v-model="formData.shop_id"
              :remote-method="
                (query) => {
                  remoteMethodHandle(query, 'GetShopByUser', 'shopList');
                }
              "
              filterable
              remote
              clearable
              placeholder="店铺"
              class="filter-item w100"
              @change="shopNoChange"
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
          <el-form-item label="公司主体" prop="payer_tax_id">
            <el-select
              v-model="formData.payer_tax_id"
              :remote-method="remoteCompany"
              remote
              class="filter-item w100"
              clearable
              placeholder="请选择"
              filterable
              @change="changeCompany"
            >
              <el-option
                v-for="item in subjectOrCustomersList"
                :key="item.strValue"
                :label="item.strKey"
                :value="item.strValue"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="开票账单ID" prop="account_id">
            <el-input v-model="formData.account_id" placeholder="请填写" clearable />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="发票号" prop="invoice_no">
            <el-input v-model="formData.invoice_no" placeholder="请填写" clearable />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="发票日期" prop="bill_date">
            <el-date-picker
              v-model="formData.bill_date"
              v-trim
              type="date"
              placeholder="请选择"
              class="filter-item w100"
              style="width: 100%;"
              clearable
              value-format="yyyyMMdd"
            />
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="销方名称" prop="seller_name">
            <el-input v-model="formData.seller_name" placeholder="请填写" clearable />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="发票类型" prop="invoice_type">
            <el-select
              v-model="formData.invoice_type"
              clearable
              placeholder="请输入发票类型"
              filterable
              class="filter-item w100"
            >
              <el-option
                v-for="item in baseInfo.erpa_customer_invoice_type"
                :key="item.strValue"
                :label="item.strKey"
                :value="item.strValue"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="发票含税金额(元)" prop="tax_amount_digits">
            <el-input
              v-model="formData.tax_amount_digits"
              onkeyup="this.value=this.value.replace(/[^0-9.-]/g,'').replace(/(\..*)\./g, '$1')"
              placeholder="请填写"
              clearable
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="税额(元)" prop="tax_total">
            <el-input
              v-model="formData.tax_total"
              placeholder="请填写"
              onkeyup="this.value=this.value.replace(/[^0-9.-]/g,'').replace(/(\..*)\./g, '$1')"
              clearable
            />
          </el-form-item>
        </el-col>
        <el-col :span="16">
          <el-form-item label="备注" prop="remark">
            <el-input
              v-model="formData.remark"
              placeholder="请填写"
              type="textarea"
              clearable
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="10">
        <el-col :span="24">
          <el-form-item label="附件" prop="bill_url">
            <UploadFile
              id="bill_url"
              :files="formData.bill_url"
              :accepted-files="'.xlsx,.xls,.doc,.docx,.pdf,.jpg,.gif,.png'"
              :max-files="5"
              :disabled="true"
              @changeFile="changeImageUrl"
            />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button :loading="loading" type="primary" @click="submitForm">确认</el-button>
    </div>
  </el-dialog>

</template>

<script>
import { EexcuteDataSource } from '@/api/system'
import { debounce } from 'lodash'
import UploadFile from '@/components/UploadFile'
import { InputInvoiceUpdate, InputInvoiceAdd } from '@/api/invoice/onlineInvoiceApply'
export default {
  components: {
    UploadFile
  },
  data() {
    return {
      dialogVisible: false,
      title: '新增发票信息 ',
      loading: false,
      shopList: [],
      subjectOrCustomersList: [],
      baseInfo: {
        erpa_customer_invoice_type: []
      },
      formData: {},
      rules: {
        shop_id: [
          { required: true, message: '请选择店铺', trigger: 'change' }
        ],
        payer_tax_id: [
          { required: true, message: '请选择公司主体', trigger: 'change' }
        ],
        invoice_no: [
          { required: true, message: '请填写发票号', trigger: 'blur' }
        ],
        bill_date: [
          { required: true, message: '请选择发票日期', trigger: 'change' }
        ],
        invoice_type: [
          { required: true, message: '请选择发票类型', trigger: 'change' }
        ],
        tax_amount_digits: [
          { required: true, message: '请填写发票含税金额', trigger: 'blur' }
        ],
        tax_total: [
          { required: true, message: '请填写税额', trigger: 'blur' }
        ]
      }
    }
  },
  created() {
    this.invoiceType()
  },
  methods: {
    // erpa_customer_invoice_type,EexcuteDataSource
    invoiceType() {
      EexcuteDataSource({
        data_source_code: 'erpa_customer_invoice_type'
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo.erpa_customer_invoice_type = response.data.res_content
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    },
    handleClose() {

    },
    // 打开弹框
    openDialog(row) {
      this.dialogVisible = true
      // 编辑
      if (row) {
        this.title = '发票信息修改'
        this.formData = { ...row }
        // 处理店铺和公司主体的回显
        this.shopList = [{ strValue: row.shop_id, strKey: row.shop_name }]
        this.subjectOrCustomersList = [{ strValue: row.payer_tax_id, strKey: row.payer_name }]
      } else {
        this.title = '新增发票信息'
        this.$refs.form.resetFields()
        this.formData = {
          shop_id: '',
          payer_tax_id: '',
          account_id: '',
          invoice_no: '',
          bill_date: '',
          seller_name: '',
          invoice_type: '',
          tax_amount_digits: '',
          tax_total: '',
          remark: '',
          bill_url: '',
          title: ''
        }
        this.shopList = []
        this.subjectOrCustomersList = []
      }
    },
    // 保存方法
    submitForm() {
      this.$refs.form.validate(async valid => {
        if (valid) {
          this.loading = true
          const params = { ...this.formData }
          const isAdd = this.title === '新增发票信息'
          const method = isAdd ? InputInvoiceAdd : InputInvoiceUpdate
          const message = isAdd ? '新增成功' : '修改成功'
          // 处理时间格式 2025-03-11T00:00:00  转化为 20250311  特殊需求
          if (!isAdd) {
            params.bill_date = params.bill_date.replace(/-/g, '').replace('T00:00:00', '')
          }
          // 根据formData.invoice_type在baseInfo.erpa_customer_invoice_type中找到对应的name
          const findItem = this.baseInfo.erpa_customer_invoice_type.find(item => item.strValue === params.invoice_type)
          if (findItem) {
            params.title = findItem.strKey
          }
          method(params).then(res => {
            this.loading = false
            if (+res.data.res_status_code === 0) {
              this.$message.success(message)
              this.$emit('refresh')
              this.dialogVisible = false
            } else {
              this.$message.error(res.data.res_message)
            }
          }).catch(() => {
            this.loading = false
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    /**
     * @description: 品牌,店铺远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteMethodHandle(query, codeName, list) {
      if (query) {
        this.GetGoodsList(query, codeName, list)
      } else {
        this[list] = []
      }
    },

    /**
     * @description: 品牌,店铺远程搜索公用方法
     * @param {*} query
     * @return {*}
     */
    GetGoodsList: debounce(async function(query, codeName, list) {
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
     * @description: 公司主体搜索
     * @param {*} query
     * @return {*}
     */
    remoteCompany(query) {
      if (query) {
        EexcuteDataSource({
          data_source_code: 'erpa_company_archive_registration_no',
          keyword_value: query || ''
        }).then((response) => {
          if (+response.data.res_status_code === 0) {
            // 将strValue转化为string
            this.subjectOrCustomersList = response.data.res_content
          } else {
            this.$message.error(response.data.res_message)
          }
        })
      }
    },

    /**
     * @description: 公司主体
     * @param {*}
     * @return {*}
     */
    changeCompany(val) {
      this.changeField(this.subjectOrCustomersList, val, 'payer_name', 'strValue')
    },

    // 店铺
    shopNoChange(val) {
      this.changeField(this.shopList, val, 'shop_name', 'strValue')
    },

    /**
     * @description: 远程搜索下拉获取code对应那么name
     * @param {*}
     * @return {*}
     */
    changeField(list, value, fieldKey, fieldValue) {
      const findItem = list.find((item) => item[fieldValue] === value)
      if (findItem) {
        this.formData[fieldKey] = findItem.strKey || findItem.name
      }
    },

    // 上传附件
    /**
     * @description: 上传图片
     * @param {*} i
     * @return {*}
     */
    changeImageUrl(i) {
      this.formData.bill_url = i
    }
  }
}
</script>

<style>

</style>
