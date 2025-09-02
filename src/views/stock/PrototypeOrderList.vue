<!-- eslint-disable -->
<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-input v-model="listQuery.trade_no" v-trim placeholder="原始单号" clearable style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-model="listQuery.logistics_no" v-trim placeholder="物流单号" clearable style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-model="listQuery.buyer_nick" v-trim placeholder="下单用户" clearable style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-select v-model="listQuery.audit_status" v-trim clearable filterable placeholder="选择审核状态" style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.GoodsSampleAuditStatus" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-select v-model="listQuery.trade_status" v-trim clearable filterable placeholder="选择订单状态" style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.GoodsSampleTradeStatus" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-select v-model="listQuery.is_repeat" v-trim clearable filterable placeholder="是否寄样重复" style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in saveTypeList" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-date-picker v-model="listQuery.trade_time_from" v-trim type="datetime" placeholder="下单起始时间" value-format="yyyy-MM-dd HH:mm:ss" style="width:200px" class="filter-item"  @change="handleFilter" />
          <el-date-picker v-model="listQuery.trade_time_to" v-trim type="datetime" placeholder="下单截止时间" value-format="yyyy-MM-dd HH:mm:ss" style="width:200px"  class="filter-item" @change="handleFilter" />
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button v-waves class="filter-item" type="primary" round icon="el-icon-search" @click="handleFilter">搜索</el-button>
          <div>
            <el-button :disabled="multipleSelection.length<=0" class="filter-item" type="danger" round @click="cancelOrder">取消</el-button>
            <el-button v-waves :loading="exportLoading" class="filter-item hasIcon-btn" type="default" round icon="el-icon-download" @click="handleExport">导出</el-button>
          </div>
        </div>
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="店铺" prop="really_shop_no">
                  <el-select v-model="listQuery.really_shop_no" v-trim :remote-method="remoteShop" class="w100" clearable filterable remote placeholder="请选择" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="仓库" prop="warehouse_no">
                  <el-select v-model="listQuery.warehouse_no" v-trim class="w100" clearable filterable placeholder="请选择" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="客户" prop="nick_name">
                  <el-input v-model="listQuery.nick_name" v-trim placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="部门" prop="buyer_dept_id">
                  <el-select v-model="listQuery.buyer_dept_id" v-trim class="w100" clearable filterable placeholder="请选择" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in dingDeptList" :key="item.dept_id" :label="item.dept_name" :value="item.dept_id" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="收件人" prop="reciver_name">
                  <el-input v-model="listQuery.reciver_name" v-trim placeholder="收件人" clearable class="filter-item" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="收件人电话" prop="receiver_mobile">
                  <el-input v-model="listQuery.receiver_mobile" v-trim placeholder="收件人电话" clearable class="filter-item" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="" prop="enter_the_sample_room">
                  <el-checkbox v-model="listQuery.enter_the_sample_room" v-trim true-label="1" false-label="0">只看需进入样品间订单</el-checkbox>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      ref="commonTable"
      :list="list"
      :total="total"
      :field-conf="fieldConf"
      :select-init="selectInit"
      :no-show-column-arr="noShowColumnArr"
      :list-loading="listLoading"
      :selection="true"
      height="72vh"
      @refresh="getList"
      @handleSelectionChangeAll="handleSelectionChangeAll"
      @getSelectionData="getSelectionData"
    >
      <template slot="trade_no" slot-scope="slotProps">
        <a target="_blank" rel="noopener noreferrer" @click="handleLink(slotProps.row)">{{ slotProps.row.trade_no }}</a>
      </template>
      <template slot="seller_memo" slot-scope="slotProps">
        <span>{{ parseMemo(slotProps.row.seller_memo) }}</span>
      </template>
      <template slot="really_trade_status" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row)[1]">{{ changeType(slotProps.row)[0] }}</tag>
      </template>
      <template slot="audit_status" slot-scope="slotProps">
        <tag v-if="+slotProps.row.audit_status===1" scene="primary">待审核</tag>
        <tag v-if="+slotProps.row.audit_status===2" scene="success">已通过</tag>
        <tag v-if="+slotProps.row.audit_status===3" scene="danger">未通过</tag>
      </template>
      <template slot="refund_status_qz" slot-scope="slotProps">
        <tag v-if="+slotProps.row.refund_status_qz===1" scene="primary">待退款</tag>
        <tag v-if="+slotProps.row.refund_status_qz===2" scene="success">已退款</tag>
      </template>
      <template slot="receiver_info" slot-scope="slotProps">
        <span>{{ slotProps.row.receiver_area }}</span><br />
        <span>{{ slotProps.row.receiver_address }}</span><br />
        <span>{{ slotProps.row.receiver_name }}</span>
        <span>{{ slotProps.row.receiver_mobile }}</span>
      </template>
      <template slot="auditor_name" slot-scope="slotProps">
        <div v-if="slotProps.row.auditor_name">
          <el-popover :width="slotProps.row.auditor_name.length>4?'270':'135'" placement="left" trigger="hover">
            <el-row :gutter="8">
              <el-col v-for="(item,index) in slotProps.row.auditor_name" :key="index" :span="slotProps.row.auditor_name.length>4?12:24">{{ item }}</el-col>
            </el-row>
            <span v-show="slotProps.row.auditor_name&&slotProps.row.auditor_name.length>1" slot="reference" :class="[{'colord9': slotProps.row.auditor_name>0}, 'primarycolor', 'cp']">({{ slotProps.row.auditor_name.length }}){{ slotProps.row.auditor_name[0] }}</span>
          </el-popover>
          <span v-show="slotProps.row.auditor_name&&slotProps.row.auditor_name.length==1" class="primarycolor cp">{{ slotProps.row.auditor_name[0] }}</span>
        </div>
      </template>
    </CommonTable>
  </div>
</template>
<script>
/*eslint-disable */
import {
  GetGoodsSampleTradesList,
  AuditOrdersForOak,
  GetBigWareHourseList,
  CancelGoodsSampleTrade,
  ExportGoodsSampleTradesList
} from '@/api/stock'
import { GetShopByUser, GetBaseData, GetUserPower } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import permission from '@/directive/permission/index.js' // 权限判断指令
import AdvancedSearch from '@/components/AdvancedSearch'
import Apis from '@/api/ypOrder/baseConfig'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import CommonTable from '@/components/CommonTable'
import { parseTime, amountFormat, addClac, deepClone } from '@/utils/index'
import {
  GetDepartmentIdsByUserId
} from '@/api/ypOrder/sampleApplicationApi'
export default {
  name: 'PrototypeOrderList',
  components: { AdvancedSearch, CommonTable },
  directives: { waves, permission },
  props: {
    height: {
      type: Number,
      default: process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      sessionData: {}, // sessionStorage存储数据
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        trade_time_from: parseTime(
          new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000)
        ),
        trade_time_to: parseTime(
          new Date(new Date().getTime())
        ),
        really_shop_no: '',
        warehouse_no: '',
        nick_name: '',
        reciver_name: '',
        receiver_mobile: '',
        buyer_dept_id: '',
        buyer_name: '',
        audit_status: '',
        trade_status: '',
        is_audit: false,
        save_type: '',
        modular_key: 'goods_sample_trade_apply',
        logistics_no: '',
        buyer_nick: '',
        trade_no: '',
        enter_the_sample_room: '0',
        is_repeat: ''
      }, // 搜索条件
      fieldConf: {},
      noShowColumnArr: [],
      list: [],
      shopList: [],
      fchecker_id: [],
      multipleSelection: [],
      dialogTableVisible: false,
      form_audit_status: '',
      form: {
        form_remark: ''
      },
      baseInfo: {},
      dingDeptList: [],
      warehouseList: [], //
      goodsCostCheck: false, //
      modular_key: 'goods_sample_trade_apply',
      exportLoading: false,
      saveTypeList: [
        {
          name: '是',
          value: '1'
        },
        {
          name: '否',
          value: '0'
        }
      ]
    }
  },
  computed: {},
  created() {
    // 获取信息
    this.getInfo()
    if (JSON.parse(sessionStorage.getItem(this.$route.name))) {
      const query = JSON.parse(sessionStorage.getItem(this.$route.name)).query
      this.listQuery = Object.assign(this.listQuery, query)
    }

    this.initData()
  },
  mounted() {
    // 查看样品费用 权限
    this.goodsCostCheck =
      checkPermissionByMeta(
        'goodsCostCheck',
        this.$route.meta.page_functions
      ) == '9'
    if (this.goodsCostCheck) {
      this.noShowColumnArr = ['']
    }
  },
  methods: {
    checkPermissionByMeta,
    parseTime,
    /**
     * @description: 清空查询条件
     * @param {*}
     * @return {*}
     */
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    /**
     * @description: 初始化数据
     */
    async initData() {
      await this.GetDepartmentIdsByUserId()
      await this.getList()
    },

    /**
      * @description: 获取部门通过用户
      * @param {type}
      * @return {type}
      */
    async GetDepartmentIdsByUserId() {
      try {
        const params = {
          user_id: this.$store.getters.userinfo.user_id
        }
        const res = await GetDepartmentIdsByUserId(params)
        if (res.data.res_status_code === '0') {
          this.listQuery.department_ids = res.data.res_content.ids && res.data.res_content.ids.length ? res.data.res_content.ids.join(',') : ''
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (error) {
        this.$message.error('获取部门信息失败')
      }
    },

    // 获取列表
    async getList(data = {}) {

        // 添加时间验证
     if (!this.listQuery.trade_time_from || !this.listQuery.trade_time_to) {
       this.$message.error('请选择开始时间和结束时间')
       return
      }

      // 添加时间跨度验证
      if (this.listQuery.trade_time_from && this.listQuery.trade_time_to) {
       const fromDate = new Date(this.listQuery.trade_time_from)
       const toDate = new Date(this.listQuery.trade_time_to)
       const diffTime = Math.abs(toDate - fromDate)
       const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
      if (diffDays > 30) {
        this.$message.error('查询时间跨度不能超过1个月')
        return
      }
   }

      const listQuery = Object.assign({}, this.listQuery, data.tableListQuery)
      if (data.tableListQuery) {
        this.sessionData.query = Object.assign(listQuery, data.tableListQuery) // data.tableListQuery是翻页后commonTable组件带回参数
      } else {
        this.sessionData.query = Object.assign({}, listQuery)
      }
      sessionStorage.setItem(this.$route.name, JSON.stringify(this.sessionData))

      this.listLoading = true
      const response = await GetGoodsSampleTradesList(this.sessionData.query)
      this.listLoading = false
      if (response.data.res_status_code == 0) {
        const {
          data_list,
          total_count,
          field_conf
        } = response.data.res_content
        this.list = [...data_list].map(item => {
          item['auditor_name'] = item['auditor_name'] && item['auditor_name'].split(',') || []
          return item
        })
        this.total = total_count
        this.fieldConf = field_conf
        if (this.$refs.table) {
          this.$refs.table.bodyWrapper.scrollTop = 0
        }
      } else {
        this.$message({
          type: 'error',
          message: response.data.res_message
        })
      }
    },

    async getInfo() {
      await GetBaseData({
        codetypes: 'GoodsSampleAuditStatus,GoodsSampleTradeStatus'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 仓库
      await GetBigWareHourseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      Apis.GetGoodsSampleDeptUseConfigList({
        page_size: 9999999,
        page_no: 1
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.dingDeptList = response.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // await Apis.GetDeptList({
      //   is_query: 0
      // }).then(response => {
      //   if (response.data.res_status_code == 0) {
      //     this.dingDeptList = response.data.res_content
      //   } else {
      //     this.$message({
      //       type: 'error',
      //       message: response.data.res_message
      //     })
      //   }
      // })
      await GetUserPower({
        modular_key: this.modular_key
      })
        .then(response => {
          this.$set(this.listQuery, 'is_audit', false)
          if (response.data.res_status_code == 0) {
            // 如果有审核权限，默认选待审核
            if (response.data.res_content) {
              this.$set(this.listQuery, 'audit_status', '9')
              this.$set(this.listQuery, 'is_audit', true)
            }
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
        .catch(err => {
          console.log(err)
        })
    },
    handleFilter() {
      this.$set(this.listQuery, 'page_no', 1)
      this.getList()
    },
    handleLink(row) {
      this.$router.push({
        name: 'prototypeOrderDetail',
        query: {
          id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: 'prototypeOrderList'
        }
      })
    },
    parseMemo(item) {
      const i = item.split('|')
      if (i.length > 1) return i[1]
      else return item
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    selectable(row, index) {
      if (row.audit_status == '1') {
        return true
      } else {
        return false
      }
    },
    orderCheck(i) {
      if (this.multipleSelection.length <= 0) return false
      this.form_audit_status = i
      if (i == '3') {
        this.dialogTableVisible = true
      } else {
        this.form.form_remark = ''
        this.orderAuditCheck(i)
      }
    },
    // 审核
    submitSave() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          this.dialogTableVisible = false
          this.orderAuditCheck()
        }
      })
    },
    orderAuditCheck() {
      var formdata = {}
      var trade_nos = []
      this.multipleSelection.forEach(element => {
        trade_nos.push(element.trade_no)
      })
      formdata.trade_nos = trade_nos
      formdata.audit_status = this.form_audit_status
      formdata.audit_reason = this.form.form_remark
      AuditOrdersForOak(formdata).then(response => {
        this.dialogTableVisible = false
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '保存成功'
          })
          this.handleFilter()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    tableRowClassName({ row, rowIndex }) {
      if (row.receiver_address) {
        if (
          row.receiver_address.indexOf('盛夏路500') >= 0 ||
          row.receiver_address.indexOf('星峰企业园') >= 0
        ) {
          return 'active-row'
        }
        return ''
      }
    },
    /**
     * @description: 导出
     * @param {*}
     * @return {*}
     */
    handleExport() {
      this.exportLoading = true
      ExportGoodsSampleTradesList(this.listQuery).then(response => {
        this.exportLoading = false
        if (response.data.res_status_code == 0) {
          setTimeout(window.open(response.data.res_content), 500)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 店铺远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteShop(query) {
      if (query) {
        this.GetShopList(query)
      } else {
        this.shopList = []
      }
    },
    /**
     * @description: 获取店铺
     * @param {*} name
     * @return {*}
     */
    GetShopList(name) {
      GetShopByUser({ ...this.queryList, shop_name: name }).then(res => {
        if (res.data.res_status_code == 0) {
          this.shopList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description:
     * @param {*} row
     * @return {*}
     */
    changeType(row) {
      const returnVal = []
      this.baseInfo.GoodsSampleTradeStatus &&
        this.baseInfo.GoodsSampleTradeStatus.forEach(element => {
          if (+element.value === +row.really_trade_status) {
            returnVal.push(element.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
    },
    /**
     * @description: 复选初始化
     * @param {*} row
     * @param {*} index
     * @return {*}
     */
    selectInit(row, index) {
      if (+row.audit_status === 1) {
        return true
      } else {
        return false
      }
    },
    /**
     * @description: 全选
     * @param {*}
     * @return {*}
     */
    handleSelectionChangeAll(data) {
      this.getSelectionData(data)
    },
    /**
     * @description: 获取子组件确定后的值
     * @param {*} data
     * @return {*}
     */
    getSelectionData(data) {
      let cpData = [] // 子组件返回数据
      cpData = deepClone(data)
      this.multipleSelection = []
      console.log(cpData)
      this.multipleSelection.push(...cpData)
    },
    /**
     * @description: 批量取消
     * @param {*}
     * @return {*}
     */
    cancelOrder() {
      const ids = []
      this.multipleSelection.forEach(element => {
        ids.push(element.id)
      })
      this.$confirm(`确定取消?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            CancelGoodsSampleTrade({ ids }).then(res => {
              done()
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '取消成功！'
                })
                this.handleFilter()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch(() => {})
    }
  }
}
</script>
<style lang="scss" scoped>
/deep/.el-table .active-row {
  background-color: aquamarine;
}
/deep/.el-table .active-row td {
  background-color: #acd0ce !important;
}
</style>
