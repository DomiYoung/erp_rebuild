<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-04-15 14:22:33
 * @LastEditors: WangQi
 * @LastEditTime: 2021-06-24 14:33:14
-->
<template>
  <div>
    <el-dialog v-if="isShowDepartment" title="提交审批请选择部门" :visible.sync="isShowDepartment" :close-on-click-modal="false" :append-to-body="true" width="400px">
      <el-form ref="depForm" :model="formdata" :rules="rules" label-position="right">
        <el-form-item label="部门" prop="department" label-width="80px">
          <el-select v-model="formdata.department" v-trim class="filter-item w100" clearable placeholder="选择部门">
            <el-option v-for="item in DepList" :key="item.linkValue" :label="item.linkName" :value="item.linkValue" />
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="isShowDepartment = false">取消</el-button>
        <el-button type="primary" @click="submitDepartment()">确认</el-button>
      </div>
    </el-dialog>
  </div>

</template>
<script>
import { GetCurrentUserDeptLink } from '@/api/common'
export default {
  name: 'Approvedepartment',
  props: {
    userId: {
      type: [String, Number],
      default: ''
    }
  },
  data() {
    return {
      isShowDepartment: false,
      DepList: [],
      formdata: {},
      rules: {
        department: [{ required: true, message: '请选择部门', trigger: 'change' }]
      }
    }
  },
  methods: {
    getDepartmentList() {
      // query为空根据当前登录用户查找部门
      const query = this.userId ? { user_id: this.userId } : ''
      GetCurrentUserDeptLink(query).then((res) => {
        if (res.data.res_status_code == 0) {
          this.DepList = res.data.res_content
          if (this.DepList.length == 0) return
          this.$set(this.formdata, 'department', this.DepList[0].linkValue)
          if (this.DepList && this.DepList.length > 1) { // 判断是否在多个部门
            this.isShowDepartment = true // 多个部门弹框显示下拉列表，选择一个部门
          } else {
            this.confirmDepId() // 一个部门直接返回部门id即可
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    submitDepartment() {
      this.$refs.depForm.validate((valid) => {
        if (valid) {
          this.isShowDepartment = false
          this.confirmDepId()
        }
      })
    },
    confirmDepId() {
      this.$emit('DepIdFunc', this.formdata.department)
    }
  }
}
</script>

