<template>
  <div>
    <el-dialog v-if="isShow" :visible.sync="isShow" :close-on-click-modal="false" :append-to-body="true" :title="titleName" :width="operateType?'800px':'400px'">
      <el-form ref="formdata" :model="formdata" :rules="rules" label-position="right" label-width="80px">
        <el-row v-if="!operateType">
          <el-col>
            <el-form-item label="视频ID" prop="video_id">
              <el-input v-trim v-model="formdata.video_id" class="filter-item w100" clearable placeholder="视频ID"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row v-else>
          <el-col :span="12">
            <el-form-item label="投放操作" prop="launch_operate">
              <el-select v-trim v-model="formdata.launch_operate" class="w100" filterable placeholder="投放操作">
                <el-option v-for="item in celebPromoteHeatOperate" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="投放备注" prop="remark">
              <el-input v-trim v-model="formdata.remark" :rows="2" type="textarea" class="w100" clearable placeholder="投放备注"/>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="isShow = false">取消</el-button>
        <el-button :loading="submitLoading" type="primary" @click="handleSubmit()">保存</el-button>
      </div>
    </el-dialog>
  </div>

</template>
<script>
import { EditPromoteHeatNeedsInfo } from '@/api/popularizationHeating'
import { deepClone } from '@/utils/index'

export default {
  name: 'EditLaunch',
  props: {
    objInfo: {
      type: Object,
      default: () => {}
    },
    celebPromoteHeatOperate: {
      type: Array,
      default: () => []
    }, // 投放操作
    titleName: {
      type: [String],
      default: ''
    },
    operateType: {
      type: [Number, String],
      default: 0
    } // 0编辑 1投放操作
  },
  data() {
    return {
      isShow: false,
      formdata: {
        video_id: '',
        launch_operate: '',
        heat_status: ''
      },
      rules: {
        video_id: [{ required: true, message: '请输入视频ID', trigger: 'change' }]
      },
      submitLoading: false
    }
  },
  watch: {
    objInfo: {
      handler(newVal, oldVal) {
        if (newVal) {
          this.formdata = deepClone(newVal)
        }
      },
      immediate: true,
      deep: true
    }
  },
  methods: {
    deepClone,
    handleOpenDialog() {
      this.isShow = true
      this.formdata = deepClone(this.objInfo)
    },
    handleSubmit() {
      this.$refs.formdata.validate((valid) => {
        if (valid) {
          this.submitLoading = true
          EditPromoteHeatNeedsInfo({
            ...this.formdata
          }).then((response) => {
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.isShow = false
              this.$emit('handlerSuccess')
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
            this.submitLoading = false
          })
        }
      })
    }
  }
}
</script>

