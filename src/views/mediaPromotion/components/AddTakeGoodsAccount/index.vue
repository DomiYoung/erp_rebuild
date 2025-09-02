<template>
  <el-dialog
    :visible.sync="dialogVisible"
    :append-to-body="true"
    :close-on-click-modal="false"
    :title="titleName"
    width="450px">
    <el-form ref="formdata" :model="formdata" :rules="rules" class="coupon" label-width="80px">
      <el-form-item
        prop="daihuo_account"
        label="带货ID">
        <el-input
          v-trim
          v-model="formdata.daihuo_account"
          placeholder="带货ID"
          style="width:95%"
          @keyup.native="handleKeyUp"
          @input="onInput"
          @blur="onBlur" />
        <span v-if="(formdata.daihuo_account||formdata.daihuo_account===0)&&!oprType &&accountData&&accountData.daihuo_nickname" style="color:#02a7f0" class="fz-s block">带货ID已经存在 ，关联推广账号</span>
        <span v-if="(formdata.daihuo_account||formdata.daihuo_account===0)&&oprType &&accountData&&accountData.daihuo_nickname" style="color:#02a7f0" class="fz-s block">带货ID已经存在 ，无法修改</span>
      </el-form-item>
      <el-form-item
        prop="daihuo_nickname"
        label="带货昵称"
      >
        <el-input
          v-trim
          v-model="formdata.daihuo_nickname"
          :disabled="!!(accountData && accountData.daihuo_nickname)"
          placeholder="带货昵称"
          style="width:95%;"/>
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button v-if="accountData&&accountData.daihuo_nickname&&!oprType" type="primary" @click="submitApply(0)">确认关联</el-button>
      <el-button v-else :disabled="!!(oprType && accountData && accountData.daihuo_nickname)" type="primary" @click="submitApply(2)">确认{{ oprType?'修改':'新增' }}</el-button>
    </div>
  </el-dialog>
</template>
<script>
import Api from '@/api/mediaPromotion/addTakeGoodsAccount'
export default {
  name: 'AddTakeGoodsAccount',
  props: {
    acceptObj: {
      type: Object,
      default: () => {}
    },
    daihuoInfo: {
      type: Object,
      default: () => {}
    },
    oprType: {
      type: [Number, String],
      default: 0 // 0添加 1修改
    },
    titleName: {
      type: String,
      default: ''
    },
    curObj: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      dialogVisible: false,
      formdata: {
        daihuo_account: '',
        daihuo_nickname: ''
      },
      rules: {
        daihuo_account: [
          { required: true, message: '请输入带货ID', trigger: ['change', 'blur'] }
        ],
        daihuo_nickname: [
          { required: true, message: '请输入带货昵称', trigger: ['change', 'blur'] }
        ]
      },
      accountData: {},
      isBlur: false
    }
  },
  methods: {
    handleOpen() {
      this.dialogVisible = true
      this.accountData = {}
      if (!this.oprType) {
        this.$nextTick(() => {
          this.$refs['formdata'].clearValidate()
          this.$refs['formdata'].resetFields()
          this.formdata = {
            daihuo_account: '',
            daihuo_nickname: ''
          }
        })
      } else {
        this.$nextTick(() => {
          this.formdata = this.curObj && Object.assign(this.formdata, this.curObj)
          this.daihuoInfo.platform === '0' ? this.$set(this.formdata, 'daihuo_account', Number(this.formdata.daihuo_account)) : ''
        })
      }
    },
    handleClose() {
      this.dialogVisible = false
    },
    getCeleAccountInfo(val) {
      return new Promise(resolve => {
        Api.GetCeleb_Promote_DH_AccountByAccount({ daihuo_account: val }).then((res) => {
          if (+res.data.res_status_code === 0) {
            resolve(true)
            this.accountData = res.data.res_content
            this.accountData && this.$set(this.formdata, 'daihuo_nickname', this.accountData.daihuo_nickname)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      })
    },
    handleKeyUp(e) {
      const val = e.target.value
      if (this.daihuoInfo.platform === '0') {
        this.$set(this.formdata, 'daihuo_account', val.replace(/[^\d]/g, ''))
      } else {
        this.$set(this.formdata, 'daihuo_account', val.replace(/[\W]/g, ''))
      }
    },
    onBlur(e) {
      this.isBlur = true
      e.target.value && this.getCeleAccountInfo(e.target.value)
    },
    onInput(val) {
      this.accountData = null
    },
    async submitApply(type) {
      if (this.isBlur) {
        this.isBlur = false
        await this.getCeleAccountInfo(this.formdata.daihuo_account)
        if (type && this.accountData && this.accountData.id) {
          console.log('带货ID已经存在')
          return false
        }
      }
      // type=0 关联 1取消关联 2新增、修改
      this.$refs['formdata'].validate((valid) => {
        if (valid) {
          const param = Object.assign({}, this.formdata)
          this.$set(param, 'celeb_id', this.acceptObj.celeb_id)
          this.$set(param, 'work_id', this.acceptObj.work_id)
          this.$set(param, 'platform', this.daihuoInfo.platform)
          if (this.oprType === 1) {
            this.$set(param, 'daihuo_id', this.curObj.id)
          } else {
            this.$set(param, 'daihuo_id', this.daihuoInfo.daihuo_id)
          }
          // 带货id已存在
          if (this.accountData && this.accountData.id) {
            this.$set(param, 'daihuo_id', this.accountData.id)
          }
          Api[type === 2 ? 'EditCeleb_Promote_DH_Account' : 'AddCeleb_Promote_HR_DH'](param).then((res) => {
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '操作成功'
              })
              this.dialogVisible = false
              this.$emit('saveCeleAccount', { row: this.formdata, type })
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
<style lang="scss" scoped>
/deep/ input::-webkit-outer-spin-button,
/deep/ input::-webkit-inner-spin-button {
  -webkit-appearance: none !important;
}
/deep/ input[type="number"] {
  -moz-appearance: textfield;
}
/deep/ .el-form-item__content{
  height: 28px;
}
/deep/ .el-input-number .el-input__inner{
  text-align: left;
}
</style>
