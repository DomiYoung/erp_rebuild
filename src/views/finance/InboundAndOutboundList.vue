<template>
  <div class="app-container">
    <el-button-group class="btn-group">
      <el-button :class="viewType==='list'?'active':''" @click="viewType='list'">列表</el-button>
      <el-button :class="viewType==='list'?'':'active'" @click="viewType='detail'">明细</el-button>
    </el-button-group>
    <div v-show="viewType==='list'">
      <div class="filter-container">
        <el-input v-trim v-model="listQuery.stockio_no" placeholder="单号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-select v-trim v-model="listQuery.stock_type" filterable placeholder="订单类型" style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
          <el-option v-for="item in order_type" :key="item.value" :label="item.label" :value="item.value"/>
        </el-select>
        <el-select v-trim v-model="listQuery.orgcode" clearable filterable placeholder="组织" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
          <el-option v-for="item in orgcode" :key="item.value"
          :label="item.describe"
          :value="item.value"/>
        </el-select>
        <el-select v-trim v-model="listQuery.status" filterable placeholder="状态" style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
          <el-option v-for="item in status" :key="item.value" :label="item.label" :value="item.value"/>
        </el-select>
        <el-date-picker
          v-trim
          v-model="value1"
          type="monthrange"
          unlink-panels
          value-format="yyyy-MM"
          range-separator="至"
          style="width: 380px;vertical-align: middle;
        margin-bottom: 10px;"
          start-placeholder="开始月份"
          end-placeholder="结束月份"/>
        <el-input v-trim v-model="listQuery.user_name" placeholder="操作人" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        <el-button v-waves :disabled="!multipleSelection.length" :loading="batchwiseLoading" class="filter-item" type="primary" icon="el-icon-upload" @click="handleBatchwise">批量推送</el-button>
      </div>
      <el-table
        v-loading="listLoading"
        ref="table"
        :key="tableKey"
        :data="list"
        :height="height-summaryHeight"
        :summary-method="getSummaries1"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        show-summary
        header-cell-class-name="headerstyle"
        @row-contextmenu="openMenu"
        @row-click="openMenu"
        @sort-change="sortChange"
        @selection-change="handleSelectionChange">
        <el-table-column :selectable="checkboxInit" type="selection" width="55"/>
        <el-table-column label="单号" sortable="custom" prop="stockio_no" align="left" width=" 155" >
          <template slot-scope="scope">
            <span>{{ scope.row.stockio_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="订单类型" sortable="custom" prop="order_type" align="center">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.order_type=='1'" type="primary" size="mini">入库</el-tag>
            <el-tag v-if="scope.row.order_type=='2'" type="success" size="mini">出库</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="状态" sortable="custom" prop="status_name" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.status_name }}</span>
          </template>
        </el-table-column>
        <el-table-column :formatter="parseTime" label="制单日期" sortable="custom" prop="createdate" align="left"/>
        <el-table-column label="公司组织" sortable="custom" prop="orgname" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.orgname }}</span>
          </template>
        </el-table-column>
        <el-table-column label="仓库" sortable="custom" prop="warehouse_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.warehouse_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="总数量" prop="totalnum" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.totalnum }}</span>
          </template>
        </el-table-column>
        <el-table-column label="总金额" sortable="custom" prop="totalmny" align="right">
          <template slot-scope="scope">
            <span v-if="scope.row.totalmny!==-999999999.99">{{ amountFormat(scope.row.totalmny) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作人" sortable="custom" prop="user_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.user_name }}</span>
          </template>
        </el-table-column>
      </el-table>
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
            <span>修改</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-document">
            <Log :id="activeTableRow.stockio_no" title="操作日志" show-type="text" type="otherstock_in_and_out" />
          </el-dropdown-item>
        </div>
      </Contextmenu>
      <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>

    <InboundAndOutboundDetailList v-show="viewType==='detail'"/>
    <el-dialog :title="type=='create'?'新增':'编辑'" :visible.sync="dialogFormVisible" :append-to-body="true" width="80%">
      <el-form ref="ruleForm" :model="formdata" :rules="rules" label-width="130px" class="demo-ruleForm">
        <el-row>
          <el-col :span="6">
            <el-form-item label="单据类型" prop="billtype">
              <el-select v-trim v-model="formdata.billtype" :disabled="formdata.status==1?true:false" :loading="selectLoading0" clearable placeholder="单据类型" style="width: 100%;" class="filter-item">
                <el-option v-for="item in formdata.order_type=='1'?billtypeList:billtypeList1" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="部门" prop="deptcode">
              <el-select v-trim v-model="formdata.deptcode" :disabled="formdata.status==1?true:false" :loading="selectLoading1" clearable placeholder="部门" style="width: 100%;" class="filter-item">
                <el-option v-for="item in deptcode" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="备注" prop="remarks">
              <el-input v-trim :disabled="formdata.status==1?true:false" v-model="formdata.remarks" type="textarea"/>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <el-table
        v-loading="listLoading"
        ref="table"
        :key="2"
        :data="detaillist"
        :height="400-summaryHeight"
        :summary-method="getSummaries"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        show-summary
        header-cell-class-name="headerstyle">
        <el-table-column label="商品编码" width="80" prop="goods_no" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品名称" width="350" prop="goods_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="物料编码" width="130" prop="matercode" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.matercode }}</span>
          </template>
        </el-table-column>
        <el-table-column label="单位" width="50" prop="measname" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.measname }}</span>
          </template>
        </el-table-column>
        <el-table-column label="批次号" width="130" prop="vbatchcode" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.vbatchcode }}</span>
          </template>
        </el-table-column>
        <el-table-column label="数量" width="50" prop="num" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.num }}</span>
          </template>
        </el-table-column>
        <el-table-column label="单价" prop="nprice" align="center">
          <template slot-scope="scope">
            <el-input v-trim :disabled="formdata.status==1?true:false" v-model="scope.row.nprice" size="mini" @change="changePrice"/>
          </template>
        </el-table-column>
        <el-table-column label="总金额" prop="ntaxmny" align="center">
          <template slot-scope="scope">
            <el-input v-trim :disabled="formdata.status==1?true:false" v-model="scope.row.ntaxmny" size="mini" @change="changeTotalPrice"/>
          </template>
        </el-table-column>
        <!-- <el-table-column label='总金额' width="90" prop='num' align="left">
          <template slot-scope="scope">
            <span>{{ ((Number(scope.row.nprice)).toFixed(2)*scope.row.num).toFixed(2)}}</span>
          </template>
        </el-table-column> -->
        <el-table-column :label="formdata.order_type==&quot;1&quot;?&quot;入库时间&quot;:&quot;出库时间&quot;" width="130" prop="stock_time" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.stock_time }}</span>
          </template>
        </el-table-column>
        <el-table-column label="失效日期" width="130" prop="dvalidate" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.dvalidate }}</span>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button :loading="isLoading" :disabled="formdata.status==1?true:false" type="primary" @click="submitApply('99')">暂存</el-button>
        <el-button :loading="isLoading" :disabled="formdata.status==1?true:false" type="primary" @click="submitApply('0')">保存</el-button>
      </div>
    </el-dialog>

  </div>
</template>
<script>
import {
  GetOtherStockInAndStockOutPagelist,
  GetDetailsByOrderNo,
  SaveToNcPost,
  GetErpaBaseTblByCodeType,
  GetOtherStockNcOrgIndex,
  BathPushOtherInOut,
  ImportToNcPost // 批量推送
} from '@/api/finance'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log'

import InboundAndOutboundDetailList from './InboundAndOutboundDetailList'
export default {
  name: 'InboundAndOutboundList',
  components: { Pagination, Contextmenu, Log, InboundAndOutboundDetailList },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        stock_type: '1',
        status: null
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      sum_data: {},
      type: 'create',
      dialogFormVisible: false,
      formdata: {},
      rules: {
        billtype: [
          { required: true, message: '请选择单据类型', trigger: 'blur' }
        ]
      },
      order_type: [
        { label: '入库', value: '1' },
        { label: '出库', value: '2' }
      ],
      detaillist: [],
      selectLoading0: false,
      selectLoading1: false,
      billtypeList: [],
      billtypeList1: [],
      status: [
        { label: '状态(全部)', value: null },
        { label: '待推送', value: 0 },
        { label: '推送成功', value: 1 },
        { label: '无状态', value: -99 }
      ],
      colandpay: [],
      value1: [
        parseTime(
          new Date(new Date().getTime() - 31 * 24 * 60 * 60 * 1000),
          '{y}-{m}'
        ),
        parseTime(new Date(new Date().getTime()), '{y}-{m}')
      ],
      orgcode: [],
      deptcode: [],
      summaryHeight: 0,
      isLoading: false,
      multipleSelection: [],
      batchwiseLoading: false,
      exampleFileUrl:
        process.env.BASE_Download_API + 'Templates/其他出入库导入.xlsx', // 模板导入实例文件地址
      exampleFileName: '其他出入库导入模板', // 模板导入实例文件名称
      viewType: 'list'
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true
      if (this.value1 && this.value1.length > 0) {
        const s = this.value1[0]
        const t = this.value1[1]
        this.listQuery.start_month = s
        this.listQuery.end_month = t
      } else {
        this.listQuery.start_month = ''
        this.listQuery.end_month = ''
      }
      GetOtherStockInAndStockOutPagelist(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          this.sum_data = response.data.res_content.sum_data
          this.$nextTick(() => {
            this.summaryHeight = 1
            this.$refs.table.doLayout()
          })
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetErpaBaseTblByCodeType({
        iData: 'otherstock_in_billtype'
      }).then(response => {
        this.selectLoading0 = false
        if (response.data.res_status_code == 0) {
          this.billtypeList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetErpaBaseTblByCodeType({
        iData: 'otherstock_out_billtype'
      }).then(response => {
        this.selectLoading0 = false
        if (response.data.res_status_code == 0) {
          this.billtypeList1 = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetErpaBaseTblByCodeType({
        iData: 'otherstock_in_and_out_dept'
      }).then(response => {
        this.selectLoading1 = false
        if (response.data.res_status_code == 0) {
          this.deptcode = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetOtherStockNcOrgIndex().then(response => {
        this.selectLoading1 = false
        if (response.data.res_status_code == 0) {
          this.orgcode = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    sortChange(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuery.direction = 'asc'
      } else {
        this.listQuery.direction = ''
      }
      this.listQuery.order_by = prop
      this.getList()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 编辑
    handleEdit() {
      this.formdata = Object.assign({}, this.activeTableRow)
      this.dialogFormVisible = true
      this.type = 'edit'
      this.listLoading = true
      GetDetailsByOrderNo({
        stockio_no: this.activeTableRow.stockio_no,
        type: this.activeTableRow.order_type,
        postdata_id: this.activeTableRow.id
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          response.data.res_content.forEach(element => {
            if (element.nprice == '-999999999.99') {
              this.$set(element, 'nprice', '')
            }
            if (element.ntaxmny == '-999999999.99') {
              this.$set(element, 'ntaxmny', '')
            }
          })
          this.detaillist = response.data.res_content
          this.$nextTick(() => {
            this.summaryHeight = 1
            this.$refs.table.doLayout()
          })
          this.$set(this.formdata, 'remarks', this.detaillist[0].remark)
          this.$set(this.formdata, 'billtype', this.detaillist[0].billtype)
          this.$set(this.formdata, 'deptcode', this.detaillist[0].deptcode)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 提交
    submitApply(type) {
      this.$set(this.formdata, 'status', type)
      this.$set(this.formdata, 'data_type', this.activeTableRow.order_type)
      this.$set(this.formdata, 'create_time', this.activeTableRow.createdate)
      this.$set(this.formdata, 'sourcecode', this.activeTableRow.stockio_no)
      this.$set(this.formdata, 'storcode', this.activeTableRow.nc_warehouse_no)
      this.$set(this.formdata, 'detail_list', this.detaillist)
      let isempty_price = true
      this.detaillist.forEach(element => {
        if (element.nprice !== '') {
          isempty_price = false
        }
      })
      for (let i = 0; i < this.detaillist.length; i++) {
        if (this.detaillist[i].nprice === '' && isempty_price == false) {
          return this.$message({
            type: 'error',
            message: '单价不能为空'
          })
        }
      }
      this.formdata.isempty_price = isempty_price
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.isLoading = true
          const formdata = Object.assign({}, this.formdata)
          SaveToNcPost(formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogFormVisible = false
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }

            this.isLoading = false
          })
        } else {
          return false
        }
      })
    },
    changePrice(e) {
      this.detaillist.forEach(element => {
        if (element.nprice == '') {
          this.$set(element, 'ntaxmny', '')
        } else {
          this.$set(
            element,
            'ntaxmny',
            (Number(element.nprice).toFixed(2) * element.num).toFixed(2)
          )
        }
      })
    },
    changeTotalPrice(e) {
      this.detaillist.forEach(element => {
        if (element.ntaxmny == '') {
          this.$set(element, 'nprice', '')
        } else {
          this.$set(
            element,
            'nprice',
            (Number(element.ntaxmny).toFixed(2) / element.num).toFixed(2)
          )
        }
      })
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    parseTime(row, column) {
      if (column.property == 'createdate') return parseTime(row.createdate)
    },
    amountFormat,
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return prev + curr
        } else {
          return prev
        }
      }, 0)
    },
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['ntaxmny'] = data.map(item => Number(item['ntaxmny']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '单页合计：'
          return
        }
        switch (column.property) {
          case 'ntaxmny':
            sums[index] = this.sum(values['ntaxmny'])
            sums[index] = sums[index].toFixed(2)
            sums[index] = this.amountFormat(sums[index])
            break
          default:
            sums[index] = ''
            break
        }
      })
      return sums
    },
    getSummaries1(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计：'
          return
        }
        if (column.property == 'totalmny') {
          sums[index] = this.amountFormat(this.sum_data)
        }
      })
      return sums
    },
    checkboxInit(row, index) {
      if (row.status != 0) { return 0 } // 不可勾选
      else return 1 // 可勾选
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    // 批量推送
    handleBatchwise() {
      this.$confirm('确认批量推送?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          let idsArr = [],
            ids = ''
          this.multipleSelection.map(item => {
            idsArr.push(item.id)
          })
          ids = idsArr.join()
          this.batchwiseLoading = true
          BathPushOtherInOut({ ids }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '推送成功'
              })
              this.getList()
              this.batchwiseLoading = false
            } else {
              this.batchwiseLoading = false
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(err => {
          this.$message({
            type: 'info',
            message: '已取消操作'
          })
        })
    },
    /**
     * @description: 打开导入弹框
     * @param {type}
     * @return {type}
     */
    handleUpload() {
      this.$refs.uploadTemplate.handleOpen()
    },
    /**
     * @description: 导入确认按钮
     * @param {type}
     * @return {type}
     */
    submitFile(file_path) {
      ImportToNcPost({
        path: file_path
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$refs.uploadTemplate.handleClose()
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
      })
    }
  }
}
// {"search":[{"type":"input","placeholder":"单号","model":"stockio_no","dataname":"","func":"","label":"","value":"","format":""},{"model":"start_month","placeholder":"月份","type":"datepicker"}],"button":{"add":false,"delete":false,"edit":true},"table":[{"label":"单号","prop":"stockio_no","type":"text","content":"stockio_no","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"订单类型","prop":"order_type","type":"text","content":"order_type","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"制单日期","prop":"createdate","type":"time","content":"createdate","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"公司组织","prop":"orgname","type":"text","content":"orgname","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"仓库","prop":"warehouse_name","type":"text","content":"warehouse_name","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"总数量","prop":"totalnum","type":"text","content":"totalnum","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"操作人","prop":"user_name","type":"text","content":"user_name","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"状态","prop":"status_name","type":"text","content":"status_name","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}}],"edit_list":[],"name":"inboundAndOutboundList","file":"finance","pagesize":"50","port":"GetOtherStockInAndStockOutPagelist","saveport":"SaveToNcPost","deleteport":"","iscontextmenu":true,"isCustomize":false}
</script>

<style lang="scss" scoped>
.btn-group{
    margin-bottom: 20px;
    button{
    width: 100px
    }
    .active{
    color: #4D939F;
    border-color: #cadfe2;
    background-color: #edf4f5;
    }
}

</style>
