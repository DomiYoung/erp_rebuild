<!--
 * @Descripttion: 付款单详情打印
 * @Author: etong
 * @Date: 2021-07-22 17:27:49
 * @LastEditors: WangQi
 * @LastEditTime: 2021-09-24 14:13:09
-->
<template>
  <el-dialog v-if="dialogVisible" :visible.sync="dialogVisible" :append-to-body="true" :show-close="false" :close-on-click-modal="false" class="printDialog" top="2vh" width="230mm" @close="handleClose">
    <div>
      <el-button v-waves type="primary" size="mini" @click="handlePrint">{{ btn_content }}</el-button>
      <el-button type="default" class="hasIcon-btn color333" @click="handleClose">取消</el-button>
    </div>
    <div v-loading="listLoading" id="payPrint" ref="print" element-loading-text="拼命加载中">
      <section class="print-page page-a4">
        <el-row class="list-header">
          <el-col :span="8" >
            <div class="mg_bom_05"><span class="text-right inline-block wth_70">打印人：</span>{{ formdata.print_user }}</div>
            <div><span class="text-right inline-block wth_70">打印时间：</span>{{ parseTime(new Date()) }}</div>
          </el-col>
          <el-col :span="8">
            <h2>付款申请书 - 采购付款单</h2>
          </el-col>
          <el-col :span="8">
            <div class="mg_bom_05"><span class="text-right inline-block wth_100">审批编号：</span>{{ formdata.payment_no }}</div>
            <div><span class="text-right inline-block wth_100">钉钉/飞书审批编号：</span>{{ formdata.ding_code }}</div>
          </el-col>
        </el-row>
        <table border="1" class="mytable mg_bom_10" bordercolor="#ccc" width="100%">
          <tr>
            <td width="10%">
              <span>申请人</span>
            </td>
            <td width="23%">
              <span>{{ formdata.apply_user }}</span>
            </td>
            <td width="10%">
              <span>所在部门</span>
            </td>
            <td width="23%">
              <span>{{ formdata.apply_department }}</span>
            </td>
            <td width="10%">
              <span>申请时间</span>
            </td>
            <td width="23%">
              <span>{{ formdata.apply_time }}</span>
            </td>
          </tr>
          <tr>
            <td width="10%">
              <span>付款公司</span>
            </td>
            <td width="23%">
              <span>{{ formdata.paid_account_name }}</span>
            </td>
            <td width="10%">
              <span>付款部门</span>
            </td>
            <td width="23%">
              <span>{{ formdata.pay_department }}</span>
            </td>
            <td width="10%">
              <span>币种</span>
            </td>
            <td width="23%">
              <strong>{{ formdata.currency_code }}</strong>
            </td>
          </tr>
          <tr>
            <td width="11%">
              <span>供应商简称</span>
            </td>
            <td width="23%">
              <span>{{ formdata.provider_name }}</span>
            </td>
            <td width="10%">
              <span>客商主体</span>
            </td>
            <td width="23%">
              <span>{{ formdata.biz_customer_name }}</span>
            </td>
            <td width="10%"></td>
            <td width="23%"></td>
          </tr>
          <tr>
            <td width="11%">
              <span>收款方名称</span>
            </td>
            <td width="23%">
              <span>{{ formdata.payment_company }}</span>
            </td>
            <td width="10%">
              <span>银行账号</span>
            </td>
            <td width="23%">
              <span>{{ formdata.paid_company_accountnum }}</span>
            </td>
            <td width="10%">
              <span>开户行</span>
            </td>
            <td width="23%">
              <span>{{ formdata.paid_company_bank }}</span>
            </td>
          </tr>
          <tr>
            <td width="10%">
              <span>公司地址</span>
            </td>
            <td width="23%">
              {{ formdata.paid_company_address }}
            </td>
            <td width="10%">
              <span>银行地址</span>
            </td>
            <td width="23%">
              <span>{{ formdata.paid_bank_address }}</span>
            </td>
            <td width="10%">
              <span>swift_code</span>
            </td>
            <td width="23%">
              <span>{{ formdata.paid_swift_code }}</span>
            </td>
          </tr>
          <tr>
            <td width="10%">
              <span>付款模式</span>
            </td>
            <td width="23%"></td>
            <td width="10%">
              <span>付款方式</span>
            </td>
            <td width="23%">
              <span>{{ formdata.paid_type_name }}</span>
            </td>
            <td width="13%">
              <span>最晚付款时间</span>
            </td>
            <td width="23%">
              <span>{{ formdata.payable_date_yyyymmdd }}</span>
            </td>
          </tr>
          <tr>
            <td width="10%">
              <span>付款事由</span>
            </td>
            <td width="90%" colspan="5">
              <span>{{ formdata.payment_description }}</span>
            </td>
          </tr>
        </table>
        <el-table
          key="1"
          ref="feedingtable"
          :data="formdata.detail_list"
          header-cell-class-name="headerstyle2"
          class="printTable"
          fit
          border
          style="width: 100%;">
          <el-table-column label="  " align="center" width="40" type="index" prop="index"/>
          <el-table-column label="源单类型" prop="src_order_type_name" align="left" width="100"/>
          <el-table-column label="源单单号" prop="business_no" align="left" width="130"/>
          <el-table-column label="相关单号" prop="correlation_no" align="left" width="130"/>
          <el-table-column label="备注" prop="remark" align="left"/>
          <el-table-column label="源单金额" prop="src_order_amount" align="right" width="120">
            <template slot-scope="scope">
              <span>{{ number_format(scope.row.src_order_amount) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="本次申请金额" prop="request_amount" align="right" width="120">
            <template slot-scope="scope">
              <strong>{{ number_format(scope.row.request_amount) }}</strong>
            </template>
          </el-table-column>
        </el-table>
        <table border="1" bordercolor="#ccc" class="mytable" width="100%">
          <tr>
            <td width="140" class="amount_total">
              <span>总计</span>
            </td>
            <td class="text-right">
              <strong>{{ number_format(request_amount_total) }}</strong>
            </td>
          </tr>
          <tr>
            <td>
              <span>大写</span>
            </td>
            <td class="text-right">
              <strong>{{ digitUppercase(request_amount_total) }}</strong>
            </td>
          </tr>
          <tr>
            <td>
              <span>附件</span>
            </td>
            <td v-if="formdata.file_list">
              <span v-for="(item,index) in formdata.file_list" :key="index">{{ item.file_name }}</span>
            </td>
          </tr>
        </table>
        <template v-if="formdata.jjflow_ding_list&&formdata.jjflow_ding_list.length>0">
          <table v-for="(item,index) in formdata.jjflow_ding_list" :key="'jjflow_ding_list'+index" :border="1" bordercolor="#ccc" class="mytable border_top0" width="100%">
            <tr v-if="index%2==0" >
              <td v-if="formdata.jjflow_ding_list[index]" width="50%" class="border_top0">
                <p class="fl">
                  <span>{{ formdata.jjflow_ding_list[index]['node_name'] ?formdata.jjflow_ding_list[index]['node_name'] :"" }}</span>
                  <span>{{ !formdata.jjflow_ding_list[index]['emp_name'] ? joinEmpName( formdata.jjflow_ding_list[index] ):formdata.jjflow_ding_list[index].emp_name }}</span>
                  <span>{{ formdata.jjflow_ding_list[index]['action_type_name'] ? formdata.jjflow_ding_list[index]['action_type_name'] : "" }}</span>
                </p>
                <p>{{ parseTime( formdata.jjflow_ding_list[index].op_time ) }}</p>
              </td>
              <td v-if="index+1< formdata.jjflow_ding_list.length" class="border_top0">
                <p class="fl">
                  <span>{{ formdata.jjflow_ding_list[index+1] ?formdata.jjflow_ding_list[index+1]['node_name'] :"" }}</span>
                  <span>{{ !formdata.jjflow_ding_list[index+1]['emp_name']?joinEmpName( formdata.jjflow_ding_list[index+1] ):formdata.jjflow_ding_list[index+1]['emp_name'] }}</span>
                  <span>{{ formdata.jjflow_ding_list[index+1]['action_type_name'] ? formdata.jjflow_ding_list[index+1]['action_type_name'] : "" }}</span>
                </p>
                <p>{{ parseTime( formdata.jjflow_ding_list[index+1]['op_time'] ) }}</p>
              </td>
            </tr>
          </table>
        </template>
      </section>
    </div>
  </el-dialog>
</template>
<script>
import waves from '@/directive/waves' // Waves directive
import { PaymentRequestDetail } from '@/api/finance'
import { number_format, parseTime, addClac, digitUppercase } from '@/utils'
import printJS from 'print-js'
export default {
  name: 'PaymentOrderPrint',
  directives: { waves },
  props: {
    payment_id: {
      type: Number,
      default: null
    },
    request_amount_total: {
      type: Number,
      default: null
    }
  },
  data() {
    return {
      dialogVisible: false,
      listLoading: false,
      formdata: {},
      btn_content: '打印',
      totalTime: 5,
      clock: null
    }
  },
  watch: {
    totalTime: {
      handler: function(newValue, oldValue) {
        if (newValue === 0) {
          window.clearInterval(this.clock)
          this.$set(this, 'clock', null)
          this.$set(this, 'btn_content', '打印')
        }
      }
    }
  },
  methods: {
    number_format,
    parseTime,
    addClac,
    digitUppercase,
    handlePrint() {
      this.$set(this, 'totalTime', 0)
      const style = ''
      printJS({
        printable: 'payPrint',
        type: 'html',
        style: style || '@page{size:auto;margin: 1cm}',
        css: [
          '../../../../../static/css/element-ui.css',
          '../../../../../static/css/paymentorder-print.css'
        ],
        scanStyles: false,
        targetStyles: ['*']
      })
    },
    getInfo() {
      this.listLoading = true
      PaymentRequestDetail({ id: this.payment_id, is_print: 1 }).then(response => {
        if (response.data.res_status_code === '0') {
          this.listLoading = false
          const info = response.data.res_content.info
          info.ding_talk_track && info.ding_talk_track.forEach(element => {
            element['node_name'] = '钉钉/飞书'
            element['emp_name'] = element.user_name
            element['action_type_name'] = element.action
            element['op_time'] = element.operate_time
          })
          const jjflow_track = info.jjflow_track.filter(item => item.node_status_type === 0 && item.node_name !== '完成').reverse()
          info.ding_talk_track ? info.jjflow_ding_list = [...jjflow_track, ...info.ding_talk_track] : info.jjflow_ding_list = [...jjflow_track]
          this.$set(this, 'formdata', info)
          this.printCountDown()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },
    // 打开弹框
    async handleOpenDialog() {
      this.$set(this, 'totalTime', 5)
      this.$set(this, 'btn_content', this.totalTime + 's后自动打印')
      this.$set(this, 'clock', null)
      this.dialogVisible = true
      await this.getInfo()
    },
    // 关闭弹框
    handleClose() {
      this.$set(this, 'totalTime', 0)
      this.dialogVisible = false
    },
    // 5s倒计时打印
    printCountDown() {
      this.clock = setInterval(() => {
        this.totalTime--
        this.btn_content = this.totalTime + 's后自动打印'
        if (this.totalTime === 0) {
          this.handlePrint()
        }
      }, 1000)
    },
    // 名字组装 拼接
    joinEmpName(item) {
      const { emp_type, emp_list } = item
      let str = ''
      // emp_type 0 或签 1 会签
      if (emp_list) {
        const arr = emp_list.map(item => item['user_name'])
        str = arr.join(`${emp_type > 0 ? '+' : '/'}`)
        if (emp_list.length > 1) {
          str += ` ( ${emp_type > 0 ? '会签' : '或签'} )`
        }
      }
      return str
    }
  }
}

</script>
<style lang="scss" scoped>
/deep/.el-dialog__header{
  padding: 0;
}
/deep/.el-dialog__body{
  padding: 20px;
  font-size: 13px;
}
.printDialog {
  .list-header{
    margin: 10px 0;
    .wth_70 {
      width: 70px;
    }
    .wth_100 {
      width: 100px;
    }
    h2 {
      margin: 0;
    }
  }
  .mytable{
    border-collapse: collapse;
    text-align: left;
    span,strong {
      display: inline-block;
      padding: 5px;
    }
    p{
      margin: 0;
      padding: 5px 0;
      span{
        padding: 0;
      }
    }
    p:first-child{
      width: 280px;
      padding-left: 5px;
    }
  }
}
.border_top0 {
  border-top: 0;
  span {
    padding: 0;
  }
}
.printTable{
  border: 1px solid #ccc !important;
  border-bottom: 0 !important;
}
/deep/.el-table .cell,
/deep/.headerstyle2{
  height: 22px;
  line-height: 22px;
  font-size: 13px;
  padding: 0 5px;
}
/deep/.el-table--border th,
/deep/.el-table--border td,
/deep/.el-table td{
  border-bottom: 1px solid #ccc !important;
  border-right: 1px solid #ccc !important;
}
/deep/.printTable .el-table__row:last-child td{
  border-bottom: 0 !important;
}
/deep/.printTable .el-table__row td:last-child,
/deep/.printTable th:nth-last-child(2){
  border-right: 0 !important;
}
/deep/.el-table--group::after,
/deep/.el-table--border::after{
  width: 0;
}
</style>
