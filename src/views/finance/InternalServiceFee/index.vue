<!--
 * @Descripttion: 账单模板配置
 * @Author: etong
 * @Date: 2022-03-17 17:26:57
 * @LastEditors: WangQi
 * @LastEditTime: 2022-03-31 17:57:01
-->
<template>
  <div class="">
    <CommonList ref="commonList" module-prop="nc" doc-model-prop="InternalServiceFee" @rightMenuOperation="rightMenuOperation">
      <template slot="multipleListTopBtns" slot-scope="multipleData">
        <el-button :loading="batchAccrualLoading" class="filter-item" round type="primary" icon="el-icon-plus" @click="handleBatchAccrual(multipleData.scopeData)">批量计提</el-button>
        <el-button :loading="pushPreAccountLoading" round type="primary" class="filter-item" @click="handlePushPreAccount(multipleData.scopeData)">推送预记账</el-button>
      </template>
      <template slot="contextMenuListSlots">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleManualModify(activeTableRow)">
          <span>手工修改计提</span>
        </el-dropdown-item>
      </template>
    </CommonList>

    <!-- 手工修改计提弹框 -->
    <el-dialog
      title="手工修改计提数据 (此修改仅对本条数据生效)"
      :visible.sync="dialogVisible"
      width="700px"
      :close-on-click-modal="false"
      append-to-body
      @close="handleDialogClose"
    >
      <el-form ref="editForm" :model="editFormData" :rules="editRules" label-width="140px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="计提单据号">
              <el-input v-model="editFormData.order_no" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="预提比例 (%)" prop="provision_ratio">
              <el-input
                v-model.number="editFormData.provision_ratio"
                placeholder="预提比例"
                @input="validateNumber($event, editFormData, 'provision_ratio')"
              >
                <template slot="append">%</template>
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="实际比例 (%)" prop="ratio">
              <el-input
                v-model.number="editFormData.ratio"
                placeholder="实际比例"
                @input="validateNumber($event, editFormData, 'ratio')"
              >
                <template slot="append">%</template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="计提基数" prop="accrual_base">
              <el-input
                v-model.number="editFormData.accrual_base"
                placeholder="计提基数"
                @input="validateMoney($event, editFormData, 'accrual_base')"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="本年应累计计提" prop="accrual_year_should">
              <el-input
                v-model.number="editFormData.accrual_year_should"
                placeholder="本年应累计计提"
                @input="validateMoney($event, editFormData, 'accrual_year_should')"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="本年已累计计提" prop="accrual_year_already">
              <el-input
                v-model.number="editFormData.accrual_year_already"
                placeholder="本年已累计计提"
                @input="validateMoney($event, editFormData, 'accrual_year_already')"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="本月应计提金额" prop="accrual_month">
              <el-input
                v-model.number="editFormData.accrual_month"
                placeholder="本月应计提金额"
                style="color: #E6A23C"
                @input="validateMoney($event, editFormData, 'accrual_month')"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <div slot="footer" class="dialog-footer">
        <el-button @click="handleDialogClose">取消</el-button>
        <el-button type="primary" :loading="saveLoading" @click="handleSave">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import CommonList from '@/views/commonPage/commonList'
import CommonFormApi from '@/api/commonPage/commonForm'
import { disableInternalServiceFeeRule, BatchAccrual, PushPreAccount } from '@/api/finance/InternalService'
export default {
  name: 'InternalServiceFee',
  components: {
    CommonList
  },
  props: {
  },
  data() {
    return {
      activeTableRow: {},
      module: 'erp',
      docModel: 'InternalServiceFee',
      dialogVisible: false,
      saveLoading: false,
      editFormData: {
        id: null,
        order_no: '',
        provision_ratio: '',
        ratio: '',
        accrual_base: '',
        accrual_year_should: '',
        accrual_year_already: '',
        accrual_month: ''
      },
      editRules: {
        provision_ratio: [
          { required: true, message: '预提比例不能为空', trigger: ['blur', 'change'] }
        ],
        ratio: [
          { required: true, message: '实际比例不能为空', trigger: ['blur', 'change'] }
        ],
        accrual_base: [
          { required: true, message: '计提基数不能为空', trigger: ['blur', 'change'] }
        ],
        accrual_year_should: [
          { required: true, message: '本年应累计计提不能为空', trigger: ['blur', 'change'] }
        ],
        accrual_year_already: [
          { required: true, message: '本年已累计计提不能为空', trigger: ['blur', 'change'] }
        ],
        accrual_month: [
          { required: true, message: '本月应计提金额不能为空', trigger: ['blur', 'change'] }
        ]
      },
      batchAccrualLoading: false,
      pushPreAccountLoading: false
    }
  },
  methods: {
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    // 查看详情
    handleOpenDetail(row) {
      this.$refs.commonList && this.$refs.commonList.handleOpenDetail(row)
    },
    // 手工修改计提
    handleManualModify(row) {
      this.editFormData = {
        id: row.id,
        order_no: row.order_no || '',
        provision_ratio: row.provision_ratio || '',
        ratio: row.ratio || '',
        accrual_base: row.accrual_base || '',
        accrual_year_should: row.accrual_year_should || '',
        accrual_year_already: row.accrual_year_already || '',
        accrual_month: row.accrual_month || ''
      }
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$refs.editForm && this.$refs.editForm.clearValidate()
      })
    },
    // 关闭弹框
    handleDialogClose() {
      this.dialogVisible = false
      this.editFormData = {
        id: null,
        order_no: '',
        provision_ratio: '',
        ratio: '',
        accrual_base: '',
        accrual_year_should: '',
        accrual_year_already: '',
        accrual_month: ''
      }
    },
    // 保存
    handleSave() {
      this.$refs.editForm.validate(valid => {
        if (valid) {
          this.saveLoading = true
          const params = {
            docModel: this.docModel,
            formData: JSON.stringify({ ...this.editFormData })
          }

          CommonFormApi.SaveDocument({ module: this.module, params }).then(response => {
            this.saveLoading = false
            if (+response.data.res_status_code === 0) {
              this.$message.success('修改成功！')
              this.handleDialogClose()
              // 刷新列表
              this.$refs.commonList && this.$refs.commonList.getList()
            } else {
              this.$message.error(response.data.res_message)
            }
          }).catch(() => {
            this.saveLoading = false
          })
        }
      })
    },
    // 数值验证（百分比）
    validateNumber(value, obj, prop) {
      // 如果输入为空，直接设置为空字符串
      if (value === '' || value === null || value === undefined) {
        this.$set(obj, prop, '')
        return
      }

      // 只保留数字和小数点
      let numStr = String(value).replace(/[^\d.]/g, '')

      // 处理多个小数点的情况，只保留第一个
      const dotIndex = numStr.indexOf('.')
      if (dotIndex !== -1) {
        const beforeDot = numStr.substring(0, dotIndex)
        const afterDot = numStr.substring(dotIndex + 1).replace(/\./g, '')
        numStr = beforeDot + '.' + afterDot
      }

      // 限制小数位数为2位
      const parts = numStr.split('.')
      let result = parts[0] || '0'

      if (parts.length > 1) {
        const decimal = parts[1].slice(0, 2)
        result = result + '.' + decimal
      }

      // 数值范围验证
      const num = parseFloat(result)
      if (!isNaN(num)) {
        if (num > 10000) {
          result = '10000'
        } else if (num < 0) {
          result = '0'
        }
      }

      this.$set(obj, prop, result)
    },
    // 金额验证
    validateMoney(value, obj, prop) {
      const numStr = String(value).replace(/[^\d.]/g, '')
      const parts = numStr.split('.')
      let result = parts[0]
      if (parts.length > 1) {
        result += '.' + parts.slice(1).join('').slice(0, 2)
      }
      const num = parseFloat(result)
      if (!isNaN(num) && num < 0) {
        result = '0'
      }
      this.$set(obj, prop, result)
    },
    // 启用/禁用
    handleEditOpr(row) {
      const params = {
        docModel: this.docModel,
        params: {
          id: row.id
        }
      }
      disableInternalServiceFeeRule({
        ...params
      }).then(response => {
        if (Number(response.data.res_status_code) === 0) {
          this.$refs.commonList && this.$refs.commonList.getList(row)
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    },

    // 批量计提
    handleBatchAccrual(data) {
      this.batchAccrualLoading = true
      BatchAccrual({
        ids: data.map(item => item.id)
      }).then(response => {
        if (Number(response.data.res_status_code) === 0) {
          this.$refs.commonList && this.$refs.commonList.getList()
        } else {
          this.$message.error(response.data.res_message)
        }
      }).finally(() => {
        this.batchAccrualLoading = false
      })
    },

    // 推送预记账
    handlePushPreAccount(data) {
      this.pushPreAccountLoading = true
      PushPreAccount({
        ids: data.map(item => item.id)
      }).then(response => {
        if (Number(response.data.res_status_code) === 0) {
          this.$refs.commonList && this.$refs.commonList.getList()
        } else {
          this.$message.error(response.data.res_message)
        }
      }).finally(() => {
        this.pushPreAccountLoading = false
      })
    }
  }
}
</script>
  <style lang='scss' scoped>
  /deep/ .el-dialog__body {
    padding: 20px;
  }

  /deep/ .dialog-footer {
    text-align: center;
  }

  /deep/ .el-form-item {
    margin-bottom: 20px;
  }
  </style>
