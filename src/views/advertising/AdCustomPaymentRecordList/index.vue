<!--
 * @Descripttion: 广告收款认领
 * @Author: etong
 * @Date: 2022-04-27 15:38:48
 * @LastEditors: WangQi
 * @LastEditTime: 2022-05-03 18:31:33
-->
<template>
  <div >
    <CommonList ref="commonList" :module-prop="module" doc-model-prop="AdCustomPaymentRecordModule" @rightMenuOperation="rightMenuOperation">
      <template slot="contextMenuItemSlots">
        <el-dropdown-item :disabled="activeTableRow.pay_is_claimed != 0 || activeTableRow.not_need_claim == 1" size="mini" icon="el-icon-edit-outline" @click.native="handleOpenDia(1)">
          <span>无需认领</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="checkPermissionByMeta('cancelClaimed',this.$route.meta.page_functions)==='9'" :disabled="activeTableRow.pay_is_claimed == 0" size="mini" icon="el-icon-circle-close" @click.native="handleCencelBtn(1)">
          <span>取消收款认领</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.pay_is_claimed != 0 ||activeTableRow.not_need_claim == 0" size="mini" icon="el-icon-circle-close" @click.native="handleCencelBtn(2)">
          <span>取消无需认领</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleOpenDia(2)">
          <span>备注</span>
        </el-dropdown-item>
      </template>
    </CommonList>
    <!-- 无需认领/备注弹框 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogFormVisibleNoClaim" :append-to-body="true" :title="type==1?'无需认领':'备注'" width="700px">
      <el-form ref="noclaim" :rules="rulesNoclaim" :model="formdataNoclaim" label-position="right" label-width="120px">
        <el-form-item label="备注" prop="claimed_memo">
          <el-input :rows="3" v-model.trim="formdataNoclaim.claimed_memo" type="textarea" placeholder="请输入备注"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleNoClaim = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import Api from '@/api/advertising/adCustomPaymentRecordList'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'AdCustomPaymentRecordList',
  components: {
    CommonList
  },
  props: {
  },
  data() {
    return {
      activeTableRow: {},
      module: 'hr',
      dialogFormVisibleNoClaim: false,
      formdataNoclaim: {
        claimed_memo: ''
      },
      type: 1,
      rulesNoclaim: {
        claimed_memo: [
          { required: true, message: '请输入备注', trigger: 'blur' }
        ]
      }
    }
  },
  methods: {
    // 打开备注弹框
    handleOpenDia(type) {
      this.type = type
      this.dialogFormVisibleNoClaim = true
      this.$set(this.formdataNoclaim, 'claimed_memo', this.activeTableRow.remark)
      this.$nextTick(() => {
        this.$refs['noclaim'].clearValidate()
      })
    },
    // 提交事件
    submitForm() {
      this.$refs['noclaim'].validate(valid => {
        if (valid) {
          Api[this.type == 1 ? 'NoneedReceive' : 'UpdateClaimedMemo']({
            pay_id: this.activeTableRow.id,
            claimed_memo: this.formdataNoclaim.claimed_memo // 备注
          }).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              this.$refs.commonList && this.$refs.commonList.getList()
              this.dialogFormVisibleNoClaim = false
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        }
      })
    },
    // 取消事件
    handleCencelBtn(type) {
      this.$confirm(`${type == 1 ? '确定取消收款认领？' : '确定取消无需认领'}`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          Api[type == 1 ? 'CancelReceive' : 'CancelNoneedReceive']({
            pay_id: this.activeTableRow.id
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
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    checkPermissionByMeta
  }
}
</script>
