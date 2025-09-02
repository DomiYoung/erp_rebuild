<template>
  <el-dialog
    title="计算补货量"
    :visible.sync="dialogVisible"
    width="500px"
    :close-on-click-modal="false"
    append-to-body
    @close="handleClose"
  >
    <el-form ref="form" :model="form" :rules="rules" label-width="80px">
      <el-form-item label="品牌" prop="brandName">
        <el-select v-model="form.brandName" placeholder="请选择品牌" class="full-width">
          <el-option
            v-for="item in brandOptions"
            :key="item.value"
            :label="item.name"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="一级类目" prop="firstProperty">
        <el-select v-model="form.firstProperty" placeholder="请选择一级类目" class="full-width">
          <el-option
            v-for="item in firstPropertyOptions"
            :key="item.value"
            :label="item.name"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="销量" prop="statisticsDay">
        <el-select v-model="form.statisticsDay" placeholder="请选择销量" class="full-width">
          <el-option
            v-for="item in statisticsDayOptions"
            :key="item.value"
            :label="item.name"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button @click="handleClose">取 消</el-button>
      <el-button type="primary" :loading="loading" @click="handleConfirm">确 定</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { GetBaseData } from '@/api/common'

export default {
  name: 'JdReplenishDialog',
  data() {
    return {
      dialogVisible: false,
      loading: false,
      form: {
        brandName: '',
        firstProperty: '',
        statisticsDay: ''
      },
      rules: {
        brandName: [{ required: true, message: '请选择品牌', trigger: 'change' }],
        firstProperty: [{ required: true, message: '请选择一级类目', trigger: 'change' }],
        statisticsDay: [{ required: true, message: '请选择销量', trigger: 'change' }]
      },
      brandOptions: [],
      firstPropertyOptions: [],
      statisticsDayOptions: []
    }
  },
  methods: {
    async init() {
      try {
        const response = await GetBaseData({
          codetypes: 'JdReplenishBrandName,JdReplenishFirstProperty,JdReplenishStatisticsDay'
        })
        if (response.data.res_status_code === '0') {
          const { JdReplenishBrandName, JdReplenishFirstProperty, JdReplenishStatisticsDay } = response.data.res_content
          this.brandOptions = JdReplenishBrandName
          this.firstPropertyOptions = JdReplenishFirstProperty
          this.statisticsDayOptions = JdReplenishStatisticsDay
        } else {
          this.$message.error(response.data.res_message)
        }
      } catch (error) {
        this.$message.error('获取基础数据失败')
      }
    },
    handleOpen() {
      this.dialogVisible = true
      this.init()
    },
    handleClose() {
      this.dialogVisible = false
      this.loading = false
      this.$refs.form.resetFields()
      this.form = {
        brandName: '',
        firstProperty: '',
        statisticsDay: ''
      }
    },
    handleConfirm() {
      this.$refs.form.validate(valid => {
        if (valid) {
          this.loading = true
          this.$emit('confirm', this.form)
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.full-width {
  width: 100%;
}
</style>
