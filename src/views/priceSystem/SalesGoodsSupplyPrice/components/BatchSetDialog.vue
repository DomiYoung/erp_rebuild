<template>
  <el-dialog
    title="批量设置"
    :visible.sync="dialogVisible"
    width="500px"
    :append-to-body="true"
    :close-on-click-modal="false"
    @close="handleClose"
  >
    <el-form
      ref="form"
      :model="form"
      label-width="100px"
      size="small"
    >
      <!-- 客户 -->
      <el-form-item label="客户" prop="customer_code">
        <el-select
          v-model="form.customer_code"
          placeholder="请搜索"
          clearable
          remote
          :remote-method="GetCustomerListForRemote"
          filterable
          style="width: 100%"
          @change="customerHandle"
        >
          <el-option
            v-for="item in customerList"
            :key="item.customer_code"
            :label="item.name"
            :value="item.customer_code"
          />
        </el-select>
      </el-form-item>

      <!-- 生效时间 -->
      <el-form-item label="生效时间" prop="effect_time">
        <el-date-picker
          v-model="form.effect_time"
          type="date"
          placeholder="请选择"
          format="yyyy-MM-dd"
          value-format="yyyy-MM-dd"
          :picker-options="pickerOptionsStart"
          style="width: 100%"
        />
      </el-form-item>

      <!-- 失效时间 -->
      <el-form-item label="失效时间" prop="lose_effect_time">
        <el-date-picker
          v-model="form.lose_effect_time"
          type="date"
          placeholder="请选择"
          format="yyyy-MM-dd"
          value-format="yyyy-MM-dd"
          :picker-options="pickerOptionsStart"
          style="width: 100%"
        />
      </el-form-item>

      <!-- 备注 -->
      <el-form-item label="备注" prop="remark">
        <el-input
          v-model="form.remark"
          type="textarea"
          :rows="3"
          placeholder="请输入备注"
          maxlength="200"
          show-word-limit
        />
      </el-form-item>
    </el-form>

    <div slot="footer" class="dialog-footer">
      <el-button @click="handleClose">取 消</el-button>
      <el-button type="primary" @click="handleConfirm">确 定</el-button>
    </div>
  </el-dialog>
</template>

<script>
import commonMixin from '@/utils/mixins/commonMixin.js'
export default {
  name: 'BatchSetDialog',
  mixins: [commonMixin],
  data() {
    return {
      dialogVisible: false,
      form: {
        customer_code: '',
        effect_time: '',
        lose_effect_time: '',
        remark: ''
      },
      customerList: [],
      pickerOptionsStart: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7 // 当天及未来不可选
        }
      }
    }
  },
  methods: {
    // 打开弹框
    open() {
      this.dialogVisible = true
    },

    // 关闭弹框
    handleClose() {
      this.dialogVisible = false
      this.$refs.form.resetFields()
      this.form = {
        customer_code: '',
        effect_time: '',
        lose_effect_time: '',
        remark: ''
      }
    },

    // 客户远程搜索
    async GetCustomerListForRemote(query) {
      const params = {
        module: 'sales',
        docModel: 'SalesCanSellerGood',
        queryName: 'GetSalesCanSellerGoodChooseCustomer',
        Query: {
          seller_nickname: query
        }
      }
      const res_content = await this.GetPageTurnList(params)
      if (res_content) {
        // 处理数据 name =  customer_code  + seller_nickname
        res_content.data_list.forEach((item) => {
          item.name = item.customer_code + ' ' + item.seller_nickname
        })
        this.customerList = res_content.data_list
      }
    },

    // 客户选择处理
    customerHandle(value) {
      const customerData = this.customerList.find(item => item.customer_code === value)
      if (customerData) {
        this.form.discount_type = customerData.discount_type || 2
        this.form.discount_type_name = customerData.discount_type_name || '建议零售价'
      }
    },

    // 确认按钮
    handleConfirm() {
      this.$refs.form.validate(valid => {
        if (valid) {
          this.$emit('confirm', this.form, this.customerList)
          // this.$emit('refresh', this.customerList)
          this.handleClose()
        }
      })
    }
  }
}
</script>
