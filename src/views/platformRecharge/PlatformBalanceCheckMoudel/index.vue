<!--
 * @Descripttion: 系统账户余额对账单
 * @Author: etong
 * @Date: 2022-04-27 15:38:25
 * @LastEditors: yangtao yangtao@shjinjia.com.cn
 * @LastEditTime: 2024-04-11 15:04:48
-->
<template>
  <div >
    <CommonList ref="commonList" :module-prop="module" doc-model-prop="PlatformBalanceCheckMoudel" @rightMenuOperation="rightMenuOperation">
      <template slot="listTopRightOprSlots">
        <el-button
          v-if="checkPermissionByMeta('createOrder',$route.meta.page_functions)=='9'"
          class="filter-item primary-btn hasIcon-btn"
          round
          type="primary"
          icon="el-icon-plus"
          @click="handleCreateOrder()">生成账单</el-button>
      </template>
      <template slot="contextMenuItemSlots">
        <el-dropdown-item v-if="+activeTableRow.status===0" size="mini" icon="el-icon-edit-outline" @click.native="deleteNo()">
          <span>删除</span>
        </el-dropdown-item>
      </template>
      <template slot="contextMenuItemSlots">
        <el-dropdown-item v-if="!activeTableRow.deplete_no &&+activeTableRow.status===20" size="mini" icon="el-icon-edit-outline" @click.native="generateOrder()">
          <span>生成暂估单</span>
        </el-dropdown-item>
      </template>
    </CommonList>
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogVisibleSetSettlement" :append-to-body="true" title="生成账单" width="400px">
      <el-form ref="ruleForm" :rules="ruleForm" :model="formdata" label-position="right" label-width="80px">
        <el-form-item label="对账月份" prop="date">
          <el-date-picker
            v-model.trim="formdata.date"
            type="month"
            placeholder="选择月"
            style="width:100%;"
            value-format="yyyy-MM-dd" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleSetSettlement = false">取消</el-button>
        <el-button :loading="setSettlementBtnLoading" type="primary" @click="submitForm">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import Apis from '@/api/platformRecharge/index.js'
import checkPermissionByMeta from '@/utils/permissionByMeta'
export default {
  name: 'PlatformBalanceCheckMoudel',
  components: {
    CommonList
  },
  data() {
    return {
      activeTableRow: {},
      module: 'celeb',
      dialogVisibleSetSettlement: false,
      ruleForm: {
        date: [{ required: true, message: '请选择', trigger: ['blur', 'change'] }]
      },
      formdata: {},
      setSettlementBtnLoading: false
    }
  },
  methods: {
    checkPermissionByMeta,
    /**
     * @description: 右键操作
     * @param {*} data
     */
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },

    /**
     * @description: 删除
     */
    deleteNo() {
      this.$confirm('是否确认删除？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        Apis.DeleteBalanceCheckData({
          ids: [this.activeTableRow.id]
        }).then(res => {
          if (res.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '操作成功！'
            })
            this.$refs.commonList && this.$refs.commonList.getList()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      })
    },

    /**
     * @description: 生成暂估单
     */
    generateOrder() {
      Apis.ReCreateTempConsum({
        ids: [this.activeTableRow.id]
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.$refs.commonList && this.$refs.commonList.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 打开生成账单弹框
     */
    handleCreateOrder() {
      this.dialogVisibleSetSettlement = true
      this.formdata = {
        date: undefined
      }
      this.$nextTick(() => {
        this.$refs['ruleForm'].clearValidate()
      })
    },

    /**
     * @description: 提交生成账单
     */
    submitForm() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.setSettlementBtnLoading = true
          Apis.CreateBalanceCheck({ ...this.formdata }).then(res => {
            if (res.data.res_status_code === '0') {
              this.dialogVisibleSetSettlement = false
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              this.$refs.commonList && this.$refs.commonList.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          }).finally(() => {
            this.setSettlementBtnLoading = false
          })
        }
      })
    }

  }
}
</script>
