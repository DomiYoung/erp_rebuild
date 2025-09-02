<!--
 * @Descripttion: 手动同步模态框
 * @Author: etong
 * @Date: 2021-02-22 15:01:50
 * @LastEditors: WangQi
 * @LastEditTime: 2021-08-03 15:37:47
-->
<template>
  <div>
    <el-dialog :title="'同步'+titleName" :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" width="625px" custom-class="sync-container">
      <el-form>
        <el-form-item label=" ">
          <el-input v-trim v-model="formdata.purchase_no" :row="15" :placeholder="'请输入'+ titleName + '号，多个编号请用换行隔开'" type="textarea" class="syncTxt"/>
        </el-form-item>
      </el-form>
      <div slot="footer">
        <el-row :gutter="20" type="flex" align="middle">
          <el-col :span="8" class="text-left">
            <span v-if="btnMsg == '确认同步'" class="fz-m color7f">合计 {{ totalNum }} 条</span>
          </el-col>
          <el-col :span="16">
            <el-button v-if="btnMsg == '确认同步'" icon="el-icon-refresh" @click="formdata.purchase_no = ''">清空</el-button>
            <el-button v-waves v-if="btnMsg !== '再次同步'" :loading="syncLoading" type="primary" class="primary-btn" icon="el-icon-upload2" @click="submitApply()">{{ btnMsg }}</el-button>
            <el-button v-waves v-if="btnMsg == '再次同步'" type="default" icon="el-icon-upload2" @click="clearForm">{{ btnMsg }}</el-button>
          </el-col>
        </el-row>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import Api from '@/api/purchaseSettlement/purchaseOrderList'
import { SyncWithStockinOrder } from '@/api/purchaseSettlement/purchaseStockinOrder'
import { GetNewPurchaseRefundOrder } from '@/api/purchaseSettlement/purchaseRefundOrder'
import waves from '@/directive/waves' // Waves directive
export default {
  name: 'HandleSyncData',
  directives: { waves },
  props: {
    apiName: {
      type: String,
      default: ''
    },
    titleName: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      dialogVisible: false,
      formdata: {
        purchase_no: undefined
      },
      btnMsg: '',
      syncLoading: false,
      methodFun: {
        purchaseOrder: Api.PurchaseOrderQuery,
        stockinOrder: SyncWithStockinOrder,
        refundOrder: GetNewPurchaseRefundOrder
      }
    }
  },
  computed: {
    totalNum() {
      return this.formdata.purchase_no && this.formdata.purchase_no.split(/[\n]/).filter(item => item).length || 0
    }
  },
  methods: {
    handleOpen() {
      this.dialogVisible = true
      this.clearForm()
    },
    submitApply() {
      const purchaseNos = this.formdata.purchase_no.trim().split(/[\n]/).filter(item => item).filter((value, index, self) => (self.indexOf(value) !== index))
      const repeatPurchaseNo = purchaseNos.join(',')
      if (this.formdata.purchase_no.length <= 0) {
        this.$message({
          type: 'error',
          message: `请输入数据`
        })
        return
      }
      if (purchaseNos.length > 0) {
        this.$message({
          type: 'error',
          message: `${repeatPurchaseNo}旺店通单号重复，请检查同步数据`
        })
        return
      }
      this.$set(this, 'btnMsg', '同步中')
      this.syncLoading = true
      const formdata = Object.assign({}, this.formdata)
      this.methodFun[this.apiName]({ purchasenos: formdata.purchase_no.replace(/\s+/g, ',') }).then((res) => {
        this.syncLoading = false
        if (res.data.res_status_code === '0') {
          this.$set(this, 'btnMsg', '再次同步')
          this.$set(this.formdata, 'purchase_no', res.data.res_content)
          this.$emit('refresh')
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    clearForm() {
      this.$set(this, 'btnMsg', '确认同步')
      this.$set(this.formdata, 'purchase_no', '')
    }
  }
}
</script>
<style lang="scss" scoped>
/deep/.sync-container{
  height: 440px;
  .syncTxt{
    .el-textarea__inner{
      height: 300px;
      line-height: 20px;
    }
  }
  .el-dialog__footer{
    padding: 10px 37.5px;
  }
}
/* /deep/.syncTxt{
  .el-textarea__inner{
    height: 300px;
    line-height: 20px;
  }
}
/deep/.el-dialog__footer{
  padding: 10px 37.5px;
} */
/deep/.el-dialog__body{
  padding: 0 37.5px;
}
/deep/.el-form-item--mini.el-form-item{
  margin-bottom: 0;
}
</style>
