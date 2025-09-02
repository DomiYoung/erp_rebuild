<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-09-10 17:13:42
 * @LastEditors: etong
 * @LastEditTime: 2021-01-11 11:03:28
-->
<template>
  <div v-loading="unpassMessageLoading" class="forceFinanceReview">
    <el-tabs v-if="isOnlyOneTab>1" type="border-card">
      <el-tab-pane v-if="formdata.goods_list" label="成本" >
        <el-table id="table" key="yt" ref="table" :data="formdata.goods_list" :height="150" border fit highlight-current-row header-cell-class-name="headerstyle">
          <el-table-column label="商品名称" prop="goods_name" align="left">
            <template slot-scope="scope">
              <div>
                <span>{{ scope.row.goods_name }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="数量" prop="goods_num" align="right" width="60">
            <template slot-scope="scope">
              <div>
                <span>{{ scope.row.goods_num }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="币种" prop="currency_code " align="left" width="60">
            <template slot-scope="scope">
              <div>
                <span>{{ scope.row.currency_code }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="采购成本" prop="goods_cost" align="right" width="80">
            <template slot-scope="scope">
              <div>
                <span>{{ amountFormat(scope.row.goods_cost) }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="成交价" prop="actual_price" align="right" width="80">
            <template slot-scope="scope">
              <span>{{ scope.row.actual_price.toFixed(8) }}</span>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>
      <el-tab-pane v-if="formdata.credit" label="授信">
        <el-table id="table2" key="yt1" ref="table2" :data="[...formdata.credit]" :height="150" border fit highlight-current-row header-cell-class-name="headerstyle">
          <el-table-column label="订单号" prop="trade_no" align="left">
            <template slot-scope="scope">
              <div>
                <span>{{ scope.row.trade_no }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="币种" prop="currency_code" align="left">
            <template slot-scope="scope">
              <div>
                <span>{{ scope.row.currency_code }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="应收金额" prop="paid" align="right">
            <template slot-scope="scope">
              <div>
                <span>{{ amountFormat(scope.row.paid) }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="本单授信" prop="paid" align="right">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.paid) }}</span>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>
      <el-tab-pane v-if="formdata.contract" label="合同">
        <h3 :style="{'line-height': `${formdata.goods_list||formdata.credit?'150px':'30px'}`,'height': `${formdata.goods_list||formdata.credit?'150px':'30px'}`,'text-align': 'center'}">
          <i class="el-icon-warning" style="color: #e6a23c;font-size: 20px;"></i> 合同未在签署中！
        </h3>
      </el-tab-pane>
      <el-tab-pane v-if="formdata.payment" label="打款关系">
        <h3 :style="{'line-height': `${formdata.goods_list||formdata.credit?'150px':'30px'}`, 'height': `${formdata.goods_list||formdata.credit?'150px':'30px'}`,'text-align': 'center'}">
          <i class="el-icon-warning" style="color: #e6a23c;font-size: 20px;"></i> 打款关系未维护！
        </h3>
      </el-tab-pane>
    </el-tabs>
    <el-table v-if="isOnlyOneTab<2&&formdata.goods_list" id="table" key="yt" ref="table" :data="formdata.goods_list" :height="150" border fit highlight-current-row header-cell-class-name="headerstyle">
      <el-table-column label="商品名称" prop="goods_name" align="left">
        <template slot-scope="scope">
          <div>
            <span>{{ scope.row.goods_name }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="数量" prop="goods_num" align="right" width="60">
        <template slot-scope="scope">
          <div>
            <span>{{ scope.row.goods_num }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="币种" prop="currency_code " align="left" width="60">
        <template slot-scope="scope">
          <div>
            <span>{{ scope.row.currency_code }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="采购成本" prop="goods_cost" align="right" width="80">
        <template slot-scope="scope">
          <div>
            <span>{{ amountFormat(scope.row.goods_cost) }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="成交价" prop="actual_price" align="right" width="80">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.actual_price) }}</span>
        </template>
      </el-table-column>
    </el-table>
    <el-table v-if="isOnlyOneTab<2&&formdata.credit" id="table2" key="yt1" ref="table2" :data="[...formdata.credit]" :height="150" border fit highlight-current-row header-cell-class-name="headerstyle">
      <el-table-column label="订单号" prop="trade_no" align="left">
        <template slot-scope="scope">
          <div>
            <span>{{ scope.row.trade_no }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="币种" prop="currency_code" align="left">
        <template slot-scope="scope">
          <div>
            <span>{{ scope.row.currency_code }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="应收金额" prop="paid" align="right">
        <template slot-scope="scope">
          <div>
            <span>{{ amountFormat(scope.row.paid) }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="本单授信" prop="paid" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.paid) }}</span>
        </template>
      </el-table-column>
    </el-table>
    <el-row v-if="isOnlyOneTab<2&&formdata.contract" :gutter="24">
      <el-col :span="24" class="single-info-text-warn">
        <span><i class="el-icon-warning"></i>{{ formdata.contract.error_msg }}</span>
      </el-col>
    </el-row>
    <el-row v-if="isOnlyOneTab<2&&formdata.payment" :gutter="24">
      <el-col :span="24" class="single-info-text-warn">
        <span><i class="el-icon-warning"></i>{{ formdata.payment.error_msg }}</span>
      </el-col>
    </el-row>
    <el-form v-loading="loading" ref="ruleForm" :model="ruleForm" :rules="rules" class="formContainer" label-width="80px">
      <el-row :gutter="24">
        <el-col :span="6">
          <el-form-item class="formCol" label="强审说明：" prop="file_url">
            <UploadFile
              id="logo1"
              :files="ruleForm.file_url"
              :accepted-files="'.jpg,.gif,.png,.pdf,.xls,.doc,.docx,.xlsx'"
              :max-files="1"
              :disabled="true"
              @changeFile="changeFile"/>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <div class="downImg"><img v-if="ruleForm.receipts_order_img" :src="ruleForm.receipts_order_img" />
          </div>
        </el-col>
      </el-row>
      <el-row>
        <el-form-item label="备注：" prop="reason">
          <el-input
            v-trim
            :rows="1"
            v-model="ruleForm.reason"
            type="textarea"
            placeholder="请输入备注"
          />
        </el-form-item>
      </el-row>
    </el-form>
    <el-row>
      <el-col :span="24" class="flex_end_center">
        <el-button type="default" icon="el-icon-circle-close" @click="handleCancel">我再想想</el-button>
        <el-button :loading="approveLoading" icon="el-icon-position" type="primary" size="small" @click="handleFinanceCheck">强制财审</el-button>
      </el-col>
    </el-row>
  </div>
</template>
<script>
import {
  GetCompelFinanceInfo, // 查看订单强制财审订单详情
  CompelPassForFinanceAudit // 订单强制财审
} from '@/api/order'
import UploadFile from '@/components/UploadFile'
import { parseTime, amountFormat } from '@/utils/index'
export default {
  name: 'ForceFinanceReview',
  components: {
    UploadFile
  },
  directives: {

  },
  props: {
    objData: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      loading: false,
      formdata: {},
      ruleForm: {

      },
      rules: {
        file_url: [
          { required: true, message: '请上传强审说明', trigger: 'change' }
        ]
      },
      isOnlyOneTab: 0, // 强制财审tab标签数量
      approveLoading: false // 强制财审loading
    }
  },
  computed: {
  },
  watch: {
    objData: {
      handler: function(newValue, oldValue) {
        const { id, trade_no } = newValue
        if (id) {
          console.log('newValue', newValue)
          this.$set(this.ruleForm, 'id', id)
          this.$set(this.ruleForm, 'trade_no', trade_no)
        }
      },
      deep: true,
      immediate: true
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getDetail()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    console.log(this.isOnlyOneTab)
  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    parseTime,
    amountFormat,
    /**
         * @description: 强制财审订单详情
         * @param {type}
         * @return {type}
         */
    getDetail() {
      this.unpassMessageLoading = true
      GetCompelFinanceInfo({
        trade_no: this.ruleForm.trade_no
      }).then(response => {
        this.unpassMessageLoading = false
        if (response.data.res_status_code == 0) {
          let num = 0
          this.formdata = response.data.res_content
          if (this.formdata.goods_list) {
            num++
          }
          if (this.formdata.credit) {
            num++
          }
          if (this.formdata.contract) {
            num++
          }
          if (this.formdata.payment) {
            num++
          }
          this.isOnlyOneTab = num
          console.log(this.isOnlyOneTab)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
         * @description: 强审说明 附件
         * @param {type}
         * @return {type}
         */
    changeFile(i) {
      this.$set(this.ruleForm, 'file_url', i)
      this.$refs['ruleForm'].validateField('file_url')
    },
    /**
         * @description: 我再想想
         * @param {type}
         * @return {type}
         */
    handleCancel() {
      this.$emit('handleCloseFinanceCheck', true)
    },
    /**
         * @description: 强制财审
         * @param {type}
         * @return {type}
         */
    handleFinanceCheck() {
      this.$refs['ruleForm'].validate((valid) => {
        if (!valid) return
        this.approveLoading = true
        CompelPassForFinanceAudit(
          this.ruleForm
        ).then(response => {
          this.approveLoading = false
          if (response.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '审核成功！'
            })
            this.handleCancel()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      })
    }
  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
h3 {
    margin: 0;
    padding: 0;
}
.formContainer {
    margin-top: 20px;
    /deep/ .el-form-item__label {
        text-align: left;
        line-height: 28px;
        padding: 0;
        box-sizing: border-box;

    }
    /deep/ .el-row:nth-child(2) {
        .el-form-item__label {
            padding-left: 10px;
        }
    }
}
.el-button + .el-button {
    margin-left: 30px;
}

.single-info-text-warn {
    text-align: center;
    font-size: 26px;
    i {
        font-size: 32px;
        color: #e6a23c;
        margin-right: 6px;
    }
}
.forceFinanceReview {
    /deep/ .el-tabs__nav {
        width: 100%;
        display: flex;
    }
    /deep/ .el-tabs__item {
        flex: 1;
        text-align: center;
    }
}

</style>
