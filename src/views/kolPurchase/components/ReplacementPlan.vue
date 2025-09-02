<!-- el-dialog 弹框，包含 所属方案， 发布日期节点，预计发布日期，修改备注 -->
<template>
  <!-- 备注弹框 -->
  <el-dialog
    v-if="dialogVisible"
    :visible.sync="dialogVisible"
    :append-to-body="true"
    title="快速变更"
    width="500px">
    <el-form
      ref="formSlots"
      :rules="rules"
      :model="formData"
      label-width="120px"
      class="form"
    >
    <el-form-item
        label="所属方案"
        prop="project_id"
      >
        <el-select
          v-model="formData.project_id"
          filterable
          clearable
          placeholder="请选择"
          style="width: 100%"
          class="filter-item w100"
          @change="projectHandle"
        >
          <el-option
            v-for="item in projectList"
            :key="item.value"
            :label="item.text"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
    <el-form-item
        v-if="!disabled"
        :rules="disabled ? [{ required: false }]: rules.publish_definition_value"
        label="发布日期阶段"
        prop="publish_definition_value"
      >
        <el-select
          v-model="formData.publish_definition_value"
          filterable
          clearable
          placeholder="请选择"
          style="width: 100%"
          class="filter-item w100"
        >
          <el-option
            v-for="item in publishDefinition"
            :key="item.value"
            :label="item.name"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item
        :rules="
          disabled ? rules.publish_time : [{ required: false }]
        "
        label="预计发布日期"
        prop="publish_time"
      >
        <el-date-picker
          v-model="formData.publish_time"
          value-format="yyyy-MM-dd"
          style="width: 100%"
          type="date"
          class="filter-item"
          placeholder="预计发布日期"
        />
      </el-form-item>
      <el-form-item label="修改备注:" prop="remark">
          <el-input
            v-trim
            v-model="formData.remark"
            maxlength="200"
            type="textarea"
            show-word-limit
            rows="3"
            placeholder="请输入"
            clearable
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
import Apis from '@/api/commonPage/commonList.js'
import {GetProjectPullDownListByWorkId,ChangeProjectAndPublishTime} from '@/api/kolPurchase/PromotionplanDetail'
export default {
  data() {
    return {
      dialogVisible: false,
      formData:{
        project_id: null,
        work_id: null,
        publish_definition_value: null,
        publish_time: null,
        remark: null,
      },
      disabled: false,
      platform_code: null,
      btnLoading: false,
      project_type: null,
      rules: {
        project_id: [
          {
            required: true,
            message: '请选择所属方案',
            trigger: ['blur', 'change']
          }
        ],
        publish_definition_value: [
          {
            required: true,
            message: '请选择发布阶段',
            trigger: ['blur', 'change']
          }
        ],
        publish_time: [
          {
            required: true,
            message: '请选择预计发布时间',
            trigger: ['blur', 'change']
          }
        ]
      },
      publishDefinition:[],
      projectList:[]
    }
  },
  methods: {
    /**
   * @description: 打开弹框
   * @param {type}
   * @return {type}
   */
    openHandle(data) {
      this.dialogVisible = true
      this.platform_code = data.platform_code
      this.project_type = data.project_type
      this.getProjectList(data)
      // 初始化表单数据
      this.formData.work_id = data.id
    },

    /**
   * @description: 保存
   * @param {type}
   * @return {type}
   */
    handleSubmit() {
      this.btnLoading = true
      this.$refs.formSlots.validate(valid => {
        if (valid) {
          this.submitHandle()
        } else {
          this.btnLoading = false
          return false
        }
      })
    },

    // 保存
    submitHandle() {
      ChangeProjectAndPublishTime(this.formData).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '修改成功'
          })
          this.$emit('refresh')
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      }).finally(() => {
        this.btnLoading = false
        this.dialogVisible = false
      })
    },

    // 获取方案下拉
    getProjectList(data) {
      const params = {
        workId: data.id
      }
      GetProjectPullDownListByWorkId(params).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.projectList = response.data.res_content
          // 找到selected=true的值，并复制给formData.project_id
          const selected = this.projectList.find(item => item.selected)
          if (selected) {
            this.formData.project_id = selected.value
            const result = selected.group.name.split(',')
            if (result.length > 0) {
              this.formData.publish_definition_value = result[0] || ''
              this.formData.publish_time = result[1] || ''
            }
            
            this.projectHandle(selected.value)
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
   * @description: 关闭弹框
   * @param {type}
   * @return {type}
   */
    closeHandle() {
      this.btnLoading = false
      this.dialogVisible = false
    },

        /**
     * @description: 获取发货阶段
     */
     publishDefinitionFn() {
      const queryData = {
        module: 'celeb',
        params: {
          DocModel: 'PromotionPlanModule',
          Query: {
            promote_project_id: this.formData.project_id,
            platform_code: this.platform_code
          },
          queryName: 'KolPromotePlanDropDownList'
        }
      }
      Apis.GetList(queryData).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.publishDefinition = response.data.res_content
          if (this.publishDefinition.length === 1) {
            this.formData.publish_definition_value = this.publishDefinition[0].value
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 选中方案后处理
    projectHandle(val) {
      const project = this.projectList.find(item => item.value === val)
      this.disabled = project.disabled
      this.publishDefinitionFn()
    }
  }
}
</script>

<style lang="scss" scoped>
</style>
