<template>
  <div>
    <el-form ref="payment_info" :model="payment_info" :rules="rules1" label-position="right" label-width="120px">
      <el-row :gutter="24">
        <el-col :span="8">
          <el-form-item label="旺店通店铺" prop="shop_no">
            <el-select v-trim v-model="payment_info.shop_no" clearable placeholder="店铺名称" style="width:100%;" @change="handleChangeShopNo($event)">
              <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="客户网名" prop="nickList">
            <el-select
              v-trim
              v-model="payment_info.nickList"
              :remote-method="remoteMethod"
              :loading="selectLoading"
              clearable
              remote
              filterable
              placeholder="客户网名"
              style="width:100%;"
              value-key="client_nickname"
              @change="handleChangeNickName($event)">
              <el-option
                v-for="item in NickNameList"
                :key="item.biz_customer_id + item.client_nickname"
                :label="item.client_nickname"
                :value="item"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="客户主体" style="width:100%;" prop="customer_company">
            <span>{{ payment_info.customer_company }}</span>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="8">
          <el-form-item label="打款金额" class="payInfo" prop="pay_price">
            <el-input-number
              v-trim
              :precision="2"
              :min="0"
              v-model="payment_info.pay_price"
              :controls="false"
              placeholder="打款金额"
              class="inputNum"
              style="width:130px"
              size="mini"
              @focus="focus($event)"
              @change="handleChangePrice($event)"/>
            <el-select
              v-trim
              v-model="payment_info.pay_currency"
              style="width:130px;margin-left:23px"
              clearable
              placeholder="币种"
              @change="handleAccountByCurrency($event,true)">
              <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="可使用余额" prop="balance">
            <span>{{ payment_info.balance?amountFormat(payment_info.balance):payment_info.balance }}</span>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="打款账户" prop="pay_man">
            <el-input v-trim v-model="payment_info.pay_man" placeholder="请输入打款账户"/>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="8">
          <el-form-item label="收款方" prop="receive_company_id">
            <el-select
              v-trim
              v-model="payment_info.receive_company_id"
              disabled
              style="width:100%;"
              placeholder="收款方"
            >
              <el-option v-for="item in collectionCompanyList" :key="item.code" :label="item.name" :value="item.code"/>
            </el-select>
            <!-- @change="handleAccountByCompany($event,true)" -->
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="收款账户" prop="receive_fund_id">
            <el-select v-trim v-model="payment_info.receive_fund_id" style="width:100%;" placeholder="收款账户">
              <el-option v-for="item in collectionAccountList" :key="item.code" :label="item.name" :value="item.code"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="打款日期" prop="pay_time">
            <el-date-picker
              v-trim
              v-model="payment_info.pay_time"
              style="width:100%;"
              type="date"
              value-format="yyyy-MM-dd"
              placeholder="选择打款时间"/>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="16">
          <el-form-item label="备注" prop="remark">
            <el-input v-trim v-model="payment_info.remark " type="text" placeholder="备注"/>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="支付凭证/流水号" prop="receipts_order_no">
            <el-input v-trim v-model="payment_info.receipts_order_no" type="number" placeholder="流水号"/>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="5">
          <el-form-item class="formCol" label="打款截图：" prop="url">
            <UploadFile
              id="logo1"
              :files="payment_info.url"
              :accepted-files="'.png,.jpg,.gif'"
              :max-files="1"
              :disabled="true"
              @changeFile="changeFile1"/>
          </el-form-item>
        </el-col>
        <el-col :span="13">
          <el-form-item class="formCol" prop="file_url">
            <span slot="label">其他附件：</span>
            <UploadFile
              id="logo2"
              :files="payment_info.file_url"
              :max-files="9999"
              :disabled="true"
              class="uploadClas"
              @changeFile="changeFile2"/>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <div class="downImg"><img v-if="payment_info.receipts_order_img" :src="payment_info.receipts_order_img" />
          </div>
        </el-col>
      </el-row>
    </el-form>
    <div slot="footer" class="flex_end_center">
      <el-button @click="handleCencel()">取消</el-button>
      <el-button :loading="btnLoading" type="primary" @click="handleSure()">保存</el-button>
    </div>
    <!-- 图片识别弹框  -->
    <el-dialog :visible.sync="dialogVisibleImg" append-to-body width="1100px">
      <VueCroper :option-img="optionImg" @handleCancel="handleCancel" @orderNo="orderNo" @orderImg="orderImg"/>
    </el-dialog>
  </div>
</template>

<script>
import VueCroper from '@/components/VueCroper'
import { amountFormat } from '@/utils/index'
import UploadFile from '@/components/UploadFile'
import { GetBaseDataByCodetype } from '@/api/common'
import {
  GetReceiveCompanyDDL, // 收款账号
  GetUsBankDDL, // 根据收款公司和币种请求收款账号
  SaveRemit, // 保存
  GetShopDataList, // 店铺
  GetCustomerInfoByNickName, // 客户网名
  GetCustomerBalance, // 可用余额
  GetUsCompanyIdByShop
} from '@/api/finance'
export default {
  name: 'OfflinePayPreload',
  components: {
    UploadFile,
    VueCroper
  },
  props: {
    id: {
      type: Number
    },
    flag: {
      type: Number,
      default: 1 // 1 代表新增
    }
  },
  data() {
    var checkPrice = (rule, value, callback) => {
      if (value === '' || !value) {
        return callback(new Error('请填写打款金额或选择币种'))
      } else if (this.payment_info.pay_currency == '') {
        return callback(new Error('请填写打款金额或选择币种'))
      } else {
        callback()
      }
    }
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      dialogVisibleImg: false, // 图片识别
      payment_info: {
        shop_no: '',
        pay_price: undefined,
        pay_currency: '',
        biz_customer_id: '',
        receive_fund_id: '',
        receive_company_id: '',
        balance: '',
        pay_time: '',
        url: '',
        receipts_order_no: '',
        receipts_order_img: '',
        pay_man: '',
        attach: {
          file_list: [],
          url: ''
        },
        nickList: ''
      },
      collectionCompanyList: [], // 收款公司
      collectionAccountList: [], // 收款账户
      currencyList: [], // 币种
      rules1: {
        shop_no: [
          {
            required: true,
            message: '请填写店铺',
            trigger: 'change'
          }
        ],
        nickList: [
          {
            required: true,
            message: '请填写客户网名',
            trigger: 'change'
          }
        ],
        receive_company_id: [
          {
            required: true,
            message: '请选择收款方',
            trigger: 'change'
          }
        ],
        receive_fund_id: [
          {
            required: true,
            message: '请选择收款账户',
            trigger: 'change'
          }
        ],
        pay_price: [
          {
            required: true,
            validator: checkPrice,
            trigger: 'blur'
          }
        ],
        pay_time: [
          {
            required: true,
            message: '请选择打款日期',
            trigger: 'change'
          }
        ],
        url: [
          {
            required: true,
            message: '请选择打款截图',
            trigger: 'change'
          }
        ]
      },
      btnLoading: false, // 按钮loading
      shopList: [], // 店铺list
      selectLoading: false,
      NickNameList: [], // 客户网名
      optionImg: ''
    }
  },
  created() {
    // 获取信息
    this.getInfo()
  },
  methods: {
    amountFormat,
    // 创建请求option
    requestCommon(type, list) {
      GetBaseDataByCodetype({ codetype: type }).then(res => {
        if (res.data.res_status_code == 0) {
          this[list] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 打款金额为正
    handleChangePrice(val) {
      if (val == 0) {
        val = undefined
        this.$set(this.payment_info, 'pay_price', undefined)
      }
    },
    focus(e) {
      e.currentTarget.select()
    },
    getInfo() {
      this.btnLoading = false
      // 店铺列表
      GetShopDataList().then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 收款公司
      GetReceiveCompanyDDL().then(res => {
        if (res.data.res_status_code == 0) {
          this.collectionCompanyList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 公用请求接口
      this.requestCommon('currency', 'currencyList') // 币种
    },

    /**
     * @description: 触发旺店通店铺
     * @param {*} value
     * @return {*}
     */
    handleChangeShopNo(value) {
      GetUsCompanyIdByShop({ shop_no: value }).then(res => {
        if (+res.data.res_status_code === 0) {
          if (res.data.res_content && res.data.res_content !== '') {
            this.$set(this.payment_info, 'receive_company_id', res.data.res_content.toString())
            this.handleAccountByCompany(this.payment_info.receive_company_id)
          }
          // this.collectionCompanyList = res.data.res_content
        } else {
          this.$set(this.payment_info, 'receive_company_id', null)
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    handleAccountByCompany(type) {
      // 当收款公司改变时，清空收款账号
      if (type) {
        this.payment_info.receive_fund_id = ''
      }
      if (
        this.payment_info.receive_company_id &&
        this.payment_info.pay_currency
      ) {
        this.getBankDDl()
      } else {
        this.payment_info.receive_fund_id = ''
        this.collectionAccountList = []
      }
    },
    // 获取可用余额
    GetBalance() {
      GetCustomerBalance({
        biz_customer_id: this.payment_info.nickList.biz_customer_id,
        currency_code: this.payment_info.pay_currency,
        us_company_id: this.payment_info.receive_company_id

      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$set(this.payment_info, 'balance', res.data.res_content.balance)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取收款账户
    getBankDDl() {
      GetUsBankDDL({
        code: this.payment_info.receive_company_id,
        currency_code: this.payment_info.pay_currency,
        order_no: '00'
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.collectionAccountList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleAccountByCurrency(type) {
      if (type) {
        this.payment_info.balance = ''
        this.payment_info.receive_fund_id = ''
      }
      const pay_currency = this.payment_info.pay_currency
      const receive_company_id = this.payment_info.receive_company_id
      const biz_customer_id = this.payment_info.nickList.biz_customer_id
      // 根据客商主体和币种获取可用余额
      if (pay_currency && biz_customer_id) {
        this.GetBalance()
      } else {
        this.payment_info.balance = ''
      }
      // 根据收款公司和币种获取收款账户
      if (pay_currency && receive_company_id) {
        this.getBankDDl()
      } else {
        this.payment_info.receive_fund_id = ''
        this.collectionAccountList = []
      }
    },
    remoteMethod(query) {
      if (query !== '') {
        this.selectLoading = true
        GetCustomerInfoByNickName({ client_nickname: query }).then(res => {
          this.selectLoading = false
          if (res.data.res_status_code == 0) {
            this.NickNameList = res.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      } else {
        this.NickNameList = []
        this.payment_info.balance = ''
      }
    },
    // 客户网名下拉
    handleChangeNickName(nickList) {
      this.NickNameList.forEach((item, index) => {
        if (nickList.biz_customer_id == item.biz_customer_id) {
          this.$set(
            this.payment_info,
            'customer_company',
            item.customer_company_name
          )
        }
      })
      if (nickList.biz_customer_id && this.payment_info.pay_currency) {
        this.GetBalance()
      } else {
        this.payment_info.balance = ''
      }
    },
    // 打款截图 附件
    changeFile1(i) {
      this.$set(this.payment_info, 'url', i)
      this.$refs['payment_info'].validateField('url')
      if (this.payment_info.url) {
        this.optionImg =
          this.BASE_CDN_API + this.payment_info.url
        this.dialogVisibleImg = true
      } else {
        this.dialogVisibleImg = false
      }
    },
    changeFile2(i) {
      this.$set(this.payment_info, 'file_url', i)
    },
    // 打款截图 取消事件
    handleCancel() {
      this.dialogVisibleImg = false
    },
    // 保存流水号 打款截图
    orderNo(data) {
      this.dialogVisibleImg = false
      this.$set(this.payment_info, 'receipts_order_no', data)
    },
    orderImg(data) {
      this.$set(this.payment_info, 'receipts_order_img', data)
    },
    // 取消
    handleCencel() {
      // 清空一次数据
      this.$nextTick(() => {
        this.$refs['payment_info'].resetFields()
        for (const key in this.payment_info) {
          this.payment_info[key] = undefined
        }
      })
      this.$emit('handleClosePreload', 2) // 1代表需要更新列表，2直接关闭
    },
    // 保存
    handleSure() {
      this.$refs['payment_info'].validate(valid => {
        if (valid) {
          const payment_info = Object.assign({}, this.payment_info)
          payment_info.paymentDetail = []
          payment_info.paymentDetail.push({
            pay_type_code: 'SAL11',
            this_amount: this.payment_info.pay_price
          })
          // 处理附件图片
          payment_info.attach = {}
          payment_info.attach.url = payment_info.url
          let file_lists = payment_info.file_url
          delete payment_info.url
          delete payment_info.file_url
          if (file_lists !== '' && file_lists !== undefined) {
            file_lists = file_lists.split(',')
            const upload_file_list = []
            file_lists.forEach(element => {
              upload_file_list.push({ url: element })
            })
            payment_info.attach.file_list = upload_file_list
          } else {
            payment_info.attach.file_list = []
          }
          // 处理客户主体
          payment_info.biz_customer_id = this.payment_info.nickList.biz_customer_id
          payment_info.client_nickname = this.payment_info.nickList.client_nickname
          payment_info.customer_id = this.payment_info.nickList.customer_id
          delete payment_info.nickList
          this.btnLoading = true
          SaveRemit({ id: this.id, payment_info: payment_info }).then(res => {
            this.btnLoading = false
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功！'
              })
              // 清空数据
              this.$nextTick(() => {
                this.$refs['payment_info'].resetFields()
                this.payment_info.pay_currency = ''
                this.payment_info.receipts_order_img = ''
              })
              this.$emit('handleClosePreload', 1)
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    }
  }
}
</script>
<style scoped>
/deep/ input::-webkit-outer-spin-button,
/deep/ input::-webkit-inner-spin-button {
  -webkit-appearance: none !important;
}
/deep/ input[type="number"] {
  -moz-appearance: textfield;
}
.downImg {
  display: flex;
  width: 300px;
  max-width: 300px;
  max-height: 100px;
}
.downImg img {
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 100%;
  flex-shrink: 0;
}
.downImg img[src="http://cdn.upyun.mallimg.shjinjia.com.cn/"],.downImg img:not([src]) {
  display: none;
}
.formCol {
  display: flex;
  flex-direction: column;
  padding-left: 40px;
}
.formCol >>> .el-form-item__label {
  text-align: left;
}
.formCol >>> .el-form-item__content {
  margin-left: 0px !important;
}
.payInfo >>> .el-form-item__content {
  display: flex;
}
</style>
