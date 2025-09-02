<!-- 直播账单 -->
<template>
  <div class="sample-order-settlement-container">
    <div v-if="!isShowSelection" class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.shop_no" clearable filterable placeholder="请选择店铺" class="filter-item wth_150" @keyup.enter.native="handleFilter">
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no" />
          </el-select>
          <el-input v-trim v-model="listQuery.provider_name" placeholder="供应商名称" clearable filterable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.nick_name" placeholder="红人昵称" clearable filterable class="wth_150 filter-item" @keyup.enter.native="handleFilter" />
          <el-date-picker v-trim v-model="listQuery.month" type="month" placeholder="账期" value-format="yyyy-MM" class="filter-item" style="width: 200px;"/>
          <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
          <el-button v-waves type="primary" icon="el-icon-download" class="filter-item" @click="handleExport('live')">导出</el-button>
        </div>
      </AdvancedSearch>
    </div>
    <el-row v-if="isShowSelection&&multipleSelection.length>0" type="flex" align="middle">
      <el-col :span="24" class="listChoose-floatHeader-container">
        <div class="left-choose-container">
          <i class="el-icon-close cp" @click="closeFloatHeader"></i>
        </div>
        <span class="choose-text-container">已选择 {{ multipleSelection.length }} 项</span>
        <div class="opr-button-container">
          <el-button round @click="createPremenyOrder('createRedManPaymentOrder')">创建付款单</el-button>
          <el-button v-waves round @click="createInvioce('createRedManInvoice')">创建发票</el-button>
        </div>
      </el-col>
    </el-row>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleSyncData([activeTableRow])">
          <span>生成结算单</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.paid_amount>0" size="mini" icon="el-icon-edit-outline" @click.native="handleSetSettlementShop([activeTableRow])">
          <span>确定为最终版本</span>
        </el-dropdown-item>
        <!-- <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleAfreshSetSettlement([activeTableRow])">
          <span>上传发票</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleUploadInvoice([activeTableRow])">
          <span>申请付款</span>
        </el-dropdown-item> -->
      </div>
    </Contextmenu>
    <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"/>
    <CommonTable
      ref="commonTable"
      :list-query="listQuery"
      :total="total"
      :list="list"
      :offset-y="80"
      :field-conf="field_conf"
      :list-loading="listLoading"
      :selection="true"
      height="72vh"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
      @getSelectionData="getSelectionData"
      @handleSelectionChangeAll="handleSelectionChangeAll">
      <template slot="is_processed" slot-scope="slotProps">
        <el-tag v-if="slotProps.row.is_processed=='0'" type="primary">未全部处理</el-tag>
        <el-tag v-if="slotProps.row.is_processed=='1'" type="success ">全部处理</el-tag>
      </template>
      <template slot="settlement_url" slot-scope="slotProps">
        <a v-show="slotProps.row.settlement_url" :href="'http://cdn.upyun.mallimg.shjinjia.com.cn/'+slotProps.row.settlement_url">
        <svg-icon class-name="link" icon-class="link" /> 点击下载</a>
      </template>
      <template slot="final_settlement_url" slot-scope="slotProps">
        <a v-show="slotProps.row.final_settlement_url" :href="'http://cdn.upyun.mallimg.shjinjia.com.cn/'+slotProps.row.final_settlement_url">
        <svg-icon class-name="link" icon-class="link" /> 点击下载</a>
      </template>
    </CommonTable>

    <!-- 生成结算单 -->
    <el-dialog :visible.sync="dialogSyncDataVisible" :append-to-body="true" title="生成结算单" width="500px">
      <el-form ref="syncDataForm" :rules="syncDatarules" :model="syncDataFormdata" label-position="right" label-width="100px">
        <el-form-item label="店铺" prop="shop_no">
          <el-select v-trim v-model="syncDataFormdata.shop_no" class="filter-item " style="width:222px" multiple filterable clearable placeholder="店铺">
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
          </el-select>
        </el-form-item>
        <el-form-item label="月份" prop="month">
          <el-date-picker v-trim v-model="syncDataFormdata.month" value-format="yyyy-MM" type="month" placeholder="请选择月份"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogSyncDataVisible = false">取消</el-button>
        <el-button :loading="syncDataBtnLoading" type="primary" @click="submitSyncData">确认</el-button>
      </div>
    </el-dialog>
    <!-- 上传发票
    <el-dialog :visible.sync="dialogSetSettlementShopVisible" :append-to-body="true" title="上传发票" width="500px">
      <el-form ref="setSettlementShopForm" :rules="setSettlementShoprules" :model="setSettlementShopFormdata" label-position="right" label-width="100px">
        <el-form-item label="店铺" prop="clearing_shop">
          <el-select v-trim v-model="setSettlementShopFormdata.clearing_shop" clearable filterable placeholder="请选择店铺" style="width:250px;">
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no" />
          </el-select>
        </el-form-item>
        <el-form-item label="结算月份" prop="clearing_month">
          <el-date-picker v-trim v-model="setSettlementShopFormdata.clearing_month" value-format="yyyy-MM" type="month" style="width:250px;" placeholder="请选择月份"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogSetSettlementShopVisible = false">取消</el-button>
        <el-button :loading="setSettlementShopBtnLoading" type="primary" @click="submitSetSettlementShop">确认</el-button>
      </div>
    </el-dialog>
    // 申请付款
    <el-dialog :visible.sync="dialogAfreshSetSettlementVisible" :append-to-body="true" title="申请付款" width="500px">
      <el-form ref="afreshSetSettlementForm" :rules="afreshSetSettlementrules" :model="afreshSetSettlementFormdata" label-position="top">
        <el-form-item label="确认样品冲销？本单金额将转为负项计入此月结算账单" prop="clearing_month">
          <el-date-picker v-trim v-model="afreshSetSettlementFormdata.clearing_month" value-format="yyyy-MM" type="month" placeholder="请选择月份"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogAfreshSetSettlementVisible = false">取消</el-button>
        <el-button :loading="afreshSetSettlementBtnLoading" type="primary" @click="submitAfreshSetSettlement">确认</el-button>
      </div>
    </el-dialog> -->
    <UploadVersion ref="UploadVersion" :visible.sync="equiTimingRunVisible" :modal-obj="activeTableRow"/>
  </div>
</template>
<script>
import { CreateLiveSettle } from '@/api/onlineCelebrity/redManAccountConf'
import {
  UpdateSpecimenSettlement,
  Recalculation
} from '@/api/onlineCelebrity/monthlyAccountingList'
import { GetMonthlySettlementTrackingList4Cshop, ExportMonthlySettlement4Cshop } from '@/api/finance'
import { GetShopByClearingShop } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import UploadFile from '@/components/UploadFile'
import CommonTable from '@/components/CommonTable' // 自定义表格
import UploadVersion from './UploadVersion' // 上传最终版本
const nowDate = new Date()
const prevMonth = nowDate.getMonth() - 1 // 前一个月
const prevDate = parseTime(nowDate.setMonth(prevMonth), '{y}-{m}')
export default {
  name: 'LiveBilling',
  components: {
    UploadVersion,
    CommonTable,
    Pagination,
    AdvancedSearch,
    Contextmenu,
    HeaderContextmenu,
    UploadFile
  },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      equiTimingRunVisible: false,
      fieldConf: {},
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        type: 'live'
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      type: 'create',
      shopList: [],
      syncDataBtnLoading: false, // 生成结算单
      dialogSyncDataVisible: false,
      syncDataFormdata: { month: prevDate },
      //   生成结算单检验
      syncDatarules: {
        month: [{ required: true, message: '请选择月份', trigger: 'change' }],
        shop_no: [{ required: true, message: '请选择月份', trigger: 'change' }]
      },
      setSettlementShopBtnLoading: false, // 指定结算店铺
      dialogSetSettlementShopVisible: false,
      setSettlementShopFormdata: {
        clearing_shop: '',
        clearing_month: prevDate,
        update_type: 1
      },
      setSettlementShoprules: {
        clearing_shop: [
          { required: true, message: '请选择结算店铺', trigger: 'change' }
        ],
        clearing_month: [
          { required: true, message: '请选择结算月份', trigger: 'change' }
        ]
      },
      afreshSetSettlementBtnLoading: false, // 重算结算单
      dialogAfreshSetSettlementVisible: false,
      afreshSetSettlementFormdata: { clearing_month: prevDate },
      afreshSetSettlementrules: {
        clearing_month: [
          { required: true, message: '请选择结算月份', trigger: 'change' }
        ]
      },
      isShowSelection: false,
      multipleSelection: []
    }
  },
  watch: {
    multipleSelection: {
      handler(newVal, oldVal) {
        if (newVal.length > 0) {
          this.isShowSelection = true
        } else {
          this.isShowSelection = false
        }
      },
      deep: true
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    //   申请付款
    // handleUploadInvoice() {
    //   this.dialogAfreshSetSettlementVisible = true;
    //   this.$nextTick(() => {
    //     this.$refs.afreshSetSettlementForm.resetFields();
    //   });
    // },
    amountFormat,
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 获取列表
    getList() {
      this.listLoading = true
      GetMonthlySettlementTrackingList4Cshop(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.field_conf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },
    getInfo() {
      GetShopByClearingShop({
        shop_type: 'Cshop,Tmall',
        realizable_method: -1,
        is_kol_clearing: 1
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 生成结算单
    handleSyncData() {
      this.dialogSyncDataVisible = true
      const arr = []
      arr.length = 0
      arr.push(this.activeTableRow.shop_name)
      this.syncDataFormdata.shop_no = arr
      this.syncDataFormdata.month = arr
      this.$nextTick(() => {
        this.$refs.syncDataForm.resetFields()
      })
    },
    // 生成结算单
    submitSyncData() {
      this.$refs.syncDataForm.validate(valid => {
        if (valid) {
          this.syncDataBtnLoading = true
          CreateLiveSettle(this.syncDataFormdata).then(res => {
            this.syncDataBtnLoading = false
            if (res.data.res_status_code == 0) {
              this.dialogSyncDataVisible = false
              this.$message({
                type: 'success',
                message: '生成结算单成功'
              })
              this.getInfo()
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    // 确定为最终版本
    handleSetSettlementShop(row) {
      this.equiTimingRunVisible = true
      this.modalObj = row
      this.$nextTick(() => {
        this.$refs.UploadVersion.getOrderist()
        this.$refs.UploadVersion.clearForm()
      })
    },
    // 上传发票
    /* submitSetSettlementShop() {
      this.$refs.setSettlementShopForm.validate(valid => {
        if (valid) {
          this.setSettlementShopBtnLoading = true
          UpdateSpecimenSettlement(this.setSettlementShopFormdata).then(res => {
            if (res.data.res_status_code == 0) {
              this.setSettlementShopBtnLoading = false
              this.dialogSetSettlementShopVisible = false
              this.getList()
              this.$message({
                type: 'success',
                message: '保存成功'
              })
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
    }, */

    // 上传发票
    /* handleAfreshSetSettlement(row) {
      this.dialogSetSettlementShopVisible = true;
      this.$nextTick(() => {
        this.$refs.afreshSetSettlementForm.resetFields();
        this.afreshSetSettlementFormdata.id = this.getIdStr(row);
      });
    }, */
    // 申请付款
    /* submitAfreshSetSettlement() {
      this.$refs.afreshSetSettlementForm.validate(valid => {
        if (valid) {
          this.afreshSetSettlementBtnLoading = true;
          Recalculation(this.afreshSetSettlementFormdata).then(res => {
            if (res.data.res_status_code == 0) {
              this.afreshSetSettlementBtnLoading = false;
              this.dialogAfreshSetSettlementVisible = false;
              this.getList();
              this.$message({
                type: "success",
                message: "保存成功"
              });
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        } else {
          return false;
        }
      });
    }, */
    /* getIdStr(row) {
      const idArr = []
      row.map(item => {
        idArr.push(item.id)
      })
      return idArr.join()
    }, */

    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    // 全选
    handleSelectionChangeAll(data) {
      this.multipleSelection = data
    },
    // 复选
    getSelectionData(data) {
      this.multipleSelection = data
    },
    // 关闭头部浮窗
    closeFloatHeader() {
      this.isShowSelection = false
      this.$refs.commonTable.$emit('tableclearSelection')
    },
    // 创建付款单
    createPremenyOrder(routerName) {
      let isAllTrue = true
      this.multipleSelection.forEach(element => {
        if (element.payment_status === 10 || element.payment_status === 20) {
          isAllTrue = false
        }
      })
      if (!isAllTrue) {
        this.closeFloatHeader()
        return this.$message({
          type: 'warning',
          message: '请选择付款状态为部分付款或未付款'
        })
      }
      this.routerLink(routerName, 'redManSettlement')
    },
    // 创建发票
    createInvioce(routerName) {
      let isAllTrue = true
      this.multipleSelection.forEach(element => {
        if (element.invoice_status === 10) {
          isAllTrue = false
        }
      })
      if (!isAllTrue) {
        this.closeFloatHeader()
        return this.$message({
          type: 'warning',
          message: '请选择开票状态为部分开票或未开票'
        })
      }
      this.routerLink(routerName, 'kol_settlement_invoice_approval')
    },
    routerLink(name, modular_key) {
      let isSaveProviderId = true
      let isHaveProviderId = true
      let isTrueStatus = true
      let isCanOpen = true
      const provider_id = this.multipleSelection[0].provider_id
      this.multipleSelection.forEach(element => {
        if (!element.provider_id) {
          isHaveProviderId = false
        }
        if (element.provider_id !== provider_id) {
          isSaveProviderId = false
        }
        if (element.payment_status == 15) {
          isCanOpen = false
        }
        if (element.status != 60) {
          isTrueStatus = false
        }
      })
      if (!isHaveProviderId) {
        this.closeFloatHeader()
        return this.$message({
          type: 'warning',
          message: '请选择供应商'
        })
      }
      if (!isSaveProviderId) {
        this.closeFloatHeader()
        return this.$message({
          type: 'warning',
          message: '请选择相同供应商下的账单'
        })
      }
      if (!isTrueStatus) {
        this.closeFloatHeader()
        return this.$message({
          type: 'warning',
          message: '请选择结算单状态为已确认的账单'
        })
      }
      if (!isCanOpen) {
        this.closeFloatHeader()
        return this.$message({
          type: 'warning',
          message: '无需付款状态时不可以创建'
        })
      }
      const ids = this.multipleSelection.map(item => { return item.id }).join(',')
      localStorage.setItem(name, JSON.stringify({ ids: ids, payment_type: 2 }))
      this.$router.push({
        name: name,
        query: {
          backUrl: 'monthlyAccountingList',
          flag: 1, // 1 新增 2 修改 3 查看
          modular_key: modular_key,
          t: +new Date()
        }
      })
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    parseTime,
    handleExport(type) {
      var query = Object.assign({}, this.listQuery) // copy obj
      // if (query.shop_no) {
      //   query.shop_no = query.shop_no.join(',')
      // }
      this.$set(query, 'type', type)
      ExportMonthlySettlement4Cshop(query).then(response => {
        if (+response.data.res_status_code === 0) {
          window.open(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.advancedSearch {
  padding-top: 10px;
}
/deep/ input::-webkit-outer-spin-button,
/deep/ input::-webkit-inner-spin-button {
  -webkit-appearance: none;
}
/deep/ input[type="number"] {
  -moz-appearance: textfield;
}
</style>
