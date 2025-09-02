<template>
  <!-- 备注弹框 -->
  <el-dialog
    v-if="diaVisible"
    :visible.sync="diaVisible"
    :append-to-body="true"
    :close-on-click-modal="false"
    :title="title"
    width="22%">
    <el-form ref="formData" :model="formData" :rules="rules" label-position="right" label-width="120px">
      <el-form-item label="发货仓库" prop="warehouse_no">
        <el-select
          v-trim
          v-model="formData.warehouse_no"
          :disabled="type === 'edit'"
          clearable
          filterable
          style="width:100%"
          placeholder="请选择"
          class="filter-item">
          <el-option v-for="item in warehouseNoList" :key="item.value" :label="item.name" :value="item.value"/>
        </el-select>
      </el-form-item>
      <el-form-item label="逻辑重量乘系数" prop="multiplication_coefficient">
        <el-input v-model="formData.multiplication_coefficient" onkeyup="value=value.replace(/(\.\d{2})\d+|[^0-9.]/g, '$1')" placeholder="请输入" class="filter-item"/>
      </el-form-item>
      <el-form-item label="逻辑重量加参数" prop="addition_coefficient">
        <el-input v-model="formData.addition_coefficient" onkeyup="value=value.replace(/(\.\d{2})\d+|[^0-9.]/g, '$1')" placeholder="请输入" class="filter-item">
          <template slot="append">kg</template>
        </el-input>
      </el-form-item>
      <el-form-item label="运费允差比例" prop="tolerance_ratio">
        <el-input v-model="formData.tolerance_ratio" onkeyup="value=value.replace(/(\.\d{2})\d+|[^0-9.]/g, '$1')" placeholder="请输入" class="filter-item"/>
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button @click="closeHandle">取 消</el-button>
      <el-button :loading="btnLoading" type="primary" @click="handleSubmit" >确 定</el-button>
    </div>
  </el-dialog>
</template>

<script>
import Api from '@/api/repertory/settlementParameter'
export default {
  props: {
    type: {
      type: String,
      default: ''
    },
    detailObj: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      diaVisible: false,
      title: '',
      btnLoading: false,
      formData: {
        warehouse_no: '',
        multiplication_coefficient: '',
        addition_coefficient: '',
        tolerance_ratio: ''
      },
      rules: {
        warehouse_no: [{ required: true, message: '请选择发货仓库', trigger: ['change', 'blur'] }],
        multiplication_coefficient: [{ required: true, message: '请输入逻辑重量乘系数', trigger: ['change', 'blur'] }],
        addition_coefficient: [{ required: true, message: '请输入逻辑重量加参数', trigger: ['change', 'blur'] }],
        tolerance_ratio: [{ required: true, message: '请输入运费允差比例', trigger: ['change', 'blur'] }]
      },
      warehouseNoList: []
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    getInfo() {
      // 仓库
      Api.GetWareHouseInfo().then((response) => {
        if (response.data.res_status_code === '0') {
          this.warehouseNoList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 备注弹框
    openHandle() {
      // 拿到颜色列表接口
      this.diaVisible = true
      this.$set(this, 'formData', {})
      this.$nextTick(() => {
        const content = this.type === 'edit' ? '修改' : '新增'
        this.title = `${content}对账参数配置`
        if (this.type === 'edit') {
          this.formData = { ...this.detailObj }
        } else {
          this.formData.id = 0
          this.$refs['formData'].clearValidate()
        }
      })
    },
    // 保存处理
    handleSubmit() {
      this.$refs['formData'].validate(valid => {
        if (valid) {
          this.btnLoading = true
          this.$emit('submit', this.formData)
        }
      })
    },
    closeHandle() {
      this.btnLoading = false
      this.diaVisible = false
    }
  }
}
</script>

<style lang="scss" scoped>
.botton {
text-align: center;
}
</style>
