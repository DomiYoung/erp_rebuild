<!--
 * @Descripttion: 修改预计预计推广/直播日期
 * @Author: etong
 * @Date: 2021-09-29 13:59:03
 * @LastEditors: WangQi
 * @LastEditTime: 2021-09-30 09:50:12
-->
<template>
  <el-dialog :title="`修改${titleName}`" :visible.sync="dialogFormVisible" :append-to-body="true" :close-on-click-modal="true" width="800px">
    <el-form ref="ruleForm" :model="formData" :rules="rules">
      <el-table
        :data="formData.init_work_list"
        :header-cell-style="{background:'#f6f7fa'}"
        class="advSystem newAddScheme"
        border
        style="width: 100%">
        <el-table-column
          prop="cele_plateform_code"
          label="平台"
          align="left"
        >
          <template slot-scope="scope">
            <el-select v-trim v-model="scope.row.plateform_code" filterable style="width:100%" disabled placeholder="选择平台">
              <el-option v-for="item in baseInfo.cele_plateform_code" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
          </template>
        </el-table-column>
        <el-table-column
          prop="cele_work_type"
          label="形式"
          align="left"
        >
          <template slot-scope="scope">
            <el-select v-trim v-model="scope.row.work_type_code" filterable style="width:100%" disabled placeholder="选择形式">
              <el-option v-for="item in baseInfo.cele_work_type" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
          </template>
        </el-table-column>
        <el-table-column
          prop="promote_type"
          label="类型"
          align="left"
        >
          <template slot-scope="scope">
            <el-select v-trim v-model="scope.row.promote_type" filterable style="width:100%" disabled placeholder="选择类型">
              <el-option v-for="item in baseInfo.promote_type" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
          </template>
        </el-table-column>
        <el-table-column
          :label="titleName"
          prop="publish_time"
          align="left"
          width="140"
        >
          <template slot-scope="scope">
            <el-form-item ref="publish_time" :prop="'init_work_list.'+scope.$index+'.publish_time'" :rules="[{ required: true, message: '请选择', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
              <el-date-picker :disabled="scope.row.check_status != 10" :picker-options="pickerOptions" :clearable="false" v-trim v-model="scope.row.publish_time" style="width:100%;" type="date" value-format="yyyy-MM-dd" placeholder="选择日期"/>
            </el-form-item>
          </template>
        </el-table-column>
      </el-table>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button @click="dialogFormVisible = false">关 闭</el-button>
      <el-button :loading="saveLoading" type="primary" @click="handleSure">保 存</el-button>
    </div>
  </el-dialog>
</template>
<script>
import Api from '@/api/mediaPromotion/promotionSchemeList'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import { GetBaseData } from '@/api/common'

export default {
  name: 'EditPublishTime',
  directives: { waves },
  props: {
    work_type: {
      default: 0,
      type: [Number, String]
    },
    work_list: {
      default: () => [],
      type: [Array]
    }
  },
  data() {
    return {
      dialogFormVisible: false,
      saveLoading: false,
      pickerOptions: {},
      formData: {},
      titleName: '',
      baseInfo: {},
      rules: {}
    }
  },
  created() {
    this.getInfo()
  },

  methods: {
    parseTime,
    getInfo() {
      GetBaseData({
        codetypes:
        'cele_plateform_code,cele_work_type,promote_type'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleOpen() {
      this.dialogFormVisible = true
      if (this.work_type === 0) {
        this.titleName = '预计推广日期'
      } else {
        this.titleName = '预计直播日期'
      }
      this.pickerOptions = {
        disabledDate: time => {
          return time.getTime() < Date.now() - 8.64e7 // 当天及未来可选
        }
      }
      this.formData.init_work_list = JSON.parse(JSON.stringify(this.work_list))
    },
    handleSure() {
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          this.saveLoading = true
          const work_list = []
          this.formData.init_work_list && this.formData.init_work_list.forEach(item => {
            work_list.push({
              id: item.work_id,
              publish_time: item.publish_time
            })
          })
          Api.EditPublishTime({ work_list: work_list }).then(res => {
            this.saveLoading = false
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogFormVisible = false
              this.$emit('handleUpdateList')
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        }
      })
    }
  }
}
</script>
