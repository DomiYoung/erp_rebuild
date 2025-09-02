<!-- 创建分销对账信息 -->
<template>
  <div class="fx-orderlist-wrapper" >
    <el-form ref="ruleForm" :model="formdata" :disabled="orderFlag===3" :rules="rules" class="pd10" label-width="120px">
      <el-row >
        <el-col :span="7">
          <el-form-item label="客户网名" prop="buyer_nick_id">
            <el-select v-model="formdata.buyer_nick_id" :remote-method="remoteBuyerNickList" remote clearable placeholder="请输入客户网名" filterable style="width:100%" @change="handleChangeBuyerNick" >
              <el-option v-for="item in BuyerNickList" :key="item.code" :label="item.name" :value="item.code"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="7">
          <el-form-item label="店铺" prop="shop_no">
            <el-select v-model="formdata.shop_no" clearable placeholder="请输入店铺" filterable style="width:100%" @change="handleChangeShop">
              <el-option v-for="item in baseInfo.fx_account_application_shop" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="客户信息" prop="contract_info">
            <el-input v-model="formdata.contract_info" disabled placeholder="客户信息自动带出" clearable filterable/>
          </el-form-item>
        </el-col>

      </el-row>
      <el-row >
        <el-col :span="14">
          <el-form-item label="备注" prop="remark">
            <el-input
              v-trim
              v-model="formdata.remark"
              :rows="3"
              placeholder="请输入备注"
              clearable
              filterable
              type="textarea"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row v-if="orderFlag !== 3" class="import-opr-container row-bg" >
        <el-col :span="20">
          <el-button
            v-waves
            :disabled="!multipleSelection.length"
            class="filter-item"
            round
            type="default"
            icon="el-icon-close"
            @click="handleRemove"
          >删除
            <span
              v-if="multipleSelection.length"
            >( {{ multipleSelection.length }} )</span
            >
          </el-button>
        </el-col>
        <el-col :span="4" >
          <el-button v-waves class="filter-item hasIcon-btn text-right" round type="default" icon="el-icon-plus" @click="handleAddNewOrder()">新增订单</el-button>
        </el-col>
      </el-row>
      <el-row class="mg_bom_10">
        <el-col :span="24">
          <el-table
            id="goodDetail"
            ref="table"
            :key="999"
            :data="formdata.detail_list"
            :summary-method="summaryMethod"
            show-summary
            class="tableStyle3 goodDetail"
            border
            max-height="500"
            fit
            stripe
            highlight-current-row
            @selection-change="handleSelectionChange"
          >
            <el-table-column v-if="orderFlag !== 3" label="" align="center" width="40" prop="index" type="selection"/>
            <el-table-column v-else type="index" width="40"/>
            <el-table-column label="订单号" prop="trade_no" align="left" width="120px" />
            <el-table-column label="退换单号" prop="order_no" align="left" width="120px" />
            <el-table-column label="店铺" prop="shop_name" align="left" width="120px" />
            <el-table-column label="开票状态" prop="invoice_status_name" align="center" width="70px" />
            <el-table-column label="发票号码" prop="invoice_no" align="left" />
            <el-table-column label="发货仓库" prop="send_warehouse_name" align="left" />
            <el-table-column label="退货入库仓" prop="return_warehouse_name" align="left" />
            <el-table-column :formatter="numberFormat" label="金额(含税)" prop="amount" align="left" />
            <el-table-column :formatter="numberFormat" label="开票金额" prop="invoice_amount" align="left" width="80px" />
            <el-table-column label="币种" prop="currency_code" align="center" width="50px" />
            <el-table-column label="汇率" prop="exchange_rate" align="left" width="50px" />
            <el-table-column label="物流单号" prop="logistics_no" align="left" />
            <el-table-column :formatter="parseTime" label="发货时间" prop="stockout_time" align="left" width="125px"/>
          </el-table>
        </el-col>
      </el-row>
      <el-row class="import-opr-container row-bg" >
        <el-col :span="20">订单明细</el-col>
      </el-row>
      <el-row class="mg_bom_10">
        <el-col :span="24">
          <el-table
            id="goodDetail"
            ref="table"
            :key="999"
            :data="formdata.orderDetailsList"
            class="tableStyle3 goodDetail"
            border
            max-height="500"
            fit
            stripe
            highlight-current-row
          >
            <el-table-column type="index" width="50"/>
            <el-table-column label="订单号" prop="trade_no" align="left" />
            <el-table-column label="退换单号" prop="order_no" align="left" width="120px" />
            <el-table-column label="商品编码" prop="goods_no" align="left" />
            <el-table-column label="商品名称" prop="goods_name" align="left" width="400px" />
            <el-table-column :formatter="numberFormat" label="单价" prop="price" align="left" />
            <el-table-column label="数量" prop="num" align="left" />
            <el-table-column :formatter="numberFormat" label="金额" prop="total_amount" align="left" />
          </el-table>
        </el-col>
      </el-row>

      <AddNewOrders ref="AddNewOrders" :delete-order-list="deleteOrderList" @getNewOrderData="getNewOrderData" />
    </el-form>
  </div>
</template>
<script>
import waves from '@/directive/waves' // Waves directive
import { number_format, addClac, parseTime } from '@/utils/index'
import { GetBaseData } from '@/api/common'
import {
  GetBuyerNickList, // 客户网名下拉列表
  GetCustomerInfo, // 客户合同信息获取
  GetBalanceRefundDetails // 分销对账单明细查询
} from '@/api/distributionStatement/distributionStatementTableList'
import ApiForm from '@/api/commonPage/commonForm.js'
import _ from 'lodash'
import AddNewOrders from './AddNewOrders'
export default {
  name: 'DistributionStatementComponent',
  components: {
    AddNewOrders
  },
  directives: {
    waves
  },
  props: {
    objData: {
      type: Object,
      default: () => {}
    },
    orderFlag: {
      type: [Number, String],
      default: 1 // 区分新增修改查看 3 查看
    }
  },
  data() {
    return {
      formdata: {
        detail_list: [],
        orderDetailsList: []
      },
      storedData_detail_list: [], // 明细列表存储的全部数据
      storedData_orderDetailsList: [], // 订单明细列表存储的全部数据
      deleteOrderList: [], // 前端页面删除数据集合
      BuyerNickList: [], // 客户网名
      baseInfo: {},
      multipleSelection: [],
      DETAIL_LIST_IDS: [], // 在去编辑页面查询保存详情接口之前的数据
      rules: {
        buyer_nick_id: [
          {
            required: true,
            message: '客户网名不能为空',
            trigger: 'change'
          }
        ],
        shop_no: [
          {
            required: true,
            message: '店铺不能为空',
            trigger: 'change'
          }
        ],
        contract_info: [
          {
            required: true,
            message: '客户信息不能为空',
            trigger: 'blur'
          }
        ]

      }

    }
  },
  computed: {

  },
  watch: {
    objData: {
      handler: function(newValue, oldValue) {
        if (newValue) {
          const { id } = newValue
          if (id) {
            const list = newValue
            this.formdata = Object.assign({}, list)
            // 在详情页面中，远程搜索客户网名
            if (+this.orderFlag === 3) this.remoteBuyerNickList(this.formdata.buyer_nick)
          }
        }
      },
      deep: true,
      immediate: true
    }

  },
  created() {
    const {
      id,
      type
    } = this.$route.query
    /**  只有去编辑修改时候才会进到这里 */
    id && (+type === 2) && (this.getDetail({ id }))
    this.getInfo()
  },
  mounted() {},
  methods: {
    addClac,
    number_format,

    /**
       * @description: 获取详情
       * @param {type}
       * @return {type}
       */
    getDetail(el) {
      const params = {
        id: el.id
      }
      GetBalanceRefundDetails(params).then(async response => {
        if (+response.data.res_status_code === 0) {
          const list = response.data.res_content
          this.formdata = Object.assign({}, list)
          // 进入编辑页面获取客户网名下拉数据
          this.remoteBuyerNickList(this.formdata.buyer_nick)
          this.$emit('updateFormdata', this.formdata) // 向组件抛出数据，用于保存并提交按钮的控制
          this.$emit('closeLoading', false) // 关闭详情loading
          // 明细列表、订单明细列表存储的全部数据
          this.$set(this, 'storedData_detail_list', this.formdata.detail_list)
          this.$set(this, 'storedData_orderDetailsList', this.formdata.orderDetailsList)
          this.DETAIL_LIST_IDS = this.formdata.detail_list.map(item => item.id)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 选择客户网名
     * @param {*} val
     * @return {*}
     */
    handleChangeBuyerNick(val) {
      const params = {
        buyer_nick_id: val,
        shop_no: this.formdata.shop_no
      }
      val && params.shop_no && this.handleGetCusInfo(params)
    },

    /**
     * @description: 选择店铺
     * @param {*} val
     * @return {*}
     */
    handleChangeShop(val) {
      const params = {
        buyer_nick_id: this.formdata.buyer_nick_id,
        shop_no: val
      }
      val && params.buyer_nick_id && this.handleGetCusInfo(params)
    },

    /**
     * @description: 根据客户网名和店铺获取店铺信息合同
     * @param {*} val
     * @return {*}
     */
    handleGetCusInfo(params) {
      GetCustomerInfo(params).then(async response => {
        if (+response.data.res_status_code === 0) {
          const list = response.data.res_content
          // const htmlParams = { buyer_nick_id: this.formdata.buyer_nick_id, shop_no: this.formdata.shop_no, remark: this.formdata.remark, id: this.$route.query.id }
          this.formdata = Object.assign(this.formdata, list)
          this.$set(this, 'storedData_detail_list', list.detail_list)
          this.$set(this, 'storedData_orderDetailsList', list.orderDetailsList)
        } else {
          this.handleClearList()
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 查询不到数据清掉数据
     * @return {*}
     */
    handleClearList() {
      this.$set(this.formdata, 'detail_list', [])
      this.$set(this.formdata, 'orderDetailsList', [])
      this.$set(this, 'storedData_detail_list', [])
      this.$set(this, 'storedData_orderDetailsList', [])
    },

    /**
       * @description: 获取下拉数据源
       * @return {*}
       */
    getInfo() {
      GetBaseData({ codetypes: 'fx_account_application_shop' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 客户网名远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteBuyerNickList(query) {
      if (query) {
        this.GetBuyerNickList(query)
      } else {
        this.BuyerNickList = []
      }
    },
    GetBuyerNickList: _.debounce(async function(query) {
      try {
        const res = await GetBuyerNickList({ keyword: query })
        if (+res.data.res_status_code === 0) {
          this.BuyerNickList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    /**
       * @description: 勾选
       * @param {*} val
       * @return {*}
       */
    handleSelectionChange(val) {
      this.multipleSelection = val
    },

    /**
     * @description: 页面假删除
     * @param {*}
     * @return {*}
     */
    handleRemove() {
      const _multipleSelection = this.multipleSelection.slice(0)
      const tradeNoArr = _multipleSelection.map((item, index) => item.xn_order_no)
      this.listRowDel(tradeNoArr)
    },

    /**
     * @description: 删除事件
     * @param {*} tradeNoArr
     * @return {*}
     */
    listRowDel(tradeNoArr) {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const list = this.formdata.detail_list
          const newList = []
          list.forEach((element) => {
            if (tradeNoArr.indexOf(element.xn_order_no) < 0) {
              newList.push(element)
            }
          })
          this.$set(this.formdata, 'detail_list', newList)
          this.handleDiffSet() //  取得差集，作为弹框的数据
          this.orderListDel(tradeNoArr) // 删除订单明细
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },

    /**
     * @description: 删除订单明细
     * @param {*} tradeNoArr
     * @return {*}
     */
    orderListDel(tradeNoArr) {
      const list = this.formdata.orderDetailsList
      const newList = []
      list.forEach((element) => {
        if (tradeNoArr.indexOf(element.xn_order_no) < 0) {
          newList.push(element)
        }
      })
      this.$set(this.formdata, 'orderDetailsList', newList)
    },

    /**
     * @description: 取得差集，作为弹框的数据
     * @return {*}
     */
    handleDiffSet() {
      this.deleteOrderList = [...this.storedData_detail_list].filter(x => [...this.formdata.detail_list].every(y => y.xn_order_no !== x.xn_order_no))
    },

    /**
     * @description: 新增订单
     * @param {type}
     * @return {type}
     */
    handleAddNewOrder() {
      this.handleDiffSet() // 取得差集，作为弹框的数据
      this.$refs.AddNewOrders.handleOpen()
    },

    /**
       * @description：获取数据合集
       * @param {type}
       * @return {type}
       */

    getNewOrderData(citeList) {
      if (citeList && citeList.length > 0) {
        this.formdata.detail_list = [...this.formdata.detail_list, ...citeList]
      }
      /**
       *  添加#订单明细#列表的的数据，拿到新增订单的 xn_order_no 去 storedData_orderDetailsList(订单明细列表存储的全部数据) 取出全部相同的数据
       *  取 storedData_orderDetailsList 和 citeList 数组的交集
       */
      const tempArr = [...this.storedData_orderDetailsList].filter(x => [...citeList].some(y => y.xn_order_no === x.xn_order_no))
      this.formdata.orderDetailsList = [...this.formdata.orderDetailsList, ...tempArr]
    },

    /**
     * @description: 合计
     * @param {*} param
     * @return {*}
     */
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['amount'] = data.map(item =>
        Number(item['amount'])
      )
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'amount':
            sums[index] = this.sum(values['amount'])
            sums[index] = this.number_format(sums[index])
            break
          default:
            break
        }
      })
      return sums
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return this.addClac(prev, curr)
        } else {
          return prev
        }
      }, 0)
    },

    /**
       * @description：保存
       * @param {type}
       * @return {type}
       */

    submitForm(type) {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          var data = {}
          data = Object.assign({}, this.formdata)
          if (+this.orderFlag === 2) { // 在编辑页面需要把删除的id传给后端
            const filteredArray = data.detail_list.filter(obj => obj.id !== 0) // 筛选出id不等于0的对象
            const mappedArray = filteredArray.map(obj => obj.id)
            const diff = this.DETAIL_LIST_IDS.filter(num => !mappedArray.includes(num))
            data.delete_ids = diff.toString()
          }

          const params = {
            docModel: 'FxAccountStatement',
            formData: JSON.stringify({ ...data })
          }
          const paramsObj = {
            module: 'recon',
            params: { ...params }
          }
          this.$emit('openSubmitSaveLoading', true)
          ApiForm[type === 1 ? 'SaveDocument' : 'SaveDocumentAndSubmitApproval'](paramsObj).then(response => {
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.$emit('successCallback')
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
            .finally(() => {
              this.$emit('closeSubmitSaveLoading', false)
            })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },

    /**
     * @description: 格式化时间格式
     * @param {*} row
     * @param {*} column
     * @return {*}
     */
    parseTime(row, column) {
      if (column.property === 'stockout_time') {
        return parseTime(row.stockout_time, '{y}-{m}-{d} {h}:{i}:{s}')
      }
    },
    /**
     * @description: 格式化小数位数两位
     * @param {*} row
     * @param {*} column
     * @return {*}
     */
    numberFormat(row, column) {
      const properties = {
        amount: row.amount,
        invoice_amount: row.invoice_amount,
        price: row.price,
        total_amount: row.total_amount
      }
      if (column.property in properties) {
        return number_format(properties[column.property])
      }
    }

  }
}

</script>

<style lang="scss" scoped>
.goodDetail{
  margin-top: 10px;
}
.text-right{
  float:right;
}
.mg_right_10{
  margin-left: 10px;
}
</style>
