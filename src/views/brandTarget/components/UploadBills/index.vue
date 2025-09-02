<template>
  <div>
    <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="上传" width="600px">
      <el-form ref="formdata" :model="formdata" :rules="rules1" label-width="80px" label-position="right">
        <el-form-item label="下载模板">
          <el-link :href="exampleFile" type="primary">京东日账单模板</el-link>
        </el-form-item>
        <el-form-item label="账单日期" prop="bill_date">
          <el-date-picker v-trim v-model="formdata.bill_date" :picker-options="pickerOptions" clearable type="date" style="width:100%" format="yyyy-MM-dd" value-format="yyyy-MM-dd" placeholder="账单日期" @change="checkData"/>
        </el-form-item>
        <el-form-item label="店铺名称" prop="shop_no">
          <el-select v-trim v-model="formdata.shop_no" clearable filterable placeholder="请选择店铺名称" style="width:100%;" class="filter-item" @change="handleShopChange($event,true)">
            <el-option v-for="item in shopList" :key="item.value + item.name" :label="item.name" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="客户网名" prop="nick_name">
          <el-select v-trim v-model="formdata.nick_name" clearable filterable placeholder="请选择客户网名" style="width:100%;" class="filter-item" @change="checkData">
            <el-option v-for="item in nickNameList" :key="item.value + item.name" :label="item.name" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="币种" prop="currency_code">
          <el-select v-trim v-model="formdata.currency_code" clearable filterable placeholder="请选择币种" style="width:100%;" class="filter-item">
            <el-option v-for="item in currencyList" :key="item.value + item.name" :label="item.name" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="附件" prop="file_path">
          <UploadFile id="logo" :files="formdata.file_path" :accepted-files="'.xlsx,.xls'" :max-files="1" @changeFile="changeFile"/>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-trim v-model="formdata.remark" placeholder="请输入备注" style="width:100%;"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button v-waves :loading="upLoading" type="primary" @click="submitApply(1)">上传并生成</el-button>
        <el-button v-waves :loading="saveLoading" type="primary" @click="submitApply(0)">保存</el-button>
      </div>
    </el-dialog>
  </div>

</template>
<script>
import { GetBaseData, GetBaseDataByCondition } from '@/api/common'
import { parseTime } from '@/utils/index'
import Api from '@/api/brandTarget/jdDailyBill'
import UploadFile from '@/components/UploadFile'
import waves from '@/directive/waves' // Waves directive
export default {
  name: 'UploadBills',
  components: { UploadFile },
  directives: { waves },
  props: {
    // 区分是列表页还是详情页
    importType: {
      type: String
    },
    // 1是新建 2是重新上传
    flag: {
      type: Number
    },
    uploadInfo: {
      type: Object
    },
    id: {
      type: [String, Number]
    }
  },
  data() {
    var validateNick = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请选择客户网名'))
      } else if (this.checkRepeat) {
        callback(new Error('当前客户已存在该日期账单，不可重复提交'))
      } else {
        callback()
      }
    }
    return {
      dialogVisible: false,
      formdata: {},
      rules1: {
        bill_date: [{ required: true, message: '请选择日期', trigger: 'change' }],
        shop_no: [{ required: true, message: '请选择店铺', trigger: 'change' }],
        nick_name: [{ required: true, validator: validateNick, trigger: 'change' }],
        file_path: [{ required: true, message: '请上传文件', trigger: 'change' }]
      },
      upLoading: false,
      saveLoading: false,
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() > Date.now() - 8.64e7 // 当天及未来不可选
        }
      },
      nickNameList: [],
      checkRepeat: false,
      currencyList: [],
      shopList: [],
      exampleFile: process.env.BASE_Download_API + 'Templates/京东日账单模板.xlsx'
    }
  },
  methods: {
    parseTime,
    getInfo() {
      GetBaseData({ codetypes: 'currency,jingdong_shop' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.currencyList = response.data.res_content.currency
          this.shopList = response.data.res_content.jingdong_shop
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getNickNameList(shop_no) {
      GetBaseDataByCondition({ code_type: 'jingdong_nick_name', memo: shop_no }).then(res => {
        if (res.data.res_status_code == 0) {
          this.nickNameList = res.data.res_content
          // this.nickNameList&&this.nickNameList.length>0?this.$set(this.formdata,'nick_name',this.nickNameList[0].name):''
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleOpen() {
      this.getInfo()
      this.flag == 1 ? this.clearData() : this.formdata = Object.assign(this.uploadInfo, {})
      this.$set(this.formdata, 'file_path', '') // 清空上传文件
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$refs['formdata'].clearValidate()
      })
    },
    changeFile(i) {
      this.$set(this.formdata, 'file_path', i)
    },
    handleShopChange(shop_no) {
      this.formdata.nick_name = ''
      if (shop_no) {
        this.getNickNameList(shop_no)
      }
      // 通过店铺获取币种
      this.$nextTick(() => {
        this.shopList.forEach(item => {
          if (shop_no == item.value) {
            this.$set(this.formdata, 'currency_code', item.memo)
          }
        })
      })
      this.checkData()
    },
    // 校验当前日期+客户网名+店铺名称是否存在重复数据
    checkData() {
      Api.VerifyImportJingDongDailyBill({
        bill_date: this.formdata.bill_date,
        shop_no: this.formdata.shop_no,
        nick_name: this.formdata.nick_name,
        id: this.formdata.id
      }).then(res => {
        if (res.data.res_content) {
          this.$set(this, 'checkRepeat', true)
          this.$refs['formdata'].validateField('nick_name')
        } else {
          this.$set(this, 'checkRepeat', false)
          this.$refs['formdata'].clearValidate('nick_name')
        }
      })
    },
    submitApply(status) {
      this.$refs['formdata'].validate((valid) => {
        if (valid) {
          const formdata = Object.assign(this.formdata, {})
          formdata.status = status
          this.flag == 1 ? formdata.id = 0 : formdata.id = this.id
          this[`${status == 1 ? 'upLoading' : 'saveLoading'}`] = true
          Api.ImportJingDongDailyBill({ file_path: formdata.file_path, daily_bill: formdata }).then(res => {
            // 判断是导入失败、成功，弹出提示框
            if (res.data.res_status_code == 0 || res.data.res_status_code == 50001) {
              const resData = res.data.res_content
              const resCode = res.data.res_status_code
              this.tipMessage(resCode, resData)
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
            this[`${status == 1 ? 'upLoading' : 'saveLoading'}`] = false
          })
        }
      })
    },
    // 新增清空数据
    clearData() {
      this.formdata = {
        bill_date: parseTime(new Date(new Date().getTime() - 3600 * 1000 * 24), '{y}-{m}-{d}'), // 默认前一天
        shop_no: '',
        nick_name: '',
        currency_code: '',
        remark: ''
      }
    },
    // 导入后提示框
    tipMessage(resCode, resData) {
      this.dialogVisible = false
      if (resCode == '0') {
        var type = 'success'
        var titMsg = '恭喜你，上传成功！'
        var conMsg = `<p>${resData.count}条商品已成功上传</p>`
        var btnTxt = '查看已导入数据'
      } else {
        var type = 'error'
        var titMsg = '抱歉上传失败！'
        var conMsg = `<div> ${resData.map(item => { return `<p>${item}</p>` }).join('')} </div>`
        var btnTxt = '重新导入'
      }
      this.$confirm(`${conMsg}`, `${titMsg}`, {
        confirmButtonText: `${btnTxt}`,
        type: type,
        dangerouslyUseHTMLString: true,
        center: true,
        showCancelButton: false,
        distinguishCancelAndClose: true,
        customClass: 'msgBillBox'
      }).then(() => {
        // 查看导入数据时：详情页查询列表 列表页跳转到详情页
        type == 'success' ? (this.importType == 'list' ? this.$emit('handleDetail', resData.id) : this.$emit('getList', resData.id)) : this.handleOpen()
      }).catch((action) => {
        // 详情页导入成功关闭弹框时使用生成id刷新列表 列表页直接刷新列表
        action === 'close' && this.importType == 'detail' && type == 'success' ? this.$emit('getList', resData.id) : this.$emit('handleFilter')
      })
    }
  }
}
</script>
<!-- sr：提示组件 有独立的类名  加scope会影响样式，暂不处理 -->
<style lang="scss">
.msgBillBox{
  width: 600px;
  white-space: pre-wrap;
  word-break:break-all;
}
</style>
