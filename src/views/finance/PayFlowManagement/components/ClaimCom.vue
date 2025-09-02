<template>
  <div>
    <el-dialog
      v-if="dialogAuditVisible"
      :visible.sync="dialogAuditVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      title="付款识别"
      width="400px"
      @close="closeModal"
    >
      <el-form
        ref="formSlots"
        :model="formData"
        :rules="rules"
        label-width="0px"
      >
        <el-form-item label="业务类型" label-width="80px" prop="business_no">
          <el-select
            v-model.trim="formData.business_no"
            class="filter-item"
            style="width: 200px"
            clearable
            filterable
            placeholder="业务类型"
          >
            <el-option
              v-for="item in tmsBusinessTypeList"
              :key="item.code"
              :label="item.name"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogAuditVisible = false">取 消</el-button>
        <el-button
          :loading="saveLoading"
          type="primary"
          @click="saveClickLook"
        >保存</el-button
        >
      </span>
    </el-dialog>
  </div>
</template>

<script>
import CommonTable from '@/components/CommonTable'
import { GetTmsBusinessClassification } from '@/api/finance'
import { deepClone } from '@/utils/index'
import {
  BatchClaimSave
} from '@/api/finance'
export default {
  components: {
    CommonTable
  },
  props: {
    // 详情数据
    detailObj: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      dialogAuditVisible: false,
      saveLoading: false,
      formData: {
        business_no: ''
      },
      rules: {
        business_no: [
          {
            required: true,
            message: '请选择业务类型',
            trigger: ['blur', 'change']
          }
        ]
      },
      tmsBusinessTypeList: []
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    deepClone,
    /**
     * @description: 初始化下拉数据源
     */
    getInfo() {
      GetTmsBusinessClassification({ type: '1' }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.tmsBusinessTypeList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 关掉当前弹框
     */
    closeModal() {
      this.dialogAuditVisible = false
    },

    /**
     * @description: 保存
     */
    saveClickLook() {
      // 认领/批量认领
      this.$refs.formSlots.validate((valid) => {
        if (valid) {
          const { business_no, ids } = this.formData
          this.saveLoading = true
          const params = {
            ...{ ids, business_no: [business_no], detail_list: [{
              'receivables_item': business_no
            }] }
          }
          this.saveClaim(params)
        } else {
          this.$message({
            type: 'error',
            message: '请完善所有必填项'
          })
        }
      })
    },

    /**
     * @description: 保存通用方法
     */
    saveClaim(formData) {
      BatchClaimSave({ ...formData })
        .then((response) => {
          if (+response.data.res_status_code === 0) {
            this.dialogAuditVisible = false
            this.$message({
              type: 'success',
              message: '保存成功'
            })
            this.$emit('submit')
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
        .finally(() => {
          this.saveLoading = false
        })
    },

    /**
     * @description: 打开弹框
     */
    openHandle() {
      this.dialogAuditVisible = true
      // 批量暂收款，默认其他款项
      const { ids } = this.detailObj
      this.$set(this.formData, 'ids', ids)
      this.$set(this.formData, 'business_no', '')
    }
  }
}
</script>

<style lang="scss" scoped>
/deep/.el-table .el-table__body .el-table__cell {
  padding: 1px 0px !important;
  height: 31px;
}
.hover-div {
  height: 31px;
  transition: background-color 0.3s, opacity 0.3s;
  span {
    height: 16px;
    line-height: 16px;
    display: inline-block;
  }
}
.hover-div:hover {
  background-color: #f5f5f5; /* 或任何其他颜色 */
  opacity: 0.9; /* 调整透明度 */
}
.required-field::before {
  content: "*";
  color: #f56c6c;
  position: absolute;
  z-index: 2;
  top: 10px;
  left: 12px;
}
.required-span::before {
  content: "*";
  color: #f56c6c;
  position: absolute;
  z-index: 2;
  top: 8px;
  left: 0px;
}
.delete {
  margin-left: 10px;
  /deep/.el-icon-minus:before {
    color: red;
    font-size: 16px;
  }
}
.edit {
  /deep/.el-icon-plus:before {
    color: #4d939f;
    font-size: 16px;
  }
}
.amount {
  display: flex;
  justify-content: center;
  flex-direction: column;
  margin-top: 5px;
}
.batch {
  margin-top: -40px;
  margin-left: 120px;
  margin-bottom: 30px;
  color: #d9001b;
}
.mgl12 {
  margin-left: 12px;
}
</style>
