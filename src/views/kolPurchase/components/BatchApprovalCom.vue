<template>
  <!-- 弹框处理 -->
  <el-dialog
    v-if="dialogVisible"
    :visible.sync="dialogVisible"
    :append-to-body="true"
    :title="title"
    width="400px">
    <el-form
      ref="formSlots"
      :rules="rules"
      :model="formData"
      label-width="120px"
      class="form"
    >
    <el-form-item :label="label"  prop="remark">
      <el-select
        v-model="formData.remark"
        filterable
        clearable
        placeholder="请选择"
        style="width: 100%"
        class="filter-item w100"
      >
        <el-option
          v-for="item in reasonList"
          :key="item.value"
          :label="item.name"
          :value="item.value"
        />
      </el-select>
    </el-form-item>
    
    <el-form-item label="其他理由" prop="otherRemark" v-if="formData.remark ===  '其他理由'">
      <el-input
        v-model="formData.otherRemark"
        placeholder="请输入"
        :rows="5"
        type="textarea"
        show-word-limit
      />
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button @click="closeHandle">取 消</el-button>
      <el-button :loading="btnLoading" type="primary" @click="handleSubmit" >确 定</el-button>
    </div>
  </el-dialog>
</template>

<script>
export default {
  data() {
    return {
      dialogVisible: false,
      title: '修改方案',
      rules: {
        remark: [
          { required: true, message: '请选择', trigger: 'change' }
        ],
        otherRemark: [
          { required: true, message: '请输入其他理由', trigger: 'blur' }
        ]
      },
      formData: {
        remark: '',
        otherRemark: ''
      },
      reasonList: [],
      publishDefinition: [],
      disabled: false,
      btnLoading: false,
      label: ''
    }
  },
  methods: {
    // 打开弹框
    openHandle(name,list) {
      this.title = `批量审批${name}确认`
      this.label = `审批${name}理由`
      this.dialogVisible = true
      this.reasonList = []
      this.formData.remark = ''
      this.formData.otherRemark = ''
      this.$nextTick(() => {
        this.reasonList = [...list]
        this.reasonList.push({ name: '其他理由', value: '其他理由'})
      })
      
    },
    // 关闭弹框
    closeHandle() {
      this.dialogVisible = false
      this.btnLoading = false
    },
    // 提交
    handleSubmit() {
      this.$refs.formSlots.validate(valid => {
        if (valid) {
          this.btnLoading = true
          const remark = this.formData.otherRemark || this.formData.remark
          this.$emit('submit', remark)
        }
      })
    }
  }
}
</script>